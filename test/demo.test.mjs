import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import { createDemoApp, createDemoHtml, DEMO_BRAND_ASSETS } from "../scripts/build-demo.mjs";
import { onRequest } from "../functions/_middleware.js";

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), "utf8");
const [app, html, data, runtime, headers, config, build, workflow] = await Promise.all([
  "app.js", "index.html", "demo/data.js", "demo/runtime.js", "demo/_headers", "demo/wrangler.toml", "scripts/build-demo.mjs", ".github/workflows/publish-pages.yml",
].map(read));

function fixture() {
  let reset;
  let reloads = 0;
  const f = vm.createContext({
    fetch() { assert.fail("The demo must never contact a server"); },
    localStorage: new Proxy({}, { get() { assert.fail("The demo must not read or write browser storage"); } }),
    sessionStorage: new Proxy({}, { get() { assert.fail("The demo must not read or write browser storage"); } }),
    document: { getElementById: () => ({ addEventListener: (type, listener) => { assert.equal(type, "click"); reset = listener; } }) },
    window: { location: { reload: () => reloads++ } },
  });
  vm.runInContext(data, f);
  vm.runInContext(runtime, f);
  return { f, reset: () => reset(), reloads: () => reloads };
}

test("demo uses independently created fictional data and dates remain useful through year boundaries", () => {
  const { f } = fixture();
  for (const reference of ["2026-12-31T12:00:00", "2027-01-01T12:00:00", "2028-02-29T12:00:00"]) {
    const state = f.ReduzSimDemoData.createState(new Date(reference));
    assert.equal(state.clients.length, 10);
    assert.ok(state.clients.every((client) => client.clientName.startsWith("Cliente exemplo")));
    assert.ok(state.clients.every((client) => client.cno === "00.000.00000/00" && ["000.000.000-00", "00.000.000/0000-00"].includes(client.cpf)));
    assert.ok(state.clients.every((client) => !client.phone && !client.folderPath));
    assert.ok(state.users.every((user) => user.email.endsWith("@example.invalid")));
    const month = reference.slice(0, 7);
    assert.ok(state.clients.every((client) => client.monthly[1].month === month));
    assert.ok(state.companyBills.every((bill) => `${bill.year}-${bill.month}` === month));
    assert.ok(state.internalTasks.some((task) => task.dueDate === reference.slice(0, 10)));
    assert.doesNotMatch(JSON.stringify(state), /reduzsiminss|uft\.edu|Mayssa|Camilli|Teresa/);
  }
  const first = f.ReduzSimDemoData.createState();
  first.clients[0].clientName = "Changed";
  assert.equal(f.ReduzSimDemoData.createState().clients[0].clientName, "Cliente exemplo 01");
});

test("demo loading and saves are memory-only, cloned and isolated for each visitor", async () => {
  const one = fixture(), two = fixture();
  const original = await one.f.ReduzSimCloud.load();
  original.state.clients[0].clientName = "Fictitious edit";
  assert.equal((await one.f.ReduzSimCloud.load()).state.clients[0].clientName, "Cliente exemplo 01");
  const saved = await one.f.ReduzSimCloud.save(original.state, ["clients:demo-client-1"]);
  assert.equal(saved.state.clients[0].clientName, "Fictitious edit");
  assert.equal(saved.currentUser.id, "demo-admin");
  assert.equal(one.f.ReduzSimCloud.getLastSeq(), 1);
  assert.equal((await two.f.ReduzSimCloud.load()).state.clients[0].clientName, "Cliente exemplo 01");
  saved.state.clients[0].clientName = "Unsaved edit";
  assert.equal((await one.f.ReduzSimCloud.load()).state.clients[0].clientName, "Fictitious edit");
  assert.equal(await one.f.ReduzSimCloud.load({ onlyIfChanged: true }), null);
  await one.f.ReduzSimCloud.markActivitiesRead([original.state.activities[0].id]);
  assert.ok((await one.f.ReduzSimCloud.load()).state.activities[0].readBy.includes("demo-admin"));
  await one.f.ReduzSimCloud.markAllActivitiesRead();
  await one.f.ReduzSimCloud.logout();
  one.reset();
  assert.equal(one.reloads(), 1);
  assert.doesNotMatch(runtime, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|\/api\/|\/auth\//);
});

test("the public demo bundle omits real Firebase settings, accounts, synchronization and legacy redirect", () => {
  const demoApp = createDemoApp(app);
  const demoHtml = createDemoHtml(html);
  assert.match(demoApp, /const firebaseConfig = \{\};/);
  assert.match(demoApp, /ana@example\.invalid/);
  assert.doesNotMatch(demoApp, /AIza|reduzsim-2a6f2|@reduzsiminss|mail\.uft|Mayssa|Camilli|Teresa/);
  assert.doesNotMatch(demoHtml, /firebasejs\/|cloudflare-sync\.js|legacy-redirect\.js/);
  assert.match(demoHtml, /demo-data\.js/);
  assert.match(demoHtml, /demo-runtime\.js/);
  assert.ok(demoHtml.indexOf("demo-runtime.js") < demoHtml.indexOf("./app.js"));
  assert.match(demoHtml, /id="resetDemoButton"/);
  assert.match(demoHtml, /Dados fictícios · Alterações temporárias/);
  assert.match(demoHtml, /id="loginPassword" type="hidden"/);
  assert.doesNotMatch(demoHtml, /id="loginPassword" type="password"/);
  assert.throws(() => createDemoApp(app.replace("const firebaseConfig =", "const other =")), /estrutura/);
});

test("demo hosting has no database or functions and blocks network connections and forms", () => {
  assert.match(config, /name = "reduzsim-gestao-demo"/);
  assert.doesNotMatch(config, /d1_databases|database_id|secrets|vars|binding/);
  assert.match(headers, /connect-src 'none'/);
  assert.match(headers, /form-action 'none'/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /worker-src 'none'/);
  assert.match(headers, /noindex, nofollow, noarchive/);
  assert.doesNotMatch(build, /readFile\([^\n]*(?:exports|backups|\.env)/);
  assert.match(build, /"404\.html"/);
  assert.doesNotMatch(build, /cp\([^\n]*"functions"/);
  assert.deepEqual([...DEMO_BRAND_ASSETS].sort(), ["apple-touch-icon.png", "favicon.png", "reduzsim-icon.png", "reduzsim-logo.png", "reduzsim-sidebar-logo.png", "reduzsim-sidebar-mark.png"]);
  assert.doesNotMatch(build, /\bcp\(/);
  assert.ok(workflow.indexOf("--cwd demo pages deploy") < workflow.indexOf("pages deploy dist --project-name reduzsim-gestao --branch main"));
});

test("the exact public demo link bypasses sessions only to redirect, never to expose application assets", async () => {
  const env = new Proxy({}, { get() { assert.fail("The redirect must not read the database, credentials or session"); } });
  for (const path of ["/demo", "/demo/", "/demo?clientId=real&token=private"]) {
    const response = await onRequest({ request: new Request(`https://crm.example.test${path}`, { headers: { Cookie: "session=existing" } }), env, data: {}, next: () => assert.fail("No production route should be invoked") });
    assert.equal(response.status, 303);
    assert.equal(response.headers.get("Location"), "https://reduzsim-gestao-demo.pages.dev/");
    assert.equal(response.headers.get("Set-Cookie"), null);
  }
  for (const path of ["/api/state?demo=1", "/api/activity-reads?demo=1", "/demo/api/state", "/demo/index.html", "/demo.js", "/?demo=1"]) {
    const response = await onRequest({ request: new Request(`https://crm.example.test${path}`), env: {}, data: {}, next: () => assert.fail("Private assets must remain private") });
    assert.equal(response.status, path.startsWith("/api/") ? 401 : 303);
    assert.notEqual(response.headers.get("Location"), "https://reduzsim-gestao-demo.pages.dev/");
  }
});

test("demo bootstrap never initializes Firebase or subscriptions and account navigation stays blocked", async () => {
  const calls = [];
  const f = vm.createContext({
    window: { ReduzSimDemo: { active: true } }, bindEvents: () => calls.push("bind"),
    loadCloudState: async () => calls.push("fictional state"), showApp: () => calls.push("show"),
    initializeFirebaseServices: () => assert.fail("No Firebase login may be initialized"),
  });
  vm.runInContext(app.slice(app.indexOf("function bootstrap("), app.indexOf("function initializeFirebaseServices(")), f);
  f.bootstrap(); await Promise.resolve();
  assert.deepEqual(calls, ["bind", "fictional state", "show"]);
  assert.match(app, /window\.ReduzSimDemo\?\.active && \["usersSection", "accountSection"\]\.includes\(sectionId\)/);
  assert.match(app, /async function handleLogout\(\)\s*\{\s*if \(window\.ReduzSimDemo\?\.active\)/);
});

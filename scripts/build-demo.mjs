import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
export const DEMO_BRAND_ASSETS = Object.freeze([
  "reduzsim-sidebar-mark.png", "reduzsim-sidebar-logo.png", "reduzsim-logo.png",
  "reduzsim-icon.png", "favicon.png", "apple-touch-icon.png",
]);

function replaceOnce(source, pattern, replacement) {
  const matches = [...source.matchAll(new RegExp(pattern.source, `${pattern.flags.replace("g", "")}g`))];
  if (matches.length !== 1) throw new Error("A estrutura da demonstracao mudou. Confira o empacotamento antes de publicar.");
  return source.replace(pattern, replacement);
}

function demoNames(source) {
  return source.replaceAll("user-mayssa", "demo-admin").replaceAll("user-contato", "demo-assistant")
    .replaceAll("Mayssa", "Ana").replaceAll("Camilli", "Bruno").replaceAll("Teresa", "Assistente");
}

export function createDemoApp(source) {
  let result = replaceOnce(source, /const firebaseConfig = \{[\s\S]*?\};/, "const firebaseConfig = {};");
  result = replaceOnce(result, /const defaultUsers = \[[\s\S]*?\];/, `const defaultUsers = ${JSON.stringify([
    { id: "demo-admin", name: "Ana", email: "ana@example.invalid", role: "admin" },
    { id: "demo-assistant", name: "Bruno", email: "bruno@example.invalid", role: "user" },
  ])};`);
  return demoNames(result);
}

export function createDemoHtml(source) {
  let result = replaceOnce(source, /<script src="\.\/legacy-redirect\.js[^\"]*"><\/script>/, "");
  result = result.replace(/\s*<script src="https:\/\/www\.gstatic\.com\/firebasejs\/[^\"]+"><\/script>/g, "");
  result = replaceOnce(result, /<script src="\.\/cloudflare-sync\.js[^\"]*"><\/script>/, '<script src="./demo-data.js"></script>\n    <script src="./demo-runtime.js"></script>');
  result = replaceOnce(result, /<title>[^<]+<\/title>/, "<title>ReduzSim Gestão · Demonstração</title>");
  result = replaceOnce(result, /<main id="loginView"[\s\S]*?<\/main>/, `<main id="loginView" class="login-view" hidden>
      <section class="login-panel">
        <img src="./assets/reduzsim-logo.png" alt="ReduzSim" class="login-logo" />
        <p id="loginStatus" class="login-status" role="status">Abrindo demonstração...</p>
        <form id="loginForm" hidden><input id="loginEmail" type="hidden" /><input id="loginPassword" type="hidden" /><p id="loginError" hidden></p></form>
      </section>
    </main>`);
  result = replaceOnce(result, /<\/head>/, '    <meta name="robots" content="noindex, nofollow, noarchive" />\n    <link rel="stylesheet" href="./demo.css" />\n  </head>');
  result = replaceOnce(result, /<body>/, `<body class="demo-mode">
    <aside class="demo-banner" aria-label="Ambiente de demonstração">
      <div><strong>Demonstração</strong><span>Dados fictícios · Alterações temporárias</span></div>
      <button id="resetDemoButton" type="button" title="Reiniciar demonstração" aria-label="Reiniciar demonstração"><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>Reiniciar</span></button>
    </aside>`);
  return demoNames(result);
}

export async function buildDemo() {
  const output = resolve(root, "demo", "dist");
  if (dirname(output) !== resolve(root, "demo") || basename(output) !== "dist") throw new Error("Diretorio de demonstracao invalido.");
  const [html, app] = await Promise.all([readFile(resolve(root, "index.html"), "utf8"), readFile(resolve(root, "app.js"), "utf8")]);
  const demoHtml = createDemoHtml(html);
  const demoApp = createDemoApp(app);
  // The allowlist never includes functions, credentials, exports, backups or production state.
  await rm(output, { recursive: true, force: true });
  await mkdir(resolve(output, "assets"), { recursive: true });
  await Promise.all([
    writeFile(resolve(output, "index.html"), demoHtml),
    writeFile(resolve(output, "app.js"), demoApp),
    ...["styles.css", "redesign.css", "goals-patch.css", "goals-patch.js", "task-recurrence.js"].map((file) => copyFile(resolve(root, file), resolve(output, file))),
    ...[["data.js", "demo-data.js"], ["runtime.js", "demo-runtime.js"], ["demo.css", "demo.css"], ["_headers", "_headers"], ["404.html", "404.html"]].map(([from, to]) => copyFile(resolve(root, "demo", from), resolve(output, to))),
    ...DEMO_BRAND_ASSETS.map((file) => copyFile(resolve(root, "assets", file), resolve(output, "assets", file))),
  ]);
  console.log(`Demonstracao ficticia preparada em ${output}`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await buildDemo();

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, rmdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { pathToFileURL } from "node:url";

const sqlString = (value) => `'${String(value).replaceAll("'", "''")}'`;

export function teresaNoteAuthorChanges(client) {
  const changes = [];
  const visit = (record, path) => {
    if (!Array.isArray(record?.notes)) return;
    record.notes.forEach((note, index) => {
      if (typeof note?.text !== "string" || note.author === "teresa") return;
      const text = note.text.normalize("NFD").replace(/\p{M}/gu, "");
      if (!/^\s*anotacao\s+feita\s+por\s+teresa\b\s*:?\s*em\b/i.test(text)) return;
      changes.push({ path: `${path}.notes[${index}].author`, previousAuthor: note.author ?? null });
    });
  };
  visit(client, "$");
  if (Array.isArray(client.works)) client.works.forEach((work, index) => visit(work, `$.works[${index}]`));
  return changes;
}

export function noteAuthorStatements(row, changes, now) {
  if (!changes.length) return [];
  if (!Number.isSafeInteger(row.version) || row.version < 1) throw new Error("Versao de card invalida.");
  if (changes.some(({ path }) => !/^\$(?:\.works\[\d+\])?\.notes\[\d+\]\.author$/.test(path))) {
    throw new Error("Campo de anotacao invalido.");
  }
  const condition = `id = ${sqlString(row.id)} AND version = ${row.version} AND deleted_at IS NULL`;
  const patches = changes.flatMap(({ path }) => [sqlString(path), "'teresa'"]);
  // Only attribution changes: note text, recorder, timestamps and card history stay intact.
  return [
    `INSERT INTO sync_log (record_type, record_id, action, version, scope, changed_at, changed_by)
      SELECT 'clients', id, 'upsert', version + 1, scope, ${sqlString(now)}, 'user-mayssa' FROM clients WHERE ${condition};`,
    `UPDATE clients SET payload = json_set(payload, ${patches.join(", ")}), version = version + 1,
      updated_at = ${sqlString(now)}, updated_by = 'user-mayssa' WHERE ${condition};`,
  ];
}

function d1(...args) {
  const output = execFileSync(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "d1", "execute", "reduzsim-gestao-db", "--remote", "--json", ...args], {
    encoding: "utf8", maxBuffer: 32 * 1024 * 1024, windowsHide: true, stdio: ["ignore", "pipe", "pipe"],
  });
  if (args.includes("--file")) return [];
  const results = JSON.parse(output);
  if (!results.every((result) => result.success)) throw new Error("O D1 nao confirmou a leitura.");
  return results.flatMap((result) => result.results || []);
}

function buildPlan() {
  const rows = d1("--command", "SELECT id, version, payload FROM clients WHERE deleted_at IS NULL AND instr(lower(payload), 'teresa') > 0;");
  return rows.map((row) => ({ row, changes: teresaNoteAuthorChanges(JSON.parse(row.payload)) }))
    .filter(({ changes }) => changes.length);
}

function verifyPlan(plan, now) {
  const rows = d1("--command", `SELECT id, version, payload, updated_at FROM clients WHERE id IN (${plan.map(({ row }) => sqlString(row.id)).join(", ")}) AND deleted_at IS NULL;`);
  const byId = new Map(rows.map((row) => [row.id, row]));
  for (const { row } of plan) {
    const expected = JSON.parse(row.payload);
    const apply = (record) => {
      if (!Array.isArray(record?.notes)) return;
      record.notes.forEach((note) => {
        if (teresaNoteAuthorChanges({ notes: [note] }).length) note.author = "teresa";
      });
    };
    apply(expected);
    if (Array.isArray(expected.works)) expected.works.forEach(apply);
    const saved = byId.get(row.id);
    if (!saved || saved.version !== row.version + 1 || saved.updated_at !== now || !isDeepStrictEqual(JSON.parse(saved.payload), expected)) {
      throw new Error("Houve uma alteracao simultanea. Confira os cards antes de repetir a correcao.");
    }
  }
}

function main(args) {
  if (args.length > 1 || (args[0] && args[0] !== "--apply")) {
    throw new Error("Uso: node scripts/attribute-teresa-notes.mjs [--apply]");
  }
  const plan = buildPlan();
  const counts = { cards: plan.length, notes: plan.reduce((sum, entry) => sum + entry.changes.length, 0) };
  console.log(JSON.stringify({ mode: args[0] ? "apply" : "preview", ...counts }));
  if (!args[0] || !plan.length) return;
  const users = d1("--command", "SELECT id FROM app_users WHERE id = 'user-mayssa' AND enabled = 1 AND role = 'admin';");
  if (users.length !== 1) throw new Error("A administradora deve estar ativa.");

  const now = new Date().toISOString();
  mkdirSync("backups", { recursive: true });
  const backup = join("backups", `teresa-note-authors-${now.replaceAll(":", "-")}.json`);
  writeFileSync(backup, JSON.stringify({ createdAt: now, records: plan.map(({ row, changes }) => ({ id: row.id, version: row.version, changes })) }, null, 2), { mode: 0o600, flag: "wx" });
  const directory = mkdtempSync(join(tmpdir(), "reduzsim-note-authors-"));
  const file = join(directory, "note-authors.sql");
  try {
    writeFileSync(file, plan.flatMap(({ row, changes }) => noteAuthorStatements(row, changes, now)).join("\n"), { encoding: "utf8", mode: 0o600 });
    d1("--file", file, "--yes");
  } finally {
    rmSync(file, { force: true });
    rmdirSync(directory);
  }
  verifyPlan(plan, now);
  const remaining = buildPlan().length;
  if (remaining) throw new Error("Ainda ha cards pendentes. Confira alteracoes simultaneas antes de repetir.");
  console.log(JSON.stringify({ verified: true, ...counts, remaining, backup }));
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message.split("\n")[0]);
    process.exitCode = 1;
  }
}

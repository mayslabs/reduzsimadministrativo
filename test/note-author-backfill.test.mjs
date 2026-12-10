import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { noteAuthorStatements, teresaNoteAuthorChanges } from "../scripts/attribute-teresa-notes.mjs";

test("Teresa backfill matches only a leading authorship statement followed by em", () => {
  const texts = [
    "Anotação feita por Teresa em 10/12/2026, às 18h05: documento enviado.",
    "Anotação feita por Teresa: em 10/12/2026, documento enviado.",
    "  ANOTACAO FEITA POR TERESA EM 10/12/2026: enviado.",
    "Anotação feita por Teresa em 10/12/2026: já atribuída.",
    "Mayssa citou: Anotação feita por Teresa em 10/12/2026.",
    "Anotação feita por Teresa: conforme informado por Mayssa.",
    "Anotação feita por Teresa emenda o documento.",
    "Anotação feita por Teresaem 10/12/2026.",
    "Anotação feita por Mayssa em 10/12/2026.",
  ];
  const notes = texts.map((text, index) => ({ id: `n${index}`, text, ...(index === 3 ? { author: "teresa" } : {}) }));
  const before = structuredClone(notes);
  assert.deepEqual(teresaNoteAuthorChanges({ notes }).map(({ path }) => path), ["$.notes[0].author", "$.notes[1].author", "$.notes[2].author"]);
  assert.deepEqual(notes, before);
  assert.deepEqual(teresaNoteAuthorChanges({ notes: [null, {}, { text: 5 }] }), []);
});

test("authorship correction preserves all content, dates, recorded accounts and client history", (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`CREATE TABLE clients (id TEXT PRIMARY KEY, payload TEXT, version INTEGER, scope TEXT, created_at TEXT, created_by TEXT, updated_at TEXT, updated_by TEXT, deleted_at TEXT);
    CREATE TABLE sync_log (record_type TEXT, record_id TEXT, action TEXT, version INTEGER, scope TEXT, changed_at TEXT, changed_by TEXT);`);
  const makeNote = (id, text, author) => ({ id, text, ...(author ? { author } : {}), userId: "original-recorder", createdAt: "2026-12-10T17:00:00Z", updatedAt: "2026-12-10T18:00:00Z", pinned: true, pinnedAt: "2026-12-10T18:01:00Z" });
  const client = {
    id: "c'1", status: "Finalizado", createdAt: "2026-01-01T12:00:00Z", updatedAt: "2026-12-09T15:00:00Z",
    notes: [makeNote("t", "Anotação feita por Teresa em 10/12/2026: enviado.", "mayssa"), makeNote("m", "Nota de Mayssa")],
    works: [{ id: "w", notes: [makeNote("wt", "Anotação feita por Teresa: em 09/12/2026: recebido.")] }, null],
    tasks: [{ id: "task", status: "Pendente" }], history: [{ id: "h", userId: "old-user", title: "Registro antigo" }],
  };
  const insert = db.prepare("INSERT INTO clients VALUES (?, ?, ?, 'team', 'old-created', 'old-creator', 'old-updated', 'old-updater', ?)");
  insert.run(client.id, JSON.stringify(client), 4, null);
  const row = { id: client.id, payload: JSON.stringify(client), version: 4 };
  const changes = teresaNoteAuthorChanges(client);
  assert.equal(changes.length, 2);
  const now = "2026-12-10T20:00:00Z";
  const statements = noteAuthorStatements(row, changes, now);
  db.exec(statements.join("\n"));
  const saved = db.prepare("SELECT * FROM clients WHERE id = ?").get(client.id);
  const expected = structuredClone(client);
  expected.notes[0].author = "teresa";
  expected.works[0].notes[0].author = "teresa";
  assert.deepEqual(JSON.parse(saved.payload), expected);
  assert.equal(saved.version, 5);
  assert.equal(saved.updated_at, now);
  assert.equal(saved.updated_by, "user-mayssa");
  assert.equal(saved.created_at, "old-created");
  assert.equal(saved.created_by, "old-creator");
  assert.deepEqual(teresaNoteAuthorChanges(expected), []);
  assert.deepEqual(noteAuthorStatements({ ...row, version: 5 }, [], now), []);
  assert.deepEqual({ ...db.prepare("SELECT * FROM sync_log").get() }, { record_type: "clients", record_id: client.id, action: "upsert", version: 5, scope: "team", changed_at: now, changed_by: "user-mayssa" });

  // An old plan cannot overwrite a concurrently changed or deleted card.
  db.exec(statements.join("\n"));
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM sync_log").get().n, 1);
  const deleted = { ...row, id: "deleted" };
  insert.run(deleted.id, row.payload, 4, now);
  db.exec(noteAuthorStatements(deleted, changes, now).join("\n"));
  assert.equal(db.prepare("SELECT version FROM clients WHERE id = 'deleted'").get().version, 4);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM sync_log").get().n, 1);
  assert.throws(() => noteAuthorStatements({ ...row, version: "4 OR 1" }, changes, now), /Versao/);
  assert.throws(() => noteAuthorStatements(row, [{ path: "$.history" }], now), /Campo/);
});

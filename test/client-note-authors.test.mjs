import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const between = (first, last) => app.slice(app.indexOf(`function ${first}(`), app.indexOf(`function ${last}(`));

function fixture() {
  let nextId = 0;
  let saved = 0;
  const list = { innerHTML: "" };
  const f = vm.createContext({
    currentUser: { id: "m" }, activeClient: { notes: [] }, newClientNotePinned: false, activeClientNoteSearch: "",
    id: () => `note-${++nextId}`, ownerName: (id) => ({ m: "Mayssa", c: "Camilli" }[id] || "Sem responsável"), userInitials: (name) => name[0],
    normalize: (value) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim(),
    escapeHtml: String, escapeAttr: String, renderNewNotePinButton() {}, bindClientNoteActions() {}, renderClientTabCounts() {}, refreshIcons() {},
    cloneData: structuredClone, async persistActiveClient() { saved++; return true; },
    el: {
      newNoteText: { value: "" },
      newNoteAuthor: { value: "", attributes: {}, setAttribute(key, value) { this.attributes[key] = value; }, focus() { this.focused = true; } },
      newNoteAuthorError: { hidden: true }, noteSearchInput: { value: "" }, notesList: list,
      pinnedNotesSection: {}, pinnedNotesList: { innerHTML: "" }, notesHistoryCount: {},
    },
  });
  vm.runInContext([
    between("normalizeClientNote", "migrateClientNextActionToNote"),
    between("clientNoteDate", "bindClientNoteActions"),
    app.slice(app.indexOf("function clientNoteAuthorName("), app.indexOf("async function addFinanceMessage(")),
  ].join("\n"), f);
  return { f, saves: () => saved };
}

test("the note composer offers exactly Mayssa and Teresa without blocking unrelated dialog actions", () => {
  const select = html.match(/<select id="newNoteAuthor"([^>]*)>([\s\S]*?)<\/select>/);
  assert.ok(select);
  assert.match(select[1], /aria-required="true"/);
  assert.doesNotMatch(select[1], /\srequired(?:\s|$)/);
  assert.deepEqual([...select[2].matchAll(/value="([^"]*)"/g)].map((match) => match[1]), ["", "mayssa", "teresa"]);
  assert.match(select[2], /value="teresa">Teresa<\/option>/);
  assert.doesNotMatch(select[2], /agente de IA/i);
  assert.match(html, /id="newNoteAuthorError"[^>]*role="alert"[^>]*hidden/);
});

test("author selection is required for each new note, while the actual saving account remains unchanged", async () => {
  const { f, saves } = fixture();
  f.el.newNoteText.value = "Anotação teste";
  await f.addNote();
  assert.equal(saves(), 0);
  assert.equal(f.activeClient.notes.length, 0);
  assert.equal(f.el.newNoteAuthorError.hidden, false);
  assert.equal(f.el.newNoteAuthor.focused, true);
  assert.equal(f.el.newNoteText.value, "Anotação teste");
  for (const author of ["mayssa", "teresa"]) {
    f.el.newNoteText.value = "  Texto de teste  ";
    f.el.newNoteAuthor.value = author;
    f.newClientNotePinned = true;
    await f.addNote();
    const note = f.activeClient.notes[0];
    assert.equal(note.author, author);
    assert.equal(note.userId, "m");
    assert.equal(note.text, "Texto de teste");
    assert.equal(note.pinned, true);
    assert.ok(note.createdAt);
    assert.equal(note.updatedAt, null);
    assert.equal(f.el.newNoteAuthor.value, "");
    assert.equal(f.el.newNoteText.value, "");
    assert.equal(f.el.newNoteAuthorError.hidden, true);
  }
  assert.equal(saves(), 2);
});

test("normalization preserves chosen authors without relabeling old notes from their text", () => {
  const { f } = fixture();
  for (const author of ["mayssa", "teresa"]) {
    const note = f.normalizeClientNote({ id: "n", author, userId: "m", createdAt: "2026-12-10T18:00:00Z", pinned: true, text: "Original" });
    assert.equal(note.author, author);
    assert.equal(note.userId, "m");
    assert.equal(note.pinned, true);
  }
  const old = { id: "legacy", userId: "m", text: "Anotação feita por Teresa: texto antigo" };
  const normalized = f.normalizeClientNote(old);
  assert.equal(f.clientNoteAuthorName(normalized), "Mayssa");
  assert.equal(Object.hasOwn(normalized, "author"), false);
  assert.equal(f.clientNoteAuthorName({ userId: "c" }), "Camilli");
  assert.deepEqual(old, { id: "legacy", userId: "m", text: "Anotação feita por Teresa: texto antigo" });
});

test("normal and pinned notes display only Teresa's name and retain the real recorder", () => {
  const { f } = fixture();
  const note = { id: "n", author: "teresa", userId: "m", text: "Cobrança registrada", createdAt: "2026-12-10T18:00:00Z", updatedAt: null };
  for (const render of [f.renderHistoryNoteCard, f.renderPinnedNoteCard]) {
    const output = render(note);
    assert.match(output, /Teresa/);
    assert.doesNotMatch(output, /agente de IA/i);
    assert.match(output, /Registrada por Mayssa/);
    assert.match(output, /Cobrança registrada/);
  }
  assert.match(f.renderHistoryNoteCard(note), /class="client-note-avatar"[^>]*>T<\/span>/);
  assert.match(f.renderHistoryNoteCard({ ...note, author: "mayssa" }), />Mayssa<\/strong>/);
  assert.doesNotMatch(f.renderHistoryNoteCard({ ...note, author: "mayssa" }), /Agente de IA/);
});

test("search filters by the chosen author, including pinned notes, without changing stored notes", () => {
  const { f } = fixture();
  f.activeClient.notes = [
    { id: "m", userId: "m", author: "mayssa", text: "Documento enviado", createdAt: "2026-12-10T18:00:00Z" },
    { id: "t", userId: "m", author: "teresa", text: "Conferência registrada", createdAt: "2026-12-10T18:01:00Z" },
    { id: "p", userId: "m", author: "teresa", pinned: true, text: "Aviso fixado", createdAt: "2026-12-10T18:02:00Z" },
  ];
  const before = structuredClone(f.activeClient.notes);
  f.activeClientNoteSearch = "Teresa";
  f.renderNotes();
  assert.equal(f.el.notesHistoryCount.textContent, "2");
  assert.doesNotMatch(f.el.notesList.innerHTML, /Documento enviado/);
  assert.match(f.el.notesList.innerHTML, /Conferência registrada/);
  assert.match(f.el.pinnedNotesList.innerHTML, /Aviso fixado/);
  f.activeClientNoteSearch = "Mayssa";
  f.renderNotes();
  assert.equal(f.el.notesHistoryCount.textContent, "1");
  assert.match(f.el.notesList.innerHTML, /Documento enviado/);
  assert.equal(f.el.pinnedNotesList.innerHTML, "");
  assert.deepEqual(f.activeClient.notes, before);
});

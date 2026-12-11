import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../redesign.css", import.meta.url), "utf8");
const between = (first, last) => app.slice(app.indexOf(`function ${first}(`), app.indexOf(`function ${last}(`));

function fixture(value = "", writeText) {
  const input = { value, selectionStart: value.length, setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end; } };
  const button = { dataset: {}, setAttribute(name, text) { this[name] = text; } };
  const status = { textContent: "" }, copied = [], prompts = [];
  const client = { cno: "previous saved value", updatedAt: "2026-12-09T15:00:00Z" };
  const f = vm.createContext({
    activeClient: client,
    el: { clientDialog: { querySelector: () => input }, copyClientCnoButton: button, clientCnoCopyStatus: status },
    navigator: { clipboard: { writeText: writeText || (async (text) => copied.push(text)) } },
    prompt: (...args) => prompts.push(args),
  });
  vm.runInContext([
    between("onlyDigits", "normalizeClientSelectValues"),
    between("formatFieldValue", "documentTypeForClient"),
    between("formatCnoNumber", "formatPhoneNumber"),
    between("renderClientDocumentCopy", "syncReferralCommissionFields"),
  ].join("\n"), f);
  return { f, input, button, status, copied, prompts, client };
}

test("CNO shares a responsive row with the title and has an accessible non-submitting copy button", () => {
  assert.match(html, /client-work-identification[\s\S]*data-field="workTitle"[\s\S]*data-field="cno"/);
  assert.match(html, /<label[^>]*for="clientCno">CNO<\/label>/);
  assert.match(html, /id="clientCno"[^>]*type="text"[^>]*inputmode="numeric"[^>]*maxlength="15"/);
  assert.match(html, /id="copyClientCnoButton"[^>]*type="button"[^>]*title="Copiar CNO sem pontuação"[^>]*aria-label="[^"]+"[^>]*disabled/);
  assert.match(html, /id="clientCnoCopyStatus"[^>]*role="status"/);
  assert.match(app, /el\.copyClientCnoButton\.addEventListener\("click", copyClientCno\)/);
  assert.match(app, /if \(field === "cno"\) renderClientCnoCopy\(\)/);
  assert.match(app, /fillClientFields\(\);\s*renderClientDocumentCopy\(\);\s*renderClientCnoCopy\(\)/);
  assert.match(css, /\.client-details-row\.client-work-identification\s*\{[^}]*repeat\(auto-fit, minmax\(min\(100%, 220px\), 1fr\)\)/);
  assert.match(css, /\.client-cno-control\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) 40px/);
});

test("CNO receives its progressive 12-digit mask without dropping leading zeroes or adding digits", () => {
  const { f } = fixture();
  const digits = "900012345678";
  const masks = ["", "9", "90", "90.0", "90.00", "90.001", "90.001.2", "90.001.23", "90.001.234", "90.001.2345", "90.001.23456", "90.001.23456/7", "90.001.23456/78"];
  masks.forEach((mask, length) => {
    assert.equal(f.formatCnoNumber(digits.slice(0, length)), mask);
    assert.equal(f.formatFieldValue("cno", digits.slice(0, length)), mask);
    assert.equal(f.formatCnoNumber(mask), mask);
  });
  for (const [value, expected] of [["001234567890", "00.123.45678/90"], ["00.123.45678/90", "00.123.45678/90"], ["900012345678999", "90.001.23456/78"], ["CNO: 90.001.23456/78", "90.001.23456/78"], ["letters.../", ""], [null, ""]]) {
    assert.equal(f.formatCnoNumber(value), expected);
  }
});

test("masking preserves the digit position when typing, deleting separators or editing in the middle", () => {
  const { f, input } = fixture();
  for (const [value, caret, expected, position] of [["900012345678", 12, "90.001.23456/78", 15], ["90.001.93456/78", 8, "90.001.93456/78", 8], ["90.00123456/78", 6, "90.001.23456/78", 6], ["90.00.23456/78", 5, "90.002.34567/8", 5], ["", 0, "", 0]]) {
    input.value = value; input.selectionStart = caret;
    assert.equal(f.formatClientCnoInput(input), expected);
    assert.equal(input.value, expected);
    assert.equal(input.selectionStart, position);
    assert.equal(input.selectionEnd, position);
  }
});

test("copying CNO uses only the currently displayed digits and never saves or changes the card", async () => {
  const { f, input, button, status, copied, client } = fixture("00.123.45678/90");
  const before = JSON.stringify(client);
  f.renderClientCnoCopy();
  assert.equal(button.disabled, false);
  await f.copyClientCno();
  assert.deepEqual(copied, ["001234567890"]);
  assert.equal(JSON.stringify(client), before);
  assert.equal(input.value, "00.123.45678/90");
  assert.equal(button.dataset.copied, "true");
  assert.equal(status.textContent, "CNO copiado sem pontuação");
  input.value = "90.001.23456/78";
  f.renderClientCnoCopy();
  assert.equal(button.dataset.copied, "false");
  assert.equal(status.textContent, "");
});

test("empty CNO cannot overwrite the clipboard; copy failures offer plain digits without false success", async () => {
  for (const value of ["", ".../"]) {
    const { f, button, copied, status } = fixture(value);
    f.renderClientCnoCopy(true);
    assert.equal(button.disabled, true);
    assert.equal(button.dataset.copied, "false");
    assert.equal(status.textContent, "");
    await f.copyClientCno();
    assert.deepEqual(copied, []);
  }
  for (const unavailable of [false, true]) {
    const { f, button, prompts, status } = fixture("00.123.45678/90", async () => { throw new Error("NotAllowedError"); });
    if (unavailable) f.navigator.clipboard = undefined;
    f.renderClientCnoCopy();
    await f.copyClientCno();
    assert.deepEqual(prompts, [["Copie o CNO sem pontuação:", "001234567890"]]);
    assert.equal(button.dataset.copied, "false");
    assert.equal(status.textContent, "");
  }
});

test("a delayed CNO copy cannot confirm success on another card or after a field change", async () => {
  for (const anotherCard of [false, true]) {
    let finish;
    const { f, input, button, status } = fixture("00.123.45678/90", () => new Promise((resolve) => { finish = resolve; }));
    f.renderClientCnoCopy();
    const saving = f.copyClientCno();
    if (anotherCard) f.activeClient = { cno: input.value };
    else input.value = "90.001.23456/78";
    finish(); await saving;
    assert.equal(button.dataset.copied, "false");
    assert.equal(status.textContent, "");
  }
});

test("CNO stays with each work during legacy normalization and splitting without altering dates", () => {
  const { f } = fixture();
  Object.assign(f, {
    id: () => "new-id", cloneData: structuredClone, localizeLabel: (value) => value,
    formatPhoneNumber: (value) => value, formatAreaValue: (value) => value, normalizeClientSelectValues() {},
    normalizeMonthRow: (value) => value, normalizeWorkerMessages: () => [],
  });
  vm.runInContext(app.slice(app.indexOf("const workFields = ["), app.indexOf("const fixedUserIds =")) + between("normalizeClientWorks", "normalizeUsersForMigration"), f);
  const client = { id: "c", cno: "001234567890", workTitle: "Principal", updatedAt: "2026-12-09T15:00:00Z" };
  assert.equal(f.splitClientWorksIntoCards(client)[0].cno, "00.123.45678/90");
  assert.equal(client.cno, "001234567890");
  const works = { ...client, works: [{ id: "a", title: "Obra A", cno: "001234567890" }, { id: "b", title: "Obra B", cno: "900012345678" }] };
  const cards = f.splitClientWorksIntoCards(works);
  assert.deepEqual(Array.from(cards, (card) => card.cno), ["00.123.45678/90", "90.001.23456/78"]);
  assert.ok(cards.every((card) => card.updatedAt === client.updatedAt));
});

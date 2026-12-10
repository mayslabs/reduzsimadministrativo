import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const between = (first, last) => app.slice(app.indexOf(`function ${first}(`), app.indexOf(`function ${last}(`));

function fixture() {
  const f = vm.createContext({
    month: "2026-12", localizeLabel: String, currentMonthKey: () => f.month,
    isCompletedTaskStatus: (status) => ["Concluída", "Concluído"].includes(status),
    activeClientQuickFilter: "tasks", activeClientSortKey: "tasks", activeClientSortDirection: "desc",
    el: { metricsGrid: {} }, state: { clients: [] },
    isClientFinished: (client) => Boolean(client.finished), getClientStatuses: () => [],
    escapeHtml: String, escapeAttr: String, destinationLabel: () => "Residencial", compactClientDisplayName: String,
    ownerSummary: (ids) => ids.length ? "Mayssa" : "", clientCreatedDate: () => "10/11/2026", compactClientArea: () => "100 m²",
    compactStatusChips: () => "", formatClientListDate: () => "10/11/2026", clientUpdatedTime: () => 0,
  });
  vm.runInContext([
    between("clientOpenTasks", "renderCompactClients"),
    between("clientMatchesQuickFilter", "clientCreatedTime"),
    between("renderMetrics", "renderAttentionPanel"),
    between("renderCompactClientRow", "compactStatusChips"),
  ].join("\n"), f);
  return f;
}

test("client task badges include only open tasks due in the current month, not the competence or creation date", () => {
  const f = fixture();
  const client = { id: "c1", clientName: "Cliente fictício", tasks: [
    { id: "current", status: "Pendente", dueDate: "2026-12-10", createdAt: "2026-11-01", ownerId: "mayssa", monthlyRoutine: { competence: "2026-11" } },
    { id: "current-last", status: "Em andamento", dueDate: "2026-12-31", ownerId: "mayssa" },
    { id: "previous", status: "Pendente", dueDate: "2026-11-30" },
    { id: "next", status: "Pendente", dueDate: "2027-01-01" },
    { id: "other-year", status: "Pendente", dueDate: "2025-12-10" },
    { id: "done-f", status: "Concluída", dueDate: "2026-12-10" },
    { id: "done-m", status: "Concluído", dueDate: "2026-12-10" },
    { id: "completed", status: "Pendente", dueDate: "2026-12-10", completedAt: "2026-12-09T12:00:00Z" },
    { id: "missing", status: "Pendente" },
  ] };
  const before = structuredClone(client);
  assert.deepEqual(Array.from(f.clientCurrentMonthOpenTasks(client), (task) => task.id), ["current", "current-last"]);
  assert.equal(f.clientCurrentMonthOpenTasks({}).length, 0);
  assert.match(f.renderCompactClientRow(client, 1), /title="2 tarefa\(s\) aberta\(s\) neste mês"><strong>2<\/strong><small>Mayssa<\/small>/);
  assert.equal(f.clientCurrentMonthOpenTasks(client, "2027-01")[0].id, "next");
  f.month = "2027-01";
  assert.equal(f.clientCurrentMonthOpenTasks(client)[0].id, "next");
  assert.deepEqual(client, before);
});

test("client counters, quick filters, sorting and row badges use the same monthly task set", () => {
  const f = fixture();
  const clients = [
    { id: "old", clientName: "Antes", tasks: Array.from({ length: 7 }, (_, i) => ({ id: `old-${i}`, dueDate: "2026-11-10", status: "Pendente" })) },
    { id: "current", clientName: "Atual", tasks: [{ id: "dec", dueDate: "2026-12-01", status: "Pendente" }, { id: "dec-late", dueDate: "2026-12-09", status: "Pendente" }] },
    { id: "future", clientName: "Depois", tasks: [{ id: "jan", dueDate: "2027-01-01", status: "Pendente" }] },
    { id: "done", clientName: "Concluído", tasks: [{ id: "complete", dueDate: "2026-12-10", status: "Concluída" }] },
    { id: "finished", clientName: "Finalizado", finished: true, tasks: [{ id: "finished-task", dueDate: "2026-12-10", status: "Pendente" }] },
  ];
  f.state.clients = clients;
  f.renderMetrics();
  assert.match(f.el.metricsGrid.innerHTML, /<span>Com tarefa<\/span>\s*<strong>2<\/strong>\s*<small>tarefas abertas neste mês<\/small>/);
  assert.equal(f.clientMatchesQuickFilter(clients[0]), false);
  assert.equal(f.clientMatchesQuickFilter(clients[1]), true);
  assert.equal(f.clientMatchesQuickFilter(clients[2]), false);
  assert.equal(f.clientMatchesQuickFilter(clients[3]), false);
  assert.equal(f.clientMatchesQuickFilter(clients[4]), false);
  assert.match(f.renderCompactClientRow(clients[0], 1), /aria-label="Sem tarefas abertas neste mês">—/);
  assert.match(f.renderCompactClientRow(clients[1], 2), /<strong>2<\/strong><small>Mayssa<\/small>/);
  assert.equal(f.sortClients(clients.slice(0, 4))[0].id, "current");
  f.activeClientSortDirection = "asc";
  assert.equal(f.sortClients(clients.slice(0, 4)).at(-1).id, "current");
  f.month = "2027-01";
  f.renderMetrics();
  assert.match(f.el.metricsGrid.innerHTML, /<span>Com tarefa<\/span>\s*<strong>1<\/strong>/);
  assert.equal(f.clientMatchesQuickFilter(clients[1]), false);
  assert.equal(f.clientMatchesQuickFilter(clients[2]), true);
});

test("monthly client counters do not change the full task collections used by cards and overdue tracking", () => {
  const f = fixture();
  const client = { tasks: [{ id: "nov", dueDate: "2026-11-01", status: "Pendente" }, { id: "dec", dueDate: "2026-12-10", status: "Pendente" }, { id: "jan", dueDate: "2027-01-10", status: "Pendente" }] };
  assert.equal(f.clientCurrentMonthOpenTasks(client).length, 1);
  assert.equal(f.clientOpenTasks(client).length, 3);
  assert.equal(client.tasks.length, 3);
  assert.match(between("renderClientSummaryPending", "renderDestinationOptions"), /const tasks = clientOpenTasks\(activeClient\)/);
  assert.match(between("taskCenterItems", "taskItemSorter"), /\(client\.tasks \|\| \[\]\)/);
});

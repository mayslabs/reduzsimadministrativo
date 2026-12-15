(() => {
  const clone = (value) => JSON.parse(JSON.stringify(value));
  let state = globalThis.ReduzSimDemoData.createState();
  let sequence = 0;
  const user = clone(state.users.find((item) => item.role === "admin"));
  const payload = () => ({ ok: true, state: clone(state), currentUser: clone(user), lastSeq: sequence, versions: {} });
  class SyncConflictError extends Error {}

  // This adapter is deliberately memory-only: it has no server or browser-storage access.
  globalThis.ReduzSimCloud = Object.freeze({
    SyncConflictError,
    load: async ({ onlyIfChanged = false } = {}) => onlyIfChanged ? null : payload(),
    save: async (nextState) => {
      state = clone(nextState);
      sequence++;
      return payload();
    },
    logout: async () => {},
    markActivitiesRead: async (ids) => {
      state.activities.forEach((item) => {
        if (ids.includes(item.id)) item.readBy = [...new Set([...(item.readBy || []), user.id])];
      });
      return { ok: true };
    },
    markAllActivitiesRead: async () => {
      state.activities.forEach((item) => { item.readBy = [...new Set([...(item.readBy || []), user.id])]; });
      return { ok: true };
    },
    getCurrentUser: () => clone(user),
    getLastSeq: () => sequence,
  });
  globalThis.ReduzSimDemo = Object.freeze({ active: true, reset: () => window.location.reload() });
  document.getElementById("resetDemoButton").addEventListener("click", () => globalThis.ReduzSimDemo.reset());
})();

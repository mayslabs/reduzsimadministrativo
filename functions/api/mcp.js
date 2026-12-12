import { jsonResponse } from "../lib/http.js";
import { authenticateMcp, dispatchMcp } from "../lib/gestao-mcp.js";

const VERSIONS = new Set(["2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25"]);
const MAX_BODY = 32_768;

export async function onRequest({ request, env }) {
  if (!env.GESTAO_MCP_TOKEN_HASH || !env.GESTAO_MCP_USER || !env.GESTAO_MCP_TOKEN_EXPIRES_AT) {
    return jsonResponse({ error: "Integração desativada." }, 404);
  }
  const origin = request.headers.get("Origin");
  if (origin !== null && origin !== new URL(request.url).origin) return jsonResponse({ error: "Origem inválida." }, 403);
  let user;
  try { user = await authenticateMcp(request, env); }
  catch { return jsonResponse({ error: "Não foi possível verificar o acesso." }, 503); }
  if (!user) return jsonResponse({ error: "Acesso não autorizado." }, 401, { "WWW-Authenticate": "Bearer" });
  if (request.method !== "POST") return jsonResponse({ error: "Use POST." }, 405, { Allow: "POST" });
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("Content-Type") || "")) {
    return jsonResponse({ error: "Envie JSON." }, 415);
  }

  let rpc;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error();
    let bytes = 0;
    let body = "";
    const decoder = new TextDecoder("utf-8", { fatal: true });
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY) {
        await reader.cancel();
        return jsonResponse({ error: "Requisição muito grande." }, 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    rpc = JSON.parse(body + decoder.decode());
  } catch {
    return jsonResponse({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON inválido." } }, 400);
  }
  if (!rpc || Array.isArray(rpc) || rpc.jsonrpc !== "2.0" || typeof rpc.method !== "string") {
    return jsonResponse({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Requisição inválida." } }, 400);
  }
  if (!Object.hasOwn(rpc, "id")) return new Response(null, { status: 202 });
  if (typeof rpc.id !== "string" && !Number.isSafeInteger(rpc.id)) {
    return jsonResponse({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Identificador inválido." } }, 400);
  }

  const returnRpc = (data) => jsonResponse({ jsonrpc: "2.0", id: rpc.id, ...data });
  try {
    if (rpc.method === "initialize") return returnRpc({ result: {
      protocolVersion: VERSIONS.has(rpc.params?.protocolVersion) ? rpc.params.protocolVersion : "2025-11-25",
      capabilities: { tools: {} },
      serverInfo: { name: "reduzsim-gestao", version: "0.1.0" },
      instructions: "Consulta e edição de cards da Gestão. Uma competência sem registro não significa etapa pendente. Alterar o controle não transmite eventos oficiais nem comprova pagamento. Observe o histórico e confirme os dados antes de gravar.",
    } });
    if (rpc.method === "ping") return returnRpc({ result: {} });
    if (rpc.method === "tools/list" || rpc.method === "tools/call") {
      return returnRpc({ result: await dispatchMcp(env.DB, user, rpc.method, rpc.params) });
    }
    return returnRpc({ error: { code: -32601, message: "Método não disponível." } });
  } catch {
    return returnRpc({ error: { code: -32603, message: "Não foi possível concluir a operação." } });
  }
}
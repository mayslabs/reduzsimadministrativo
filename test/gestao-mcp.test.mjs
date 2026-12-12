import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { onRequest } from "../functions/api/mcp.js";
import { onRequest as middleware } from "../functions/_middleware.js";

function fixture() {
 const sql=new DatabaseSync(":memory:");
 sql.exec(readFileSync(new URL("../migrations/0001_crm.sql",import.meta.url),"utf8"));
 sql.exec("UPDATE app_users SET firebase_uid='test-fixture' WHERE id='user-mayssa'");
 const now="2026-12-12T12:00:00Z";
 const insert=(table,id,payload,scope="team")=>sql.prepare("INSERT INTO "+table+"(id,payload,scope,version,created_at,created_by,updated_at,updated_by) VALUES (?,?,?,1,?,?,?,?)").run(id,JSON.stringify(payload),scope,now,"user-mayssa",now,"user-mayssa");
 insert("statuses","s1",{id:"s1",name:"eSocial em andamento"});
 insert("clients","c1",{id:"c1",clientName:"Cliente fictício",workTitle:"Teste",cno:"90.000.00001/00",statusIds:["s1"],monthly:[{id:"m1",month:"2026-11",receiptSent:true}],cpf:"dado-que-nao-deve-sair",notes:[],tasks:[],history:[]});
 insert("clients","c2",{id:"c2",clientName:"Outra obra",statusIds:[],monthly:[],notes:[],tasks:[],history:[]});
 const token="x".repeat(43);
 const DB={
  prepare(statement) {
   return {bind(...args){return {
    first:async()=>sql.prepare(statement).get(...args),
    all:async()=>({results:sql.prepare(statement).all(...args)}),
    run:()=>({meta:sql.prepare(statement).run(...args)})
   }}};
  },
  async batch(list){
   sql.exec("BEGIN");
   try{const result=list.map(s=>s.run());sql.exec("COMMIT");return result;}catch(err){sql.exec("ROLLBACK");throw err;}
  }
 };
 const env={DB,GESTAO_MCP_TOKEN_HASH:createHash("sha256").update(token).digest("hex"),GESTAO_MCP_USER:"user-mayssa",GESTAO_MCP_TOKEN_EXPIRES_AT:new Date(Date.now()+86400000).toISOString(),GESTAO_MCP_WRITE:"true"};
 const request=(body,edit={})=>new Request("https://crm.example/api/mcp",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token,...edit},body:JSON.stringify(body)});
 const rpc=(method,params)=>({jsonrpc:"2.0",id:1,method,params});
 const run=(method,params,headers)=>middleware({request:request(rpc(method,params),headers),env,data:{},next(){return onRequest({request:request(rpc(method,params),headers),env});}});
 const call=async(name,args)=>{const r=await run("tools/call",{name,arguments:args});const v=(await r.json()).result;return {error:v.isError||false,data:JSON.parse(v.content[0].text)};};
 return {sql,env,run,call};
}
test("exige segredo certo, origem permitida, credencial não expirada e conta ativa",async()=>{
 const {sql,env,run}=fixture();
 assert.equal((await run("tools/list",null,{Authorization:"Bearer "+"y".repeat(43)})).status,401);
 assert.equal((await run("tools/list",null,{Origin:"https://example.net"})).status,403);
 const expiry=env.GESTAO_MCP_TOKEN_EXPIRES_AT;
 env.GESTAO_MCP_TOKEN_EXPIRES_AT=new Date(Date.now()-1000).toISOString();
 assert.equal((await run("tools/list")).status,401);
 env.GESTAO_MCP_TOKEN_EXPIRES_AT=expiry;
 sql.exec("UPDATE app_users SET enabled=0 WHERE id='user-mayssa'");
 assert.equal((await run("tools/list")).status,401);
 env.GESTAO_MCP_TOKEN_HASH="";
 assert.equal((await run("tools/list")).status,404);
});
test("negocia versão MCP e desabilita todas as gravações sem permissão",async()=>{
 const {env,run,call}=fixture();
 const init=await (await run("initialize",{protocolVersion:"2025-11-25"})).json();
 assert.equal(init.result.protocolVersion,"2025-11-25");
 env.GESTAO_MCP_WRITE="false";
 const catalog=await (await run("tools/list")).json();
 assert.equal(catalog.result.tools.length,3);
 assert.ok((await call("registrar_anotacao",{clientId:"c1",version:1,texto:"Teste"})).error);
});
test("lista por status e distingue competência sem registro; não retorna CPF",async()=>{
 const {call}=fixture();
 const first=await call("listar_obras",{statusId:"s1",competencia:"2026-11"});
 assert.equal(first.data.obras.length,1);
 assert.equal(first.data.obras[0].controleMensal[0].receiptSent,true);
 assert.equal((await call("listar_obras",{buscar:"900000000100"})).data.obras.length,1);
 const missing=await call("listar_obras",{statusId:"s1",competencia:"2026-12"});
 assert.equal(missing.data.obras[0].competenciaSemRegistro,true);
 assert.ok(!JSON.stringify((await call("consultar_card",{clientId:"c1"})).data).includes("dado-que-nao-deve-sair"));
});
test("grava nota, etapas, status e tarefas existentes com registro de auditoria e versão",async()=>{
 const {sql,call}=fixture();
 const base=version=>({clientId:"c1",version});
 assert.equal((await call("registrar_anotacao",{...base(1),texto:"Confirmei o recebimento."})).data.versao,2);
 assert.ok((await call("registrar_anotacao",{...base(1),texto:"Duplicação"})).error);
 assert.ok((await call("marcar_etapa_mensal",{...base(2),competencia:"2026-12",etapa:"guidePaid",concluida:true})).error);
 assert.equal((await call("marcar_etapa_mensal",{...base(2),competencia:"2026-11",etapa:"receiptSigned",concluida:true})).data.versao,3);
 assert.equal((await call("alterar_status_card",{...base(3),statusId:"s1",ativo:false})).data.versao,4);
 assert.equal((await call("editar_card",{...base(4),campos:{cno:"90.012.34567/89"}})).data.versao,5);
 assert.equal((await call("criar_tarefa_card",{...base(5),titulo:"Conferir",prazo:"2026-12-13"})).data.versao,6);
 const mid=(await call("consultar_card",{clientId:"c1"})).data;
 assert.equal(mid.anotacoes[0].author,"teresa");
 assert.equal(mid.anotacoes[0].text,"Confirmei o recebimento.");
 assert.equal(mid.controleMensal[0].receiptSigned,true);
 assert.equal(mid.cno,"90.012.34567/89");
 assert.equal((await call("editar_tarefa_card",{...base(6),tarefaId:mid.tarefas[0].id,status:"Concluída"})).data.versao,7);
 assert.equal(sql.prepare("SELECT count(*) AS count FROM sync_log WHERE record_id='c1'").get().count,6);
 assert.ok((await call("editar_card",{...base(7),campos:{cpf:"111"}})).error);
});
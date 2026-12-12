const e = new TextEncoder();
const monthPattern = /^(?!0000)\d{4}-(0[1-9]|1[0-2])$/;
const idPattern = /^[A-Za-z0-9_-]{1,128}$/;
const steps = ["receiptSent", "receiptSigned", "remunerationSent", "guideIssued", "guideSent", "guidePaid"];
const taskStatuses = ["Pendente", "Em andamento", "Concluída"];
const patchFields = ["clientName", "fullName", "workTitle", "workResponsible", "cno", "startDate", "endDate"];
const statusesByRole = async (db, user) => (await db.prepare(
  "SELECT id, json_extract(payload,'$.name') AS name FROM statuses WHERE deleted_at IS NULL AND (scope='team' OR ?='admin') ORDER BY name"
).bind(user.role).all()).results || [];
const idSchema = { type: "string", minLength: 1, maxLength: 128 };
const stringSchema = { type: "string" };
const monthSchema = { type: "string", pattern: "^\\d{4}-(0[1-9]|1[0-2])$" };
const versionSchema = { type: "integer", minimum: 1 };
const obj = (properties, required = Object.keys(properties)) => ({type:"object", properties, required, additionalProperties:false});
const base = {clientId:idSchema, version:versionSchema};
function tool(name, description, inputSchema, readOnlyHint, permission = name) {
  return {name, description, inputSchema, permission, annotations:{readOnlyHint,destructiveHint:!readOnlyHint,idempotentHint:readOnlyHint,openWorldHint:false}};
}
const tools = [
  tool("listar_obras", "Lista cards com paginação e filtros de nome/CNO, status e competência.", obj({
    buscar:stringSchema, statusId:idSchema, competencia:monthSchema, offset:{type:"integer",minimum:0,maximum:5000},
  },[]), true, "read"),
  tool("listar_status", "Lista os IDs dos status cadastrados na Gestão.", obj({}), true, "read"),
  tool("consultar_card", "Mostra obra, status, competências, anotações e tarefas de um card. Retorna sua versão para edições seguras.", obj({clientId:idSchema}), true, "read"),
  tool("editar_card", "Atualiza campos permitidos de um único card existente.", obj({...base, campos:obj(Object.fromEntries(patchFields.map(k=>[k,stringSchema])),[])}), false, "write"),
  tool("registrar_anotacao", "Adiciona anotação com assinatura visual Teresa. Não inclua data, hora ou autoria no texto.", obj({...base, texto:{type:"string",maxLength:4000}}), false, "write"),
  tool("alterar_status_card", "Adiciona ou remove um status já cadastrado em um card.", obj({...base,statusId:idSchema,ativo:{type:"boolean"}}), false, "write"),
  tool("marcar_etapa_mensal", "Marca ou desmarca um item em uma competência existente. Não envia eSocial nem confirma pagamento sozinho.", obj({...base,competencia:monthSchema,etapa:{type:"string",enum:steps},concluida:{type:"boolean"}}), false, "write"),
  tool("criar_tarefa_card", "Cria uma tarefa interna não recorrente em um card.", obj({...base,titulo:{type:"string",maxLength:200},prazo:stringSchema}), false, "write"),
  tool("editar_tarefa_card", "Atualiza título, prazo ou status de uma tarefa interna existente, sem regerar recorrências.", obj({...base,tarefaId:idSchema,titulo:{type:"string",maxLength:200},prazo:stringSchema,status:{type:"string",enum:taskStatuses}},["clientId","version","tarefaId"]), false, "write"),
];

export async function authenticateMcp(request, env) {
  const token = /^Bearer ([A-Za-z0-9_-]{43,128})$/i.exec(request.headers.get("Authorization") || "")?.[1];
  const expected = String(env.GESTAO_MCP_TOKEN_HASH || "");
  const expires = Date.parse(env.GESTAO_MCP_TOKEN_EXPIRES_AT || "");
  const now = Date.now();
  if (!token || !/^[0-9a-f]{64}$/.test(expected) || !Number.isFinite(expires) || expires <= now || expires - now > 31 * 86400000) return null;
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", e.encode(token))), b=>b.toString(16).padStart(2,"0")).join("");
  let mismatch = 0;
  for(let i=0;i<64;i++) mismatch |= digest.charCodeAt(i) ^ expected.charCodeAt(i);
  if (mismatch) return null;
  const user = await env.DB.prepare("SELECT id, role FROM app_users WHERE id=? AND enabled=1 AND firebase_uid IS NOT NULL").bind(env.GESTAO_MCP_USER).first();
  if (!user || !["admin","user"].includes(user.role)) return null;
  return {...user, allowWrite:env.GESTAO_MCP_WRITE === "true"};
}

function response(data,isError=false) {
  return {content:[{type:"text",text:JSON.stringify(data)}], ...(isError?{isError:true}:{})};
}
class OperationError extends Error {}
const reject = text => { throw new OperationError(text); };
const array = v => Array.isArray(v) ? v : [];
const record = v => v && typeof v === "object" && !Array.isArray(v);
function validate(args,schema) {
  if(!record(args) || Object.keys(args).some(k=>!Object.hasOwn(schema.properties,k))) reject("Parâmetros inválidos.");
  for(const key of schema.required) if(!Object.hasOwn(args,key)) reject("Campo obrigatório ausente: " + key);
  for(const [key,v] of Object.entries(args)){
    const s=schema.properties[key];
    if(s.type==="object"){ validate(v,s); continue; }
    if(s.type==="string" && (typeof v!=="string" || v.length<(s.minLength??0) || v.length>(s.maxLength??500) || (s.pattern && !(new RegExp(s.pattern)).test(v)))) reject("Campo inválido: "+key);
    if(s.type==="boolean" && typeof v!=="boolean") reject("Campo inválido: "+key);
    if(s.type==="integer" && (!Number.isSafeInteger(v) || v<(s.minimum??0) || v>(s.maximum??Number.MAX_SAFE_INTEGER))) reject("Campo inválido: "+key);
    if(s.enum && !s.enum.includes(v)) reject("Campo inválido: "+key);
  }
}
function summary(data, version, role, competence) {
  const relevant = array(data.monthly).filter(m=>m && (!competence || m.month===competence));
  const progress = relevant.map(m=>({competencia:m.month,...Object.fromEntries(steps.map(k=>[k,Boolean(m[k])]))}));
  return {id:data.id,versao:version,cliente:data.clientName||data.fullName||"",obra:data.workTitle||"",cno:data.cno||"",inicio:data.startDate||"",fim:data.endDate||"",statusIds:array(data.statusIds),controleMensal:progress,
    ...(competence && relevant.length===0?{competenciaSemRegistro:true}:{}),
    tarefasAbertas:array(data.tasks).filter(t=>t && (t.visibility!=="admin"||role==="admin") && t.status!=="Concluída").length};
}
function date(value) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) reject("Use uma data válida no formato AAAA-MM-DD.");
  const dt=new Date(value+"T00:00:00Z");
  if(!Number.isFinite(dt.getTime()) || !value.startsWith(dt.toISOString().slice(0,10)) || value.startsWith("0000")) reject("Data inválida.");
  return value;
}
function note(data, user, text, now) {
  const item={id:crypto.randomUUID(),text,userId:user.id,author:"teresa",createdAt:now,updatedAt:null,pinned:false,pinnedAt:null};
  data.notes=[item,...array(data.notes)];
}
async function readCard(db,user,id) {
  if (!idPattern.test(id)) reject("Identificador inválido.");
  const row=await db.prepare("SELECT id,payload,version,scope FROM clients WHERE id=? AND deleted_at IS NULL AND (scope='team' OR ?='admin')").bind(id,user.role).first();
  if(!row) reject("Card não encontrado.");
  const data=JSON.parse(row.payload);
  if(!record(data) || data.id!==id || (Array.isArray(data.works) && data.works.length>1)) reject("Card legado: confira pelo sistema antes de prosseguir.");
  return {row,data};
}
function normalizeCno(value){
  const digits=value.replace(/\D/g,"");
  if(!/^[\d ./-]+$/.test(value)||digits.length!==12) reject("Informe os 12 números do CNO conforme o documento.");
  return digits.replace(/^(\d{2})(\d{3})(\d{5})(\d{2})$/,"$1.$2.$3/$4");
}
async function change(db,user,name,args) {
  const {row,data}=await readCard(db,user,args.clientId);
  if (Number(row.version)!==args.version) reject("O card mudou. Consulte novamente a versão antes de salvar.");
  if (Array.isArray(data.works) && data.works.length) reject("Card legado com obra vinculada: altere pela interface.");
  const before=JSON.stringify(data);
  const now=new Date().toISOString();
  switch(name){
    case "editar_card":
      for(const [k,v] of Object.entries(args.campos)){
        const text=v.trim();
        if(!text || text.length>200) reject("Valor ausente ou muito longo: "+k);
        data[k]=k==="cno"?normalizeCno(text):k==="startDate"||k==="endDate"?date(text):text;
      }
      if(data.startDate && data.endDate && data.endDate<data.startDate) reject("Término anterior ao início.");
      break;
    case "registrar_anotacao": {
      const text=args.texto.trim();
      if(!text) reject("Anotação vazia.");
      note(data,user,text,now);
      break;
    }
    case "alterar_status_card": {
      const ids=new Set(array(data.statusIds));
      if(!(await statusesByRole(db,user)).some(s=>s.id===args.statusId)) reject("Status não encontrado.");
      args.ativo?ids.add(args.statusId):ids.delete(args.statusId);
      data.statusIds=[...ids];
      break;
    }
    case "marcar_etapa_mensal": {
      if(!monthPattern.test(args.competencia)) reject("Competência inválida.");
      const matches=array(data.monthly).filter(m=>m?.month===args.competencia);
      if(matches.length!==1) reject("Competência ausente ou duplicada; confira no sistema.");
      matches[0][args.etapa]=args.concluida;
      break;
    }
    case "criar_tarefa_card": {
      const titulo=args.titulo.trim();
      if(!titulo) reject("Informe o título.");
      data.tasks=[...array(data.tasks),{id:crypto.randomUUID(),title:titulo,dueDate:date(args.prazo),status:"Pendente",priority:"Normal",visibility:"team",ownerId:user.id,createdBy:user.id,createdAt:now,updatedAt:null,completedAt:null,recorrencia:null,history:[]}];
      break;
    }
    case "editar_tarefa_card": {
      const t=array(data.tasks).find(t=>t?.id===args.tarefaId && (t.visibility!=="admin"||user.role==="admin"));
      if(!t) reject("Tarefa não encontrada.");
      if(t.recorrencia || t.monthlyRoutine) reject("Tarefa recorrente: use a interface para preservar o fluxo.");
      if(Object.hasOwn(args,"titulo")){
        if(!args.titulo.trim()) reject("Título vazio.");
        t.title=args.titulo.trim();
      }
      if(Object.hasOwn(args,"prazo")) t.dueDate=date(args.prazo);
      if(Object.hasOwn(args,"status") && t.status!==args.status){
        t.status=args.status;
        t.completedAt=t.status==="Concluída"?now:null;
      }
      if(JSON.stringify(data)!==before) t.updatedAt=now;
      break;
    }
    default: reject("Operação não disponível.");
  }
  if(JSON.stringify(data)===before) return {alterado:false,id:row.id,versao:args.version};
  const writeId=crypto.randomUUID();
  data.history=[{id:writeId,title:"Alteração via MCP da Gestão",details:[name],userId:user.id,type:"system",createdAt:now,updatedAt:null},...array(data.history)];
  data.updatedAt=now;
  const payload=JSON.stringify(data);
  if(e.encode(payload).byteLength>900000) reject("Card excede o tamanho permitido.");
  const changeSet=await db.batch([
    db.prepare("UPDATE clients SET payload=?,version=version+1,updated_at=?,updated_by=? WHERE id=? AND version=? AND deleted_at IS NULL AND (scope='team' OR ?='admin')").bind(payload,now,user.id,row.id,args.version,user.role),
    db.prepare("INSERT INTO sync_log(record_type,record_id,action,version,scope,changed_at,changed_by) SELECT 'clients',id,'upsert',version,scope,?,? FROM clients WHERE id=? AND version=? AND json_extract(payload,'$.history[0].id')=?").bind(now,user.id,row.id,args.version+1,writeId)
  ]);
  if(Number(changeSet[0]?.meta?.changes)!==1) reject("O card mudou antes da gravação; nenhuma alteração foi aplicada.");
  return {alterado:true,id:row.id,versao:args.version+1};
}
export async function dispatchMcp(db,user,method,params) {
  const visible=tools.filter(t=>t.permission==="read"||user.allowWrite);
  if(method==="tools/list") return {tools:visible.map(({permission,...t})=>t)};
  try{
    const t=visible.find(t=>t.name===params?.name);
    if(!t) reject("Ferramenta indisponível para este acesso.");
    const args=params?.arguments??{};
    validate(args,t.inputSchema);
    if(t.permission==="write") return response(await change(db,user,t.name,args));
    if(t.name==="listar_status") return response(await statusesByRole(db,user));
    if(t.name==="consultar_card"){
      const {data,row}=await readCard(db,user,args.clientId);
      return response({...summary(data,row.version,user.role),anotacoes:array(data.notes).slice(0,15).map(({id,text,author,createdAt})=>({id,text,author,createdAt})),tarefas:array(data.tasks).filter(t=>t&&(t.visibility!=="admin"||user.role==="admin")).slice(0,60).map(({id,title,dueDate,status})=>({id,title,dueDate,status}))});
    }
    const search=(args.buscar||"").trim().slice(0,120); const digits=search.replace(/\D/g,"");
    if(args.statusId&&!idPattern.test(args.statusId)) reject("Status inválido.");
    const cnoSearch=/^[\d ./-]+$/.test(search)&&digits.length>=5?digits:"";
    const result=await db.prepare("SELECT payload,version FROM clients WHERE deleted_at IS NULL AND (scope='team' OR ?='admin') AND (?='' OR instr(lower(COALESCE(json_extract(payload,'$.clientName'),'')),lower(?))>0 OR instr(lower(COALESCE(json_extract(payload,'$.fullName'),'')),lower(?))>0 OR (?<>'' AND instr(replace(replace(replace(COALESCE(json_extract(payload,'$.cno'),''),'.',''),'/',''),' ',''),?)>0)) AND (?='' OR EXISTS (SELECT 1 FROM json_each(COALESCE(json_extract(clients.payload,'$.statusIds'),'[]')) WHERE value=?)) ORDER BY updated_at DESC,id LIMIT 16 OFFSET ?").bind(user.role,search,search,search,cnoSearch,cnoSearch,args.statusId||"",args.statusId||"",args.offset||0).all();
    const rows=result.results||[];
    return response({obras:rows.slice(0,15).map(r=>summary(JSON.parse(r.payload),r.version,user.role,args.competencia)),proximoOffset:rows.length>15?(args.offset||0)+15:null});
  }catch(error){ if(error instanceof OperationError) return response({erro:error.message},true); throw error; }
}
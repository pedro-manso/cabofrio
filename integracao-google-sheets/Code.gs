// Entre Lagos V1.84 — lista de compras enxuta, votos preservados e leitura por módulo; seleção pública de perfil, sem autenticação de acesso. Configure SPREADSHEET_ID e preserve as demais propriedades do script.
const PEOPLE=["Peu","Pedro Picanco","Joao","Marcos","Anna","Luiza","Clara","Gabriel"];
const CATALOG=[{"id":"c1-01","category":"Café da manhã","name":"Pão de forma e pão francês"},{"id":"c1-02","category":"Café da manhã","name":"Pão de queijo congelado"},{"id":"c1-03","category":"Café da manhã","name":"Presunto, queijo e peito de peru"},{"id":"c1-04","category":"Café da manhã","name":"Requeijão e manteiga"},{"id":"c1-05","category":"Café da manhã","name":"Ovos"},{"id":"c1-06","category":"Café da manhã","name":"Café e filtros"},{"id":"c1-07","category":"Café da manhã","name":"Leite"},{"id":"c1-08","category":"Café da manhã","name":"Achocolatado"},{"id":"c1-09","category":"Café da manhã","name":"Iogurte"},{"id":"c1-10","category":"Café da manhã","name":"Granola"},{"id":"c1-11","category":"Café da manhã","name":"Banana, mamão e outras frutas"},{"id":"c1-12","category":"Café da manhã","name":"Suco de frutas"},{"id":"c2-01","category":"Snacks e petiscos","name":"Doritos, Ruffles e outros chips"},{"id":"c2-02","category":"Snacks e petiscos","name":"Amendoim e castanhas"},{"id":"c2-03","category":"Snacks e petiscos","name":"Pipoca de micro-ondas"},{"id":"c2-04","category":"Snacks e petiscos","name":"Biscoitos doces e salgados"},{"id":"c2-05","category":"Snacks e petiscos","name":"Torradas"},{"id":"c2-06","category":"Snacks e petiscos","name":"Patês e antepastos"},{"id":"c2-07","category":"Snacks e petiscos","name":"Salaminho"},{"id":"c2-08","category":"Snacks e petiscos","name":"Queijos para petiscar"},{"id":"c2-09","category":"Snacks e petiscos","name":"Azeitonas"},{"id":"c2-10","category":"Snacks e petiscos","name":"Nachos e molhos"},{"id":"c2-11","category":"Snacks e petiscos","name":"Chocolate e bombons"},{"id":"c2-12","category":"Snacks e petiscos","name":"Uvas e frutas refrescantes"},{"id":"c2-13","category":"Snacks e petiscos","name":"Barras de cereal"},{"id":"c3-01","category":"Refeições rápidas","name":"Arroz"},{"id":"c3-02","category":"Refeições rápidas","name":"Macarrão"},{"id":"c3-03","category":"Refeições rápidas","name":"Molho de tomate"},{"id":"c3-04","category":"Refeições rápidas","name":"Carne moída"},{"id":"c3-05","category":"Refeições rápidas","name":"Filé de frango"},{"id":"c3-06","category":"Refeições rápidas","name":"Hambúrguer congelado"},{"id":"c3-07","category":"Refeições rápidas","name":"Pão de hambúrguer"},{"id":"c3-08","category":"Refeições rápidas","name":"Pizza congelada"},{"id":"c3-09","category":"Refeições rápidas","name":"Lasanha congelada"},{"id":"c3-10","category":"Refeições rápidas","name":"Batata frita congelada"},{"id":"c3-11","category":"Refeições rápidas","name":"Salsicha e pão de cachorro-quente"},{"id":"c3-12","category":"Refeições rápidas","name":"Wraps ou Rap10"},{"id":"c3-13","category":"Refeições rápidas","name":"Alface e tomate"},{"id":"c3-14","category":"Refeições rápidas","name":"Atum em lata"},{"id":"c3-15","category":"Refeições rápidas","name":"Maionese, ketchup e mostarda"},{"id":"c3-16","category":"Refeições rápidas","name":"Azeite, óleo, sal e temperos"},{"id":"c4-01","category":"Churrasco e confraternização","name":"Picanha ou contrafilé"},{"id":"c4-02","category":"Churrasco e confraternização","name":"Linguiça"},{"id":"c4-03","category":"Churrasco e confraternização","name":"Frango temperado"},{"id":"c4-04","category":"Churrasco e confraternização","name":"Pão de alho"},{"id":"c4-05","category":"Churrasco e confraternização","name":"Queijo coalho"},{"id":"c4-06","category":"Churrasco e confraternização","name":"Farofa"},{"id":"c4-07","category":"Churrasco e confraternização","name":"Ingredientes para vinagrete"},{"id":"c4-08","category":"Churrasco e confraternização","name":"Carvão"},{"id":"c4-09","category":"Churrasco e confraternização","name":"Acendedor de churrasqueira"},{"id":"c5-01","category":"Bebidas não alcoólicas","name":"Água mineral"},{"id":"c5-02","category":"Bebidas não alcoólicas","name":"Água com gás"},{"id":"c5-03","category":"Bebidas não alcoólicas","name":"Coca-Cola normal e zero"},{"id":"c5-04","category":"Bebidas não alcoólicas","name":"Guaraná"},{"id":"c5-05","category":"Bebidas não alcoólicas","name":"Suco integral"},{"id":"c5-06","category":"Bebidas não alcoólicas","name":"Água de coco"},{"id":"c5-07","category":"Bebidas não alcoólicas","name":"Chá gelado"},{"id":"c5-08","category":"Bebidas não alcoólicas","name":"Isotônicos"},{"id":"c5-09","category":"Bebidas não alcoólicas","name":"Energéticos em pequena quantidade"},{"id":"c6-01","category":"Bebidas alcoólicas","name":"Espumante para o brinde da virada"},{"id":"c6-02","category":"Bebidas alcoólicas","name":"Cervejas em quantidade moderada"},{"id":"c6-03","category":"Bebidas alcoólicas","name":"Ice"},{"id":"c6-04","category":"Bebidas alcoólicas","name":"Gin tônica pronta em lata"},{"id":"c6-05","category":"Bebidas alcoólicas","name":"Moscow Mule pronto"},{"id":"c6-06","category":"Bebidas alcoólicas","name":"Caipirinha pronta"},{"id":"c6-07","category":"Bebidas alcoólicas","name":"Aperol Spritz pronto"},{"id":"c6-08","category":"Bebidas alcoólicas","name":"Limão"},{"id":"c6-09","category":"Bebidas alcoólicas","name":"Gelo"},{"id":"c7-01","category":"Higiene pessoal","name":"Papel higiênico"},{"id":"c7-02","category":"Higiene pessoal","name":"Sabonete"},{"id":"c7-03","category":"Higiene pessoal","name":"Shampoo e condicionador"},{"id":"c7-04","category":"Higiene pessoal","name":"Pasta de dente"},{"id":"c7-05","category":"Higiene pessoal","name":"Desodorante"},{"id":"c7-06","category":"Higiene pessoal","name":"Protetor solar facial e corporal"},{"id":"c7-07","category":"Higiene pessoal","name":"Repelente"},{"id":"c7-08","category":"Higiene pessoal","name":"Pós-sol"},{"id":"c7-09","category":"Higiene pessoal","name":"Lenços umedecidos"},{"id":"c7-10","category":"Higiene pessoal","name":"Álcool em gel"},{"id":"c7-11","category":"Higiene pessoal","name":"Absorventes"},{"id":"c8-01","category":"Limpeza e manutenção da casa","name":"Detergente"},{"id":"c8-02","category":"Limpeza e manutenção da casa","name":"Esponja de louça"},{"id":"c8-03","category":"Limpeza e manutenção da casa","name":"Papel-toalha"},{"id":"c8-04","category":"Limpeza e manutenção da casa","name":"Sacos de lixo reforçados"},{"id":"c8-05","category":"Limpeza e manutenção da casa","name":"Desinfetante"},{"id":"c8-06","category":"Limpeza e manutenção da casa","name":"Multiuso"},{"id":"c8-07","category":"Limpeza e manutenção da casa","name":"Sabão para roupas"},{"id":"c8-08","category":"Limpeza e manutenção da casa","name":"Panos de limpeza"},{"id":"c8-09","category":"Limpeza e manutenção da casa","name":"Papel-alumínio"},{"id":"c8-10","category":"Limpeza e manutenção da casa","name":"Plástico-filme"},{"id":"c8-11","category":"Limpeza e manutenção da casa","name":"Guardanapos"},{"id":"c8-12","category":"Limpeza e manutenção da casa","name":"Copos reutilizáveis"},{"id":"c8-13","category":"Limpeza e manutenção da casa","name":"Pratos e talheres extras"},{"id":"c9-01","category":"Luau e festa da virada","name":"Cooler ou bolsa térmica"},{"id":"c9-02","category":"Luau e festa da virada","name":"Gelo extra"},{"id":"c9-03","category":"Luau e festa da virada","name":"Cangas e toalhas de praia"},{"id":"c9-04","category":"Luau e festa da virada","name":"Cadeiras de praia"},{"id":"c9-05","category":"Luau e festa da virada","name":"Caixa de som portátil"},{"id":"c9-06","category":"Luau e festa da virada","name":"Power bank"},{"id":"c9-07","category":"Luau e festa da virada","name":"Lanternas recarregáveis"},{"id":"c9-08","category":"Luau e festa da virada","name":"Iluminação LED a bateria"},{"id":"c9-09","category":"Luau e festa da virada","name":"Copos reutilizáveis para a praia"},{"id":"c9-10","category":"Luau e festa da virada","name":"Sacolas para recolher o lixo"},{"id":"c9-11","category":"Luau e festa da virada","name":"Baralho e jogos de cartas"},{"id":"c9-12","category":"Luau e festa da virada","name":"Bolsas impermeáveis para celulares"},{"id":"c9-13","category":"Luau e festa da virada","name":"Abridor de garrafas"},{"id":"c9-14","category":"Luau e festa da virada","name":"Kit básico de primeiros socorros"}];
const HEADERS=['ID','Categoria','Produto',...PEOPLE,'Quero','Não quero','Sem resposta'];
const EXTRA_HEADERS=['ID','Tipo','Produto',...PEOPLE];
const EXTRA_TYPES=['Sugestões','Deixa que eu levo'];
const BASE_BRING=new Set(['c9-14','c9-13','c9-11','c9-08','c9-06','c9-05','c9-04','c9-03']);
// Seleção de compras V1.84. A aba Compras continua íntegra, inclusive itens arquivados.
const PURCHASE_GROUPS={"Café da manhã":["c1-01","c1-05","c1-04","c1-03","c1-06","c1-07","c1-11","c1-12"],"Refeições":["c3-01","c3-02","c3-03","c3-05","c3-16"],"Churrasco":["c4-01","c4-02","c4-04","c4-06","c4-07","c4-08","c4-09"],"Bebidas":["c5-01","c5-03","c6-02","c6-01","c6-09"]};
const ACTIVE_PURCHASE_IDS=new Set(Object.values(PURCHASE_GROUPS).flat());
const BRING_QTY_HEADERS=PEOPLE.map(name=>'Qtd. '+name);
const validBringQty_=v=>Number.isInteger(v)&&v>=1&&v<=999;
const isBringRow_=r=>BASE_BRING.has(r[0])||r[1]==='Deixa que eu levo';
function bringQty_(row,index){return row[3+index]===true?(validBringQty_(row[11+index])?row[11+index]:1):0;}
function quantityColumns_(sheet,offset,create){
  const end=offset+8;
  if(sheet.getMaxColumns()<end){
    if(!create)return false;
    sheet.insertColumnsAfter(sheet.getMaxColumns(),end-sheet.getMaxColumns());
  }
  const range=sheet.getRange(1,offset+1,1,8),header=range.getValues()[0];
  if(JSON.stringify(header)===JSON.stringify(BRING_QTY_HEADERS))return true;
  if(create&&header.every(v=>v==='')){
    range.setValues([BRING_QTY_HEADERS]).setFontWeight('bold').setWrap(true);
    return true;
  }
  if(create)throw Error('Estrutura das quantidades inválida. Avise o organizador.');
  return false;
}
function checklistRows_(sheet,count,offset){
  if(!count)return [];
  const ready=quantityColumns_(sheet,offset,false);
  return sheet.getRange(2,1,count,ready?offset+8:11).getValues().map(row=>row.slice(0,11).concat(ready?row.slice(offset,offset+8):Array(8).fill('')));
}
const LOG_HEADERS=['Data/hora','ID do envio','Participante','Quantidade de itens','Alterações (JSON)'];
const BRIDGE="<!doctype html><html><head><base target=\"_top\"><meta charset=\"utf-8\"></head><body><script>\n(function(){'use strict';const origin='https://pedro-manso.github.io',nonce=NONCE_VALUE;\nfunction send(data){window.top.postMessage(Object.assign({kind:'el-shopping',nonce:nonce},data),origin);}\nwindow.addEventListener('message',function(e){if(e.origin!==origin||e.source!==window.top)return;const d=e.data;if(!d||d.kind!=='el-shopping-request'||d.nonce!==nonce||!['load','save','add','placeSearch','placeSubmit','mapSearch','mapSuggest','mapReview','mapRefresh','expenseAdd','expenseDelete','expenseSettle','expenseMemberAdd','expenseProfiles','expensePaymentDate','pushSubscribe'].includes(d.action))return;const reply=(result)=>send({type:'reply',requestId:d.requestId,result:result});const fail=()=>reply({ok:false,error:'Falha de comunicação com a planilha. Tente novamente.'});const call=google.script.run.withSuccessHandler(reply).withFailureHandler(fail);if(d.action==='load')call.shoppingLoad(d.member,d.code,d.sync||null);else if(d.action==='save')call.shoppingSave(d.member,d.code,d.submissionId,d.changes,d.expectedVotes||null);else if(d.action==='add')call.shoppingAdd(d.member,d.code,d.submissionId,d.itemType,d.name,d.quantity??null);else if(d.action==='placeSearch')call.shoppingPlaceSearch(d.member,d.code,d.query);else if(d.action==='placeSubmit')call.shoppingPlaceSubmit(d.member,d.code,d.submissionId,d.placeId,d.query,d.ticket);else if(d.action==='mapSearch')call.shoppingMapSearch(d.member,d.code,d.query);else if(d.action==='mapSuggest')call.shoppingMapSuggest(d.member,d.code,d.submissionId,d.place);else if(d.action==='mapReview')call.shoppingMapReview(d.member,d.code,d.suggestionId,d.vote,d.submissionId);else if(d.action==='expenseAdd')call.shoppingExpenseAdd(d.member,d.code,d.submissionId,d.expense);else if(d.action==='expenseDelete')call.shoppingExpenseDelete(d.member,d.code,d.submissionId,d.deletion);else if(d.action==='expenseSettle')call.shoppingExpenseSettle(d.member,d.code,d.submissionId,d.payment);else if(d.action==='expenseMemberAdd')call.shoppingExpenseMemberAdd(d.member,d.code,d.submissionId,d.name);else if(d.action==='expenseProfiles')call.shoppingExpenseProfiles(d.code);else if(d.action==='pushSubscribe')call.shoppingPush(d.member,d.subscription);else if(d.action==='expensePaymentDate')call.shoppingExpensePaymentDate(d.member,d.code,d.submissionId,d.change);else call.shoppingMapRefresh(d.member,d.code);});\nsend({type:'ready',pushKey:PUSH_KEY_VALUE});\n})();</script></body></html>";
function doGet(e){const nonce=String(e&&e.parameter&&e.parameter.bridge||'');if(!/^[a-f0-9-]{36}$/i.test(nonce))return HtmlService.createHtmlOutput('Abra a lista de compras pelo Entre Lagos.');return HtmlService.createHtmlOutput(BRIDGE.replace('NONCE_VALUE',JSON.stringify(nonce)).replace('PUSH_KEY_VALUE',JSON.stringify(pushProps_().getProperty('PUSH_PUBLIC')||''))).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL).setTitle('Entre Lagos — conexão de compras');}
// O perfil selecionado identifica o autor; não comprova sua identidade.
function auth_(member,code){const id=groupAccess_(),index=PEOPLE.indexOf(member);if(index<0)throw Error('Participante inválido.');return {id,index};}
function readAuth_(member,code){
  const id=groupAccess_(),index=PEOPLE.indexOf(member);
  if(index>=0)return {id,index,member};
  const roster=readRoster_(id),name=roster.members.find(n=>!PEOPLE.includes(n)&&keyName_(n)===keyName_(member));
  if(!name)throw Error('Participante inválido.');
  return {id,index:-1,member:name};
}
// Replica de leitura descartável e compartilhada. Todas as mutações continuam
// usando a planilha, sob o mesmo lock. Nenhuma informação é publicada no GitHub.
const REPLICA_TTL_=45,REPLICA_CHUNK_=22000;
function replicaKey_(id,scope){return 'el:read:v183:'+id+':'+scope;}
function replicaGet_(id,scope){
  try{
    const cache=CacheService.getScriptCache(),key=replicaKey_(id,scope),head=cache.get(key);
    if(!head)return null;
    if(head.startsWith('j:'))return JSON.parse(head.slice(2));
    const m=JSON.parse(head);
    if(!m.token||!Number.isInteger(m.n)||m.n<1||m.n>100)return null;
    const keys=Array.from({length:m.n},(_,i)=>key+':'+m.token+':'+i),parts=cache.getAll(keys);
    if(keys.some(k=>typeof parts[k]!=='string'))return null;
    return JSON.parse(keys.map(k=>parts[k]).join(''));
  }catch(e){return null;}
}
function replicaPut_(id,scope,data){
  try{
    const json=JSON.stringify(data).replace(/[\uD800-\uDFFF]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')),cache=CacheService.getScriptCache(),key=replicaKey_(id,scope);
    if(json.length<=REPLICA_CHUNK_){cache.put(key,'j:'+json,REPLICA_TTL_);return;}
    // Evita o limite de 100KB por chave inclusive com caracteres multibyte.
    const n=Math.ceil(json.length/REPLICA_CHUNK_);
    if(n>100)return;
    const token=Utilities.getUuid(),parts={};
    for(let i=0;i<n;i++)parts[key+':'+token+':'+i]=json.slice(i*REPLICA_CHUNK_,(i+1)*REPLICA_CHUNK_);
    cache.putAll(parts,REPLICA_TTL_);
    cache.put(key,JSON.stringify({token,n}),REPLICA_TTL_);
  }catch(e){console.warn('Cache de leitura indisponível: '+scope);}
}
function replicaRead_(id,scope,loader){
  const saved=replicaGet_(id,scope);
  if(saved!==null)return saved;
  const data=loader();replicaPut_(id,scope,data);return data;
}
function readRoster_(id){return replicaRead_(id,'profiles',()=>financeRoster_(id));}
function readCoreRows_(id){return replicaRead_(id,'core',()=>sheets_(id).rows);}
function readFinance_(id){return replicaRead_(id,'finance',()=>{const roster=financeRoster_(id);replicaPut_(id,'profiles',roster);return financePayloadFor_(id,roster);});}
function readMap_(id,index,purchaseRows){
  const raw=replicaRead_(id,'map',()=>mapSource_());
  let rows=purchaseRows;
  if(!rows){try{rows=readCoreRows_(id);}catch(e){console.warn('Ranking indisponível.');}}
  return mapFromSource_(index,raw,rows,false);
}
function replicaInvalidate_(id,scopes){
  try{CacheService.getScriptCache().removeAll(scopes.map(s=>replicaKey_(id,s)));}catch(e){console.warn('Cache de leitura indisponível.');}
}
function withReplicaMutation_(scopes,task){
  return withLock_(()=>{
    const id=groupAccess_();
    // Invalidar antes da escrita também cobre uma falha após persistência parcial.
    replicaInvalidate_(id,scopes);
    const result=task();
    if(result&&result.ok&&scopes.includes('finance')&&result.expensesReady){
      const {registeredMember,financeMember,ok,...finance}=result;
      replicaPut_(id,'finance',finance);
      replicaPut_(id,'profiles',{members:finance.expenseMembers,extra:finance.expenseMemberEvents});
    }
    return result;
  });
}
function sheets_(id){const ss=SpreadsheetApp.openById(id),sh=ss.getSheetByName('Compras'),log=ss.getSheetByName('Envios compras');if(!sh||!log||sh.getLastRow()!==CATALOG.length+1||JSON.stringify(sh.getRange(1,1,1,HEADERS.length).getValues()[0])!==JSON.stringify(HEADERS)||JSON.stringify(log.getRange(1,1,1,LOG_HEADERS.length).getValues()[0])!==JSON.stringify(LOG_HEADERS))throw Error('Estrutura da planilha diferente da esperada. Avise o organizador.');const rows=checklistRows_(sh,CATALOG.length,14),lookup=new Map(CATALOG.map(x=>[x.id,x])),map=new Map();rows.forEach((row,i)=>{const x=lookup.get(row[0]);if(!x||map.has(x.id)||row[1]!==x.category||row[2]!==x.name||row.slice(3,11).some(v=>v!==''&&typeof v!=='boolean'))throw Error('Dados da planilha inválidos. Avise o organizador.');map.set(x.id,i);});const extra=ss.getSheetByName('Itens adicionais');if(!extra||JSON.stringify(extra.getRange(1,1,1,EXTRA_HEADERS.length).getValues()[0])!==JSON.stringify(EXTRA_HEADERS)||extra.getLastRow()<2||extra.getLastRow()>201)throw Error('Estrutura da aba Itens adicionais inválida.');const extras=checklistRows_(extra,extra.getLastRow()-1,11);extras.forEach((row,i)=>{if(!/^extra-(?:games|[a-f0-9-]{36})$/.test(row[0])||map.has(row[0])||!EXTRA_TYPES.includes(row[1])||!validName_(row[2])||row.slice(3,11).some(v=>v!==''&&typeof v!=='boolean'))throw Error('Dados da aba Itens adicionais inválidos.');map.set(row[0],rows.length+i);});if(!extras.some(row=>row[0]==='extra-games'&&row[1]==='Deixa que eu levo'&&row[2]==='Jogos de tabuleiro'))throw Error('Dados da aba Itens adicionais inválidos.');return {sh,log,extra,rows:rows.concat(extras),map};}
function cleanName_(name){return typeof name==='string'?name.trim().replace(/\s+/g,' '):'';}
function validName_(name){return typeof name==='string'&&name.length>=2&&name.length<=90&&!/^[=+@-]/.test(name)&&!/[\x00-\x1f\x7f]/.test(name)&&cleanName_(name)===name;}
function keyName_(name){return cleanName_(name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function writeVotes_(s,index,touched){
  const hasBase=touched.some(i=>i<CATALOG.length),hasExtra=touched.some(i=>i>=CATALOG.length);
  const baseQty=touched.some(i=>i<CATALOG.length&&isBringRow_(s.rows[i])),extraQty=touched.some(i=>i>=CATALOG.length&&isBringRow_(s.rows[i]));
  // Check the destination schema before any write; keep the existing boolean vote columns and totals unchanged.
  if(baseQty)quantityColumns_(s.sh,14,true);
  if(extraQty)quantityColumns_(s.extra,11,true);
  if(hasBase)s.sh.getRange(2,4+index,CATALOG.length,1).setValues(s.rows.slice(0,CATALOG.length).map(r=>[r[3+index]]));
  if(hasExtra)s.extra.getRange(2,4+index,s.rows.length-CATALOG.length,1).setValues(s.rows.slice(CATALOG.length).map(r=>[r[3+index]]));
  if(baseQty)s.sh.getRange(2,15+index,CATALOG.length,1).setValues(s.rows.slice(0,CATALOG.length).map(r=>[r[11+index]??'']));
  if(extraQty)s.extra.getRange(2,12+index,s.rows.length-CATALOG.length,1).setValues(s.rows.slice(CATALOG.length).map(r=>[r[11+index]??'']));
  SpreadsheetApp.flush();
}
function previous_(s,submissionId,member,payload){const n=s.log.getLastRow();if(n<=1)return false;const found=s.log.getRange(2,2,n-1,1).createTextFinder(submissionId).matchEntireCell(true).findNext();if(!found)return false;const prev=s.log.getRange(found.getRow(),3,1,3).getValues()[0];if(prev[0]!==member||prev[2]!==payload)throw Error('Este identificador de envio já foi usado.');return true;}
function checklistState_(rows,index){
  const votes={};let contributed=false;
  for(const r of rows){
    const v=r.slice(3,11),own=index<0?null:v[index];
    if(typeof own==='boolean')contributed=true;
    const vote=votes[r[0]]={yes:v.filter(x=>x===true).length,no:v.filter(x=>x===false).length,own:typeof own==='boolean'?own:null};
    if(isBringRow_(r)){
      vote.carriers=PEOPLE.filter((_,i)=>v[i]===true);
      vote.quantities=Object.fromEntries(PEOPLE.flatMap((name,i)=>v[i]===true?[[name,bringQty_(r,i)]]:[]));
    }
  }
  return {ok:true,contributed,votes,extras:rows.slice(CATALOG.length).map(r=>({id:r[0],type:r[1],name:r[2]}))};
}
function state_(rows,index,financeMember,coreOnly=false){
  const id=groupAccess_();replicaPut_(id,'core',rows);
  return {...checklistState_(rows,index),...readMap_(id,index,rows),...(coreOnly?{}:expensesPayload_(index,financeMember))};
}
function withLock_(task){let lock;try{lock=LockService.getScriptLock();lock.waitLock(15000);return task();}catch(e){console.error(String(e));const msg=String(e.message||'');return {ok:false,error:['Voto alterado em outro dispositivo. Atualize e revise suas escolhas.','Integração ainda não configurada pelo organizador.','Código do grupo incorreto.','Participante inválido.','Estrutura da planilha diferente da esperada. Avise o organizador.','Dados da planilha inválidos. Avise o organizador.','Envio inválido.','Este identificador de envio já foi usado.','Estrutura da aba Itens adicionais inválida.','Dados da aba Itens adicionais inválidos.','Estrutura das quantidades inválida. Avise o organizador.','Nome inválido: use de 2 a 90 caracteres.','Este item já está na lista original.','Limite de itens adicionais atingido.','Estrutura da aba Sugestões roteiro inválida.','Pesquisa expirada. Pesquise novamente.','Pesquisa inválida.','Ative o Google Places nas propriedades do Apps Script.','Coordenadas do local indisponíveis. Escolha outro resultado.','Google Places indisponível. Confira a chave, a API e o faturamento.','Estrutura da aba Sugestões mapa inválida.','Dados da sugestão inválidos.','Não é possível avaliar sua própria sugestão.','Sugestão não encontrada.','Limite de sugestões atingido.','Este local está fora da região do mapa.','Pesquisa não configurada.','Pesquisa indisponível.','Apps Script sem autorização para acessar APIs externas. Avise o organizador.','Limite de chamadas externas do Apps Script atingido.','Falha de conexão com o Geoapify. Tente novamente.','Geoapify rejeitou a chave ou suas restrições de acesso (HTTP 401).','Geoapify rejeitou a chave ou suas restrições de acesso (HTTP 403).','Limite de pesquisas do Geoapify atingido (HTTP 429).','Geoapify rejeitou os parâmetros da pesquisa (HTTP 400).','Resposta inválida do Geoapify.','Aguarde alguns segundos antes de pesquisar novamente.','Estrutura da aba Despesas inválida.','Dados da aba Despesas inválidos.','Dados da despesa inválidos.','Limite de despesas atingido.','Estrutura da aba Acertos despesas inválida.','Dados da aba Acertos despesas inválidos.','Dados do acerto inválidos.','Limite de acertos atingido.','Despesa não encontrada.','Somente o pagador pode editar a despesa.','Somente o pagador pode excluir a despesa.','Despesa alterada por outro envio. Atualize e tente novamente.','Valor do acerto excede a dívida disponível.','Estrutura da aba Membros despesas inválida.','Dados da aba Membros despesas inválidos.','Nome de membro inválido.','Já existe um membro com esse nome.','Limite de membros adicionais atingido.','Data financeira inválida.','Estrutura da aba Datas acertos inválida.','Dados da aba Datas acertos inválidos.','Acerto não encontrado.','Somente pagador ou recebedor pode editar o pagamento.','Acerto alterado por outro envio. Atualize e tente novamente.','Limite de alterações de pagamentos atingido.'].includes(msg)||/^Geoapify indisponível \(HTTP [1-5]\d{2}\)\.$/.test(msg)?msg:'Não foi possível confirmar a operação. Tente novamente.'};}finally{if(lock&&lock.hasLock())lock.releaseLock();}}
function syncFingerprint(value){
  const str=JSON.stringify(value);let a=2166136261,b=5381;
  for(let i=0;i<str.length;i++){const k=str.charCodeAt(i);a=Math.imul(a^k,16777619);b=Math.imul(b,33)^k;}
  return (a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
function syncResponse_(data,scope,known){
  const parts={},meta={};
  for(const key of Object.keys(data)){
    const value=data[key];
    if(!Array.isArray(value)&&key!=='votes'){meta[key]=value;continue;}
    const rows=key==='votes'?Object.entries(value):value,old=known&&known[key],changes=[];
    rows.forEach((row,i)=>{if(!Array.isArray(old)||old[i]!==syncFingerprint(row))changes.push([i,row]);});
    parts[key]={size:rows.length,changes};
  }
  return {ok:true,syncVersion:1,scope,parts,meta};
}
function shoppingLoad(member,code,sync){
  return withLock_(()=>{
    const a=readAuth_(member,code);
    if(sync&&sync.version===1){
      const scope=sync.scope;
      if(scope==='coreFull')return {ok:true,checklistJson:JSON.stringify(checklistState_(readCoreRows_(a.id),a.index))};
      if(scope==='finance')return syncResponse_({ok:true,...readFinance_(a.id),financeMember:a.member},scope,sync.known);
      if(scope==='map')return syncResponse_({ok:true,...readMap_(a.id,a.index)},scope,sync.known);
      if(scope==='core'){const rows=readCoreRows_(a.id);return syncResponse_({...checklistState_(rows,a.index),...readMap_(a.id,a.index,rows)},scope,sync.known);}
    }
    const rows=readCoreRows_(a.id);
    let finance;
    try{finance={...readFinance_(a.id),financeMember:a.member};}catch(e){finance={expensesReady:false,expensesVersion:2,financeMember:a.member};}
    return {...checklistState_(rows,a.index),...readMap_(a.id,a.index,rows),...finance};
  });
}
function shoppingSave(member,code,submissionId,changes,expectedVotes){return withReplicaMutation_(["core"],()=>{
  const a=auth_(member,code);
  if(typeof submissionId!=='string'||!/^[a-f0-9-]{36}$/i.test(submissionId)||!changes||typeof changes!=='object'||Array.isArray(changes))throw Error('Envio inválido.');
  const s=sheets_(a.id),pairs=Object.entries(changes).sort((a,b)=>a[0].localeCompare(b[0]));
  if(!pairs.length||pairs.length>s.rows.length||pairs.some(([k,v])=>!s.map.has(k)||(typeof v!=='boolean'&&!(isBringRow_(s.rows[s.map.get(k)])&&validBringQty_(v)))))throw Error('Envio inválido.');
  const payload=JSON.stringify(Object.fromEntries(pairs));if(previous_(s,submissionId,member,payload))return state_(s.rows,a.index);
  for(const [k,v] of pairs){
    const row=s.rows[s.map.get(k)],current=row[3+a.index],bring=isBringRow_(row);
    const raw=typeof current==='boolean'?current:null;
    const actual=bring&&raw===true?bringQty_(row,a.index):raw;
    const intended=bring&&v===true?(raw===true?actual:1):v;
    // Legacy boolean expectations remain compatible; new clients compare exact quantities.
    if(expectedVotes){
      const expected=expectedVotes[k],same=expected===actual||bring&&expected===true&&raw===true;
      if(!same&&actual!==intended)throw Error('Voto alterado em outro dispositivo. Atualize e revise suas escolhas.');
    }
  }
  const touched=[];
  for(const [k,v] of pairs){
    const i=s.map.get(k),row=s.rows[i],bring=isBringRow_(row);
    if(bring){
      const qty=validBringQty_(v)?v:v===true?(bringQty_(row,a.index)||1):0;
      row[3+a.index]=qty>0;
      row[11+a.index]=qty||'';
    }else row[3+a.index]=v;
    touched.push(i);
  }
  writeVotes_(s,a.index,touched);s.log.appendRow([new Date(),submissionId,member,pairs.length,payload]);SpreadsheetApp.flush();return state_(s.rows,a.index);
});}
function shoppingAdd(member,code,submissionId,itemType,name,quantity){return withReplicaMutation_(["core"],()=>{
  const a=auth_(member,code),bring=itemType==='Deixa que eu levo';
  if(typeof submissionId!=='string'||!/^[a-f0-9-]{36}$/i.test(submissionId)||!EXTRA_TYPES.includes(itemType)||quantity!=null&&(!bring||!validBringQty_(quantity)))throw Error('Envio inválido.');
  name=cleanName_(name);if(!validName_(name))throw Error('Nome inválido: use de 2 a 90 caracteres.');
  const s=sheets_(a.id),payload=JSON.stringify(quantity!=null?{add:itemType,name,quantity}:{add:itemType,name});
  if(previous_(s,submissionId,member,payload))return state_(s.rows,a.index);const key=keyName_(name);
  if(CATALOG.some(x=>keyName_(x.name)===key&&(bring?BASE_BRING.has(x.id):ACTIVE_PURCHASE_IDS.has(x.id))))throw Error('Este item já está na lista original.');
  let i=s.rows.findIndex((row,i)=>i>=CATALOG.length&&row[1]===itemType&&keyName_(row[2])===key);
  if(i<0){
    if(s.rows.length-CATALOG.length>=200)throw Error('Limite de itens adicionais atingido.');
    const newId='extra-'+submissionId;if(s.map.has(newId))throw Error('Este identificador de envio já foi usado.');
    const row=[newId,itemType,name,...Array(16).fill('')];row[3+a.index]=true;
    if(bring){quantityColumns_(s.extra,11,true);row[11+a.index]=quantity??1;}
    s.extra.appendRow(bring?row:row.slice(0,11));s.rows.push(row);
  }else{
    const row=s.rows[i];
    if(bring)row[11+a.index]=quantity??(bringQty_(row,a.index)||1);
    row[3+a.index]=true;writeVotes_(s,a.index,[i]);
  }
  SpreadsheetApp.flush();s.log.appendRow([new Date(),submissionId,member,1,payload]);SpreadsheetApp.flush();return state_(s.rows,a.index);
});}

// Place IDs and user-authored search terms only; Google content is rendered live, not persisted.
const ROUTE_HEADERS=['Data/hora','ID do envio','Participante','Place ID','Pesquisa do participante','Google Maps','Latitude','Longitude','Coordenadas válidas até'];
const ROUTE_COORD_TTL=29*24*60*60*1000;
function routeSheet_(create){const ss=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID'));let sh=ss.getSheetByName('Sugestões roteiro');if(!sh&&create){sh=ss.insertSheet('Sugestões roteiro');sh.appendRow(ROUTE_HEADERS);sh.setFrozenRows(1);sh.getRange(1,1,1,9).setFontWeight('bold');sh.setColumnWidth(1,155);sh.setColumnWidth(2,260);sh.setColumnWidth(3,150);sh.setColumnWidth(4,245);sh.setColumnWidth(5,245);sh.setColumnWidth(6,320);sh.setColumnWidths(7,2,115);sh.setColumnWidth(9,170);}if(sh){const current=sh.getRange(1,1,1,9).getValues()[0];if(JSON.stringify(current)===JSON.stringify([...ROUTE_HEADERS.slice(0,6),'','',''])){if(create)sh.getRange(1,7,1,3).setValues([ROUTE_HEADERS.slice(6)]);}else if(JSON.stringify(current)!==JSON.stringify(ROUTE_HEADERS))throw Error('Estrutura da aba Sugestões roteiro inválida.');}return sh;}
function routeCoordinates_(placeId){const result=placesCall_('https://places.googleapis.com/v1/places/'+encodeURIComponent(placeId),{headers:{'X-Goog-Api-Key':placesKey_(),'X-Goog-FieldMask':'id,location'}});const lat=result.location?.latitude,lng=result.location?.longitude;if(result.id!==placeId||typeof lat!=='number'||typeof lng!=='number'||!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)throw Error('Coordenadas do local indisponíveis. Escolha outro resultado.');return [lat,lng,new Date(Date.now()+ROUTE_COORD_TTL)];}
function ensureRouteCleanup_(){if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='clearExpiredRouteCoordinates'))ScriptApp.newTrigger('clearExpiredRouteCoordinates').timeBased().everyHours(1).create();}
function clearExpiredRouteCoordinates(){const lock=LockService.getScriptLock();lock.waitLock(15000);try{const sh=routeSheet_(false);if(!sh||sh.getLastRow()<2)return;const rows=sh.getRange(2,7,sh.getLastRow()-1,3).getValues(),now=Date.now();for(let i=0;i<rows.length;i++){const [lat,lng,expiry]=rows[i];if((lat!==''||lng!=='')&&(!(expiry instanceof Date)||!Number.isFinite(expiry.getTime())||expiry.getTime()<=now))sh.getRange(i+2,7,1,3).clearContent();}SpreadsheetApp.flush();}finally{lock.releaseLock();}}
function routeCompleted_(index){const sh=routeSheet_(false);return !!(sh&&sh.getLastRow()>1&&sh.getRange(2,3,sh.getLastRow()-1,1).createTextFinder(PEOPLE[index]).matchEntireCell(true).findNext());}
function placesKey_(){const key=PropertiesService.getScriptProperties().getProperty('PLACES_API_KEY');if(!key)throw Error('Ative o Google Places nas propriedades do Apps Script.');return key;}
function placeQuery_(query){query=cleanName_(query);if(query.length<2||query.length>120||/^[=+@-]/.test(query)||/[\x00-\x1f\x7f]/.test(query))throw Error('Pesquisa inválida.');return query;}
function placesCall_(url,options){const res=UrlFetchApp.fetch(url,{...options,muteHttpExceptions:true});if(res.getResponseCode()!==200)throw Error('Google Places indisponível. Confira a chave, a API e o faturamento.');return JSON.parse(res.getContentText());}
function placeTicket_(member,placeId,query,expires){const secret=PropertiesService.getScriptProperties().getProperty('GROUP_CODE')+'|'+placesKey_();return expires+'.'+Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(JSON.stringify([member,placeId,query,expires]),secret));}
function validPlaceId_(id){return typeof id==='string'&&/^[A-Za-z0-9_-]{1,300}$/.test(id);}
function shoppingPlaceSearch(member,code,query){try{const a=auth_(member,code),key=placesKey_();query=placeQuery_(query);const cache=CacheService.getScriptCache(),rate='places-rate-'+a.index;if(cache.get(rate))return {ok:false,error:'Aguarde alguns segundos antes de pesquisar novamente.'};cache.put(rate,'1',5);const result=placesCall_('https://places.googleapis.com/v1/places:searchText',{method:'post',contentType:'application/json',headers:{'X-Goog-Api-Key':key,'X-Goog-FieldMask':'places.id,places.displayName,places.formattedAddress,places.photos,places.attributions'},payload:JSON.stringify({textQuery:query,languageCode:'pt-BR',regionCode:'BR',pageSize:5,locationBias:{circle:{center:{latitude:-22.88,longitude:-42.02},radius:50000}}})});const expires=Date.now()+15*60*1000;const places=(result.places||[]).filter(p=>validPlaceId_(p.id)).slice(0,5).map(p=>{const photo=p.photos?.[0];let image='';if(photo&&/^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/.test(photo.name)){try{const m=placesCall_('https://places.googleapis.com/v1/'+photo.name+'/media?maxWidthPx=240&skipHttpRedirect=true',{headers:{'X-Goog-Api-Key':key}});if(/^https:\/\/[^/]+\.googleusercontent\.com\//.test(m.photoUri||''))image=m.photoUri;}catch(e){}}return {id:p.id,title:p.displayName?.text||'Local',address:p.formattedAddress||'',image,authors:photo?.authorAttributions||[],attributions:p.attributions||[],ticket:placeTicket_(member,p.id,query,expires)};});return {ok:true,places,query};}catch(e){return {ok:false,error:['Ative o Google Places nas propriedades do Apps Script.','Pesquisa inválida.','Google Places indisponível. Confira a chave, a API e o faturamento.','Código do grupo incorreto.','Participante inválido.'].includes(e.message)?e.message:'Não foi possível pesquisar locais.'};}}
function shoppingPlaceSubmit(member,code,submissionId,placeId,query,ticket){return withReplicaMutation_(["map"],()=>{const a=auth_(member,code),s=sheets_(a.id);query=placeQuery_(query);if(!validPlaceId_(placeId)||!/^[a-f0-9-]{36}$/i.test(submissionId)||typeof ticket!=='string')throw Error('Envio inválido.');const sh=routeSheet_(true),n=sh.getLastRow();if(n>1){const found=sh.getRange(2,2,n-1,1).createTextFinder(submissionId).matchEntireCell(true).findNext();if(found){const prev=sh.getRange(found.getRow(),3,1,3).getValues()[0];if(prev[0]!==member||prev[1]!==placeId||prev[2]!==query)throw Error('Este identificador de envio já foi usado.');return state_(s.rows,a.index);}}const expires=Number(ticket.split('.')[0]);if(!Number.isFinite(expires)||expires<Date.now()||expires>Date.now()+16*60*1000||ticket!==placeTicket_(member,placeId,query,expires))throw Error('Pesquisa expirada. Pesquise novamente.');ensureRouteCleanup_();const coords=routeCoordinates_(placeId);sh.appendRow([new Date(),submissionId,member,placeId,query,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query)+'&query_place_id='+encodeURIComponent(placeId),...coords]);SpreadsheetApp.flush();return state_(s.rows,a.index);});}

const MAP_ICONS=["praia","trilha","mirante","por-do-sol","marina","mergulho","gruta","rest-mar","rest-italiana","rest-japonesa","rest-carnes","rest-mediterranea","rest-pizza","rest-brasileira","rest-burger","rest-contemporanea","mercearia","bar"];
const MAP_HEADERS=['ID da sugestão','Data/hora','Participante','Local','Endereço / referência','Ícone','Latitude','Longitude','Fonte',...PEOPLE];
function mapSheet_(create){const ss=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID'));let sh=ss.getSheetByName('Sugestões mapa');if(!sh&&create){sh=ss.insertSheet('Sugestões mapa');sh.appendRow(MAP_HEADERS);sh.setFrozenRows(1);sh.setFrozenColumns(3);sh.getRange(1,1,1,MAP_HEADERS.length).setFontWeight('bold');sh.setColumnWidth(4,240);sh.setColumnWidth(5,300);}if(sh&&JSON.stringify(sh.getRange(1,1,1,MAP_HEADERS.length).getValues()[0])!==JSON.stringify(MAP_HEADERS))throw Error('Estrutura da aba Sugestões mapa inválida.');return sh;}
function mapRows_(sh){return sh&&sh.getLastRow()>1?sh.getRange(2,1,sh.getLastRow()-1,MAP_HEADERS.length).getValues():[];}
function objectiveRanking_(purchaseRows,mapRows,legacyAuthors){const byId=new Map(purchaseRows.map(row=>[row[0],row]));return PEOPLE.map((person,i)=>{const shopping=Object.values(PURCHASE_GROUPS).every(ids=>ids.some(id=>typeof byId.get(id)?.[3+i]==='boolean'));const bringing=purchaseRows.some(r=>(BASE_BRING.has(r[0])||r[1]==='Deixa que eu levo')&&r[3+i]===true);const route=mapRows.some(r=>r[2]===person)||legacyAuthors.has(person);const others=mapRows.filter(r=>r[2]!==person);const review=others.length>0&&others.every(r=>typeof r[9+i]==='boolean');return {person,score:Number(shopping)+Number(bringing)+Number(route)+Number(review)};});}
function rankingPayload_(purchaseRows,mapRows,legacyAuthors){try{const rows=purchaseRows||sheets_(PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID')).rows;return {ranking:objectiveRanking_(rows,mapRows,legacyAuthors),rankingReady:true};}catch(e){console.error('Ranking indisponível.');return {rankingReady:false};}}
function mapSource_(){
  const rows=mapRows_(mapSheet_(false)),legacy=routeSheet_(false);
  const legacyAuthors=legacy&&legacy.getLastRow()>1?legacy.getRange(2,3,legacy.getLastRow()-1,1).getValues().map(r=>r[0]):[];
  return {rows,legacyAuthors,searchReady:!!PropertiesService.getScriptProperties().getProperty('GEOAPIFY_API_KEY')};
}
function mapFromSource_(index,raw,purchaseRows,allowFreshRanking=true){
  const member=PEOPLE[index],rows=raw.rows,legacyAuthors=new Set(raw.legacyAuthors);
  const suggestions=rows.map(r=>({id:r[0],author:r[2],name:r[3],address:r[4],icon:r[5],lat:r[6],lon:r[7],source:r[8],own:index>=0&&typeof r[9+index]==='boolean'?r[9+index]:null}));
  const ranking=purchaseRows||allowFreshRanking?rankingPayload_(purchaseRows,rows,legacyAuthors):{rankingReady:false};
  return {routeSuggested:suggestions.some(s=>s.author===member)||legacyAuthors.has(member),routeSearchReady:index>=0&&raw.searchReady,mapSuggestions:suggestions,mapReviewReady:true,mapBarReady:true,...ranking};
}
function mapState_(index,purchaseRows){const id=groupAccess_(),raw=mapSource_();replicaPut_(id,'map',raw);let rows=purchaseRows;if(!rows){try{rows=readCoreRows_(id);}catch(e){console.warn('Ranking indisponível.');}}return mapFromSource_(index,raw,rows,false);}
function mapText_(v,max,required){v=cleanName_(v);if((required&&v.length<2)||v.length>max||/^[=+@-]/.test(v)||/[\x00-\x1f\x7f]/.test(v))throw Error('Dados da sugestão inválidos.');return v;}
function mapDistance_(lat,lon){const rad=x=>x*Math.PI/180;const dlat=rad(lat+22.88),dlon=rad(lon+42.02),a=Math.sin(dlat/2)**2+Math.cos(rad(-22.88))*Math.cos(rad(lat))*Math.sin(dlon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,a)));}
function mapPlace_(p){if(!p||typeof p!=='object'||!MAP_ICONS.includes(p.icon)||typeof p.lat!=='number'||typeof p.lon!=='number'||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>90||Math.abs(p.lon)>180)throw Error('Dados da sugestão inválidos.');if(mapDistance_(p.lat,p.lon)>50)throw Error('Este local está fora da região do mapa.');return {name:mapText_(p.name,120,true),address:mapText_(p.address,240,false),icon:p.icon,lat:p.lat,lon:p.lon,source:p.source==='Geoapify'?'Geoapify / OpenStreetMap':'Marcação do participante'};}
function shoppingMapRefresh(member,code){return withLock_(()=>{const a=readAuth_(member,code);return {ok:true,...readMap_(a.id,a.index)};});}
function shoppingMapSuggest(member,code,submissionId,place){return withReplicaMutation_(["map"],()=>{const a=auth_(member,code);if(typeof submissionId!=='string'||!/^[a-f0-9-]{36}$/i.test(submissionId))throw Error('Envio inválido.');const p=mapPlace_(place),sh=mapSheet_(true),rows=mapRows_(sh),prev=rows.find(r=>r[0]===submissionId);if(prev){if(prev[2]!==member||JSON.stringify(prev.slice(3,9))!==JSON.stringify([p.name,p.address,p.icon,p.lat,p.lon,p.source]))throw Error('Este identificador de envio já foi usado.');return {ok:true,...mapState_(a.index)};}if(rows.length>=500)throw Error('Limite de sugestões atingido.');sh.appendRow([submissionId,new Date(),member,p.name,p.address,p.icon,p.lat,p.lon,p.source,...Array(8).fill('')]);SpreadsheetApp.flush();pushQueue_(submissionId,'review',member,p);return {ok:true,...mapState_(a.index)};});}
function shoppingMapReview(member,code,suggestionId,vote,submissionId){return withReplicaMutation_(["map"],()=>{const a=auth_(member,code);if(typeof suggestionId!=='string'||typeof vote!=='boolean'||submissionId!==undefined&&(typeof submissionId!=='string'||!/^[a-f0-9-]{36}$/i.test(submissionId)))throw Error('Envio inválido.');const sh=mapSheet_(false),rows=mapRows_(sh),i=rows.findIndex(r=>r[0]===suggestionId);if(i<0)throw Error('Sugestão não encontrada.');if(rows[i][2]===member)throw Error('Não é possível avaliar sua própria sugestão.');const log=submissionId?SpreadsheetApp.openById(a.id).getSheetByName('Envios compras'):null,payload=JSON.stringify({mapReview:suggestionId,vote});if(submissionId&&!log)throw Error('Estrutura da planilha diferente da esperada. Avise o organizador.');if(log&&previous_({log},submissionId,member,payload))return {ok:true,...mapState_(a.index)};sh.getRange(i+2,10+a.index).setValue(vote);SpreadsheetApp.flush();if(log){log.appendRow([new Date(),submissionId,member,1,payload]);SpreadsheetApp.flush();}return {ok:true,...mapState_(a.index)};});}
function geoSearch_(query){const key=(PropertiesService.getScriptProperties().getProperty('GEOAPIFY_API_KEY')||'').trim();if(!key)throw Error('Pesquisa não configurada.');const params={text:query,filter:'countrycode:br|circle:-42.02,-22.88,50000',bias:'proximity:-42.02,-22.88',lang:'pt',limit:'5',format:'json',apiKey:key};const url='https://api.geoapify.com/v1/geocode/search?'+Object.entries(params).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');let res;try{res=UrlFetchApp.fetch(url,{muteHttpExceptions:true,escaping:false});}catch(e){const msg=String(e&&e.message||'');if(/permission|authoriz|scope|permiss|autoriza|external_request/i.test(msg))throw Error('Apps Script sem autorização para acessar APIs externas. Avise o organizador.');if(/quota|too many|limit|cota|limite/i.test(msg))throw Error('Limite de chamadas externas do Apps Script atingido.');throw Error('Falha de conexão com o Geoapify. Tente novamente.');}const status=res.getResponseCode();if(status===401||status===403)throw Error('Geoapify rejeitou a chave ou suas restrições de acesso (HTTP '+status+').');if(status===429)throw Error('Limite de pesquisas do Geoapify atingido (HTTP 429).');if(status===400)throw Error('Geoapify rejeitou os parâmetros da pesquisa (HTTP 400).');if(status!==200)throw Error('Geoapify indisponível (HTTP '+status+').');let raw;try{raw=JSON.parse(res.getContentText());}catch(e){throw Error('Resposta inválida do Geoapify.');}if(!Array.isArray(raw.results))throw Error('Resposta inválida do Geoapify.');return raw.results.filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&mapDistance_(p.lat,p.lon)<=50).slice(0,5).map(p=>({id:String(p.place_id||p.lat+','+p.lon),name:String(p.name||p.address_line1||query).slice(0,120),address:String(p.formatted||p.address_line2||'').slice(0,240),lat:p.lat,lon:p.lon,category:String(p.category||p.result_type||'')}));}
function shoppingMapSearch(member,code,query){return withLock_(()=>{const a=auth_(member,code);query=mapText_(query,120,true);const cache=CacheService.getScriptCache(),rate='geo-rate-'+a.index;if(cache.get(rate))throw Error('Aguarde alguns segundos antes de pesquisar novamente.');cache.put(rate,'1',3);return {ok:true,places:geoSearch_(query)};});}
// Execute apenas no editor do Apps Script, como proprietário; não grava dados nem exibe a chave.
function diagnosticarGeoapify_(){try{const places=geoSearch_('Praia das Conchas, Cabo Frio');console.log('Geoapify OK. Resultados na região: '+places.length);return {ok:true,resultados:places.length};}catch(e){const message=String(e.message||'Falha desconhecida');console.error(message);return {ok:false,error:message};}}


// Despesas compartilhadas V1.56: registros de criação e revisão imutáveis, acertos separados.
const EXPENSE_LEGACY_HEADERS=['ID do envio','Data/hora','Pagador','Nome','Valor (centavos)','Membros da divisão (JSON)'];
const EXPENSE_V2_HEADERS=[...EXPENSE_LEGACY_HEADERS,'Modalidade','Rateio (JSON)','ID da despesa original','Autor'];
const EXPENSE_DATE_HEADERS=[...EXPENSE_V2_HEADERS,'Data da despesa'];
const EXPENSE_HEADERS=[...EXPENSE_DATE_HEADERS,'Operação'];
const SETTLEMENT_V2_HEADERS=['ID do envio','Data/hora','Autor','Pagador','Recebedor','Valor (centavos)'];
const SETTLEMENT_HEADERS=[...SETTLEMENT_V2_HEADERS,'Data do pagamento'];
const SETTLEMENT_DATE_HEADERS=['ID do envio','Data/hora','Autor','ID do acerto','Data anterior','Nova data','Revisão anterior'];
const SETTLEMENT_DATE_MAX=3000;
const EXPENSE_MAX_CENTS=1000000000,EXPENSE_MAX_ROWS=1000,SETTLEMENT_MAX_ROWS=2000;
function financeShares(cents,members,mode='equal',amounts=[]){
  if(!Number.isSafeInteger(cents)||cents<=0||!Array.isArray(members)||!members.length||!['equal','exact','percent'].includes(mode)||!Array.isArray(amounts))throw Error('Dados da despesa inválidos.');
  if(mode==='equal'){
    if(amounts.length)throw Error('Dados da despesa inválidos.');
    const base=Math.floor(cents/members.length),rest=cents%members.length;
    return members.map((name,i)=>({name,cents:base+(i<rest?1:0)}));
  }
  if(amounts.length!==members.length||amounts.some(v=>!Number.isSafeInteger(v)||v<0||v>(mode==='exact'?cents:10000))||amounts.reduce((a,b)=>a+b,0)!==(mode==='exact'?cents:10000))throw Error('Dados da despesa inválidos.');
  if(mode==='exact')return members.map((name,i)=>({name,cents:amounts[i]}));
  const products=amounts.map(v=>v*cents),base=products.map(v=>Math.floor(v/10000)),rest=cents-base.reduce((a,b)=>a+b,0);
  const order=products.map((_,i)=>i).sort((a,b)=>products[b]%10000-products[a]%10000||a-b);
  for(let i=0;i<rest;i++)base[order[i]]++;
  return members.map((name,i)=>({name,cents:base[i]}));
}
function financeDebts(records,payments){
  const balances=new Map(),key=(a,b)=>JSON.stringify([a,b]);
  function set(from,to,cents){const k=key(from,to);if(cents>0)balances.set(k,{debtor:from,creditor:to,cents});else balances.delete(k);}
  function amount(from,to){return balances.get(key(from,to))?.cents||0;}
  function add(from,to,cents){if(from!==to&&cents>0)set(from,to,amount(from,to)+cents);}
  for(const expense of records)for(const part of financeShares(expense.cents,expense.members,expense.mode||'equal',expense.amounts||[]))add(part.name,expense.payer,part.cents);
  for(const p of [...payments].sort((a,b)=>a.createdAt-b.createdAt||a.id.localeCompare(b.id))){
    const owed=amount(p.from,p.to),used=Math.min(p.cents,owed);
    set(p.from,p.to,owed-used);add(p.to,p.from,p.cents-used);
  }
  return Array.from(balances.values());
}
function financeSimplify(debts,members){
  const net=new Map(members.map(n=>[n,0]));
  for(const x of debts){net.set(x.debtor,net.get(x.debtor)-x.cents);net.set(x.creditor,net.get(x.creditor)+x.cents);}
  const order=(a,b)=>b.amount-a.amount||members.indexOf(a.name)-members.indexOf(b.name);
  const owing=members.filter(n=>net.get(n)<0).map(name=>({name,amount:-net.get(name)})).sort(order),receiving=members.filter(n=>net.get(n)>0).map(name=>({name,amount:net.get(name)})).sort(order),result=[];
  let i=0,j=0;
  while(i<owing.length&&j<receiving.length){const d=owing[i],c=receiving[j],amount=Math.min(d.amount,c.amount);if(amount>0)result.push({debtor:d.name,creditor:c.name,cents:amount});d.amount-=amount;c.amount-=amount;if(!d.amount)i++;if(!c.amount)j++;}
  return result;
}
function financePaymentLimit(debts,members,from,to){
  const find=list=>list.find(x=>x.debtor===from&&x.creditor===to)?.cents||0;
  return Math.max(find(debts),find(financeSimplify(debts,members)));
}
function financeDate_(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1900-01-01'||value>'9999-12-31')throw Error('Data financeira inválida.');
  const d=new Date(value+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==value)throw Error('Data financeira inválida.');
  return value;
}
function financeLocalDate_(stamp){return Utilities.formatDate(stamp,'America/Sao_Paulo','yyyy-MM-dd');}
function financeCellDate_(cell,fallback){
  if(cell===''||cell===null||cell===undefined){if(fallback)return fallback;throw Error('Data financeira inválida.');}
  return financeDate_(cell instanceof Date?financeLocalDate_(cell):cell);
}
function financeDateColumn_(sh,column){sh.setColumnWidth(column,155);sh.getRange(2,column,sh.getMaxRows()-1,1).setNumberFormat('@');}
function financeId_(id){return typeof id==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id);}
// Perfis financeiros extras: não modificam as oito colunas fixas de votação.
const FINANCE_MEMBER_HEADERS=['ID do envio','Data/hora','Nome','Autor'];
const FINANCE_MEMBER_MAX=64;
function financeMemberName_(name){
  // Exige pelo menos duas letras, preserva acentos, aceita nomes compostos.
  const n=cleanName_(name);
  if(!validName_(n)||n.length>60||!/^\p{L}[\p{L}\p{M} .’'-]*[\p{L}\p{M}]$/u.test(n)||keyName_(n)===keyName_('Convidade'))throw Error('Nome de membro inválido.');
  return n;
}
function groupAccess_(){
  const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if(!id)throw Error('Integração ainda não configurada pelo organizador.');
  return id;
}
function financeMemberSheet_(id,create){
  const ss=SpreadsheetApp.openById(id);let sh=ss.getSheetByName('Membros despesas');
  if(!sh&&create){
    sh=ss.insertSheet('Membros despesas');sh.appendRow(FINANCE_MEMBER_HEADERS);sh.setFrozenRows(1);
    sh.getRange(1,1,1,4).setFontWeight('bold');[270,150,250,150].forEach((w,i)=>sh.setColumnWidth(i+1,w));
  }
  if(sh&&(sh.getLastRow()<1||sh.getLastRow()>FINANCE_MEMBER_MAX+1||JSON.stringify(sh.getRange(1,1,1,4).getValues()[0])!==JSON.stringify(FINANCE_MEMBER_HEADERS)))throw Error('Estrutura da aba Membros despesas inválida.');
  return sh;
}
function financeMemberRows_(sh){
  if(!sh||sh.getLastRow()<2)return [];
  const known=new Set(PEOPLE.map(keyName_)),ids=new Set(),authors=new Set(PEOPLE);
  return sh.getRange(2,1,sh.getLastRow()-1,4).getValues().map(row=>{
    const [id,stamp,name,author]=row;
    let canonical;try{canonical=financeMemberName_(name);}catch(e){throw Error('Dados da aba Membros despesas inválidos.');}
    if(!financeId_(id)||ids.has(id)||!(stamp instanceof Date)||!Number.isFinite(stamp.getTime())||canonical!==name||known.has(keyName_(name))||!authors.has(author))throw Error('Dados da aba Membros despesas inválidos.');
    ids.add(id);known.add(keyName_(name));authors.add(name);return {id,createdAt:stamp.getTime(),name,author};
  });
}
function financeRoster_(id){const extra=financeMemberRows_(financeMemberSheet_(id,false));return {members:PEOPLE.concat(extra.map(x=>x.name)),extra};}
function financeAuth_(member,code){
  const id=groupAccess_(),base=PEOPLE.indexOf(member);
  if(base>=0)return {id,index:base,member};
  const roster=financeRoster_(id),name=roster.members.find(n=>!PEOPLE.includes(n)&&keyName_(n)===keyName_(member));
  if(!name)throw Error('Participante inválido.');
  return {id,index:-1,member:name};
}
// Consulta pública dos nomes dos perfis adicionais; nenhum dado financeiro nesta resposta.
function shoppingExpenseProfiles(code){return withLock_(()=>{const id=groupAccess_();return {ok:true,profiles:readRoster_(id).extra.map(x=>x.name)};});}
function shoppingExpenseMemberAdd(member,code,submissionId,rawName){
  return withReplicaMutation_(["profiles","finance"],()=>{
    const auth=financeAuth_(member,code);member=auth.member;
    if(!financeId_(submissionId))throw Error('Envio inválido.');
    const name=financeMemberName_(rawName),sh=financeMemberSheet_(auth.id,true),extra=financeMemberRows_(sh),roster={members:PEOPLE.concat(extra.map(x=>x.name)),extra};
    const previous=extra.find(x=>x.id===submissionId);
    if(previous){
      if(previous.name!==name||previous.author!==member)throw Error('Este identificador de envio já foi usado.');
      return {ok:true,registeredMember:previous.name,...financePayloadFor_(auth.id,roster)};
    }
    if(roster.members.some(x=>keyName_(x)===keyName_(name)))throw Error('Já existe um membro com esse nome.');
    if(extra.length>=FINANCE_MEMBER_MAX)throw Error('Limite de membros adicionais atingido.');
    const now=new Date(),entry={id:submissionId,createdAt:now.getTime(),name,author:member};
    // Valida os registros financeiros atuais antes de escrever o cadastro.
    const current=financePayloadFor_(auth.id,roster);
    if(current.expenseEvents.some(x=>x.id===submissionId)||current.settlements.some(x=>x.id===submissionId)||current.settlementDateEvents.some(x=>x.id===submissionId))throw Error('Este identificador de envio já foi usado.');
    sh.appendRow([submissionId,now,name,member]);SpreadsheetApp.flush();
    roster.members.push(name);roster.extra.push(entry);
    return {ok:true,registeredMember:name,...current,expenseMembers:roster.members,expenseMemberEvents:roster.extra};
  });
}
function expenseData_(input,roster=PEOPLE){
  if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Dados da despesa inválidos.');
  const name=cleanName_(input.name),cents=input.cents,members=input.members,mode=input.mode===undefined?'equal':input.mode,amounts=input.amounts===undefined?[]:input.amounts;
  if(!validName_(name)||!Number.isSafeInteger(cents)||cents<=0||cents>EXPENSE_MAX_CENTS||!Array.isArray(members)||!members.length||members.length>roster.length||new Set(members).size!==members.length||members.some(x=>!roster.includes(x)))throw Error('Dados da despesa inválidos.');
  financeShares(cents,members,mode,amounts);
  const canonical=roster.filter(x=>members.includes(x)),normalized=mode==='equal'?[]:canonical.map(x=>amounts[members.indexOf(x)]);
  return {name,cents,members:canonical,mode,amounts:normalized};
}
function expenseSheet_(id,create){
  const ss=SpreadsheetApp.openById(id);let sh=ss.getSheetByName('Despesas');
  if(!sh&&create){sh=ss.insertSheet('Despesas');sh.appendRow(EXPENSE_HEADERS);sh.setFrozenRows(1);sh.getRange(1,1,1,EXPENSE_HEADERS.length).setFontWeight('bold');[270,150,150,260,125,400,120,220,270,150].forEach((width,i)=>sh.setColumnWidth(i+1,width));financeDateColumn_(sh,11);sh.setColumnWidth(12,125);}
  if(sh){
    const width=Math.min(sh.getMaxColumns(),EXPENSE_HEADERS.length),pad=row=>row.concat(Array(EXPENSE_HEADERS.length-row.length).fill('')),headers=pad(sh.getRange(1,1,1,width).getValues()[0]),
      matches=base=>JSON.stringify(headers)===JSON.stringify(pad(base)),
      base=[EXPENSE_HEADERS,EXPENSE_DATE_HEADERS,EXPENSE_V2_HEADERS,EXPENSE_LEGACY_HEADERS].find(matches);
    if(sh.getLastRow()<1||sh.getLastRow()>EXPENSE_MAX_ROWS+1||!base)throw Error('Estrutura da aba Despesas inválida.');
    if(create&&base.length<EXPENSE_HEADERS.length){
      if(sh.getMaxColumns()<EXPENSE_HEADERS.length)sh.insertColumnsAfter(sh.getMaxColumns(),EXPENSE_HEADERS.length-sh.getMaxColumns());
      sh.getRange(1,base.length+1,1,EXPENSE_HEADERS.length-base.length).setValues([EXPENSE_HEADERS.slice(base.length)]).setFontWeight('bold');
      if(base.length<11)financeDateColumn_(sh,11);sh.setColumnWidth(12,125);SpreadsheetApp.flush();
    }
  }
  return sh;
}
function expenseRows_(sh,roster=PEOPLE){
  if(!sh||sh.getLastRow()<2)return [];
  const width=Math.min(sh.getMaxColumns(),EXPENSE_HEADERS.length),rows=sh.getRange(2,1,sh.getLastRow()-1,width).getValues(),seen=new Set(),originals=new Map();
  return rows.map(row=>{
    const [id,stamp,payer,name,cents,rawMembers,rawMode,rawAmounts,ref,rawAuthor,rawDate,rawOperation]=row.concat(Array(EXPENSE_HEADERS.length-row.length).fill(''));
    const legacy=rawMode===''&&rawAmounts===''&&ref===''&&rawAuthor==='',deleted=rawOperation==='delete';
    if(rawOperation!==''&&rawOperation!=='save'&&!deleted)throw Error('Dados da aba Despesas inválidos.');
    let members,amounts,data;try{members=JSON.parse(rawMembers);amounts=legacy?[]:JSON.parse(rawAmounts);data=expenseData_({name,cents,members,mode:legacy?'equal':rawMode,amounts},roster);}catch(e){throw Error('Dados da aba Despesas inválidos.');}
    const author=legacy?payer:rawAuthor,original=ref?originals.get(ref):null;
    if(!financeId_(id)||seen.has(id)||!roster.includes(payer)||author!==payer||!(stamp instanceof Date)||!Number.isFinite(stamp.getTime())||data.name!==name||JSON.stringify(data.members)!==JSON.stringify(members)||JSON.stringify(data.amounts)!==JSON.stringify(amounts)||ref&&(!financeId_(ref)||!original||original.payer!==payer)||deleted&&!ref)throw Error('Dados da aba Despesas inválidos.');
    let date;try{date=financeCellDate_(rawDate,original?.date||financeLocalDate_(stamp));}catch(e){throw Error('Dados da aba Despesas inválidos.');}
    if(deleted&&(date!==original.date||JSON.stringify(data)!==JSON.stringify(expenseData_(original,roster))))throw Error('Dados da aba Despesas inválidos.');
    seen.add(id);const event={id,createdAt:stamp.getTime(),payer,author,ref:ref||'',date,...data,...(deleted?{deleted:true,expectedRevision:original.id}:{})};
    if(deleted)originals.delete(ref);else originals.set(ref||id,event);
    return event;
  });
}
function currentExpenses_(events){
  const current=new Map();
  for(const event of events){
    if(event.deleted){current.delete(event.ref);continue;}
    if(!event.ref)current.set(event.id,{id:event.id,revision:event.id,createdAt:event.createdAt,updatedAt:event.createdAt,date:event.date,payer:event.payer,name:event.name,cents:event.cents,members:event.members,mode:event.mode,amounts:event.amounts});
    else{const old=current.get(event.ref);current.set(event.ref,{...old,revision:event.id,updatedAt:event.createdAt,date:event.date,name:event.name,cents:event.cents,members:event.members,mode:event.mode,amounts:event.amounts});}
  }
  return Array.from(current.values());
}
function settlementSheet_(id,create){
  const ss=SpreadsheetApp.openById(id);let sh=ss.getSheetByName('Acertos despesas');
  if(!sh&&create){sh=ss.insertSheet('Acertos despesas');sh.appendRow(SETTLEMENT_HEADERS);sh.setFrozenRows(1);sh.getRange(1,1,1,SETTLEMENT_HEADERS.length).setFontWeight('bold');[270,150,150,150,150,135].forEach((width,i)=>sh.setColumnWidth(i+1,width));financeDateColumn_(sh,7);}
  if(sh){
    const headers=sh.getRange(1,1,1,SETTLEMENT_HEADERS.length).getValues()[0],legacy=JSON.stringify(headers)===JSON.stringify([...SETTLEMENT_V2_HEADERS,'']);
    if(sh.getLastRow()<1||sh.getLastRow()>SETTLEMENT_MAX_ROWS+1||!legacy&&JSON.stringify(headers)!==JSON.stringify(SETTLEMENT_HEADERS))throw Error('Estrutura da aba Acertos despesas inválida.');
    if(legacy&&create){sh.getRange(1,7,1,1).setValues([[SETTLEMENT_HEADERS[6]]]).setFontWeight('bold');financeDateColumn_(sh,7);SpreadsheetApp.flush();}
  }
  return sh;
}
function paymentData_(member,input,roster=PEOPLE){
  if(!input||typeof input!=='object'||Array.isArray(input)||!roster.includes(input.from)||!roster.includes(input.to)||input.from===input.to||member!==input.from&&member!==input.to||!Number.isSafeInteger(input.cents)||input.cents<=0||input.cents>EXPENSE_MAX_CENTS)throw Error('Dados do acerto inválidos.');
  return {from:input.from,to:input.to,cents:input.cents};
}
function settlementRows_(sh,roster=PEOPLE){
  if(!sh||sh.getLastRow()<2)return [];
  const seen=new Set();
  return sh.getRange(2,1,sh.getLastRow()-1,SETTLEMENT_HEADERS.length).getValues().map(row=>{
    const [id,stamp,author,from,to,cents,rawDate]=row;
    let data;try{data=paymentData_(author,{from,to,cents},roster);}catch(e){throw Error('Dados da aba Acertos despesas inválidos.');}
    if(!financeId_(id)||seen.has(id)||!roster.includes(author)||!(stamp instanceof Date)||!Number.isFinite(stamp.getTime()))throw Error('Dados da aba Acertos despesas inválidos.');
    let date;try{date=financeCellDate_(rawDate,financeLocalDate_(stamp));}catch(e){throw Error('Dados da aba Acertos despesas inválidos.');}
    seen.add(id);return {id,createdAt:stamp.getTime(),author,date,dateRevision:id,...data};
  });
}
// A coluna H guarda os dados revisados. Linhas antigas só alteram a data.
function paymentSnapshot_(p){return {from:p.from,to:p.to,cents:p.cents};}
function samePayment_(a,b){return a.from===b.from&&a.to===b.to&&a.cents===b.cents;}
function settlementDateSheet_(id,create){
  const ss=SpreadsheetApp.openById(id);let sh=ss.getSheetByName('Datas acertos');
  if(!sh&&create){sh=ss.insertSheet('Datas acertos');sh.appendRow(SETTLEMENT_DATE_HEADERS);sh.setFrozenRows(1);sh.getRange(1,1,1,7).setFontWeight('bold');[270,150,150,270,155,155,270].forEach((w,i)=>sh.setColumnWidth(i+1,w));financeDateColumn_(sh,5);financeDateColumn_(sh,6);}
  if(sh&&(sh.getLastRow()<1||sh.getLastRow()>SETTLEMENT_DATE_MAX+1||JSON.stringify(sh.getRange(1,1,1,7).getValues()[0])!==JSON.stringify(SETTLEMENT_DATE_HEADERS)))throw Error('Estrutura da aba Datas acertos inválida.');
  return sh;
}
function settlementDateRows_(sh,payments,roster){
  if(!sh||sh.getLastRow()<2)return [];
  const seen=new Set(payments.map(p=>p.id)),state=new Map(payments.map(p=>[p.id,{...p}]));
  return sh.getRange(2,1,sh.getLastRow()-1,8).getValues().map(row=>{
    const [id,stamp,author,paymentId,rawBefore,rawDate,expectedRevision,rawPayment]=row,p=state.get(paymentId);
    let before,date;try{before=financeCellDate_(rawBefore);date=financeCellDate_(rawDate);}catch(e){throw Error('Dados da aba Datas acertos inválidos.');}
    if(!financeId_(id)||seen.has(id)||!(stamp instanceof Date)||!Number.isFinite(stamp.getTime())||!roster.includes(author)||!p||author!==p.from&&author!==p.to||p.dateRevision!==expectedRevision||p.date!==before)throw Error('Dados da aba Datas acertos inválidos.');
    const previous=paymentSnapshot_(p),payment=rawPayment?paymentData_(author,JSON.parse(rawPayment),roster):previous;
    if(before===date&&samePayment_(previous,payment))throw Error('Revisão de pagamento vazia.');
    seen.add(id);Object.assign(p,payment,{date,dateRevision:id});
    return {id,createdAt:stamp.getTime(),author,paymentId,before,date,expectedRevision,previous,payment};
  });
}
function currentPayments_(payments,dateEvents){
  const current=new Map(payments.map(p=>[p.id,{...p}]));
  for(const change of dateEvents){const p=current.get(change.paymentId);Object.assign(p,change.payment,{date:change.date,dateRevision:change.id});}
  return Array.from(current.values());
}
function expensePayloadV2_(events,payments,roster={members:PEOPLE,extra:[]},dateEvents=[]){
  return {expensesReady:true,expensesVersion:2,expenseProfilesReady:true,expenseDatesReady:true,expenseDeleteReady:true,expenseOverpaymentReady:true,expensePaymentEditReady:true,expenseMembers:roster.members,expenseMemberEvents:roster.extra,expenses:currentExpenses_(events),expenseEvents:events,settlements:currentPayments_(payments,dateEvents),settlementDateEvents:dateEvents};
}
function financePayloadFor_(id,roster=financeRoster_(id)){
  const events=expenseRows_(expenseSheet_(id,false),roster.members),payments=settlementRows_(settlementSheet_(id,false),roster.members),dateEvents=settlementDateRows_(settlementDateSheet_(id,false),payments,roster.members);
  return expensePayloadV2_(events,payments,roster,dateEvents);
}
function expensesPayload_(index,financeMember){
  const member=financeMember||PEOPLE[index];
  if(!member)return {expensesReady:false,expensesVersion:2};
  try{const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');return {...readFinance_(id),financeMember:member};}
  catch(e){console.error('Despesas indisponíveis.');return {expensesReady:false,expensesVersion:2,financeMember:member};}
}
function shoppingExpenseAdd(member,code,submissionId,input){
  return withReplicaMutation_(["finance"],()=>{
    const auth=financeAuth_(member,code),roster=financeRoster_(auth.id);member=auth.member;if(!financeId_(submissionId))throw Error('Envio inválido.');
    const data=expenseData_(input,roster.members),ref=input.editId||'',requested=input.date===undefined?null:financeDate_(input.date);
    if(ref&&(!financeId_(ref)||!financeId_(input.expectedRevision)))throw Error('Dados da despesa inválidos.');
    const sh=expenseSheet_(auth.id,true),events=expenseRows_(sh,roster.members),payments=settlementRows_(settlementSheet_(auth.id,false),roster.members),dateEvents=settlementDateRows_(settlementDateSheet_(auth.id,false),payments,roster.members);
    const old=events.find(r=>r.id===submissionId);
    if(old){
      if(old.deleted||old.payer!==member||old.ref!==ref||JSON.stringify(expenseData_(old,roster.members))!==JSON.stringify(data)||requested!==null&&old.date!==requested)throw Error('Este identificador de envio já foi usado.');
      return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
    }
    if(roster.extra.some(x=>x.id===submissionId)||payments.some(x=>x.id===submissionId)||dateEvents.some(x=>x.id===submissionId))throw Error('Este identificador de envio já foi usado.');
    let current=null;
    if(ref){current=currentExpenses_(events).find(x=>x.id===ref);if(!current)throw Error('Despesa não encontrada.');if(current.payer!==member)throw Error('Somente o pagador pode editar a despesa.');if(current.revision!==input.expectedRevision)throw Error('Despesa alterada por outro envio. Atualize e tente novamente.');}
    if(events.length>=EXPENSE_MAX_ROWS)throw Error('Limite de despesas atingido.');
    const now=new Date(),date=requested||current?.date||financeLocalDate_(now);
    sh.appendRow([submissionId,now,member,data.name,data.cents,JSON.stringify(data.members),data.mode,JSON.stringify(data.amounts),ref,member,date,'save']);SpreadsheetApp.flush();
    if(!ref)pushQueue_(submissionId,'expense',member,data);
    events.push({id:submissionId,createdAt:now.getTime(),payer:member,author:member,ref,date,...data});
    return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
  });
}
// Registra uma exclusão lógica e imutável; pagamentos anteriores continuam no histórico.
function shoppingExpenseDelete(member,code,submissionId,input){
  return withReplicaMutation_(["finance"],()=>{
    const auth=financeAuth_(member,code),roster=financeRoster_(auth.id);member=auth.member;
    if(!financeId_(submissionId)||!input||!financeId_(input.expenseId)||!financeId_(input.expectedRevision))throw Error('Envio inválido.');
    const events=expenseRows_(expenseSheet_(auth.id,false),roster.members),payments=settlementRows_(settlementSheet_(auth.id,false),roster.members),dateEvents=settlementDateRows_(settlementDateSheet_(auth.id,false),payments,roster.members);
    const old=events.find(e=>e.id===submissionId);
    if(old){
      if(!old.deleted||old.author!==member||old.ref!==input.expenseId||old.expectedRevision!==input.expectedRevision)throw Error('Este identificador de envio já foi usado.');
      return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
    }
    if(roster.extra.some(x=>x.id===submissionId)||payments.some(x=>x.id===submissionId)||dateEvents.some(x=>x.id===submissionId))throw Error('Este identificador de envio já foi usado.');
    const current=currentExpenses_(events).find(e=>e.id===input.expenseId);
    if(!current)throw Error('Despesa não encontrada.');
    if(current.payer!==member)throw Error('Somente o pagador pode excluir a despesa.');
    if(current.revision!==input.expectedRevision)throw Error('Despesa alterada por outro envio. Atualize e tente novamente.');
    if(events.length>=EXPENSE_MAX_ROWS)throw Error('Limite de despesas atingido.');
    const sh=expenseSheet_(auth.id,true),now=new Date(),data=expenseData_(current,roster.members);
    sh.appendRow([submissionId,now,member,data.name,data.cents,JSON.stringify(data.members),data.mode,JSON.stringify(data.amounts),current.id,member,current.date,'delete']);SpreadsheetApp.flush();
    events.push({id:submissionId,createdAt:now.getTime(),payer:member,author:member,ref:current.id,date:current.date,...data,deleted:true,expectedRevision:current.revision});
    return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
  });
}
function shoppingExpenseSettle(member,code,submissionId,input){
  return withReplicaMutation_(["finance"],()=>{
    const auth=financeAuth_(member,code),roster=financeRoster_(auth.id);member=auth.member;if(!financeId_(submissionId))throw Error('Envio inválido.');
    const data=paymentData_(member,input,roster.members),requested=input.date===undefined?null:financeDate_(input.date),events=expenseRows_(expenseSheet_(auth.id,false),roster.members),sh=settlementSheet_(auth.id,true),payments=settlementRows_(sh,roster.members),dateEvents=settlementDateRows_(settlementDateSheet_(auth.id,false),payments,roster.members),old=payments.find(p=>p.id===submissionId);
    if(old){if(old.author!==member||JSON.stringify(paymentData_(member,old,roster.members))!==JSON.stringify(data)||requested!==null&&old.date!==requested)throw Error('Este identificador de envio já foi usado.');return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};}
    if(roster.extra.some(x=>x.id===submissionId)||events.some(x=>x.id===submissionId)||dateEvents.some(x=>x.id===submissionId))throw Error('Este identificador de envio já foi usado.');
    if(payments.length>=SETTLEMENT_MAX_ROWS)throw Error('Limite de acertos atingido.');
    // O pagamento registra o valor real. financeDebts compensa a dívida direta e credita qualquer excedente ao pagador.
    const now=new Date(),date=requested||financeLocalDate_(now);sh.appendRow([submissionId,now,member,data.from,data.to,data.cents,date]);SpreadsheetApp.flush();
    pushQueue_(submissionId,'payment',member,data);
    payments.push({id:submissionId,createdAt:now.getTime(),author:member,date,dateRevision:submissionId,...data});
    return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
  });
}
function shoppingExpensePaymentDate(member,code,submissionId,input){
  return withReplicaMutation_(["finance"],()=>{
    const auth=financeAuth_(member,code),roster=financeRoster_(auth.id);member=auth.member;
    if(!financeId_(submissionId)||!input||!financeId_(input.paymentId)||!financeId_(input.expectedRevision))throw Error('Envio inválido.');
    const date=financeDate_(input.date),events=expenseRows_(expenseSheet_(auth.id,false),roster.members),payments=settlementRows_(settlementSheet_(auth.id,false),roster.members),sh=settlementDateSheet_(auth.id,true),dateEvents=settlementDateRows_(sh,payments,roster.members),old=dateEvents.find(x=>x.id===submissionId);
    if(old){if(old.author!==member||old.paymentId!==input.paymentId||old.expectedRevision!==input.expectedRevision||old.date!==date||!samePayment_(old.payment,input.payment===undefined?old.previous:paymentData_(member,input.payment,roster.members)))throw Error('Este identificador de envio já foi usado.');return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};}
    if(roster.extra.some(x=>x.id===submissionId)||events.some(x=>x.id===submissionId)||payments.some(x=>x.id===submissionId))throw Error('Este identificador de envio já foi usado.');
    const p=currentPayments_(payments,dateEvents).find(p=>p.id===input.paymentId);
    if(!p)throw Error('Acerto não encontrado.');
    if(member!==p.from&&member!==p.to)throw Error('Somente pagador ou recebedor pode editar a data.');
    if(p.dateRevision!==input.expectedRevision)throw Error('Acerto alterado por outro envio. Atualize e tente novamente.');
    const previous=paymentSnapshot_(p),payment=input.payment===undefined?previous:paymentData_(member,input.payment,roster.members);
    if(p.date===date&&samePayment_(payment,previous))return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
    if(dateEvents.length>=SETTLEMENT_DATE_MAX)throw Error('Limite de alterações de data atingido.');
    const now=new Date(),change={id:submissionId,createdAt:now.getTime(),author:member,paymentId:p.id,before:p.date,date,expectedRevision:p.dateRevision,previous,payment};
    const header=sh.getRange(1,8);
    if(!header.getValue())header.setValue('Pagamento revisado (JSON)');
    sh.appendRow([submissionId,now,member,p.id,p.date,date,p.dateRevision,JSON.stringify(payment)]);SpreadsheetApp.flush();dateEvents.push(change);
    return {ok:true,...expensePayloadV2_(events,payments,roster,dateEvents)};
  });
}

// Web Push. O instalador só pode ser executado pelo editor, nunca pela ponte HTML.
function pushProps_(){return PropertiesService.getScriptProperties();}
function pushBytes_(s){return Uint8Array.from(Utilities.newBlob(s,'text/plain').getBytes());}
function pushSigned_(bytes){return Array.from(bytes,b=>b>127?b-256:b);}
function push64_(bytes){return Utilities.base64EncodeWebSafe(pushSigned_(bytes)).replace(/=+$/,'');}
function pushDecode_(s){return Uint8Array.from(Utilities.base64DecodeWebSafe(s+'='.repeat((4-s.length%4)%4)));}
function instalarPush_(){
  const props=pushProps_(),key=props.getProperty('PUSH_SEED');
  if(!/^[0-9a-f]{64}$/i.test(key||''))throw Error('Defina PUSH_SEED com 32 bytes aleatórios em hexadecimal.');
  const publicKey=push64_(ArraialCrypto_.pub(key));
  groupAccess_();
  if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='processarPush_'))
    ScriptApp.newTrigger('processarPush_').timeBased().everyMinutes(1).create();
  props.setProperty('PUSH_PUBLIC',publicKey);
}
function pushDeviceId_(url){
  return 'device:'+push64_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,url));
}
function shoppingPush(member,sub){
  return withLock_(()=>{
    const who=financeAuth_(member,'').member,props=pushProps_();
    if(!props.getProperty('PUSH_PUBLIC')||!sub||typeof sub.endpoint!=='string'||sub.endpoint.length>2048||
       !/^https:\/\/(?:fcm\.googleapis\.com|(?:[a-z0-9-]+\.)*push\.apple\.com|updates\.push\.services\.mozilla\.com|(?:[a-z0-9-]+\.)+notify\.windows\.com)\/[a-zA-Z0-9_~.:/?&=%+-]+$/.test(sub.endpoint))
       throw Error('Envio inválido.');
    const keys=sub.keys||{},id=pushDeviceId_(sub.endpoint);
    if(!/^[\w-]{87}$/.test(keys.p256dh)||!/^[\w-]{22}$/.test(keys.auth)||!ArraialCrypto_.valid(pushDecode_(keys.p256dh)))throw Error('Envio inválido.');
    const all=props.getProperties();
    if(!all[id]&&Object.keys(all).filter(k=>k.startsWith('device:')).length>=150)throw Error('Envio inválido.');
    props.setProperty(id,JSON.stringify({who,url:sub.endpoint,pub:keys.p256dh,auth:keys.auth,at:Date.now()}));
    return {ok:true};
  });
}
function pushMoney_(n){return 'R$ '+Math.floor(n/100).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+String(n%100).padStart(2,'0');}
function pushQueue_(id,kind,author,data){
  try{
    const p=pushProps_();
    if(!p.getProperty('PUSH_PUBLIC'))return;
    const all=p.getProperties(),jobs={},at=Date.now();
    const shares=kind==='expense'?financeShares(data.cents,data.members,data.mode,data.amounts):[];
    for(const device in all){
      if(!device.startsWith('device:'))continue;
      const d=JSON.parse(all[device]),who=d.who;
      let title,body;
      if(kind==='payment'){
        if(who!==data.to||author===who)continue;
        title='💰 Arraial · Novo pagamento';body=data.from+' registrou um pagamento de '+pushMoney_(data.cents)+' para você.';
      }else if(kind==='expense'){
        const share=shares.find(x=>x.name===who);
        if(who===author||!share?.cents)continue;
        title='💰 Arraial · Nova despesa';body=data.name+': '+author+' registrou uma despesa de '+pushMoney_(share.cents)+' para você.';
      }else if(kind==='review'){
        if(who===author||!PEOPLE.includes(who))continue;
        const type=data.icon.startsWith('rest-')?'um novo restaurante':({praia:'uma nova praia',bar:'um novo bar',mercearia:'um novo lugar para compras'})[data.icon]||'um novo passeio';
        title='🗺️ Arraial · Nova sugestão';body=author+' sugeriu '+type+' ('+data.name+'). Bora avaliar?';
      }else if(kind==='packing'){
        if(!data.includes(who))continue;
        title='🧳 Arraial · Veja seu checklist pré-viagem';body='E aê, já separou os itens que você disse que levaria? Preencha o checklist antes de sair!';
      }else continue;
      jobs['job:'+id+':'+device]=JSON.stringify({device,at,tries:0,msg:{kind,title,body,who,id}});
    }
    if(Object.keys(jobs).length)p.setProperties(jobs);
    return true;
  }catch(e){console.warn('Falha ao agendar aviso de '+kind);return false;}
}
function pushRequest_(seed,d,msg){
  const aud=d.url.split('/').slice(0,3).join('/');
  const b64=obj=>push64_(pushBytes_(JSON.stringify(obj)));
  const jwt=b64({typ:'JWT',alg:'ES256'})+'.'+b64({aud,exp:Math.floor(Date.now()/1000)+3600,sub:'https://pedro-manso.github.io/cabofrio/'});
  const token=jwt+'.'+push64_(ArraialCrypto_.sign(seed,pushBytes_(jwt)));
  const bytes=ArraialCrypto_.encrypt(seed,pushBytes_(Utilities.getUuid()+Utilities.getUuid()+Date.now()),pushDecode_(d.pub),pushDecode_(d.auth),pushBytes_(JSON.stringify(msg)));
  return {url:d.url,method:'post',followRedirects:false,muteHttpExceptions:true,contentType:'application/octet-stream',
    headers:{Authorization:'vapid t='+token+', k='+push64_(ArraialCrypto_.pub(seed)),'Content-Encoding':'aes128gcm',TTL:msg.kind==='packing'?'3600':'86400',Urgency:'high'},payload:pushSigned_(bytes)};
}
function processarPush_(){
  const lock=LockService.getUserLock();if(!lock.tryLock(1000))return;
  try{
    const props=pushProps_(),seed=props.getProperty('PUSH_SEED');if(!seed||!props.getProperty('PUSH_PUBLIC'))return;
    const stamp=Utilities.formatDate(new Date(),'America/Sao_Paulo','yyyy-MM-dd HH:mm');
    if(stamp.startsWith('2026-12-30 ')){
      const hour=stamp.slice(-5);
      const slot=hour>='08:00'&&hour<'09:00'?'0800':hour>='18:30'&&hour<'19:30'?'1830':'';
      const key='packing-20261230-'+slot;
      if(slot&&!props.getProperty(key)){
        const rows=readCoreRows_(groupAccess_());
        const people=PEOPLE.filter((_,i)=>rows.some(r=>isBringRow_(r)&&r[3+i]===true));
        if(pushQueue_(key,'packing','',people))props.setProperty(key,'1');
      }
    }
    const all=props.getProperties(),batch=[];
    for(const key in all){
      if(!key.startsWith('job:'))continue;
      const job=JSON.parse(all[key]),device=all[job.device]&&JSON.parse(all[job.device]);
      if(!device||device.who!==job.msg.who||Date.now()-job.at>(job.msg.kind==='packing'?3600000:86400000)){props.deleteProperty(key);continue;}
      if(job.next>Date.now())continue;
      try{batch.push({key,job,request:pushRequest_(seed,device,job.msg)});}
      catch(e){console.warn('Falha ao preparar Web Push');props.deleteProperty(key);}
      if(batch.length===25)break;
    }
    if(!batch.length)return;
    let responses=[];
    try{responses=UrlFetchApp.fetchAll(batch.map(b=>b.request));}catch(e){console.warn('Falha de conexão com o serviço push');}
    batch.forEach(({key,job},i)=>{
      const code=responses[i]?.getResponseCode()||503;
      if((code===429||code>=500)&&++job.tries<5){
        job.next=Date.now()+60000*2**(job.tries-1);props.setProperty(key,JSON.stringify(job));return;
      }
      if(code===404||code===410)props.deleteProperty(job.device);
      if(code>=400)console.warn('Web Push HTTP '+code);
      props.deleteProperty(key);
    });
  }finally{lock.releaseLock();}
}

// @noble/curves 1.9.7, @noble/hashes 1.8.0, @noble/ciphers 1.3.0 (MIT)
var ArraialCrypto_=(function(){
class TextEncoder{encode(value){return pushBytes_(value);}}
var ArraialCrypto_=(()=>{var me=Object.defineProperty;var sr=Object.getOwnPropertyDescriptor;var ir=Object.getOwnPropertyNames;var fr=Object.prototype.hasOwnProperty;var cr=(t,e)=>{for(var r in e)me(t,r,{get:e[r],enumerable:!0})},ar=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of ir(e))!fr.call(t,o)&&o!==r&&me(t,o,{get:()=>e[o],enumerable:!(n=sr(e,o))||n.enumerable});return t};var ur=t=>ar(me({},"__esModule",{value:!0}),t);var io={};cr(io,{encrypt:()=>so,pub:()=>no,sign:()=>oo,valid:()=>ro});var vt=typeof globalThis=="object"&&"crypto"in globalThis?globalThis.crypto:void 0;function At(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function St(t){if(!Number.isSafeInteger(t)||t<0)throw new Error("positive integer expected, got "+t)}function F(t,...e){if(!At(t))throw new Error("Uint8Array expected");if(e.length>0&&!e.includes(t.length))throw new Error("Uint8Array expected of length "+e+", got length="+t.length)}function _t(t){if(typeof t!="function"||typeof t.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");St(t.outputLen),St(t.blockLen)}function Ct(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Qe(t,e){F(t);let r=e.outputLen;if(t.length<r)throw new Error("digestInto() expects output buffer of length at least "+r)}function tt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Ft(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function et(t,e){return t<<32-e|t>>>e}var Je=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",lr=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function dt(t){if(F(t),Je)return t.toHex();let e="";for(let r=0;r<t.length;r++)e+=lr[t[r]];return e}var lt={_0:48,_9:57,A:65,F:70,a:97,f:102};function $e(t){if(t>=lt._0&&t<=lt._9)return t-lt._0;if(t>=lt.A&&t<=lt.F)return t-(lt.A-10);if(t>=lt.a&&t<=lt.f)return t-(lt.a-10)}function nt(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Je)return Uint8Array.fromHex(t);let e=t.length,r=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let o=0,s=0;o<r;o++,s+=2){let i=$e(t.charCodeAt(s)),f=$e(t.charCodeAt(s+1));if(i===void 0||f===void 0){let c=t[s]+t[s+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+s)}n[o]=i*16+f}return n}function Fe(t){if(typeof t!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(t))}function xt(t){return typeof t=="string"&&(t=Fe(t)),F(t),t}function W(...t){let e=0;for(let n=0;n<t.length;n++){let o=t[n];F(o),e+=o.length}let r=new Uint8Array(e);for(let n=0,o=0;n<t.length;n++){let s=t[n];r.set(s,o),o+=s.length}return r}var Tt=class{};function te(t){let e=n=>t().update(xt(n)).digest(),r=t();return e.outputLen=r.outputLen,e.blockLen=r.blockLen,e.create=()=>t(),e}function ee(t=32){if(vt&&typeof vt.getRandomValues=="function")return vt.getRandomValues(new Uint8Array(t));if(vt&&typeof vt.randomBytes=="function")return Uint8Array.from(vt.randomBytes(t));throw new Error("crypto.getRandomValues must be defined")}var ve=BigInt(0),Be=BigInt(1);function Dt(t,e=""){if(typeof t!="boolean"){let r=e&&`"${e}"`;throw new Error(r+"expected boolean, got type="+typeof t)}return t}function wt(t,e,r=""){let n=At(t),o=t?.length,s=e!==void 0;if(!n||s&&o!==e){let i=r&&`"${r}" `,f=s?` of length ${e}`:"",c=n?`length=${o}`:`type=${typeof t}`;throw new Error(i+"expected Uint8Array"+f+", got "+c)}return t}function jt(t){let e=t.toString(16);return e.length&1?"0"+e:e}function tn(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?ve:BigInt("0x"+t)}function Nt(t){return tn(dt(t))}function Se(t){return F(t),tn(dt(Uint8Array.from(t).reverse()))}function ne(t,e){return nt(t.toString(16).padStart(e*2,"0"))}function Ae(t,e){return ne(t,e).reverse()}function P(t,e,r){let n;if(typeof e=="string")try{n=nt(e)}catch(s){throw new Error(t+" must be hex string or Uint8Array, cause: "+s)}else if(At(e))n=Uint8Array.from(e);else throw new Error(t+" must be hex string or Uint8Array");let o=n.length;if(typeof r=="number"&&o!==r)throw new Error(t+" of length "+r+" expected, got "+o);return n}var Ee=t=>typeof t=="bigint"&&ve<=t;function en(t,e,r){return Ee(t)&&Ee(e)&&Ee(r)&&e<=t&&t<r}function nn(t,e,r,n){if(!en(e,r,n))throw new Error("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function re(t){let e;for(e=0;t>ve;t>>=Be,e+=1);return e}var yt=t=>(Be<<BigInt(t))-Be;function rn(t,e,r){if(typeof t!="number"||t<2)throw new Error("hashLen must be a number");if(typeof e!="number"||e<2)throw new Error("qByteLen must be a number");if(typeof r!="function")throw new Error("hmacFn must be a function");let n=l=>new Uint8Array(l),o=l=>Uint8Array.of(l),s=n(t),i=n(t),f=0,c=()=>{s.fill(1),i.fill(0),f=0},u=(...l)=>r(i,s,...l),d=(l=n(0))=>{i=u(o(0),l),s=u(),l.length!==0&&(i=u(o(1),l),s=u())},h=()=>{if(f++>=1e3)throw new Error("drbg: tried 1000 values");let l=0,x=[];for(;l<e;){s=u();let w=s.slice();x.push(w),l+=s.length}return W(...x)};return(l,x)=>{c(),d(l);let w;for(;!(w=x(h()));)d();return c(),w}}function Pt(t,e,r={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function n(o,s,i){let f=t[o];if(i&&f===void 0)return;let c=typeof f;if(c!==s||f===null)throw new Error(`param "${o}" is invalid: expected ${s}, got ${c}`)}Object.entries(e).forEach(([o,s])=>n(o,s,!1)),Object.entries(r).forEach(([o,s])=>n(o,s,!0))}function _e(t){let e=new WeakMap;return(r,...n)=>{let o=e.get(r);if(o!==void 0)return o;let s=t(r,...n);return e.set(r,s),s}}var X=BigInt(0),z=BigInt(1),Ut=BigInt(2),fn=BigInt(3),cn=BigInt(4),an=BigInt(5),dr=BigInt(7),un=BigInt(8),hr=BigInt(9),ln=BigInt(16);function rt(t,e){let r=t%e;return r>=X?r:e+r}function on(t,e){if(t===X)throw new Error("invert: expected non-zero number");if(e<=X)throw new Error("invert: expected positive modulus, got "+e);let r=rt(t,e),n=e,o=X,s=z,i=z,f=X;for(;r!==X;){let u=n/r,d=n%r,h=o-i*u,a=s-f*u;n=r,r=d,o=i,s=f,i=h,f=a}if(n!==z)throw new Error("invert: does not exist");return rt(o,e)}function Ue(t,e,r){if(!t.eql(t.sqr(e),r))throw new Error("Cannot find square root")}function dn(t,e){let r=(t.ORDER+z)/cn,n=t.pow(e,r);return Ue(t,n,e),n}function pr(t,e){let r=(t.ORDER-an)/un,n=t.mul(e,Ut),o=t.pow(n,r),s=t.mul(e,o),i=t.mul(t.mul(s,Ut),o),f=t.mul(s,t.sub(i,t.ONE));return Ue(t,f,e),f}function gr(t){let e=ft(t),r=hn(t),n=r(e,e.neg(e.ONE)),o=r(e,n),s=r(e,e.neg(n)),i=(t+dr)/ln;return(f,c)=>{let u=f.pow(c,i),d=f.mul(u,n),h=f.mul(u,o),a=f.mul(u,s),l=f.eql(f.sqr(d),c),x=f.eql(f.sqr(h),c);u=f.cmov(u,d,l),d=f.cmov(a,h,x);let w=f.eql(f.sqr(d),c),B=f.cmov(u,d,w);return Ue(f,B,c),B}}function hn(t){if(t<fn)throw new Error("sqrt is not defined for small field");let e=t-z,r=0;for(;e%Ut===X;)e/=Ut,r++;let n=Ut,o=ft(t);for(;sn(o,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return dn;let s=o.pow(n,e),i=(e+z)/Ut;return function(c,u){if(c.is0(u))return u;if(sn(c,u)!==1)throw new Error("Cannot find square root");let d=r,h=c.mul(c.ONE,s),a=c.pow(u,e),l=c.pow(u,i);for(;!c.eql(a,c.ONE);){if(c.is0(a))return c.ZERO;let x=1,w=c.sqr(a);for(;!c.eql(w,c.ONE);)if(x++,w=c.sqr(w),x===d)throw new Error("Cannot find square root");let B=z<<BigInt(d-x-1),I=c.pow(h,B);d=x,h=c.sqr(I),a=c.mul(a,h),l=c.mul(l,I)}return l}}function br(t){return t%cn===fn?dn:t%un===an?pr:t%ln===hr?gr(t):hn(t)}var xr=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Ie(t){let e={ORDER:"bigint",MASK:"bigint",BYTES:"number",BITS:"number"},r=xr.reduce((n,o)=>(n[o]="function",n),e);return Pt(t,r),t}function wr(t,e,r){if(r<X)throw new Error("invalid exponent, negatives unsupported");if(r===X)return t.ONE;if(r===z)return e;let n=t.ONE,o=e;for(;r>X;)r&z&&(n=t.mul(n,o)),o=t.sqr(o),r>>=z;return n}function oe(t,e,r=!1){let n=new Array(e.length).fill(r?t.ZERO:void 0),o=e.reduce((i,f,c)=>t.is0(f)?i:(n[c]=i,t.mul(i,f)),t.ONE),s=t.inv(o);return e.reduceRight((i,f,c)=>t.is0(f)?i:(n[c]=t.mul(i,n[c]),t.mul(i,f)),s),n}function sn(t,e){let r=(t.ORDER-z)/Ut,n=t.pow(e,r),o=t.eql(n,t.ONE),s=t.eql(n,t.ZERO),i=t.eql(n,t.neg(t.ONE));if(!o&&!s&&!i)throw new Error("invalid Legendre symbol result");return o?1:s?0:-1}function se(t,e){e!==void 0&&St(e);let r=e!==void 0?e:t.toString(2).length,n=Math.ceil(r/8);return{nBitLength:r,nByteLength:n}}function ft(t,e,r=!1,n={}){if(t<=X)throw new Error("invalid field: expected ORDER > 0, got "+t);let o,s,i=!1,f;if(typeof e=="object"&&e!=null){if(n.sqrt||r)throw new Error("cannot specify opts in two arguments");let a=e;a.BITS&&(o=a.BITS),a.sqrt&&(s=a.sqrt),typeof a.isLE=="boolean"&&(r=a.isLE),typeof a.modFromBytes=="boolean"&&(i=a.modFromBytes),f=a.allowedLengths}else typeof e=="number"&&(o=e),n.sqrt&&(s=n.sqrt);let{nBitLength:c,nByteLength:u}=se(t,o);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");let d,h=Object.freeze({ORDER:t,isLE:r,BITS:c,BYTES:u,MASK:yt(c),ZERO:X,ONE:z,allowedLengths:f,create:a=>rt(a,t),isValid:a=>{if(typeof a!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof a);return X<=a&&a<t},is0:a=>a===X,isValidNot0:a=>!h.is0(a)&&h.isValid(a),isOdd:a=>(a&z)===z,neg:a=>rt(-a,t),eql:(a,l)=>a===l,sqr:a=>rt(a*a,t),add:(a,l)=>rt(a+l,t),sub:(a,l)=>rt(a-l,t),mul:(a,l)=>rt(a*l,t),pow:(a,l)=>wr(h,a,l),div:(a,l)=>rt(a*on(l,t),t),sqrN:a=>a*a,addN:(a,l)=>a+l,subN:(a,l)=>a-l,mulN:(a,l)=>a*l,inv:a=>on(a,t),sqrt:s||(a=>(d||(d=br(t)),d(h,a))),toBytes:a=>r?Ae(a,u):ne(a,u),fromBytes:(a,l=!0)=>{if(f){if(!f.includes(a.length)||a.length>u)throw new Error("Field.fromBytes: expected "+f+" bytes, got "+a.length);let w=new Uint8Array(u);w.set(a,r?0:w.length-a.length),a=w}if(a.length!==u)throw new Error("Field.fromBytes: expected "+u+" bytes, got "+a.length);let x=r?Se(a):Nt(a);if(i&&(x=rt(x,t)),!l&&!h.isValid(x))throw new Error("invalid field element: outside of range 0..ORDER");return x},invertBatch:a=>oe(h,a),cmov:(a,l,x)=>x?l:a});return Object.freeze(h)}function pn(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function He(t){let e=pn(t);return e+Math.ceil(e/2)}function gn(t,e,r=!1){let n=t.length,o=pn(e),s=He(e);if(n<16||n<s||n>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+n);let i=r?Se(t):Nt(t),f=rt(i,e-z)+z;return r?Ae(f,o):ne(f,o)}function yr(t,e,r,n){if(typeof t.setBigUint64=="function")return t.setBigUint64(e,r,n);let o=BigInt(32),s=BigInt(4294967295),i=Number(r>>o&s),f=Number(r&s),c=n?4:0,u=n?0:4;t.setUint32(e+c,i,n),t.setUint32(e+u,f,n)}function bn(t,e,r){return t&e^~t&r}function xn(t,e,r){return t&e^t&r^e&r}var zt=class extends Tt{constructor(e,r,n,o){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=Ft(this.buffer)}update(e){Ct(this),e=xt(e),F(e);let{view:r,buffer:n,blockLen:o}=this,s=e.length;for(let i=0;i<s;){let f=Math.min(o-this.pos,s-i);if(f===o){let c=Ft(e);for(;o<=s-i;i+=o)this.process(c,i);continue}n.set(e.subarray(i,i+f),this.pos),this.pos+=f,i+=f,this.pos===o&&(this.process(r,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){Ct(this),Qe(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:o,isLE:s}=this,{pos:i}=this;r[i++]=128,tt(this.buffer.subarray(i)),this.padOffset>o-i&&(this.process(n,0),i=0);for(let h=i;h<o;h++)r[h]=0;yr(n,o-8,BigInt(this.length*8),s),this.process(n,0);let f=Ft(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let u=c/4,d=this.get();if(u>d.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<u;h++)f.setUint32(4*h,d[h],s)}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneInto(e){e||(e=new this.constructor),e.set(...this.get());let{blockLen:r,buffer:n,length:o,finished:s,destroyed:i,pos:f}=this;return e.destroyed=i,e.finished=s,e.length=o,e.pos=f,o%r&&e.buffer.set(n),e}clone(){return this._cloneInto()}},ht=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Z=Uint32Array.from([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428]),D=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var ie=BigInt(4294967295),wn=BigInt(32);function mr(t,e=!1){return e?{h:Number(t&ie),l:Number(t>>wn&ie)}:{h:Number(t>>wn&ie)|0,l:Number(t&ie)|0}}function yn(t,e=!1){let r=t.length,n=new Uint32Array(r),o=new Uint32Array(r);for(let s=0;s<r;s++){let{h:i,l:f}=mr(t[s],e);[n[s],o[s]]=[i,f]}return[n,o]}var Le=(t,e,r)=>t>>>r,Oe=(t,e,r)=>t<<32-r|e>>>r,It=(t,e,r)=>t>>>r|e<<32-r,Ht=(t,e,r)=>t<<32-r|e>>>r,Gt=(t,e,r)=>t<<64-r|e>>>r-32,Wt=(t,e,r)=>t>>>r-32|e<<64-r;function ct(t,e,r,n){let o=(e>>>0)+(n>>>0);return{h:t+r+(o/2**32|0)|0,l:o|0}}var mn=(t,e,r)=>(t>>>0)+(e>>>0)+(r>>>0),En=(t,e,r,n)=>e+r+n+(t/2**32|0)|0,Bn=(t,e,r,n)=>(t>>>0)+(e>>>0)+(r>>>0)+(n>>>0),vn=(t,e,r,n,o)=>e+r+n+o+(t/2**32|0)|0,Sn=(t,e,r,n,o)=>(t>>>0)+(e>>>0)+(r>>>0)+(n>>>0)+(o>>>0),An=(t,e,r,n,o,s)=>e+r+n+o+s+(t/2**32|0)|0;var Br=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),mt=new Uint32Array(64),fe=class extends zt{constructor(e=32){super(64,e,8,!1),this.A=ht[0]|0,this.B=ht[1]|0,this.C=ht[2]|0,this.D=ht[3]|0,this.E=ht[4]|0,this.F=ht[5]|0,this.G=ht[6]|0,this.H=ht[7]|0}get(){let{A:e,B:r,C:n,D:o,E:s,F:i,G:f,H:c}=this;return[e,r,n,o,s,i,f,c]}set(e,r,n,o,s,i,f,c){this.A=e|0,this.B=r|0,this.C=n|0,this.D=o|0,this.E=s|0,this.F=i|0,this.G=f|0,this.H=c|0}process(e,r){for(let h=0;h<16;h++,r+=4)mt[h]=e.getUint32(r,!1);for(let h=16;h<64;h++){let a=mt[h-15],l=mt[h-2],x=et(a,7)^et(a,18)^a>>>3,w=et(l,17)^et(l,19)^l>>>10;mt[h]=w+mt[h-7]+x+mt[h-16]|0}let{A:n,B:o,C:s,D:i,E:f,F:c,G:u,H:d}=this;for(let h=0;h<64;h++){let a=et(f,6)^et(f,11)^et(f,25),l=d+a+bn(f,c,u)+Br[h]+mt[h]|0,w=(et(n,2)^et(n,13)^et(n,22))+xn(n,o,s)|0;d=u,u=c,c=f,f=i+l|0,i=s,s=o,o=n,n=l+w|0}n=n+this.A|0,o=o+this.B|0,s=s+this.C|0,i=i+this.D|0,f=f+this.E|0,c=c+this.F|0,u=u+this.G|0,d=d+this.H|0,this.set(n,o,s,i,f,c,u,d)}roundClean(){tt(mt)}destroy(){this.set(0,0,0,0,0,0,0,0),tt(this.buffer)}};var _n=yn(["0x428a2f98d728ae22","0x7137449123ef65cd","0xb5c0fbcfec4d3b2f","0xe9b5dba58189dbbc","0x3956c25bf348b538","0x59f111f1b605d019","0x923f82a4af194f9b","0xab1c5ed5da6d8118","0xd807aa98a3030242","0x12835b0145706fbe","0x243185be4ee4b28c","0x550c7dc3d5ffb4e2","0x72be5d74f27b896f","0x80deb1fe3b1696b1","0x9bdc06a725c71235","0xc19bf174cf692694","0xe49b69c19ef14ad2","0xefbe4786384f25e3","0x0fc19dc68b8cd5b5","0x240ca1cc77ac9c65","0x2de92c6f592b0275","0x4a7484aa6ea6e483","0x5cb0a9dcbd41fbd4","0x76f988da831153b5","0x983e5152ee66dfab","0xa831c66d2db43210","0xb00327c898fb213f","0xbf597fc7beef0ee4","0xc6e00bf33da88fc2","0xd5a79147930aa725","0x06ca6351e003826f","0x142929670a0e6e70","0x27b70a8546d22ffc","0x2e1b21385c26c926","0x4d2c6dfc5ac42aed","0x53380d139d95b3df","0x650a73548baf63de","0x766a0abb3c77b2a8","0x81c2c92e47edaee6","0x92722c851482353b","0xa2bfe8a14cf10364","0xa81a664bbc423001","0xc24b8b70d0f89791","0xc76c51a30654be30","0xd192e819d6ef5218","0xd69906245565a910","0xf40e35855771202a","0x106aa07032bbd1b8","0x19a4c116b8d2d0c8","0x1e376c085141ab53","0x2748774cdf8eeb99","0x34b0bcb5e19b48a8","0x391c0cb3c5c95a63","0x4ed8aa4ae3418acb","0x5b9cca4f7763e373","0x682e6ff3d6b2b8a3","0x748f82ee5defb2fc","0x78a5636f43172f60","0x84c87814a1f0ab72","0x8cc702081a6439ec","0x90befffa23631e28","0xa4506cebde82bde9","0xbef9a3f7b2c67915","0xc67178f2e372532b","0xca273eceea26619c","0xd186b8c721c0c207","0xeada7dd6cde0eb1e","0xf57d4f7fee6ed178","0x06f067aa72176fba","0x0a637dc5a2c898a6","0x113f9804bef90dae","0x1b710b35131c471b","0x28db77f523047d84","0x32caab7b40c72493","0x3c9ebe0a15c9bebc","0x431d67c49c100d4c","0x4cc5d4becb3e42b6","0x597f299cfc657e2a","0x5fcb6fab3ad6faec","0x6c44198c4a475817"].map(t=>BigInt(t))),vr=_n[0],Sr=_n[1],Et=new Uint32Array(80),Bt=new Uint32Array(80),ce=class extends zt{constructor(e=64){super(128,e,16,!1),this.Ah=D[0]|0,this.Al=D[1]|0,this.Bh=D[2]|0,this.Bl=D[3]|0,this.Ch=D[4]|0,this.Cl=D[5]|0,this.Dh=D[6]|0,this.Dl=D[7]|0,this.Eh=D[8]|0,this.El=D[9]|0,this.Fh=D[10]|0,this.Fl=D[11]|0,this.Gh=D[12]|0,this.Gl=D[13]|0,this.Hh=D[14]|0,this.Hl=D[15]|0}get(){let{Ah:e,Al:r,Bh:n,Bl:o,Ch:s,Cl:i,Dh:f,Dl:c,Eh:u,El:d,Fh:h,Fl:a,Gh:l,Gl:x,Hh:w,Hl:B}=this;return[e,r,n,o,s,i,f,c,u,d,h,a,l,x,w,B]}set(e,r,n,o,s,i,f,c,u,d,h,a,l,x,w,B){this.Ah=e|0,this.Al=r|0,this.Bh=n|0,this.Bl=o|0,this.Ch=s|0,this.Cl=i|0,this.Dh=f|0,this.Dl=c|0,this.Eh=u|0,this.El=d|0,this.Fh=h|0,this.Fl=a|0,this.Gh=l|0,this.Gl=x|0,this.Hh=w|0,this.Hl=B|0}process(e,r){for(let v=0;v<16;v++,r+=4)Et[v]=e.getUint32(r),Bt[v]=e.getUint32(r+=4);for(let v=16;v<80;v++){let C=Et[v-15]|0,V=Bt[v-15]|0,Q=It(C,V,1)^It(C,V,8)^Le(C,V,7),it=Ht(C,V,1)^Ht(C,V,8)^Oe(C,V,7),M=Et[v-2]|0,_=Bt[v-2]|0,ut=It(M,_,19)^Gt(M,_,61)^Le(M,_,6),J=Ht(M,_,19)^Wt(M,_,61)^Oe(M,_,6),L=Bn(it,J,Bt[v-7],Bt[v-16]),b=vn(L,Q,ut,Et[v-7],Et[v-16]);Et[v]=b|0,Bt[v]=L|0}let{Ah:n,Al:o,Bh:s,Bl:i,Ch:f,Cl:c,Dh:u,Dl:d,Eh:h,El:a,Fh:l,Fl:x,Gh:w,Gl:B,Hh:I,Hl:O}=this;for(let v=0;v<80;v++){let C=It(h,a,14)^It(h,a,18)^Gt(h,a,41),V=Ht(h,a,14)^Ht(h,a,18)^Wt(h,a,41),Q=h&l^~h&w,it=a&x^~a&B,M=Sn(O,V,it,Sr[v],Bt[v]),_=An(M,I,C,Q,vr[v],Et[v]),ut=M|0,J=It(n,o,28)^Gt(n,o,34)^Gt(n,o,39),L=Ht(n,o,28)^Wt(n,o,34)^Wt(n,o,39),b=n&s^n&f^s&f,g=o&i^o&c^i&c;I=w|0,O=B|0,w=l|0,B=x|0,l=h|0,x=a|0,{h,l:a}=ct(u|0,d|0,_|0,ut|0),u=f|0,d=c|0,f=s|0,c=i|0,s=n|0,i=o|0;let p=mn(ut,L,g);n=En(p,_,J,b),o=p|0}({h:n,l:o}=ct(this.Ah|0,this.Al|0,n|0,o|0)),{h:s,l:i}=ct(this.Bh|0,this.Bl|0,s|0,i|0),{h:f,l:c}=ct(this.Ch|0,this.Cl|0,f|0,c|0),{h:u,l:d}=ct(this.Dh|0,this.Dl|0,u|0,d|0),{h,l:a}=ct(this.Eh|0,this.El|0,h|0,a|0),{h:l,l:x}=ct(this.Fh|0,this.Fl|0,l|0,x|0),{h:w,l:B}=ct(this.Gh|0,this.Gl|0,w|0,B|0),{h:I,l:O}=ct(this.Hh|0,this.Hl|0,I|0,O|0),this.set(n,o,s,i,f,c,u,d,h,a,l,x,w,B,I,O)}roundClean(){tt(Et,Bt)}destroy(){tt(this.buffer),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}},Te=class extends ce{constructor(){super(48),this.Ah=Z[0]|0,this.Al=Z[1]|0,this.Bh=Z[2]|0,this.Bl=Z[3]|0,this.Ch=Z[4]|0,this.Cl=Z[5]|0,this.Dh=Z[6]|0,this.Dl=Z[7]|0,this.Eh=Z[8]|0,this.El=Z[9]|0,this.Fh=Z[10]|0,this.Fl=Z[11]|0,this.Gh=Z[12]|0,this.Gl=Z[13]|0,this.Hh=Z[14]|0,this.Hl=Z[15]|0}};var ae=te(()=>new fe);var Un=te(()=>new ce),In=te(()=>new Te);var ue=class extends Tt{constructor(e,r){super(),this.finished=!1,this.destroyed=!1,_t(e);let n=xt(r);if(this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let o=this.blockLen,s=new Uint8Array(o);s.set(n.length>o?e.create().update(n).digest():n);for(let i=0;i<s.length;i++)s[i]^=54;this.iHash.update(s),this.oHash=e.create();for(let i=0;i<s.length;i++)s[i]^=106;this.oHash.update(s),tt(s)}update(e){return Ct(this),this.iHash.update(e),this}digestInto(e){Ct(this),F(e,this.outputLen),this.finished=!0,this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:r,iHash:n,finished:o,destroyed:s,blockLen:i,outputLen:f}=this;return e=e,e.finished=o,e.destroyed=s,e.blockLen=i,e.outputLen=f,e.oHash=r._cloneInto(e.oHash),e.iHash=n._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Rt=(t,e,r)=>new ue(t,e).update(r).digest();Rt.create=(t,e)=>new ue(t,e);var qt=BigInt(0),Lt=BigInt(1);function Yt(t,e){let r=e.negate();return t?r:e}function de(t,e){let r=oe(t.Fp,e.map(n=>n.Z));return e.map((n,o)=>t.fromAffine(n.toAffine(r[o])))}function Tn(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function Ce(t,e){Tn(t,e);let r=Math.ceil(e/t)+1,n=2**(t-1),o=2**t,s=yt(t),i=BigInt(t);return{windows:r,windowSize:n,mask:s,maxNumber:o,shiftBy:i}}function Hn(t,e,r){let{windowSize:n,mask:o,maxNumber:s,shiftBy:i}=r,f=Number(t&o),c=t>>i;f>n&&(f-=s,c+=Lt);let u=e*n,d=u+Math.abs(f)-1,h=f===0,a=f<0,l=e%2!==0;return{nextN:c,offset:d,isZero:h,isNeg:a,isNegF:l,offsetF:u}}function Ar(t,e){if(!Array.isArray(t))throw new Error("array expected");t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function _r(t,e){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((r,n)=>{if(!e.isValid(r))throw new Error("invalid scalar at index "+n)})}var Ne=new WeakMap,Cn=new WeakMap;function Re(t){return Cn.get(t)||1}function Ln(t){if(t!==qt)throw new Error("invalid wNAF")}var le=class{constructor(e,r){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=r}_unsafeLadder(e,r,n=this.ZERO){let o=e;for(;r>qt;)r&Lt&&(n=n.add(o)),o=o.double(),r>>=Lt;return n}precomputeWindow(e,r){let{windows:n,windowSize:o}=Ce(r,this.bits),s=[],i=e,f=i;for(let c=0;c<n;c++){f=i,s.push(f);for(let u=1;u<o;u++)f=f.add(i),s.push(f);i=f.double()}return s}wNAF(e,r,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let o=this.ZERO,s=this.BASE,i=Ce(e,this.bits);for(let f=0;f<i.windows;f++){let{nextN:c,offset:u,isZero:d,isNeg:h,isNegF:a,offsetF:l}=Hn(n,f,i);n=c,d?s=s.add(Yt(a,r[l])):o=o.add(Yt(h,r[u]))}return Ln(n),{p:o,f:s}}wNAFUnsafe(e,r,n,o=this.ZERO){let s=Ce(e,this.bits);for(let i=0;i<s.windows&&n!==qt;i++){let{nextN:f,offset:c,isZero:u,isNeg:d}=Hn(n,i,s);if(n=f,!u){let h=r[c];o=o.add(d?h.negate():h)}}return Ln(n),o}getPrecomputes(e,r,n){let o=Ne.get(r);return o||(o=this.precomputeWindow(r,e),e!==1&&(typeof n=="function"&&(o=n(o)),Ne.set(r,o))),o}cached(e,r,n){let o=Re(e);return this.wNAF(o,this.getPrecomputes(o,e,n),r)}unsafe(e,r,n,o){let s=Re(e);return s===1?this._unsafeLadder(e,r,o):this.wNAFUnsafe(s,this.getPrecomputes(s,e,n),r,o)}createCache(e,r){Tn(r,this.bits),Cn.set(e,r),Ne.delete(e)}hasCache(e){return Re(e)!==1}};function Nn(t,e,r,n){let o=e,s=t.ZERO,i=t.ZERO;for(;r>qt||n>qt;)r&Lt&&(s=s.add(o)),n&Lt&&(i=i.add(o)),o=o.double(),r>>=Lt,n>>=Lt;return{p1:s,p2:i}}function Rn(t,e,r,n){Ar(r,t),_r(n,e);let o=r.length,s=n.length;if(o!==s)throw new Error("arrays of points and scalars must have equal length");let i=t.ZERO,f=re(BigInt(o)),c=1;f>12?c=f-3:f>4?c=f-2:f>0&&(c=2);let u=yt(c),d=new Array(Number(u)+1).fill(i),h=Math.floor((e.BITS-1)/c)*c,a=i;for(let l=h;l>=0;l-=c){d.fill(i);for(let w=0;w<s;w++){let B=n[w],I=Number(B>>BigInt(l)&u);d[I]=d[I].add(r[w])}let x=i;for(let w=d.length-1,B=i;w>0;w--)B=B.add(d[w]),x=x.add(B);if(a=a.add(x),l!==0)for(let w=0;w<c;w++)a=a.double()}return a}function On(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Ie(e),e}else return ft(t,{isLE:r})}function qn(t,e,r={},n){if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let u=e[c];if(!(typeof u=="bigint"&&u>qt))throw new Error(`CURVE.${c} must be positive bigint`)}let o=On(e.p,r.Fp,n),s=On(e.n,r.Fn,n),f=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of f)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:s}}var Vn=(t,e)=>(t+(t>=0?e:-e)/Kn)/e;function Ur(t,e,r){let[[n,o],[s,i]]=e,f=Vn(i*t,r),c=Vn(-o*t,r),u=t-f*n-c*s,d=-f*o-c*i,h=u<gt,a=d<gt;h&&(u=-u),a&&(d=-d);let l=yt(Math.ceil(re(r)/2))+Kt;if(u<gt||u>=l||d<gt||d>=l)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:h,k1:u,k2neg:a,k2:d}}function Ve(t){if(!["compact","recovered","der"].includes(t))throw new Error('Signature format must be "compact", "recovered", or "der"');return t}function qe(t,e){let r={};for(let n of Object.keys(e))r[n]=t[n]===void 0?e[n]:t[n];return Dt(r.lowS,"lowS"),Dt(r.prehash,"prehash"),r.format!==void 0&&Ve(r.format),r}var Ke=class extends Error{constructor(e=""){super(e)}},pt={Err:Ke,_tlv:{encode:(t,e)=>{let{Err:r}=pt;if(t<0||t>256)throw new r("tlv.encode: wrong tag");if(e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,o=jt(n);if(o.length/2&128)throw new r("tlv.encode: long form length too big");let s=n>127?jt(o.length/2|128):"";return jt(t)+s+o+e},decode(t,e){let{Err:r}=pt,n=0;if(t<0||t>256)throw new r("tlv.encode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let o=e[n++],s=!!(o&128),i=0;if(!s)i=o;else{let c=o&127;if(!c)throw new r("tlv.decode(long): indefinite length not supported");if(c>4)throw new r("tlv.decode(long): byte length is too big");let u=e.subarray(n,n+c);if(u.length!==c)throw new r("tlv.decode: length bytes not complete");if(u[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let d of u)i=i<<8|d;if(n+=c,i<128)throw new r("tlv.decode(long): not minimal encoding")}let f=e.subarray(n,n+i);if(f.length!==i)throw new r("tlv.decode: wrong value length");return{v:f,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=pt;if(t<gt)throw new e("integer: negative integers are not allowed");let r=jt(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=pt;if(t[0]&128)throw new e("invalid signature integer: negative");if(t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return Nt(t)}},toSig(t){let{Err:e,_int:r,_tlv:n}=pt,o=P("signature",t),{v:s,l:i}=n.decode(48,o);if(i.length)throw new e("invalid signature: left bytes after parsing");let{v:f,l:c}=n.decode(2,s),{v:u,l:d}=n.decode(2,c);if(d.length)throw new e("invalid signature: left bytes after parsing");return{r:r.decode(f),s:r.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=pt,n=e.encode(2,r.encode(t.r)),o=e.encode(2,r.encode(t.s)),s=n+o;return e.encode(48,s)}},gt=BigInt(0),Kt=BigInt(1),Kn=BigInt(2),he=BigInt(3),Ir=BigInt(4);function Vt(t,e){let{BYTES:r}=t,n;if(typeof e=="bigint")n=e;else{let o=P("private key",e);try{n=t.fromBytes(o)}catch{throw new Error(`invalid private key: expected ui8a of size ${r}, got ${typeof e}`)}}if(!t.isValidNot0(n))throw new Error("invalid private key: out of range [1..N-1]");return n}function Hr(t,e={}){let r=qn("weierstrass",t,e),{Fp:n,Fn:o}=r,s=r.CURVE,{h:i,n:f}=s;Pt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",wrapPrivateKey:"boolean"});let{endo:c}=e;if(c&&(!n.is0(s.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let u=Mn(n,o);function d(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function h(L,b,g){let{x:p,y}=b.toAffine(),m=n.toBytes(p);if(Dt(g,"isCompressed"),g){d();let A=!n.isOdd(y);return W(kn(A),m)}else return W(Uint8Array.of(4),m,n.toBytes(y))}function a(L){wt(L,void 0,"Point");let{publicKey:b,publicKeyUncompressed:g}=u,p=L.length,y=L[0],m=L.subarray(1);if(p===b&&(y===2||y===3)){let A=n.fromBytes(m);if(!n.isValid(A))throw new Error("bad point: is not on curve, wrong x");let S=w(A),E;try{E=n.sqrt(S)}catch(K){let N=K instanceof Error?": "+K.message:"";throw new Error("bad point: is not on curve, sqrt error"+N)}d();let U=n.isOdd(E);return(y&1)===1!==U&&(E=n.neg(E)),{x:A,y:E}}else if(p===g&&y===4){let A=n.BYTES,S=n.fromBytes(m.subarray(0,A)),E=n.fromBytes(m.subarray(A,A*2));if(!B(S,E))throw new Error("bad point: is not on curve");return{x:S,y:E}}else throw new Error(`bad point: got length ${p}, expected compressed=${b} or uncompressed=${g}`)}let l=e.toBytes||h,x=e.fromBytes||a;function w(L){let b=n.sqr(L),g=n.mul(b,L);return n.add(n.add(g,n.mul(L,s.a)),s.b)}function B(L,b){let g=n.sqr(b),p=w(L);return n.eql(g,p)}if(!B(s.Gx,s.Gy))throw new Error("bad curve params: generator point");let I=n.mul(n.pow(s.a,he),Ir),O=n.mul(n.sqr(s.b),BigInt(27));if(n.is0(n.add(I,O)))throw new Error("bad curve params: a or b");function v(L,b,g=!1){if(!n.isValid(b)||g&&n.is0(b))throw new Error(`bad point coordinate ${L}`);return b}function C(L){if(!(L instanceof _))throw new Error("ProjectivePoint expected")}function V(L){if(!c||!c.basises)throw new Error("no endo");return Ur(L,c.basises,o.ORDER)}let Q=_e((L,b)=>{let{X:g,Y:p,Z:y}=L;if(n.eql(y,n.ONE))return{x:g,y:p};let m=L.is0();b==null&&(b=m?n.ONE:n.inv(y));let A=n.mul(g,b),S=n.mul(p,b),E=n.mul(y,b);if(m)return{x:n.ZERO,y:n.ZERO};if(!n.eql(E,n.ONE))throw new Error("invZ was invalid");return{x:A,y:S}}),it=_e(L=>{if(L.is0()){if(e.allowInfinityPoint&&!n.is0(L.Y))return;throw new Error("bad point: ZERO")}let{x:b,y:g}=L.toAffine();if(!n.isValid(b)||!n.isValid(g))throw new Error("bad point: x or y not field elements");if(!B(b,g))throw new Error("bad point: equation left != right");if(!L.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function M(L,b,g,p,y){return g=new _(n.mul(g.X,L),g.Y,g.Z),b=Yt(p,b),g=Yt(y,g),b.add(g)}class _{constructor(b,g,p){this.X=v("x",b),this.Y=v("y",g,!0),this.Z=v("z",p),Object.freeze(this)}static CURVE(){return s}static fromAffine(b){let{x:g,y:p}=b||{};if(!b||!n.isValid(g)||!n.isValid(p))throw new Error("invalid affine point");if(b instanceof _)throw new Error("projective point not allowed");return n.is0(g)&&n.is0(p)?_.ZERO:new _(g,p,n.ONE)}static fromBytes(b){let g=_.fromAffine(x(wt(b,void 0,"point")));return g.assertValidity(),g}static fromHex(b){return _.fromBytes(P("pointHex",b))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(b=8,g=!0){return J.createCache(this,b),g||this.multiply(he),this}assertValidity(){it(this)}hasEvenY(){let{y:b}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(b)}equals(b){C(b);let{X:g,Y:p,Z:y}=this,{X:m,Y:A,Z:S}=b,E=n.eql(n.mul(g,S),n.mul(m,y)),U=n.eql(n.mul(p,S),n.mul(A,y));return E&&U}negate(){return new _(this.X,n.neg(this.Y),this.Z)}double(){let{a:b,b:g}=s,p=n.mul(g,he),{X:y,Y:m,Z:A}=this,S=n.ZERO,E=n.ZERO,U=n.ZERO,H=n.mul(y,y),K=n.mul(m,m),N=n.mul(A,A),T=n.mul(y,m);return T=n.add(T,T),U=n.mul(y,A),U=n.add(U,U),S=n.mul(b,U),E=n.mul(p,N),E=n.add(S,E),S=n.sub(K,E),E=n.add(K,E),E=n.mul(S,E),S=n.mul(T,S),U=n.mul(p,U),N=n.mul(b,N),T=n.sub(H,N),T=n.mul(b,T),T=n.add(T,U),U=n.add(H,H),H=n.add(U,H),H=n.add(H,N),H=n.mul(H,T),E=n.add(E,H),N=n.mul(m,A),N=n.add(N,N),H=n.mul(N,T),S=n.sub(S,H),U=n.mul(N,K),U=n.add(U,U),U=n.add(U,U),new _(S,E,U)}add(b){C(b);let{X:g,Y:p,Z:y}=this,{X:m,Y:A,Z:S}=b,E=n.ZERO,U=n.ZERO,H=n.ZERO,K=s.a,N=n.mul(s.b,he),T=n.mul(g,m),R=n.mul(p,A),k=n.mul(y,S),Y=n.add(g,p),q=n.add(m,A);Y=n.mul(Y,q),q=n.add(T,R),Y=n.sub(Y,q),q=n.add(g,y);let j=n.add(m,S);return q=n.mul(q,j),j=n.add(T,k),q=n.sub(q,j),j=n.add(p,y),E=n.add(A,S),j=n.mul(j,E),E=n.add(R,k),j=n.sub(j,E),H=n.mul(K,q),E=n.mul(N,k),H=n.add(E,H),E=n.sub(R,H),H=n.add(R,H),U=n.mul(E,H),R=n.add(T,T),R=n.add(R,T),k=n.mul(K,k),q=n.mul(N,q),R=n.add(R,k),k=n.sub(T,k),k=n.mul(K,k),q=n.add(q,k),T=n.mul(R,q),U=n.add(U,T),T=n.mul(j,q),E=n.mul(Y,E),E=n.sub(E,T),T=n.mul(Y,R),H=n.mul(j,H),H=n.add(H,T),new _(E,U,H)}subtract(b){return this.add(b.negate())}is0(){return this.equals(_.ZERO)}multiply(b){let{endo:g}=e;if(!o.isValidNot0(b))throw new Error("invalid scalar: out of range");let p,y,m=A=>J.cached(this,A,S=>de(_,S));if(g){let{k1neg:A,k1:S,k2neg:E,k2:U}=V(b),{p:H,f:K}=m(S),{p:N,f:T}=m(U);y=K.add(T),p=M(g.beta,H,N,A,E)}else{let{p:A,f:S}=m(b);p=A,y=S}return de(_,[p,y])[0]}multiplyUnsafe(b){let{endo:g}=e,p=this;if(!o.isValid(b))throw new Error("invalid scalar: out of range");if(b===gt||p.is0())return _.ZERO;if(b===Kt)return p;if(J.hasCache(this))return this.multiply(b);if(g){let{k1neg:y,k1:m,k2neg:A,k2:S}=V(b),{p1:E,p2:U}=Nn(_,p,m,S);return M(g.beta,E,U,y,A)}else return J.unsafe(p,b)}multiplyAndAddUnsafe(b,g,p){let y=this.multiplyUnsafe(g).add(b.multiplyUnsafe(p));return y.is0()?void 0:y}toAffine(b){return Q(this,b)}isTorsionFree(){let{isTorsionFree:b}=e;return i===Kt?!0:b?b(_,this):J.unsafe(this,f).is0()}clearCofactor(){let{clearCofactor:b}=e;return i===Kt?this:b?b(_,this):this.multiplyUnsafe(i)}isSmallOrder(){return this.multiplyUnsafe(i).is0()}toBytes(b=!0){return Dt(b,"isCompressed"),this.assertValidity(),l(_,this,b)}toHex(b=!0){return dt(this.toBytes(b))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}get px(){return this.X}get py(){return this.X}get pz(){return this.Z}toRawBytes(b=!0){return this.toBytes(b)}_setWindowSize(b){this.precompute(b)}static normalizeZ(b){return de(_,b)}static msm(b,g){return Rn(_,o,b,g)}static fromPrivateKey(b){return _.BASE.multiply(Vt(o,b))}}_.BASE=new _(s.Gx,s.Gy,n.ONE),_.ZERO=new _(n.ZERO,n.ONE,n.ZERO),_.Fp=n,_.Fn=o;let ut=o.BITS,J=new le(_,e.endo?Math.ceil(ut/2):ut);return _.BASE.precompute(8),_}function kn(t){return Uint8Array.of(t?2:3)}function Mn(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Lr(t,e={}){let{Fn:r}=t,n=e.randomBytes||ee,o=Object.assign(Mn(t.Fp,r),{seed:He(r.ORDER)});function s(l){try{return!!Vt(r,l)}catch{return!1}}function i(l,x){let{publicKey:w,publicKeyUncompressed:B}=o;try{let I=l.length;return x===!0&&I!==w||x===!1&&I!==B?!1:!!t.fromBytes(l)}catch{return!1}}function f(l=n(o.seed)){return gn(wt(l,o.seed,"seed"),r.ORDER)}function c(l,x=!0){return t.BASE.multiply(Vt(r,l)).toBytes(x)}function u(l){let x=f(l);return{secretKey:x,publicKey:c(x)}}function d(l){if(typeof l=="bigint")return!1;if(l instanceof t)return!0;let{secretKey:x,publicKey:w,publicKeyUncompressed:B}=o;if(r.allowedLengths||x===w)return;let I=P("key",l).length;return I===w||I===B}function h(l,x,w=!0){if(d(l)===!0)throw new Error("first arg must be private key");if(d(x)===!1)throw new Error("second arg must be public key");let B=Vt(r,l);return t.fromHex(x).multiply(B).toBytes(w)}return Object.freeze({getPublicKey:c,getSharedSecret:h,keygen:u,Point:t,utils:{isValidSecretKey:s,isValidPublicKey:i,randomSecretKey:f,isValidPrivateKey:s,randomPrivateKey:f,normPrivateKeyToScalar:l=>Vt(r,l),precompute(l=8,x=t.BASE){return x.precompute(l,!1)}},lengths:o})}function Or(t,e,r={}){_t(e),Pt(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let n=r.randomBytes||ee,o=r.hmac||((g,...p)=>Rt(e,g,W(...p))),{Fp:s,Fn:i}=t,{ORDER:f,BITS:c}=i,{keygen:u,getPublicKey:d,getSharedSecret:h,utils:a,lengths:l}=Lr(t,r),x={prehash:!1,lowS:typeof r.lowS=="boolean"?r.lowS:!1,format:void 0,extraEntropy:!1},w="compact";function B(g){let p=f>>Kt;return g>p}function I(g,p){if(!i.isValidNot0(p))throw new Error(`invalid signature ${g}: out of range 1..Point.Fn.ORDER`);return p}function O(g,p){Ve(p);let y=l.signature,m=p==="compact"?y:p==="recovered"?y+1:void 0;return wt(g,m,`${p} signature`)}class v{constructor(p,y,m){this.r=I("r",p),this.s=I("s",y),m!=null&&(this.recovery=m),Object.freeze(this)}static fromBytes(p,y=w){O(p,y);let m;if(y==="der"){let{r:U,s:H}=pt.toSig(wt(p));return new v(U,H)}y==="recovered"&&(m=p[0],y="compact",p=p.subarray(1));let A=i.BYTES,S=p.subarray(0,A),E=p.subarray(A,A*2);return new v(i.fromBytes(S),i.fromBytes(E),m)}static fromHex(p,y){return this.fromBytes(nt(p),y)}addRecoveryBit(p){return new v(this.r,this.s,p)}recoverPublicKey(p){let y=s.ORDER,{r:m,s:A,recovery:S}=this;if(S==null||![0,1,2,3].includes(S))throw new Error("recovery id invalid");if(f*Kn<y&&S>1)throw new Error("recovery id is ambiguous for h>1 curve");let U=S===2||S===3?m+f:m;if(!s.isValid(U))throw new Error("recovery id 2 or 3 invalid");let H=s.toBytes(U),K=t.fromBytes(W(kn((S&1)===0),H)),N=i.inv(U),T=V(P("msgHash",p)),R=i.create(-T*N),k=i.create(A*N),Y=t.BASE.multiplyUnsafe(R).add(K.multiplyUnsafe(k));if(Y.is0())throw new Error("point at infinify");return Y.assertValidity(),Y}hasHighS(){return B(this.s)}toBytes(p=w){if(Ve(p),p==="der")return nt(pt.hexFromSig(this));let y=i.toBytes(this.r),m=i.toBytes(this.s);if(p==="recovered"){if(this.recovery==null)throw new Error("recovery bit must be present");return W(Uint8Array.of(this.recovery),y,m)}return W(y,m)}toHex(p){return dt(this.toBytes(p))}assertValidity(){}static fromCompact(p){return v.fromBytes(P("sig",p),"compact")}static fromDER(p){return v.fromBytes(P("sig",p),"der")}normalizeS(){return this.hasHighS()?new v(this.r,i.neg(this.s),this.recovery):this}toDERRawBytes(){return this.toBytes("der")}toDERHex(){return dt(this.toBytes("der"))}toCompactRawBytes(){return this.toBytes("compact")}toCompactHex(){return dt(this.toBytes("compact"))}}let C=r.bits2int||function(p){if(p.length>8192)throw new Error("input is too large");let y=Nt(p),m=p.length*8-c;return m>0?y>>BigInt(m):y},V=r.bits2int_modN||function(p){return i.create(C(p))},Q=yt(c);function it(g){return nn("num < 2^"+c,g,gt,Q),i.toBytes(g)}function M(g,p){return wt(g,void 0,"message"),p?wt(e(g),void 0,"prehashed message"):g}function _(g,p,y){if(["recovered","canonical"].some(R=>R in y))throw new Error("sign() legacy options not supported");let{lowS:m,prehash:A,extraEntropy:S}=qe(y,x);g=M(g,A);let E=V(g),U=Vt(i,p),H=[it(U),it(E)];if(S!=null&&S!==!1){let R=S===!0?n(l.secretKey):S;H.push(P("extraEntropy",R))}let K=W(...H),N=E;function T(R){let k=C(R);if(!i.isValidNot0(k))return;let Y=i.inv(k),q=t.BASE.multiply(k).toAffine(),j=i.create(q.x);if(j===gt)return;let Jt=i.create(Y*i.create(N+j*U));if(Jt===gt)return;let Ye=(q.x===j?0:2)|Number(q.y&Kt),Xe=Jt;return m&&B(Jt)&&(Xe=i.neg(Jt),Ye^=1),new v(j,Xe,Ye)}return{seed:K,k2sig:T}}function ut(g,p,y={}){g=P("message",g);let{seed:m,k2sig:A}=_(g,p,y);return rn(e.outputLen,i.BYTES,o)(m,A)}function J(g){let p,y=typeof g=="string"||At(g),m=!y&&g!==null&&typeof g=="object"&&typeof g.r=="bigint"&&typeof g.s=="bigint";if(!y&&!m)throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");if(m)p=new v(g.r,g.s);else if(y){try{p=v.fromBytes(P("sig",g),"der")}catch(A){if(!(A instanceof pt.Err))throw A}if(!p)try{p=v.fromBytes(P("sig",g),"compact")}catch{return!1}}return p||!1}function L(g,p,y,m={}){let{lowS:A,prehash:S,format:E}=qe(m,x);if(y=P("publicKey",y),p=M(P("message",p),S),"strict"in m)throw new Error("options.strict was renamed to lowS");let U=E===void 0?J(g):v.fromBytes(P("sig",g),E);if(U===!1)return!1;try{let H=t.fromBytes(y);if(A&&U.hasHighS())return!1;let{r:K,s:N}=U,T=V(p),R=i.inv(N),k=i.create(T*R),Y=i.create(K*R),q=t.BASE.multiplyUnsafe(k).add(H.multiplyUnsafe(Y));return q.is0()?!1:i.create(q.x)===K}catch{return!1}}function b(g,p,y={}){let{prehash:m}=qe(y,x);return p=M(p,m),v.fromBytes(g,"recovered").recoverPublicKey(p).toBytes()}return Object.freeze({keygen:u,getPublicKey:d,getSharedSecret:h,utils:a,lengths:l,Point:t,sign:ut,verify:L,recoverPublicKey:b,Signature:v,hash:e})}function Tr(t){let e={a:t.a,b:t.b,p:t.Fp.ORDER,n:t.n,h:t.h,Gx:t.Gx,Gy:t.Gy},r=t.Fp,n=t.allowedPrivateKeyLengths?Array.from(new Set(t.allowedPrivateKeyLengths.map(i=>Math.ceil(i/2)))):void 0,o=ft(e.n,{BITS:t.nBitLength,allowedLengths:n,modFromBytes:t.wrapPrivateKey}),s={Fp:r,Fn:o,allowInfinityPoint:t.allowInfinityPoint,endo:t.endo,isTorsionFree:t.isTorsionFree,clearCofactor:t.clearCofactor,fromBytes:t.fromBytes,toBytes:t.toBytes};return{CURVE:e,curveOpts:s}}function Cr(t){let{CURVE:e,curveOpts:r}=Tr(t),n={hmac:t.hmac,randomBytes:t.randomBytes,lowS:t.lowS,bits2int:t.bits2int,bits2int_modN:t.bits2int_modN};return{CURVE:e,curveOpts:r,hash:t.hash,ecdsaOpts:n}}function Nr(t,e){let r=e.Point;return Object.assign({},e,{ProjectivePoint:r,CURVE:Object.assign({},t,se(r.Fn.ORDER,r.Fn.BITS))})}function Zn(t){let{CURVE:e,curveOpts:r,hash:n,ecdsaOpts:o}=Cr(t),s=Hr(e,r),i=Or(s,n,o);return Nr(t,i)}function pe(t,e){let r=n=>Zn({...t,hash:n});return{...r(e),create:r}}var Dn={p:BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"),n:BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),h:BigInt(1),a:BigInt("0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc"),b:BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),Gx:BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),Gy:BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5")},jn={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff"),n:BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973"),h:BigInt(1),a:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000fffffffc"),b:BigInt("0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef"),Gx:BigInt("0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7"),Gy:BigInt("0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f")},Pn={p:BigInt("0x1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),n:BigInt("0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409"),h:BigInt(1),a:BigInt("0x1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc"),b:BigInt("0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00"),Gx:BigInt("0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66"),Gy:BigInt("0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650")},Rr=ft(Dn.p),qr=ft(jn.p),Vr=ft(Pn.p);var zn=pe({...Dn,Fp:Rr,lowS:!1},ae);var Zo=pe({...jn,Fp:qr,lowS:!1},In);var Do=pe({...Pn,Fp:Vr,lowS:!1,allowedPrivateKeyLengths:[130,131,132]},Un);var kt=zn;var ke=ae;function Kr(t,e,r){return _t(t),r===void 0&&(r=new Uint8Array(t.outputLen)),Rt(t,xt(r),xt(e))}var Me=Uint8Array.from([0]),Gn=Uint8Array.of();function kr(t,e,r,n=32){_t(t),St(n);let o=t.outputLen;if(n>255*o)throw new Error("Length should be <= 255*HashLen");let s=Math.ceil(n/o);r===void 0&&(r=Gn);let i=new Uint8Array(s*o),f=Rt.create(t,e),c=f._cloneInto(),u=new Uint8Array(f.outputLen);for(let d=0;d<s;d++)Me[0]=d+1,c.update(d===0?Gn:u).update(r).update(Me).digestInto(u),i.set(u,o*d),f._cloneInto(c);return f.destroy(),c.destroy(),tt(u,Me),i.slice(0,n)}var Wn=(t,e,r,n,o)=>kr(t,Kr(t,e,r),n,o);function Yn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Mr(t){if(typeof t!="boolean")throw new Error(`boolean expected, not ${t}`)}function G(t,...e){if(!Yn(t))throw new Error("Uint8Array expected");if(e.length>0&&!e.includes(t.length))throw new Error("Uint8Array expected of length "+e+", got length="+t.length)}function Xt(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Ze(t,e){G(t);let r=e.outputLen;if(t.length<r)throw new Error("digestInto() expects output buffer of length at least "+r)}function Xn(t){return new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function ot(t){return new Uint32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function st(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Mt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var Zr=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Dr(t){if(typeof t!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(t))}function Zt(t){if(typeof t=="string")t=Dr(t);else if(Yn(t))t=Ot(t);else throw new Error("Uint8Array expected, got "+typeof t);return t}function $n(t,e){if(t.length!==e.length)return!1;let r=0;for(let n=0;n<t.length;n++)r|=t[n]^e[n];return r===0}var Qn=(t,e)=>{function r(n,...o){if(G(n),!Zr)throw new Error("Non little-endian hardware is not yet supported");if(t.nonceLength!==void 0){let d=o[0];if(!d)throw new Error("nonce / iv required");t.varSizeNonce?G(d):G(d,t.nonceLength)}let s=t.tagLength;s&&o[1]!==void 0&&G(o[1]);let i=e(n,...o),f=(d,h)=>{if(h!==void 0){if(d!==2)throw new Error("cipher output not supported");G(h)}},c=!1;return{encrypt(d,h){if(c)throw new Error("cannot encrypt() twice with same key + nonce");return c=!0,G(d),f(i.encrypt.length,h),i.encrypt(d,h)},decrypt(d,h){if(G(d),s&&d.length<s)throw new Error("invalid ciphertext length: smaller than tagLength="+s);return f(i.decrypt.length,h),i.decrypt(d,h)}}}return Object.assign(r,t),r};function Jn(t,e,r=!0){if(e===void 0)return new Uint8Array(t);if(e.length!==t)throw new Error("invalid output length, expected "+t+", got: "+e.length);if(r&&!$t(e))throw new Error("invalid output, must be aligned");return e}function ge(t,e,r,n){if(typeof t.setBigUint64=="function")return t.setBigUint64(e,r,n);let o=BigInt(32),s=BigInt(4294967295),i=Number(r>>o&s),f=Number(r&s),c=n?4:0,u=n?0:4;t.setUint32(e+c,i,n),t.setUint32(e+u,f,n)}function Fn(t,e,r){Mr(r);let n=new Uint8Array(16),o=Mt(n);return ge(o,0,BigInt(e),r),ge(o,8,BigInt(t),r),n}function $t(t){return t.byteOffset%4===0}function Ot(t){return Uint8Array.from(t)}var bt=16,je=new Uint8Array(16),at=ot(je),jr=225,Pr=(t,e,r,n)=>{let o=n&1;return{s3:r<<31|n>>>1,s2:e<<31|r>>>1,s1:t<<31|e>>>1,s0:t>>>1^jr<<24&-(o&1)}},$=t=>(t>>>0&255)<<24|(t>>>8&255)<<16|(t>>>16&255)<<8|t>>>24&255|0;function zr(t){t.reverse();let e=t[15]&1,r=0;for(let n=0;n<t.length;n++){let o=t[n];t[n]=o>>>1|r,r=(o&1)<<7}return t[0]^=-e&225,t}var Gr=t=>t>64*1024?8:t>1024?4:2,be=class{constructor(e,r){this.blockLen=bt,this.outputLen=bt,this.s0=0,this.s1=0,this.s2=0,this.s3=0,this.finished=!1,e=Zt(e),G(e,16);let n=Mt(e),o=n.getUint32(0,!1),s=n.getUint32(4,!1),i=n.getUint32(8,!1),f=n.getUint32(12,!1),c=[];for(let x=0;x<128;x++)c.push({s0:$(o),s1:$(s),s2:$(i),s3:$(f)}),{s0:o,s1:s,s2:i,s3:f}=Pr(o,s,i,f);let u=Gr(r||1024);if(![1,2,4,8].includes(u))throw new Error("ghash: invalid window size, expected 2, 4 or 8");this.W=u;let h=128/u,a=this.windowSize=2**u,l=[];for(let x=0;x<h;x++)for(let w=0;w<a;w++){let B=0,I=0,O=0,v=0;for(let C=0;C<u;C++){if(!(w>>>u-C-1&1))continue;let{s0:Q,s1:it,s2:M,s3:_}=c[u*x+C];B^=Q,I^=it,O^=M,v^=_}l.push({s0:B,s1:I,s2:O,s3:v})}this.t=l}_updateBlock(e,r,n,o){e^=this.s0,r^=this.s1,n^=this.s2,o^=this.s3;let{W:s,t:i,windowSize:f}=this,c=0,u=0,d=0,h=0,a=(1<<s)-1,l=0;for(let x of[e,r,n,o])for(let w=0;w<4;w++){let B=x>>>8*w&255;for(let I=8/s-1;I>=0;I--){let O=B>>>s*I&a,{s0:v,s1:C,s2:V,s3:Q}=i[l*f+O];c^=v,u^=C,d^=V,h^=Q,l+=1}}this.s0=c,this.s1=u,this.s2=d,this.s3=h}update(e){Xt(this),e=Zt(e),G(e);let r=ot(e),n=Math.floor(e.length/bt),o=e.length%bt;for(let s=0;s<n;s++)this._updateBlock(r[s*4+0],r[s*4+1],r[s*4+2],r[s*4+3]);return o&&(je.set(e.subarray(n*bt)),this._updateBlock(at[0],at[1],at[2],at[3]),st(at)),this}destroy(){let{t:e}=this;for(let r of e)r.s0=0,r.s1=0,r.s2=0,r.s3=0}digestInto(e){Xt(this),Ze(e,this),this.finished=!0;let{s0:r,s1:n,s2:o,s3:s}=this,i=ot(e);return i[0]=r,i[1]=n,i[2]=o,i[3]=s,e}digest(){let e=new Uint8Array(bt);return this.digestInto(e),this.destroy(),e}},De=class extends be{constructor(e,r){e=Zt(e),G(e);let n=zr(Ot(e));super(n,r),st(n)}update(e){e=Zt(e),Xt(this);let r=ot(e),n=e.length%bt,o=Math.floor(e.length/bt);for(let s=0;s<o;s++)this._updateBlock($(r[s*4+3]),$(r[s*4+2]),$(r[s*4+1]),$(r[s*4+0]));return n&&(je.set(e.subarray(o*bt)),this._updateBlock($(at[3]),$(at[2]),$(at[1]),$(at[0])),st(at)),this}digestInto(e){Xt(this),Ze(e,this),this.finished=!0;let{s0:r,s1:n,s2:o,s3:s}=this,i=ot(e);return i[0]=r,i[1]=n,i[2]=o,i[3]=s,e.reverse()}};function tr(t){let e=(n,o)=>t(o,n.length).update(Zt(n)).digest(),r=t(new Uint8Array(16),0);return e.outputLen=r.outputLen,e.blockLen=r.blockLen,e.create=(n,o)=>t(n,o),e}var Pe=tr((t,e)=>new be(t,e)),Wr=tr((t,e)=>new De(t,e));var Ge=16,Yr=4,xe=new Uint8Array(Ge),Xr=283;function We(t){return t<<1^Xr&-(t>>7)}function er(t,e){let r=0;for(;e>0;e>>=1)r^=t&-(e&1),t=We(t);return r}var $r=(()=>{let t=new Uint8Array(256);for(let r=0,n=1;r<256;r++,n^=We(n))t[r]=n;let e=new Uint8Array(256);e[0]=99;for(let r=0;r<255;r++){let n=t[255-r];n|=n<<8,e[t[r]]=(n^n>>4^n>>5^n>>6^n>>7^99)&255}return st(t),e})();var Qr=t=>t<<24|t>>>8,ze=t=>t<<8|t>>>24;function Jr(t,e){if(t.length!==256)throw new Error("Wrong sbox length");let r=new Uint32Array(256).map((u,d)=>e(t[d])),n=r.map(ze),o=n.map(ze),s=o.map(ze),i=new Uint32Array(256*256),f=new Uint32Array(256*256),c=new Uint16Array(256*256);for(let u=0;u<256;u++)for(let d=0;d<256;d++){let h=u*256+d;i[h]=r[u]^n[d],f[h]=o[u]^s[d],c[h]=t[u]<<8|t[d]}return{sbox:t,sbox2:c,T0:r,T1:n,T2:o,T3:s,T01:i,T23:f}}var rr=Jr($r,t=>er(t,3)<<24|t<<16|t<<8|er(t,2));var Fr=(()=>{let t=new Uint8Array(16);for(let e=0,r=1;e<16;e++,r=We(r))t[e]=r;return t})();function to(t){G(t);let e=t.length;if(![16,24,32].includes(e))throw new Error("aes: invalid key size, should be 16, 24 or 32, got "+e);let{sbox2:r}=rr,n=[];$t(t)||n.push(t=Ot(t));let o=ot(t),s=o.length,i=c=>Qt(r,c,c,c,c),f=new Uint32Array(e+28);f.set(o);for(let c=s;c<f.length;c++){let u=f[c-1];c%s===0?u=i(Qr(u))^Fr[c/s-1]:s>6&&c%s===4&&(u=i(u)),f[c]=f[c-s]^u}return st(...n),f}function we(t,e,r,n,o,s){return t[r<<8&65280|n>>>8&255]^e[o>>>8&65280|s>>>24&255]}function Qt(t,e,r,n,o){return t[e&255|r&65280]|t[n>>>16&255|o>>>16&65280]<<16}function nr(t,e,r,n,o){let{sbox2:s,T01:i,T23:f}=rr,c=0;e^=t[c++],r^=t[c++],n^=t[c++],o^=t[c++];let u=t.length/4-2;for(let x=0;x<u;x++){let w=t[c++]^we(i,f,e,r,n,o),B=t[c++]^we(i,f,r,n,o,e),I=t[c++]^we(i,f,n,o,e,r),O=t[c++]^we(i,f,o,e,r,n);e=w,r=B,n=I,o=O}let d=t[c++]^Qt(s,e,r,n,o),h=t[c++]^Qt(s,r,n,o,e),a=t[c++]^Qt(s,n,o,e,r),l=t[c++]^Qt(s,o,e,r,n);return{s0:d,s1:h,s2:a,s3:l}}function ye(t,e,r,n,o){G(r,Ge),G(n),o=Jn(n.length,o);let s=r,i=ot(s),f=Mt(s),c=ot(n),u=ot(o),d=e?0:12,h=n.length,a=f.getUint32(d,e),{s0:l,s1:x,s2:w,s3:B}=nr(t,i[0],i[1],i[2],i[3]);for(let O=0;O+4<=c.length;O+=4)u[O+0]=c[O+0]^l,u[O+1]=c[O+1]^x,u[O+2]=c[O+2]^w,u[O+3]=c[O+3]^B,a=a+1>>>0,f.setUint32(d,a,e),{s0:l,s1:x,s2:w,s3:B}=nr(t,i[0],i[1],i[2],i[3]);let I=Ge*Math.floor(c.length/Yr);if(I<h){let O=new Uint32Array([l,x,w,B]),v=Xn(O);for(let C=I,V=0;C<h;C++,V++)o[C]=n[C]^v[V];st(O)}return o}function eo(t,e,r,n,o){let s=o?o.length:0,i=t.create(r,n.length+s);o&&i.update(o);let f=Fn(8*n.length,8*s,e);i.update(n),i.update(f);let c=i.digest();return st(f),c}var or=Qn({blockSize:16,nonceLength:12,tagLength:16,varSizeNonce:!0},function(e,r,n){if(r.length<8)throw new Error("aes/gcm: invalid nonce length");let o=16;function s(f,c,u){let d=eo(Pe,!1,f,u,n);for(let h=0;h<c.length;h++)d[h]^=c[h];return d}function i(){let f=to(e),c=xe.slice(),u=xe.slice();if(ye(f,!1,u,u,c),r.length===12)u.set(r);else{let h=xe.slice(),a=Mt(h);ge(a,8,BigInt(r.length*8),!1);let l=Pe.create(c).update(r).update(h);l.digestInto(u),l.destroy()}let d=ye(f,!1,u,xe);return{xk:f,authKey:c,counter:u,tagMask:d}}return{encrypt(f){let{xk:c,authKey:u,counter:d,tagMask:h}=i(),a=new Uint8Array(f.length+o),l=[c,u,d,h];$t(f)||l.push(f=Ot(f)),ye(c,!1,d,f,a.subarray(0,f.length));let x=s(u,h,a.subarray(0,a.length-o));return l.push(x),a.set(x,f.length),st(...l),a},decrypt(f){let{xk:c,authKey:u,counter:d,tagMask:h}=i(),a=[c,u,h,d];$t(f)||a.push(f=Ot(f));let l=f.subarray(0,-o),x=f.subarray(-o),w=s(u,h,l);if(a.push(w),!$n(w,x))throw new Error("aes/gcm: invalid ghash tag");let B=ye(c,!1,d,l);return st(...a),B}}});function no(t){return kt.getPublicKey(nt(t),!1)}function ro(t){return kt.ProjectivePoint.fromHex(t),t.length===65&&t[0]===4}function oo(t,e){return kt.sign(ke(e),nt(t)).toCompactRawBytes()}function so(t,e,r,n,o){let s=(w,B,I,O)=>Wn(ke,w,B,I,O),i=w=>Uint8Array.from(w,B=>B.charCodeAt(0)),f=s(nt(t),e,i("Arraial push message v1"),48),c=f.slice(0,16),u=f.slice(16),d=kt.getPublicKey(u,!1),h=kt.getSharedSecret(u,r,!1).slice(1,33),a=s(h,n,W(i("WebPush: info\0"),r,d),32),l=s(a,c,i("Content-Encoding: aes128gcm\0"),16),x=s(a,c,i("Content-Encoding: nonce\0"),12);if(o.length>3993)throw Error("Mensagem longa");return W(c,Uint8Array.of(0,0,16,0,65),d,or(l,x).encrypt(W(o,Uint8Array.of(2))))}return ur(io);})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/utils.js:
@noble/curves/esm/abstract/modular.js:
@noble/curves/esm/abstract/curve.js:
@noble/curves/esm/abstract/weierstrass.js:
@noble/curves/esm/_shortw_utils.js:
@noble/curves/esm/nist.js:
@noble/curves/esm/p256.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ciphers/esm/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)
*/

/*
The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)
Copyright (c) 2016 Thomas Pornin <pornin@bolet.org>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.*/

return ArraialCrypto_;
})();

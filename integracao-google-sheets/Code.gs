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
const BRIDGE="<!doctype html><html><head><base target=\"_top\"><meta charset=\"utf-8\"></head><body><script>\n(function(){'use strict';const origin='https://pedro-manso.github.io',nonce=NONCE_VALUE;\nfunction send(data){window.top.postMessage(Object.assign({kind:'el-shopping',nonce:nonce},data),origin);}\nwindow.addEventListener('message',function(e){if(e.origin!==origin||e.source!==window.top)return;const d=e.data;if(!d||d.kind!=='el-shopping-request'||d.nonce!==nonce||!['load','save','add','placeSearch','placeSubmit','mapSearch','mapSuggest','mapReview','mapRefresh','expenseAdd','expenseDelete','expenseSettle','expenseMemberAdd','expenseProfiles','expensePaymentDate'].includes(d.action))return;const reply=(result)=>send({type:'reply',requestId:d.requestId,result:result});const fail=()=>reply({ok:false,error:'Falha de comunicação com a planilha. Tente novamente.'});const call=google.script.run.withSuccessHandler(reply).withFailureHandler(fail);if(d.action==='load')call.shoppingLoad(d.member,d.code,d.sync||null);else if(d.action==='save')call.shoppingSave(d.member,d.code,d.submissionId,d.changes,d.expectedVotes||null);else if(d.action==='add')call.shoppingAdd(d.member,d.code,d.submissionId,d.itemType,d.name,d.quantity??null);else if(d.action==='placeSearch')call.shoppingPlaceSearch(d.member,d.code,d.query);else if(d.action==='placeSubmit')call.shoppingPlaceSubmit(d.member,d.code,d.submissionId,d.placeId,d.query,d.ticket);else if(d.action==='mapSearch')call.shoppingMapSearch(d.member,d.code,d.query);else if(d.action==='mapSuggest')call.shoppingMapSuggest(d.member,d.code,d.submissionId,d.place);else if(d.action==='mapReview')call.shoppingMapReview(d.member,d.code,d.suggestionId,d.vote,d.submissionId);else if(d.action==='expenseAdd')call.shoppingExpenseAdd(d.member,d.code,d.submissionId,d.expense);else if(d.action==='expenseDelete')call.shoppingExpenseDelete(d.member,d.code,d.submissionId,d.deletion);else if(d.action==='expenseSettle')call.shoppingExpenseSettle(d.member,d.code,d.submissionId,d.payment);else if(d.action==='expenseMemberAdd')call.shoppingExpenseMemberAdd(d.member,d.code,d.submissionId,d.name);else if(d.action==='expenseProfiles')call.shoppingExpenseProfiles(d.code);else if(d.action==='expensePaymentDate')call.shoppingExpensePaymentDate(d.member,d.code,d.submissionId,d.change);else call.shoppingMapRefresh(d.member,d.code);});\nsend({type:'ready'});\n})();</script></body></html>";
function doGet(e){const nonce=String(e&&e.parameter&&e.parameter.bridge||'');if(!/^[a-f0-9-]{36}$/i.test(nonce))return HtmlService.createHtmlOutput('Abra a lista de compras pelo Entre Lagos.');return HtmlService.createHtmlOutput(BRIDGE.replace('NONCE_VALUE',JSON.stringify(nonce))).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL).setTitle('Entre Lagos — conexão de compras');}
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
function shoppingMapSuggest(member,code,submissionId,place){return withReplicaMutation_(["map"],()=>{const a=auth_(member,code);if(typeof submissionId!=='string'||!/^[a-f0-9-]{36}$/i.test(submissionId))throw Error('Envio inválido.');const p=mapPlace_(place),sh=mapSheet_(true),rows=mapRows_(sh),prev=rows.find(r=>r[0]===submissionId);if(prev){if(prev[2]!==member||JSON.stringify(prev.slice(3,9))!==JSON.stringify([p.name,p.address,p.icon,p.lat,p.lon,p.source]))throw Error('Este identificador de envio já foi usado.');return {ok:true,...mapState_(a.index)};}if(rows.length>=500)throw Error('Limite de sugestões atingido.');sh.appendRow([submissionId,new Date(),member,p.name,p.address,p.icon,p.lat,p.lon,p.source,...Array(8).fill('')]);SpreadsheetApp.flush();return {ok:true,...mapState_(a.index)};});}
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

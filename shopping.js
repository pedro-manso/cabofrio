(()=>{'use strict';
const catalog={"people":["Peu","Pedro Picanco","Joao","Marcos","Anna","Luiza","Clara","Gabriel"],"items":[{"id":"c1-01","category":"Café da manhã","name":"Pão de forma e pão francês"},{"id":"c1-02","category":"Café da manhã","name":"Pão de queijo congelado"},{"id":"c1-03","category":"Café da manhã","name":"Presunto, queijo e peito de peru"},{"id":"c1-04","category":"Café da manhã","name":"Requeijão e manteiga"},{"id":"c1-05","category":"Café da manhã","name":"Ovos"},{"id":"c1-06","category":"Café da manhã","name":"Café e filtros"},{"id":"c1-07","category":"Café da manhã","name":"Leite"},{"id":"c1-08","category":"Café da manhã","name":"Achocolatado"},{"id":"c1-09","category":"Café da manhã","name":"Iogurte"},{"id":"c1-10","category":"Café da manhã","name":"Granola"},{"id":"c1-11","category":"Café da manhã","name":"Banana, mamão e outras frutas"},{"id":"c1-12","category":"Café da manhã","name":"Suco de frutas"},{"id":"c2-01","category":"Snacks e petiscos","name":"Doritos, Ruffles e outros chips"},{"id":"c2-02","category":"Snacks e petiscos","name":"Amendoim e castanhas"},{"id":"c2-03","category":"Snacks e petiscos","name":"Pipoca de micro-ondas"},{"id":"c2-04","category":"Snacks e petiscos","name":"Biscoitos doces e salgados"},{"id":"c2-05","category":"Snacks e petiscos","name":"Torradas"},{"id":"c2-06","category":"Snacks e petiscos","name":"Patês e antepastos"},{"id":"c2-07","category":"Snacks e petiscos","name":"Salaminho"},{"id":"c2-08","category":"Snacks e petiscos","name":"Queijos para petiscar"},{"id":"c2-09","category":"Snacks e petiscos","name":"Azeitonas"},{"id":"c2-10","category":"Snacks e petiscos","name":"Nachos e molhos"},{"id":"c2-11","category":"Snacks e petiscos","name":"Chocolate e bombons"},{"id":"c2-12","category":"Snacks e petiscos","name":"Uvas e frutas refrescantes"},{"id":"c2-13","category":"Snacks e petiscos","name":"Barras de cereal"},{"id":"c3-01","category":"Refeições rápidas","name":"Arroz"},{"id":"c3-02","category":"Refeições rápidas","name":"Macarrão"},{"id":"c3-03","category":"Refeições rápidas","name":"Molho de tomate"},{"id":"c3-04","category":"Refeições rápidas","name":"Carne moída"},{"id":"c3-05","category":"Refeições rápidas","name":"Filé de frango"},{"id":"c3-06","category":"Refeições rápidas","name":"Hambúrguer congelado"},{"id":"c3-07","category":"Refeições rápidas","name":"Pão de hambúrguer"},{"id":"c3-08","category":"Refeições rápidas","name":"Pizza congelada"},{"id":"c3-09","category":"Refeições rápidas","name":"Lasanha congelada"},{"id":"c3-10","category":"Refeições rápidas","name":"Batata frita congelada"},{"id":"c3-11","category":"Refeições rápidas","name":"Salsicha e pão de cachorro-quente"},{"id":"c3-12","category":"Refeições rápidas","name":"Wraps ou Rap10"},{"id":"c3-13","category":"Refeições rápidas","name":"Alface e tomate"},{"id":"c3-14","category":"Refeições rápidas","name":"Atum em lata"},{"id":"c3-15","category":"Refeições rápidas","name":"Maionese, ketchup e mostarda"},{"id":"c3-16","category":"Refeições rápidas","name":"Azeite, óleo, sal e temperos"},{"id":"c4-01","category":"Churrasco e confraternização","name":"Picanha ou contrafilé"},{"id":"c4-02","category":"Churrasco e confraternização","name":"Linguiça"},{"id":"c4-03","category":"Churrasco e confraternização","name":"Frango temperado"},{"id":"c4-04","category":"Churrasco e confraternização","name":"Pão de alho"},{"id":"c4-05","category":"Churrasco e confraternização","name":"Queijo coalho"},{"id":"c4-06","category":"Churrasco e confraternização","name":"Farofa"},{"id":"c4-07","category":"Churrasco e confraternização","name":"Ingredientes para vinagrete"},{"id":"c4-08","category":"Churrasco e confraternização","name":"Carvão"},{"id":"c4-09","category":"Churrasco e confraternização","name":"Acendedor de churrasqueira"},{"id":"c5-01","category":"Bebidas não alcoólicas","name":"Água mineral"},{"id":"c5-02","category":"Bebidas não alcoólicas","name":"Água com gás"},{"id":"c5-03","category":"Bebidas não alcoólicas","name":"Coca-Cola normal e zero"},{"id":"c5-04","category":"Bebidas não alcoólicas","name":"Guaraná"},{"id":"c5-05","category":"Bebidas não alcoólicas","name":"Suco integral"},{"id":"c5-06","category":"Bebidas não alcoólicas","name":"Água de coco"},{"id":"c5-07","category":"Bebidas não alcoólicas","name":"Chá gelado"},{"id":"c5-08","category":"Bebidas não alcoólicas","name":"Isotônicos"},{"id":"c5-09","category":"Bebidas não alcoólicas","name":"Energéticos em pequena quantidade"},{"id":"c6-01","category":"Bebidas alcoólicas","name":"Espumante para o brinde da virada"},{"id":"c6-02","category":"Bebidas alcoólicas","name":"Cervejas em quantidade moderada"},{"id":"c6-03","category":"Bebidas alcoólicas","name":"Ice"},{"id":"c6-04","category":"Bebidas alcoólicas","name":"Gin tônica pronta em lata"},{"id":"c6-05","category":"Bebidas alcoólicas","name":"Moscow Mule pronto"},{"id":"c6-06","category":"Bebidas alcoólicas","name":"Caipirinha pronta"},{"id":"c6-07","category":"Bebidas alcoólicas","name":"Aperol Spritz pronto"},{"id":"c6-08","category":"Bebidas alcoólicas","name":"Limão"},{"id":"c6-09","category":"Bebidas alcoólicas","name":"Gelo"},{"id":"c7-01","category":"Higiene pessoal","name":"Papel higiênico"},{"id":"c7-02","category":"Higiene pessoal","name":"Sabonete"},{"id":"c7-03","category":"Higiene pessoal","name":"Shampoo e condicionador"},{"id":"c7-04","category":"Higiene pessoal","name":"Pasta de dente"},{"id":"c7-05","category":"Higiene pessoal","name":"Desodorante"},{"id":"c7-06","category":"Higiene pessoal","name":"Protetor solar facial e corporal"},{"id":"c7-07","category":"Higiene pessoal","name":"Repelente"},{"id":"c7-08","category":"Higiene pessoal","name":"Pós-sol"},{"id":"c7-09","category":"Higiene pessoal","name":"Lenços umedecidos"},{"id":"c7-10","category":"Higiene pessoal","name":"Álcool em gel"},{"id":"c7-11","category":"Higiene pessoal","name":"Absorventes"},{"id":"c8-01","category":"Limpeza e manutenção da casa","name":"Detergente"},{"id":"c8-02","category":"Limpeza e manutenção da casa","name":"Esponja de louça"},{"id":"c8-03","category":"Limpeza e manutenção da casa","name":"Papel-toalha"},{"id":"c8-04","category":"Limpeza e manutenção da casa","name":"Sacos de lixo reforçados"},{"id":"c8-05","category":"Limpeza e manutenção da casa","name":"Desinfetante"},{"id":"c8-06","category":"Limpeza e manutenção da casa","name":"Multiuso"},{"id":"c8-07","category":"Limpeza e manutenção da casa","name":"Sabão para roupas"},{"id":"c8-08","category":"Limpeza e manutenção da casa","name":"Panos de limpeza"},{"id":"c8-09","category":"Limpeza e manutenção da casa","name":"Papel-alumínio"},{"id":"c8-10","category":"Limpeza e manutenção da casa","name":"Plástico-filme"},{"id":"c8-11","category":"Limpeza e manutenção da casa","name":"Guardanapos"},{"id":"c8-12","category":"Limpeza e manutenção da casa","name":"Copos reutilizáveis"},{"id":"c8-13","category":"Limpeza e manutenção da casa","name":"Pratos e talheres extras"},{"id":"c9-01","category":"Luau e festa da virada","name":"Cooler ou bolsa térmica"},{"id":"c9-02","category":"Luau e festa da virada","name":"Gelo extra"},{"id":"c9-03","category":"Luau e festa da virada","name":"Cangas e toalhas de praia"},{"id":"c9-04","category":"Luau e festa da virada","name":"Cadeiras de praia"},{"id":"c9-05","category":"Luau e festa da virada","name":"Caixa de som portátil"},{"id":"c9-06","category":"Luau e festa da virada","name":"Power bank"},{"id":"c9-07","category":"Luau e festa da virada","name":"Lanternas recarregáveis"},{"id":"c9-08","category":"Luau e festa da virada","name":"Iluminação LED a bateria"},{"id":"c9-09","category":"Luau e festa da virada","name":"Copos reutilizáveis para a praia"},{"id":"c9-10","category":"Luau e festa da virada","name":"Sacolas para recolher o lixo"},{"id":"c9-11","category":"Luau e festa da virada","name":"Baralho e jogos de cartas"},{"id":"c9-12","category":"Luau e festa da virada","name":"Bolsas impermeáveis para celulares"},{"id":"c9-13","category":"Luau e festa da virada","name":"Abridor de garrafas"},{"id":"c9-14","category":"Luau e festa da virada","name":"Kit básico de primeiros socorros"}]}, people=catalog.people, items=catalog.items, byId=new Map(items.map(x=>[x.id,x])), $=id=>document.getElementById(id);
const bringIds=["c9-14","c9-13","c9-11","c9-08","c9-06","c9-05","c9-04","c9-03"],bringSet=new Set(bringIds),bringItems=bringIds.map(id=>byId.get(id));
// V1.84: snapshot da seleção enxuta; preserva todos os IDs e votos do catálogo original.
const purchaseGroups={"Café da manhã":["c1-01","c1-05","c1-04","c1-03","c1-06","c1-07","c1-11","c1-12"],"Refeições":["c3-01","c3-02","c3-03","c3-05","c3-16"],"Churrasco":["c4-01","c4-02","c4-04","c4-06","c4-07","c4-08","c4-09"],"Bebidas":["c5-01","c5-03","c6-02","c6-01","c6-09"]},purchaseCats=Object.keys(purchaseGroups);
const purchaseItems=Object.entries(purchaseGroups).flatMap(([category,ids])=>ids.map(id=>({...byId.get(id),category})));
const game={id:'extra-games',type:'Deixa que eu levo',category:'Deixa que eu levo',name:'Jogos de tabuleiro'};let extraReady=false,extras=[game],addAttempt=null;
const allPurchases=()=>[...purchaseItems,...extras.filter(x=>x.type==='Sugestões')];
const allBring=()=>[...bringItems,...extras.filter(x=>x.type==='Deixa que eu levo')];
function categoryProgress(data){const done=purchaseCats.filter(cat=>purchaseItems.some(x=>x.category===cat&&typeof data[x.id]?.own==='boolean'));return {done:done.length,total:purchaseCats.length,complete:done.length===purchaseCats.length};}
const endpoint=window.ENTRELAGOS_SHEETS_ENDPOINT||'',configured=/^https:\/\/script\.google\.com\/(?:macros\/s\/|a\/macros\/[A-Za-z0-9.-]+\/s\/)[A-Za-z0-9_-]+\/exec$/.test(endpoint);
const panel=$('shoppingPanel'),launch=$('shoppingLaunch'),dialog=$('shoppingDialog'),alert=$('shoppingAlert'),banner=$('shoppingBanner'),status=$('shoppingStatus'),submit=$('shoppingSubmit'),retry=$('shoppingRetry'),list=$('shoppingItems');
const suggestForm=$('suggestForm'),bringExtraForm=$('bringExtraForm'),routeGoalPanel=$('routeGoalPanel'),routeGoalConfirm=$('routeGoalConfirm'),routeGoalStatus=$('routeGoalStatus');
const bringPanel=$('bringPanel'),bringLaunch=$('bringLaunch'),bringList=$('bringItems'),bringSubmit=$('bringSubmit'),bringStatus=$('bringStatus'),bringRetry=$('bringRetry');
let mapSuggestions=[],mapReviewReady=false,reviewAfterIdentity=false,reviewNotice='',mapPoint=null;let routeSuggested=false,routeGoalReady=false,routeSearchReady=false,routeBarReady=false,routeAfterIdentity=false,selectedPlace=null,placeQuery='',placeResults=[],placeAttempt='';let bringDraft={},bringSaveId='',bringAfterIdentity=false;let openAfterIdentity=location.hash==='#compras';let member='',confirmed=false,ready=false,busy=false,votes={},draft={},order=[],bridge=null,nonce='',peer=null,peerOrigin='',pending=null,seq=0,saveId='';
const GUEST='Convidade',isGuest=()=>member===GUEST,canWrite=()=>people.includes(member),guestReadActions=new Set(['load','mapRefresh']);
let financePeople=[...people],expenseProfilesReady=false,expenseMemberEvents=[];
const canFinance=()=>!!member&&!isGuest()&&financePeople.includes(member),financeActions=new Set(['expenseAdd','expenseDelete','expenseSettle','expenseMemberAdd','expensePaymentDate']);
const financeNameKey=name=>String(name||'').trim().replace(/\s+/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const validFinanceName=name=>typeof name==='string'&&name.length>=2&&name.length<=60&&/^\p{L}[\p{L}\p{M} .’'-]*[\p{L}\p{M}]$/u.test(name)&&financeNameKey(name)!==financeNameKey(GUEST)&&name===name.trim().replace(/\s+/g,' ');
const empty=()=>Object.fromEntries(items.map(i=>[i.id,{yes:0,no:0,own:null}]));
function sortOrder(data){const all=allPurchases(),cats=[...purchaseCats,'Sugestões'];return all.sort((a,b)=>cats.indexOf(a.category)-cats.indexOf(b.category)||(data[b.id]?.yes||0)-(data[a.id]?.yes||0));}
function validateState(r){return r&&r.ok===true&&typeof r.contributed==='boolean'&&r.votes&&items.every(x=>{const v=r.votes[x.id];return v&&Number.isInteger(v.yes)&&Number.isInteger(v.no)&&v.yes>=0&&v.no>=0&&v.yes+v.no<=8&&(v.own===null||typeof v.own==='boolean');});}
function validExtras(r){if(!Array.isArray(r.extras)||r.extras.length>200)return false;const seen=new Set(items.map(x=>x.id));for(const x of r.extras){if(!x||!/^extra-(?:games|[a-f0-9-]{36})$/.test(x.id)||seen.has(x.id)||!['Sugestões','Deixa que eu levo'].includes(x.type)||typeof x.name!=='string'||x.name.length<2||x.name.length>90)return false;seen.add(x.id);const v=r.votes[x.id];if(!v||!Number.isInteger(v.yes)||!Number.isInteger(v.no)||v.yes<0||v.no<0||v.yes+v.no>8||(v.own!==null&&typeof v.own!=='boolean'))return false;}return r.extras.some(x=>x.id==='extra-games'&&x.name===game.name&&x.type===game.type);}
function syncFingerprint(value){
  const str=JSON.stringify(value);let a=2166136261,b=5381;
  for(let i=0;i<str.length;i++){const k=str.charCodeAt(i);a=Math.imul(a^k,16777619);b=Math.imul(b,33)^k;}
  return (a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
const syncSnapshots=new Map(),syncTimes=new Map();
let syncDbPromise,financeRequested=false,financeVerified=false;
let financeRetryTimer=0,financeRetryCount=0;
function cancelFinanceRetry(){
  clearTimeout(financeRetryTimer);financeRetryTimer=0;financeRetryCount=0;
}
function scheduleFinanceRetry(){
  if(!expensesPanel.open||financeRetryTimer||syncAuthFailed)return;
  const wait=Math.min(60000,3000*2**Math.min(5,financeRetryCount++));
  financeRetryTimer=setTimeout(()=>{
    financeRetryTimer=0;
    if(!expensesPanel.open)return;
    financeRequested=true;flushFinanceRequest();
  },wait);
}
function snapshotDb(){
  if(!syncDbPromise)syncDbPromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open('entre-lagos-snapshots-v1',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('modules');
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Cache ocupado'));
  });
  return syncDbPromise;
}
async function snapshotAccess(scope,who,data){
  const db=await snapshotDb(),key=JSON.stringify([endpoint,who,scope]);
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('modules',data===undefined?'readonly':'readwrite'),s=tx.objectStore('modules');
    const req=data===undefined?s.get(key):s.put({time:Date.now(),data},key);
    tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error);
  });
}
const GROUP_FINANCE_CACHE='@group:finance:v183';
function canonicalFinance(data,who){
  const result={ok:true,financeMember:who};
  for(const [key,value] of Object.entries(data))if(/^(expense|settlement)/.test(key))result[key]=value;
  normalizeExpensePayload(result);
  if(!result.expenseMembers?.includes(who))throw Error('Perfil financeiro indisponível.');
  return result;
}
function rememberModule(scope,data){
  if(scope==='finance'){
    try{
      data=canonicalFinance(data,member);
      // Dados financeiros do mesmo grupo não dependem do perfil selecionado.
      // Somente respostas válidas do servidor chegam aqui.
      void snapshotAccess(scope,GROUP_FINANCE_CACHE,data).catch(()=>{});
    }catch{return;}
  }
  syncSnapshots.set(scope,data);syncTimes.set(scope,Date.now());
  void snapshotAccess(scope,member,data).catch(()=>{});
}
function syncManifest(data){
  const known={};
  for(const [k,v] of Object.entries(data||{})){
    if(k==='votes')known[k]=Object.entries(v).map(syncFingerprint);
    else if(Array.isArray(v))known[k]=v.map(syncFingerprint);
  }
  return known;
}
function mergeModule(scope,base,response){
  if(response.syncVersion!==1)return response;
  if(response.scope!==scope||!response.meta?.ok)throw Error('Sincronização inválida.');
  const result={...response.meta};
  for(const [k,patch] of Object.entries(response.parts)){
    const old=base?.[k],rows=(k==='votes'?Object.entries(old||{}):old||[]).slice(0,patch.size);
    for(const [i,row] of patch.changes)rows[i]=row;
    if(rows.length!==patch.size||Array.from(rows).some(x=>x===undefined))throw Error('Cache incompleto.');
    result[k]=k==='votes'?Object.fromEntries(rows):rows;
  }
  return result;
}
async function readModule(scope,budget){
  if(scope==='core'){
    // Never make a checklist depend on a successful map, finance or cache merge.
    const response=await rpc('load',{sync:{version:1,scope:'coreFull'}},budget);
    if(typeof response.checklistJson==='string'){
      let data;try{data=JSON.parse(response.checklistJson);}catch{throw Error('Resposta da lista inválida.');}
      if(!validateState(data)||!validExtras(data))throw Error('Resposta da lista incompleta.');
      return data;
    }
    // Older deployments return the original full state for an unknown scope.
    return response;
  }
  const base=syncSnapshots.get(scope);
  const response=await rpc('load',{sync:{version:1,scope,known:syncManifest(base)}},budget);
  return mergeModule(scope,base,response);
}
let cachedGoals=false,loginGeneration=0,goalTimer=0,coreFailures=0,mapBackgroundTimer=0;
function queueGoals(generation,wait=250,force=false){
  if(generation!==loginGeneration)return;
  clearTimeout(goalTimer);
  goalTimer=setTimeout(()=>{
    goalTimer=0;
    if(generation!==loginGeneration||!member||!configured||syncAuthFailed||document.hidden)return;
    if(busy||pending||profileRequest||financeRequested&&expensesPanel.open||reviewPanel.open&&!reviewVerified){queueGoals(generation,700,force);return;}
    if(!force&&confirmed&&Date.now()-(syncTimes.get('core')||0)<15000)return;
    void load(false);
  },wait);
}
function queueMapBackground(generation,wait=500){
  if(generation!==loginGeneration)return;
  clearTimeout(mapBackgroundTimer);
  mapBackgroundTimer=setTimeout(()=>{
    mapBackgroundTimer=0;
    if(generation!==loginGeneration||!member||!configured||document.hidden||syncAuthFailed||reviewPanel.open)return;
    if(busy||pending||profileRequest||financeRequested&&expensesPanel.open){queueMapBackground(generation,1000);return;}
    void refreshModule('map',!mapReviewReady);
  },wait);
}
async function startMemberSync(){
  const generation=loginGeneration,who=member;
  void restoreModule('core',who);void restoreModule('map',who);
  void restoreModule('finance',who);
  // Begin cache restoration and the network handshake together; objectives remain secondary.
  if(profileRequest)await profileRequest;
  if(generation!==loginGeneration||member!==who)return;
  queueGoals(generation,600);
  if(!financeVerified&&!busy&&!pending&&!document.hidden)await refreshModule('finance',true);
  queueGoals(generation,100);
}
function showCachedCore(r){
  if(!validateState(r)||!validExtras(r))return;
  cachedGoals=true;votes=r.votes;extras=r.extras.map(x=>({...x,category:x.type}));order=sortOrder(votes);
  render();renderBring();say('Dados locais · sincronizando…');
}
async function restoreModule(scope,who){
  try{
    let saved;
    if(scope==='finance'){
      const candidates=await Promise.all([snapshotAccess(scope,who),snapshotAccess(scope,GROUP_FINANCE_CACHE)]);
      saved=candidates.filter(x=>x&&Date.now()-x.time<86400000).sort((a,b)=>b.time-a.time).find(x=>{
        try{canonicalFinance(x.data,who);return true;}catch{return false;}
      });
      if(saved)saved={time:saved.time,data:canonicalFinance(saved.data,who)};
    }else saved=await snapshotAccess(scope,who);
    if(!saved||member!==who||syncSnapshots.has(scope)||Date.now()-saved.time>86400000)return;
    if(scope==='core'&&!confirmed){showCachedCore(saved.data);
      if(!mapReviewReady&&saved.data.mapReviewReady===true&&applyMapState(saved.data)){lastMapSync=new Date(saved.time);}
    }
    if(scope==='map'&&(!lastMapSync||lastMapSync.getTime()<saved.time)){
      applyMapState(saved.data);lastMapSync=new Date(saved.time);
    }
    if(scope==='finance'&&!financeVerified&&saved.data.financeMember===who){
      normalizeExpensePayload(saved.data);applyExpensesState(saved.data);
      expenseIssue='Dados locais · aguardando sincronização';if(expensesPanel.open)renderExpenses();
    }
    syncSnapshots.set(scope,saved.data);if(scope!=='finance')updateGoals();
  }catch{}
}
async function refreshModule(scope,force=false){
  if(!member||!configured||document.hidden||(!confirmed&&scope!=='finance')||busy||pending||syncAuthFailed&&!force)return;
  if(!force&&Date.now()-(syncTimes.get(scope)||0)<15000)return;
  const who=member;busy=true;passiveRefresh=true;readSyncActive=true;updateControls();
  try{
    await ensureReadBridge(6000);
    let data;
    if(scope==='finance'){
      expenseIssue=expenseReady?'Atualizando saldos…':'Consultando despesas…';
      if(expensesPanel.open)renderExpenses();
      try{
        data=await readModule(scope,25000);
        normalizeExpensePayload(data);
      }catch(error){
        if(syncErrorKind(error)==='auth'||member!==who)throw error;
        syncSnapshots.delete(scope);
        await ensureReadBridge(10000);
        data=await rpc('load',{},30000);
      }
    }else{try{data=await readModule(scope,15000);normalizeMapResponse(data);}catch(e){if(syncErrorKind(e)==='auth'||member!==who)throw e;syncSnapshots.delete(scope);await ensureReadBridge(10000);data=await rpc('mapRefresh',{},25000);}}
    if(who!==member)return;
    if(scope==='finance'){
      normalizeExpensePayload(data);applyExpensesState(data);financeVerified=expenseReady;
      if(expenseReady){cancelFinanceRetry();rememberProfiles(financePeople.slice(people.length));rememberModule(scope,data);if(!confirmed&&validateState(data)&&data.mapReviewReady===true){applyState(data,false);render();renderBring();void updateOutbox();}}else scheduleFinanceRetry();
    }else{
      if(!applyMapState(data))throw Error('Mapa indisponível.');routeGoalStatus.textContent=routeHint();
      const {mapReviewReady,routeSearchReady,mapBarReady,routeSuggested,mapSuggestions,rankingReady,ranking}=data;
      rememberModule(scope,{ok:true,mapReviewReady,routeSearchReady,mapBarReady,routeSuggested,mapSuggestions,rankingReady,ranking});
    }
  }catch(e){
    if(scope==='finance'){financeVerified=false;const authError=syncErrorKind(e)==='auth';if(authError)syncAuthFailed=true;else scheduleFinanceRetry();expenseIssue=(expenseReady?'Dados locais. ':'')+(authError?'Perfil indisponível.':'Aguardando nova tentativa automática…');if(expensesPanel.open)renderExpenses();}
    else setSyncError(e);
  }finally{busy=false;readSyncActive=false;passiveRefresh=false;updateControls();flushFinanceRequest();}
}
function flushFinanceRequest(){
  if(!financeRequested||!expensesPanel.open||document.hidden||busy||pending||profileRequest||syncAuthFailed||financeRetryTimer)return;
  financeRequested=false;void refreshModule('finance',!financeVerified);
}
function requestFinance(){
  financeRequested=true;
  if(!financeVerified)void restoreModule('finance',member);
  flushFinanceRequest();
}
function resetModuleCache(){
  loginGeneration++;clearTimeout(goalTimer);clearTimeout(mapBackgroundTimer);goalTimer=mapBackgroundTimer=0;coreFailures=0;cachedGoals=false;stopReviewRefresh();reviewVerified=false;
  cancelFinanceRetry();
  syncSnapshots.clear();syncTimes.clear();financeRequested=false;financeVerified=false;
}
let reviewTimer=0,reviewFailures=0,reviewVerified=false,reviewReading=false;
function stopReviewRefresh(){
  clearTimeout(reviewTimer);reviewTimer=0;reviewFailures=0;
}
function scheduleReviewRefresh(wait=0){
  clearTimeout(reviewTimer);
  if(!reviewPanel.open||!member||!configured||syncAuthFailed)return;
  reviewTimer=setTimeout(readReviewSuggestions,wait);
}
async function readReviewSuggestions(){
  reviewTimer=0;
  if(!reviewPanel.open||!member||!configured||syncAuthFailed||document.hidden)return;
  if(busy||pending||profileRequest||financeRequested&&expensesPanel.open){scheduleReviewRefresh(600);return;}
  const who=member,generation=loginGeneration;
  busy=true;passiveRefresh=true;readSyncActive=true;reviewReading=true;
  let wait=30000;
  try{
    mapSyncError='';updateControls();renderReview();
    await ensureReadBridge(12000);
    const response=await rpc('mapRefresh',{},25000);
    if(who!==member||generation!==loginGeneration)return;
    const data=normalizeMapResponse(response);
    applyMapState(data);reviewVerified=true;reviewFailures=0;
    rememberModule('map',data);
  }catch(error){
    if(who!==member||generation!==loginGeneration)return;
    const kind=syncErrorKind(error);
    if(kind==='auth'||kind==='config'){setSyncError(error);wait=0;}
    else{
      wait=Math.min(60000,3000*2**Math.min(5,reviewFailures++));
      mapSyncError=(lastMapSync?'Exibindo a última lista salva. ':'')+'Nova tentativa automática em '+wait/1000+' s.';
      if(/sem confirmação|tempo limite/i.test(String(error.message))&&!pending){ready=false;peer=null;}
    }
  }finally{
    busy=false;readSyncActive=false;passiveRefresh=false;reviewReading=false;
    updateControls();if(reviewPanel.open){renderReview();if(wait)scheduleReviewRefresh(wait);}
    flushFinanceRequest();
  }
}
function refreshVisible(){
  if(!member||!configured||busy||pending||document.hidden||syncAuthFailed)return;
  if(outboxRows.some(x=>!x.blocked)&&confirmed){void drainOutbox(false);return;}
  if(reviewPanel.open){if(!reviewTimer&&!reviewReading)scheduleReviewRefresh();return;}
  if(expensesPanel.open&&financeRetryTimer)return;
  if(expensesPanel.open)return refreshModule('finance',!financeVerified);
  if(!confirmed||panel.open||bringPanel.open||Date.now()-(syncTimes.get('core')||0)>90000)return load(false);
  return refreshModule('map');
}

function applyState(r,notify=true){if(!validateState(r))throw Error('Resposta inválida da planilha.');extraReady=validExtras(r);extras=extraReady?r.extras.map(x=>({...x,category:x.type})): [game];votes=r.votes;confirmed=true;cachedGoals=true;
  // A map failure must not invalidate a confirmed list of commitments.
  if(r.mapReviewReady===true){try{if(applyMapState(r))syncTimes.set('map',Date.now());}catch(e){console.warn('[Entre Lagos] mapa:',e.message);}}
  const core={...r};for(const key of Object.keys(core))if(/^(expense|settlement|finance)/.test(key))delete core[key];
  rememberModule('core',core);
  if(r.expensesReady===true){applyExpensesState(r);financeVerified=expenseReady;
    if(financeVerified)rememberModule('finance',r);
  }
  const p=categoryProgress(votes);updateGoals();alert.hidden=!canWrite()||p.complete;banner.hidden=!canWrite()||p.complete;launch.classList.toggle('needs-vote',canWrite()&&!p.complete);order=sortOrder(votes);if(canWrite()&&!p.complete&&notify&&!panel.open&&!bringPanel.open&&typeof notice==='function')notice('Faz a boa ai pra nós. Marca o que você acha importante comprarmos na chegada');return p;}
function contributionText(p){if(isGuest())return 'CONVIDADE · Somente visualização. Votos e compromissos do grupo atualizados.';if(!canWrite())return 'Perfil de despesas · Compras e roteiro somente para consulta.';return p.complete?'Você já respondeu todas as '+p.total+' categorias. Pode complementar suas escolhas.':p.done+' de '+p.total+' categorias respondidas. Falta responder pelo menos um item em '+(p.total-p.done)+' categoria(s).';}

let connecting=false,connectionTimer=0,passiveRefresh=false;
let lastMapSync=null,mapSyncError='',syncAuthFailed=false,readSyncActive=false,bridgeWait=null;
let rankingRows=[],rankingLastSync=null,rankingIssue='',rankingAfterIdentity=false;
let outboxDb=null,outboxRows=[],outboxError='',outboxWorking=false;
const SYNC_LIMIT=30000,SYNC_ATTEMPTS=2,SYNC_ATTEMPT_MS=15000;
const operationLoading=$('operationLoading'),operationLoadingText=$('operationLoadingText');
function syncLoadingPosition(){const vv=window.visualViewport;const root=document.documentElement;operationLoading.style.setProperty('--loading-x',((vv?.offsetLeft||0)+(vv?.width||root.clientWidth)/2)+'px');operationLoading.style.setProperty('--loading-y',((vv?.offsetTop||0)+(vv?.height||root.clientHeight)/2)+'px');}
function syncOperationLoading(){const active=document.querySelector('dialog.shopping-modal[open]');const show=!!active&&((connecting||busy)&&!passiveRefresh);if(show){const action=pending?.action;operationLoadingText.textContent=action==='mapSearch'?'Pesquisando locais…':'Aguardando confirmação da planilha.';syncLoadingPosition();if(!operationLoading.open)operationLoading.showModal();}else if(operationLoading.open)operationLoading.close();}
operationLoading.addEventListener('cancel',e=>e.preventDefault());
window.addEventListener('resize',syncLoadingPosition);
window.visualViewport?.addEventListener('resize',syncLoadingPosition);
window.visualViewport?.addEventListener('scroll',syncLoadingPosition);
for(const target of document.querySelectorAll('dialog.shopping-modal'))target.addEventListener('close',syncOperationLoading);
function endConnectionWait(){clearTimeout(connectionTimer);connectionTimer=0;connecting=false;}
function syncErrorKind(error){const msg=String(error?.message||error||'');if(/código do grupo incorreto/i.test(msg))return 'config';if(/participante inválido|não autorizad|sem autorização|permissão|permission|access denied|unauthori[sz]ed|forbidden|HTTP (401|403)/i.test(msg))return 'auth';if(/integração ainda não configurada|estrutura da (aba|planilha)|dados da (aba|planilha)|atualize o Apps Script|Backend não confirmou/i.test(msg))return 'config';if(/Sugestão \d+ com|Sugestão \d+ sem|Resposta de sugestões incompleta/i.test(msg))return 'data';return 'network';}
function syncErrorMessage(error){const kind=syncErrorKind(error);if(/código do grupo incorreto/i.test(String(error?.message||error)))return 'Atualize a implantação do Apps Script para habilitar o acesso sem código e recarregue o site.';return kind==='auth'?'Perfil indisponível. Confira o participante ou fale com o organizador.':kind==='config'?'Integração indisponível: '+String(error.message||error):kind==='data'?'Não foi possível atualizar todas as sugestões: '+String(error.message||error):'Não foi possível sincronizar as sugestões. Verifique a conexão e tente novamente.';}
function setSyncError(error){mapSyncError=syncErrorMessage(error);syncAuthFailed=syncErrorKind(error)==='auth';if(!routeGoalReady)routeGoalStatus.textContent=mapSyncError;if(reviewPanel.open)renderReview();}
function syncReviewMeta(){const el=$('reviewLastSync');el.textContent='Última sincronização: '+(lastMapSync?new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'medium'}).format(lastMapSync):'—');reviewStatus.classList.toggle('sync-error',!!mapSyncError&&!reviewNotice);}
function normalizeMapResponse(r){if(!r||r.mapReviewReady!==true)throw Error('Backend não confirmou a disponibilidade das sugestões. Confira a versão implantada do Apps Script.');if(!Array.isArray(r.mapSuggestions))throw Error('Resposta de sugestões incompleta: lista ausente.');const seen=new Set(),rows=[];for(const [i,s] of r.mapSuggestions.entries()){const n=i+1;if(!s||typeof s!=='object'||Array.isArray(s))throw Error('Sugestão '+n+' com formato inválido.');const id=typeof s.id==='string'?s.id.trim():'',author=typeof s.author==='string'?s.author.trim():'',name=typeof s.name==='string'?s.name.trim():'';if(!id||seen.has(id))throw Error('Sugestão '+n+' com identificador ausente ou duplicado.');if(!people.includes(author))throw Error('Sugestão '+n+' com participante não reconhecido.');if(!name)throw Error('Sugestão '+n+' sem nome do local.');const number=v=>typeof v==='number'?v:typeof v==='string'&&v.trim()!==''?Number(v):NaN;const lat=number(s.lat),lon=number(s.lon);if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw Error('Sugestão '+n+' com coordenadas inválidas.');const own=s.own==null||s.own===''?null:s.own;if(own!==null&&typeof own!=='boolean')throw Error('Sugestão '+n+' com avaliação inválida.');seen.add(id);rows.push({...s,id,author,name,lat,lon,own,address:typeof s.address==='string'?s.address:'',icon:typeof s.icon==='string'&&s.icon?s.icon:'mirante'});}return {...r,mapSuggestions:rows};}
function mapSyncResponseValid(r){try{normalizeMapResponse(r);return true;}catch{return false;}}
function requireMapSyncResponse(r){return normalizeMapResponse(r);}
function delayRead(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
async function readWithRetry(action,request,ensure,now=()=>performance.now(),pause=delayRead){const deadline=now()+SYNC_LIMIT;let lastError=Error('Tempo limite de sincronização.');for(let attempt=0;attempt<SYNC_ATTEMPTS;attempt++){const remaining=deadline-now();if(remaining<=0)break;const attemptDeadline=Math.min(deadline,now()+SYNC_ATTEMPT_MS);try{await ensure(Math.max(1,Math.floor(attemptDeadline-now())));const budget=Math.floor(attemptDeadline-now());if(budget<=0)throw Error('Tempo limite de sincronização.');const r=await request(action,{},budget);if(now()>deadline)throw Error('Tempo limite de sincronização.');if(action==='load'){if(!validateState(r)||!validExtras(r))throw Error('Resposta da lista incompleta.');return r;}return requireMapSyncResponse(r);}catch(e){lastError=e;const kind=syncErrorKind(e);if(kind==='auth')throw e;if(kind==='config')break;}if(attempt+1<SYNC_ATTEMPTS&&deadline-now()>0)await pause(Math.min(attempt===0?350:700,Math.max(0,deadline-now())));}throw lastError;}
function reportLoadError(message){say(message);routeGoalStatus.textContent=message;reviewStatus.textContent=message;retry.hidden=false;bringRetry.hidden=false;}

function say(s){status.textContent=s;bringStatus.textContent=s;}
function node(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;}
function current(id){return Object.hasOwn(draft,id)?draft[id]:votes[id]?.own??null;}
function rankingPositions(rows){const sorted=[...rows].sort((a,b)=>b.score-a.score||people.indexOf(a.person)-people.indexOf(b.person));return sorted.map((r,i)=>({...r,position:i&&r.score===sorted[i-1].score?sorted.findIndex(x=>x.score===r.score)+1:i+1}));}
function applyRankingState(r){const list=r?.ranking;if(r?.rankingReady===true&&Array.isArray(list)&&list.length===people.length&&new Set(list.map(x=>x?.person)).size===people.length&&list.every(x=>x&&people.includes(x.person)&&Number.isInteger(x.score)&&x.score>=0&&x.score<=4)){rankingRows=rankingPositions(list.map(x=>({person:x.person,score:x.score})));rankingLastSync=new Date();rankingIssue='';}else{rankingIssue=r?.rankingReady===false?'Não foi possível calcular o ranking. Tente novamente.':r?.rankingReady===true?'Resposta do ranking inválida. Tente novamente.':'Atualize a implantação do Apps Script para habilitar o ranking.';}if($('rankingPanel').open)renderRanking();}
function renderRanking(){const status=$('rankingStatus'),list=$('rankingList'),retry=$('rankingRetry');list.replaceChildren();status.textContent=readSyncActive?'Atualizando ranking…':mapSyncError||rankingIssue||(rankingLastSync?'':'Aguardando sincronização.');status.hidden=!status.textContent;for(const r of rankingRows){const row=node('li',undefined,'ranking-row');row.dataset.position=String(r.position);row.classList.toggle('is-self',r.person===member);const pos=node('span',r.position+'º','ranking-position'),name=node('div',r.person,'ranking-name');if(r.person===member)name.append(node('span',' · Você','ranking-self'));const progress=node('div',undefined,'ranking-progress'),stars=node('div',undefined,'ranking-stars');stars.setAttribute('aria-hidden','true');for(let i=0;i<4;i++)stars.append(node('span',i<r.score?'★':'☆',i<r.score?'done':''));progress.append(node('span',r.score+'/4 objetivos','ranking-score'),stars);row.append(pos,name,progress);list.append(row);} $('rankingLastSync').textContent='Última sincronização: '+(rankingLastSync?new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'medium'}).format(rankingLastSync):'—');retry.hidden=!(rankingIssue||mapSyncError);retry.disabled=busy;}
function openRanking(interactive=true){if(!member){rankingAfterIdentity=true;identify();return;}const target=$('rankingPanel');if(!target.open)openContentModal(target);renderRanking();if(!syncAuthFailed)refreshMapSuggestions(interactive!==false);}
$('rankingLaunch').onclick=()=>openRanking(true);$('rankingClose').onclick=()=>$('rankingPanel').close();$('rankingRetry').onclick=()=>{if(syncAuthFailed){identify();return;}refreshMapSuggestions(true);};

function openOutboxDb(){if(outboxDb)return outboxDb;outboxDb=new Promise((resolve,reject)=>{if(!window.indexedDB){reject(Error('Armazenamento local indisponível.'));return;}const req=indexedDB.open('entre-lagos-outbox-v1',1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('pending'))db.createObjectStore('pending',{keyPath:'key'});};req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();outboxDb=null;};resolve(db);};req.onerror=()=>reject(Error('Não foi possível abrir o armazenamento local.'));req.onblocked=()=>reject(Error('Armazenamento local bloqueado por outra aba.'));}).catch(e=>{outboxDb=null;throw e;});return outboxDb;}
async function outboxTx(mode,fn){const db=await openOutboxDb();return new Promise((resolve,reject)=>{const tx=db.transaction('pending',mode),store=tx.objectStore('pending');let result;tx.oncomplete=()=>resolve(result);tx.onerror=tx.onabort=()=>reject(Error('Não foi possível salvar ou consultar os envios locais.'));try{const req=fn(store);if(req)req.onsuccess=()=>{result=req.result;};}catch(e){try{tx.abort();}catch{}reject(e);}});}
function outboxKey(who,id){return endpoint+'|'+who+'|'+id;}
async function listOutbox(who=member){return (await outboxTx('readonly',s=>s.getAll())).filter(r=>r.endpoint===endpoint&&r.member===who).sort((a,b)=>a.created-b.created||a.key.localeCompare(b.key));}
async function persistOutbox(action,payload){if(action==='save'&&!payload.expectedVotes)payload={...payload,expectedVotes:Object.fromEntries(Object.keys(payload.changes).map(k=>[k,votes[k]?.own??null]))};
  const id=payload.submissionId,who=member;if(!(canWrite()||canFinance()&&financeActions.has(action))||!who||!id||!['save','add','mapSuggest','mapReview','expenseAdd','expenseDelete','expenseSettle','expensePaymentDate'].includes(action))throw Error('Envio local inválido.');const key=outboxKey(who,id),entry={key,endpoint,member:who,action,payload:JSON.parse(JSON.stringify(payload)),created:Date.now()};const prev=await outboxTx('readonly',s=>s.get(key));if(prev){if(prev.action!==action||JSON.stringify(prev.payload)!==JSON.stringify(entry.payload))throw Error('Envio pendente diferente do original.');return prev;}await outboxTx('readwrite',s=>s.add(entry));return entry;}
async function removeOutbox(entry){await outboxTx('readwrite',s=>s.delete(entry.key));}
function outboxLabel(row){const p=row.payload;if(row.action==='expenseSettle'||row.action==='expenseAdd')return pendingPreview(row.action,p);return row.action==='expenseDelete'?'Excluir despesa':row.action==='expensePaymentDate'?'Editar pagamento':row.action==='expenseSettle'?'Acerto: '+p.payment.from+' → '+p.payment.to:row.action==='expenseAdd'?(p.expense.editId?'Revisão de despesa: ':'Despesa: ')+p.expense.name:row.action==='add'?(p.itemType==='Sugestões'?'Compra sugerida: ':'Item para levar: ')+p.name:row.action==='mapSuggest'?'Local sugerido: '+p.place.name:row.action==='mapReview'?'Avaliação de roteiro':'Escolhas de compras / itens para levar ('+Object.keys(p.changes||{}).length+')';}
function outboxTerminal(e){return syncErrorKind(e)==='auth'||syncErrorKind(e)==='config'||/voto alterado em outro dispositivo|envio inválido|identificador de envio já foi usado|nome inválido|já está na lista original|limite de (itens adicionais|sugestões|despesas|acertos)|sugestão não encontrada|própria sugestão|fora da região|dados da sugestão inválidos|dados da despesa inválidos|dados do acerto inválidos|valor do acerto excede|despesa não encontrada|somente o pagador|despesa alterada por outro envio|data financeira inválida|acerto não encontrado|somente pagador ou recebedor|acerto alterado por outro envio|limite de alterações de data/i.test(String(e?.message||e));}
function renderOutbox(){const btn=$('outboxLaunch'),list=$('outboxList'),status=$('outboxStatus');btn.hidden=isGuest()||(!confirmed&&!financeVerified)||(!outboxRows.length&&!outboxError);$('outboxCount').textContent=String(outboxRows.length);$('outboxRetry').disabled=busy||outboxWorking||!confirmed||!outboxRows.length;status.textContent=outboxWorking?'Enviando dados salvos…':outboxError||(!outboxRows.length?'Nenhum envio pendente.':outboxRows.length+' envio(s) salvo(s) neste dispositivo, aguardando confirmação.');list.replaceChildren();for(const row of outboxRows){const el=node('div',undefined,'outbox-entry');el.append(node('strong',outboxLabel(row)),node('span',new Date(row.created).toLocaleString('pt-BR'),'place-address'));if(row.blocked)el.append(node('span',row.error||'Requer atenção.','shopping-status'));const discard=node('button','Descartar envio local','quiet');discard.type='button';discard.disabled=busy||outboxWorking;discard.onclick=async()=>{if(busy||outboxWorking||!window.confirm('Descartar este envio local? Se ele já tiver chegado à planilha, o registro no servidor não será apagado.'))return;try{await withOutboxLock(()=>removeOutbox(row));await updateOutbox();}catch(e){outboxError=e.message;renderOutbox();}};el.append(discard);list.append(el);}}
async function updateOutbox(){const who=member;if(!canFinance()||(!confirmed&&!financeVerified)||!who){outboxRows=[];renderOutbox();return;}try{const rows=await listOutbox(who);if(member!==who||(!confirmed&&!financeVerified))return;outboxRows=rows;outboxError='';}catch(e){if(member!==who)return;outboxError=e.message;}renderOutbox();}
async function withOutboxLock(task){const key='entre-lagos-outbox:'+endpoint+':'+member;if(navigator.locks?.request)return navigator.locks.request(key,{ifAvailable:true},lock=>{if(!lock)throw Error('Outra aba está sincronizando seus envios.');return task();});return task();}
function savedLocalError(e){const err=Error('Envio salvo neste dispositivo; aguardando confirmação. '+String(e?.message||''));err.savedLocally=true;return err;}
async function sendOutboxEntry(entry){try{const res=await rpc(entry.action,entry.payload,15000);await removeOutbox(entry);if(financeActions.has(entry.action)&&res.expensesReady){financeVerified=true;rememberModule('finance',res);}return res;}catch(e){if(outboxTerminal(e)){const blocked={...entry,blocked:true,error:String(e.message||e)};await outboxTx('readwrite',s=>s.put(blocked)).catch(()=>{});}throw e;}}
function pendingPreview(action,payload){
  if(action==='expenseSettle'){
    const p=payload.payment;
    return expenseDisplayName(p.from)+' → '+expenseDisplayName(p.to)+' · '+expenseAmount(p.cents);
  }
  if(action==='expenseAdd')return payload.expense.name+' · '+expenseAmount(payload.expense.cents);
  if(action==='add')return payload.name;
  if(action==='save')return Object.keys(payload.changes).length+' escolha(s)';
  return '';
}
async function durableWrite(action,payload){if(!(canWrite()||canFinance()&&financeActions.has(action)))throw Error('Perfil somente leitura.');let entry;try{entry=await persistOutbox(action,payload);}catch(e){throw Error('Não foi possível proteger este envio no dispositivo. O texto ou rascunho foi mantido; tente novamente.');}const preview=pendingPreview(action,payload),target=action==='expenseSettle'?$('expenseSettleStatus'):action==='expenseAdd'?$('expenseFormStatus'):null;
  if(preview&&target)target.textContent=preview+' · aguardando confirmação';
  if(preview){outboxRows=[...outboxRows.filter(x=>x.key!==entry.key),entry];renderOutbox();
    if(action==='expenseSettle'&&$('expensePaymentDialog').open){$('expensePaymentDialog').close();setExpenseView('debts');renderExpensePayments();}
    if(action==='expenseAdd'&&expensesPanel.open){passiveRefresh=true;syncOperationLoading();setExpenseView('list');}
  }
  try{return await withOutboxLock(async()=>{const rows=await listOutbox();if(rows[0]?.key!==entry.key)throw Error('Há envios anteriores aguardando confirmação.');return sendOutboxEntry(entry);});}catch(e){throw savedLocalError(e);}finally{await updateOutbox();
    if(expensesPanel.open&&financeActions.has(action)){if(expenseView==='list')renderExpenseRecords();if(expenseView==='debts')renderExpensePayments();}
  }}
async function drainOutbox(force=false){if(!canFinance()||!configured||!confirmed||busy||pending||outboxWorking||syncAuthFailed||!member||document.hidden||navigator.onLine===false)return;outboxWorking=true;busy=true;passiveRefresh=true;updateControls();try{await withOutboxLock(async()=>{const rows=await listOutbox();const entry=rows[0];if(!entry||entry.blocked&&!force)return;if(!ready||!peer)await ensureReadBridge(4000);const result=await sendOutboxEntry(entry);if(entry.action==='save'||entry.action==='add'){applyState(result,false);render();renderBring();}else if(entry.action==='expenseAdd'||entry.action==='expenseDelete'||entry.action==='expenseSettle'||entry.action==='expensePaymentDate')applyExpensesState(result);else applyMapState(result);});}catch(e){outboxError=String(e.message||e);}finally{busy=false;outboxWorking=false;passiveRefresh=false;await updateOutbox();updateControls();}}
$('outboxLaunch').onclick=()=>{if(!canFinance()||!confirmed)return;openContentModal($('outboxPanel'));renderOutbox();};$('outboxClose').onclick=()=>$('outboxPanel').close();$('outboxRetry').onclick=()=>drainOutbox(true);
window.addEventListener('online',()=>{if(!busy)refreshMapSuggestions(false);});

function updateControls(){updateShoppingExport();const n=Object.keys(draft).length;$('shoppingDraftCount').textContent=n?n+' alteração(ões) pendente(s) · envio parcial permitido.':'Nenhuma alteração pendente.';submit.disabled=!canWrite()||!configured||!confirmed||busy||!n;submit.textContent=busy?'Aguarde…':'Enviar minhas escolhas';list.querySelectorAll('button.shopping-choice').forEach(b=>{b.disabled=(busy&&!readSyncActive)||!canWrite()||configured&&!confirmed;});updateBringControls();updateGoals();syncReviewMeta();if($('rankingPanel').open)renderRanking();renderOutbox();updateExpenseControls();syncOperationLoading();}
function resetPurchaseAccordions(){
  list.querySelectorAll('details.shopping-category').forEach(group=>{group.open=group.dataset.category===purchaseCats[0];});
}
function render(){
  const scroll=panel.querySelector('.shopping-body'),top=scroll.scrollTop;
  const previous=[...list.querySelectorAll('details.shopping-category')];
  const opened=previous.length?new Set(previous.filter(group=>group.open).map(group=>group.dataset.category)):new Set([purchaseCats[0]]);
  list.replaceChildren();
  // A entrada de sugestões permanece fora de todas as seções.
  const cats=[...purchaseCats,...(order.some(x=>x.category==='Sugestões')?['Sugestões']:[])];
  for(const cat of cats){
    const group=node('details',undefined,'shopping-category');group.dataset.category=cat;group.open=opened.has(cat);
    const entries=order.filter(x=>x.category===cat);
    const summary=node('summary',undefined,'shopping-section-title');
    const label=node('span',cat,'shopping-section-name');
    const progress=node('span',entries.filter(i=>current(i.id)!==null).length+'/'+entries.length,'shopping-progress');progress.dataset.progress=cat;
    summary.append(label,progress);group.append(summary);
for(const item of entries){const row=node('div',undefined,'shopping-item');row.dataset.item=item.id;row.append(node('div',item.name,'shopping-item-name'));const controls=node('div',undefined,'shopping-vote-row');for(const [label,val] of [['Quero',true],['Não quero',false]]){const b=node('button',label,'shopping-choice');b.type='button';b.dataset.vote=val?'yes':'no';b.setAttribute('aria-pressed',String(current(item.id)===val));b.onclick=()=>{if(!canWrite()||busy||configured&&!confirmed)return;const old=votes[item.id]?.own??null;if(Object.hasOwn(draft,item.id)&&draft[item.id]===val)delete draft[item.id];else if(old===val)delete draft[item.id];else draft[item.id]=val;saveId='';for(const x of controls.querySelectorAll('.shopping-choice'))x.setAttribute('aria-pressed',String(current(item.id)===(x.dataset.vote==='yes')));progress.textContent=entries.filter(i=>current(i.id)!==null).length+'/'+entries.length;updateControls();};controls.append(b);}
const tally=node('span',undefined,'shopping-tally'),v=votes[item.id]||{yes:0,no:0};tally.setAttribute('aria-label',v.yes+' votos Quero, '+v.no+' votos Não quero');function badge(val,positive){const badge=node('span',undefined,positive?'yes':'no'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3Zm0 0 5-8c2 0 3 1 3 3l-1 5h5a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 2H7');if(!positive)path.setAttribute('transform','rotate(180 12 12)');svg.append(path);badge.append(svg,node('span',String(val)));badge.title=val+(positive?' votos Quero registrados':' votos Não quero registrados');return badge;}tally.append(badge(v.yes,true),badge(v.no,false));row.append(tally,controls);group.append(row);}list.append(group);}scroll.scrollTop=top;updateControls();}
function reviewProgress(rows,who){const others=rows.filter(s=>s.author!==who),done=others.filter(s=>typeof s.own==='boolean').length;return {done,total:others.length,complete:others.length>0&&done===others.length};}
function goalState(data,routeDone,reviewDone=false){const shopping=categoryProgress(data),bringing=allBring().filter(x=>data[x.id]?.own===true).length;return {shopping,bringing,route:routeDone===true,review:reviewDone===true,total:Number(shopping.complete)+Number(bringing>0)+Number(routeDone===true)+Number(reviewDone===true)};}


let pushPublic='',pushRegistration=null,pushBusy=false,pushTarget=new URL(location.href).searchParams.get('aviso');
const pushBell=$('pushBell'),pushPanel=$('pushPanel'),pushEnable=$('pushEnable'),pushNote=$('pushNote');
const pushSupported='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&window.isSecureContext;
const iosHomeNeeded=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
function pushStatus(text){pushNote.textContent=text;}
const pushNeedsHome=()=>iosHomeNeeded&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches;
const pushAsked=new Set();
let pushActive='',pushFailed=false;
function pushRefresh(){
  if(!pushBell||pushBusy)return;
  const steps=$('pushSteps');
  if(steps)steps.hidden=!!navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  $('pushLater').textContent='Depois';
  pushEnable.hidden=false;pushEnable.disabled=true;
  if(pushActive===member&&pushSupported&&Notification.permission==='granted'){
    if(steps)steps.hidden=true;
    pushEnable.hidden=true;$('pushLater').textContent='Fechar';
    pushStatus('Avisos ativados para '+member+' neste aparelho.');return;
  }
  if(pushNeedsHome()){
    pushEnable.disabled=false;
    pushStatus(steps?.classList.contains('guiding')?'No Safari, confirme em Adicionar. Depois, abra Arraial pela Tela de Início e toque em Ativar.':'');return;
  }
  if(!pushSupported||pushFailed){pushStatus('Não foi possível iniciar as notificações neste navegador.');return;}
  if(Notification.permission==='denied'){
    pushEnable.disabled=false;
    pushStatus('As notificações estão bloqueadas.');return;
  }
  if(!pushRegistration||!ready||!pushPublic){
    pushStatus(ready&&!pushPublic?'Os avisos ainda aguardam a ativação pelo organizador.':'Conectando ao serviço de avisos…');return;
  }
  pushEnable.disabled=false;
  pushStatus(steps&&!steps.hidden?'Você também pode tocar em Ativar agora, sem instalar.':'');
}
async function pushOwner(who){
  const c=await caches.open('arraial-push-v1'),url=new URL('push-owner',location.href);
  const cached=await c.match(url),previous=cached&&await cached.text();
  if(previous&&previous!==who){
    await c.delete(url);
    const reg=await navigator.serviceWorker.getRegistration('./');
    if(reg){const sub=await reg.pushManager.getSubscription();if(sub)await sub.unsubscribe();}
  }
  return previous===who;
}
let pushOffer='';
function pushMaybeOffer(){
  if(!pushOffer||pushOffer!==member||pushTarget||document.hidden||document.querySelector('dialog[open]'))return;
  pushOffer='';
  if(pushAsked.has(member)||pushActive===member)return;
  pushAsked.add(member);pushRefresh();pushPanel.showModal();
}
async function pushLogin(){
  if(!pushBell||!member)return;
  const who=member;
  pushOffer='';pushActive='';pushFailed=false;$('pushSteps')?.classList.remove('guiding');pushBell.hidden=false;pushBell.textContent='🔔';
  if(pushSupported&&!pushNeedsHome())try{
    const same=await pushOwner(who);
    const registered=await navigator.serviceWorker.register('./arraial-sw.js',{scope:'./'});
    pushRegistration=await navigator.serviceWorker.ready;
    if(member!==who)return;
    if(same&&await registered.pushManager.getSubscription()&&Notification.permission==='granted'){
      pushActive=who;pushBell.textContent='🔔 ✓';pushRefresh();return;
    }
  }catch{if(member===who)pushFailed=true;}
  if(member!==who)return;
  pushRefresh();
  pushOffer=who;pushMaybeOffer();
}
function pushOpenTarget(){
  if(!pushTarget||!member||document.querySelector('dialog[open]'))return;
  const kind=pushTarget;
  if(kind==='packing'&&!packingState()&&!confirmed)return;
  if(!canFinance()&&!canWrite())return;
  pushTarget='';
  const url=new URL(location.href);url.searchParams.delete('aviso');history.replaceState(history.state,'',url);
  if(kind==='packing'){if(packingState())$('goalPacking').click();else if(canWrite())openBring();}
  else if(kind==='review'&&canWrite())openReview();
  else if(kind==='payment'||kind==='expense'){openExpenses();setExpenseView(kind==='expense'?'list':'debts');}
}
if(pushBell){
  document.addEventListener('visibilitychange',pushMaybeOffer);
  pushBell.onclick=()=>{pushAsked.add(member);pushRefresh();pushPanel.showModal();};
  $('pushLater').onclick=()=>pushPanel.close();
  pushEnable.onclick=async()=>{
    if(pushBusy||!member)return;
    if(pushNeedsHome()){
      const steps=$('pushSteps');steps?.classList.add('guiding');steps?.focus();
      pushStatus('No Safari, confirme em Adicionar. Depois, abra Arraial pela Tela de Início e toque em Ativar.');
      return;
    }
    if(!pushSupported)return;
    if(Notification.permission==='denied'){
      pushStatus('Libere as notificações deste site nas configurações do navegador ou do aparelho e recarregue a página.');return;
    }
    if(!pushPublic||!pushRegistration)return;
    const who=member,publicKey=pushPublic;
    pushBusy=true;pushEnable.disabled=true;
    try{
      const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
      if(permission!=='granted'){pushEnable.disabled=false;pushStatus('Permissão não concedida. Você pode ativar os avisos depois.');return;}
      pushStatus('Ativando avisos para '+who+'…');
      const bytes=Uint8Array.from(atob(publicKey.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
      let sub=await pushRegistration.pushManager.getSubscription();
      if(sub&&String(new Uint8Array(sub.options.applicationServerKey))!==String(bytes)){await sub.unsubscribe();sub=null;}
      if(!sub)sub=await pushRegistration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});
      for(let i=0;i<80&&(pending||busy||!ready);i++)await new Promise(resolve=>setTimeout(resolve,250));
      if(member!==who)return;
      const r=await rpc('pushSubscribe',{subscription:sub.toJSON()});
      if(!r.ok||member!==who)throw Error();
      const c=await caches.open('arraial-push-v1');await c.put(new URL('push-owner',location.href),new Response(who));
      pushActive=who;pushEnable.hidden=true;if($('pushSteps'))$('pushSteps').hidden=true;
      pushStatus('Avisos ativados para '+who+' neste aparelho.');pushBell.textContent='🔔 ✓';
      $('pushLater').textContent='Fechar';
    }catch{pushStatus('Não foi possível ativar os avisos. Confira a conexão e tente novamente.');pushEnable.disabled=false;}
    finally{pushBusy=false;}
  };
  navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type==='arraial-open'){pushTarget=e.data.kind;pushOpenTarget();}});
  document.addEventListener('close',()=>setTimeout(()=>{pushOpenTarget();pushMaybeOffer();},0),true);
}

const packingTrip='2026-12-30',packingStart='2026-12-28';
const packingClock=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'});
const packingMemory=new Map(),packingPrompted=new Set();
let packingOwner='',packingRenderKey='';
function packingState(){
  if(!$('goalPacking')||!member||!canWrite()||!(confirmed||cachedGoals))return null;
  const today=packingClock.format(new Date());
  if(today<packingStart)return null;
  const rows=allBring().filter(x=>votes[x.id]?.own===true).map(x=>({id:x.id,name:x.name,qty:bringConfirmedQty(x.id)}));
  if(!rows.length)return null;
  const key='entreLagos.packing.'+packingTrip+'.'+member;
  let data=packingMemory.get(key);
  if(!data){
    try{data=JSON.parse(localStorage.getItem(key));}catch{}
    if(!data||typeof data.choices!=='object'||!data.choices)data={choices:{}};
    packingMemory.set(key,data);
  }
  for(const row of rows){
    row.key=JSON.stringify([row.id,row.qty,row.name]);
    row.choice=data.choices[row.key]||'';
  }
  const count=rows.filter(r=>r.choice).length;
  const signature=JSON.stringify(rows.map(r=>[r.key,r.choice]).sort());
  return {today,key,rows,data,count,signature,done:count>0&&data.shared===signature};
}
function savePacking(state){
  try{localStorage.setItem(state.key,JSON.stringify(state.data));}catch{}
}
function packingMessage(rows){
  const sections=[];
  for(const [choice,title] of [['yes','Já separei o que vou levar pra viagem:'],['no','Não vou levar:']]){
    const lines=rows.filter(r=>r.choice===choice).map(r=>'- '+r.name.replace(/\s+/g,' ').trim()+' - '+r.qty);
    if(lines.length)sections.push('*'+title+'*\n'+lines.join('\n'));
  }
  return sections.join('\n\n');
}
function paintPacking(state){
  const root=$('packingRows'),key=JSON.stringify(state.rows.map(r=>r.key));
  if(key!==packingRenderKey){
    packingRenderKey=key;root.replaceChildren();
    for(const row of state.rows){
      const block=node('div',undefined,'pack-row'),label=node('strong',row.name,'pack-name'),options=node('div',undefined,'pack-choices');
      label.append(node('span','× '+row.qty));
      options.setAttribute('role','group');options.setAttribute('aria-label',row.name);
      for(const [choice,title] of [['yes','✓ Já separei'],['no','✕ Não vou levar']]){
        const button=node('button',title);button.type='button';button.dataset.choice=choice;
        button.onclick=()=>{
          const current=packingState();
          if(!current||current.key!==packingOwner||!current.rows.some(r=>r.key===row.key))return;
          const choices=current.data.choices;
          choices[row.key]=choices[row.key]===choice?'':choice;
          current.data.shared='';savePacking(current);updateGoals();
        };
        options.append(button);
      }
      block.append(label,options);root.append(block);
    }
  }
  state.rows.forEach((row,i)=>{
    for(const button of root.children[i].querySelectorAll('button'))button.setAttribute('aria-pressed',String(row.choice===button.dataset.choice));
  });
  $('packingShare').disabled=!state.count;
  $('packingHint').textContent=state.count?state.count+' de '+state.rows.length+' revisados. Escolha o grupo no WhatsApp.':'Marque pelo menos um item para avisar a galera.';
}
function syncPacking(){
  const goal=$('goalPacking');if(!goal)return null;
  const state=packingState(),prompt=$('packingPrompt'),list=$('packingList');
  goal.hidden=!state;
  if(state?.key!==packingOwner){
    if(prompt.open)prompt.close();if(list.open)list.close();
    packingOwner=state?.key||'';packingRenderKey='';
  }
  if(!state)return null;
  if(list.open)paintPacking(state);
  if(!pushTarget&&state.today===packingTrip&&!state.done&&!packingPrompted.has(state.key)&&!document.hidden&&!document.querySelector('dialog[open]')){
    packingPrompted.add(state.key);prompt.showModal();
  }
  return state;
}
if($('goalPacking')){
  $('packingLater').onclick=()=>$('packingPrompt').close();
  $('packingClose').onclick=()=>$('packingList').close();
  $('goalPacking').onclick=$('packingView').onclick=()=>{
    const state=packingState();if(!state)return;
    $('packingPrompt').close();packingPrompted.add(state.key);
    paintPacking(state);$('packingList').showModal();
  };
  $('packingShare').onclick=()=>{
    const state=packingState();
    if(!state?.count||state.key!==packingOwner)return;
    const url='https://wa.me/?text='+encodeURIComponent(packingMessage(state.rows));
    window.location.assign(url);
    state.data.shared=state.signature;savePacking(state);updateGoals();
  };
  const refreshPacking=()=>{if(!document.hidden)updateGoals();};
  document.addEventListener('close',()=>setTimeout(refreshPacking,0),true);
  document.addEventListener('visibilitychange',refreshPacking);
  setInterval(refreshPacking,60000);
}

function updateGoals(){if(pushTarget)queueMicrotask(pushOpenTarget);const hasProgress=confirmed||cachedGoals,review=reviewProgress(mapSuggestions,member),p=goalState(hasProgress?votes:{},hasProgress&&routeSuggested,hasProgress&&mapReviewReady&&review.complete),states=[['goalShopping',p.shopping.complete,hasProgress?p.shopping.done+'/'+p.shopping.total+' categorias':'—'],['goalBring',p.bringing>0,hasProgress?p.bringing+' '+(p.bringing===1?'item':'itens'):'—'],['goalRoute',p.route,hasProgress&&routeGoalReady?(p.route?'Confirmado':'Pendente'):'—'],['goalReview',p.review,hasProgress&&mapReviewReady?(review.total?review.done+'/'+review.total:'Sem sugestões'):'—']];const packing=syncPacking();
  if(packing){
    states.push(['goalPacking',packing.done,packing.done?'Concluído':packing.count+'/'+packing.rows.length+' revisados']);
    p.total+=Number(packing.done);
  }
  const max=states.length;
  $('goalTrack').setAttribute('aria-valuemax',String(max));
  for(const [id,done,label] of states){const btn=$(id);btn.classList.toggle('goal-complete',done);$(id+'Progress').textContent=label;btn.setAttribute('aria-label',btn.querySelector('.goal-label').textContent+': '+(done?'concluído':'pendente'));}$('goalTotal').textContent=(hasProgress?p.total:'—')+'/'+max;const therm=$('goalThermometer');therm.style.setProperty('--goal-fill',(p.total/max*100)+'%');therm.classList.toggle('has-progress',p.total>0);$('goalTrack').setAttribute('aria-valuenow',String(p.total));$('goalTrack').setAttribute('aria-valuetext',p.total+' de '+max+' objetivos concluídos');updatePlaceControls();}
function openRouteGoal(){if(!member){routeAfterIdentity=true;identify();return;}if(!canWrite()){openReview(true);return;}updateGoals();routeGoalStatus.textContent=routeHint();if(!routeGoalPanel.open)openContentModal(routeGoalPanel);if(!routeGoalReady||Date.now()-(syncTimes.get('map')||0)>30000)queueMapBackground(loginGeneration,0);}
$('goalShopping').onclick=openShopping;$('goalBring').onclick=openBring;$('goalRoute').onclick=openRouteGoal;$('routeGoalClose').onclick=()=>routeGoalPanel.close();
const placeForm=$('placeSearchForm'),placeInput=$('placeQuery'),placeSearchBtn=$('placeSearchBtn'),placeList=$('placeResults'),reviewPanel=$('reviewPanel'),reviewList=$('reviewList'),reviewStatus=$('reviewStatus'),pickBtn=$('pickSuggestionPoint');
const nameInput=$('suggestPlaceName'),addressInput=$('suggestPlaceAddress'),typeInput=$('suggestPlaceType'),coordsLabel=$('suggestPlaceCoords');

const suggestionTypeButtons=Array.from(document.querySelectorAll('.suggestion-type-button'));
let suggestionTypeManual=false;
function canonicalSuggestionType(icon){
  if(/^rest-/.test(icon))return 'rest-contemporanea';
  return ['praia','mercearia','bar'].includes(icon)?icon:'trilha';
}
function setSuggestionType(icon,manual=false){
  const value=canonicalSuggestionType(icon);
  typeInput.value=value;
  suggestionTypeManual=manual;
  for(const button of suggestionTypeButtons)button.setAttribute('aria-pressed',String(button.dataset.suggestionIcon===value));
  if(manual){placeAttempt='';updatePlaceControls();}
}
function resetSuggestionType(){setSuggestionType('praia');}
for(const button of suggestionTypeButtons){
  button.querySelector('img').src=window.ELSuggestions.icon(button.dataset.suggestionIcon);
  button.onclick=()=>setSuggestionType(button.dataset.suggestionIcon,true);
}
function iconFor(s){const category=String(s.category||'').toLowerCase(),x=(s.name+' '+category).toLowerCase();if(/(?:^|[., ])(?:catering\.)?(?:bar|pub|biergarten|nightclub|taproom|brewery)(?:$|[., ])/.test(category)||(!/restaur/.test(category)&&/\b(bar|pub|boteco|coquetelaria|cocktail|drinks|cervejaria)\b/.test(x)))return 'bar';return /japon|sushi/.test(x)?'rest-japonesa':/pizza/.test(x)?'rest-pizza':/hamb[uú]rg|burger/.test(x)?'rest-burger':/frutos do mar|peixe|seafood/.test(x)?'rest-mar':/churrasco|steak|parrilla/.test(x)?'rest-carnes':/italian|italiana/.test(x)?'rest-italiana':/restaur|cafe|café|catering/.test(x)?'rest-contemporanea':/supermerc|mercearia|market/.test(x)?'mercearia':/mergulh|snorkel/.test(x)?'mergulho':/marina|barco|pier|píer/.test(x)?'marina':/gruta|caverna/.test(x)?'gruta':/pôr do sol|por do sol/.test(x)?'por-do-sol':/trilha|parque|nature/.test(x)?'trilha':/praia|beach/.test(x)?'praia':'mirante';}
function iconImage(key){const im=node('img');im.src=window.ELSuggestions.icon(key);im.alt='';return im;}
function applyMapState(r){applyRankingState(r);try{r=normalizeMapResponse(r);}catch(e){setSyncError(e);return false;}mapReviewReady=true;routeGoalReady=true;routeSearchReady=r.routeSearchReady===true;routeBarReady=r.mapBarReady===true;routeSuggested=r.routeSuggested===true;mapSuggestions=r.mapSuggestions;lastMapSync=new Date();mapSyncError='';syncAuthFailed=false;window.ELSuggestions.set(mapSuggestions);syncReviewMeta();if(reviewPanel.open)renderReview();return true;}
function validSuggestionPoint(p){return !!p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;}
function syncSuggestionLocation(){const located=validSuggestionPoint(mapPoint),automatic=located&&mapPoint.source==='Geoapify';$('suggestLocationState').classList.toggle('is-located',located);coordsLabel.textContent=automatic?'✓ Localização identificada automaticamente':located?'✓ Localização marcada no mapa':'Nenhum ponto selecionado.';$('suggestLocationHint').textContent=located?mapPoint.lat.toFixed(6)+', '+mapPoint.lon.toFixed(6)+(automatic?' · Não é necessário tocar no mapa.':''):'Selecione um resultado da pesquisa ou marque um ponto no mapa.';pickBtn.hidden=located;$('adjustSuggestionPoint').hidden=!located;return located;}
function updatePlaceControls(){const allowed=canWrite()&&configured&&confirmed&&routeGoalReady&&!busy;placeSearchBtn.disabled=!allowed||!routeSearchReady;placeInput.disabled=!allowed;pickBtn.disabled=$('adjustSuggestionPoint').disabled=!allowed;nameInput.disabled=addressInput.disabled=typeInput.disabled=!allowed;for(const button of suggestionTypeButtons)button.disabled=!allowed;const barBlocked=typeInput.value==='bar'&&!routeBarReady;const barHint=$('suggestBarHint');if(barHint)barHint.hidden=!barBlocked;const located=syncSuggestionLocation();routeGoalConfirm.disabled=!allowed||!located||barBlocked||nameInput.value.trim().length<2;placeList.querySelectorAll('button').forEach(b=>b.disabled=!allowed);reviewList.querySelectorAll('button').forEach(b=>b.disabled=!(canWrite()&&configured&&(confirmed||reviewVerified)&&mapReviewReady&&!busy));}
function routeHint(){return !confirmed?(mapSyncError||'Aguardando confirmação da planilha.'):!routeGoalReady?(mapSyncError||'Aguardando sincronização das sugestões.'):!routeSearchReady?'Pesquise após configurar GEOAPIFY_API_KEY ou marque o local diretamente no mapa.':validSuggestionPoint(mapPoint)?'Localização definida. Confira os dados e envie sua sugestão.':'Pesquise um local ou marque um ponto no mapa.';}
function updatePoint(){updatePlaceControls();}
function renderPlaces(){placeList.replaceChildren();for(const p of placeResults){if(!validSuggestionPoint(p))continue;const btn=node('button',undefined,'place-result');btn.type='button';btn.setAttribute('aria-pressed',String(selectedPlace?.id===p.id));const info=node('div');info.append(node('div',p.name,'place-title'),node('div',p.address,'place-address'));btn.append(iconImage(iconFor(p)),info);btn.onclick=()=>{selectedPlace=p;mapPoint={lat:p.lat,lon:p.lon,source:'Geoapify'};nameInput.value=p.name;addressInput.value=p.address;if(!suggestionTypeManual)setSuggestionType(iconFor(p));placeAttempt='';renderPlaces();updatePoint();routeGoalStatus.textContent='Local identificado! Confira os dados e envie sua sugestão.';};placeList.append(btn);}updatePlaceControls();}
placeForm.addEventListener('submit',async e=>{e.preventDefault();if(!canWrite()||!configured||!confirmed||!routeSearchReady||busy)return;const query=placeInput.value.trim();if(query.length<2)return;busy=true;placeResults=[];if(mapPoint?.source==='Geoapify'){nameInput.value='';addressInput.value='';}selectedPlace=null;mapPoint=null;placeAttempt='';renderPlaces();updateControls();routeGoalStatus.textContent='Pesquisando…';try{const res=await rpc('mapSearch',{query});placeResults=Array.isArray(res.places)?res.places.filter(validSuggestionPoint).slice(0,5):[];routeGoalStatus.textContent=placeResults.length?'Selecione o local desejado para obter a localização automaticamente.':'Nenhum local encontrado. Você pode marcar no mapa.';renderPlaces();}catch(e){routeGoalStatus.textContent=e.message;}finally{busy=false;updateControls();}});
function pickSuggestionLocation(){if(!canWrite()||!confirmed||busy)return;if(!window.ELSuggestions.pick(coords=>{if(coords){mapPoint={lat:coords[1],lon:coords[0],source:'Manual'};selectedPlace=null;placeAttempt='';if(!nameInput.value)nameInput.value=placeInput.value.trim();renderPlaces();}if(!routeGoalPanel.open)openContentModal(routeGoalPanel);updatePoint();if(coords)routeGoalStatus.textContent='Localização ajustada. Confira os dados e envie sua sugestão.';})){routeGoalStatus.textContent='Mapa ainda não carregado.';return;}routeGoalPanel.close();}
pickBtn.onclick=$('adjustSuggestionPoint').onclick=pickSuggestionLocation;
for(const input of [nameInput,addressInput,typeInput])input.addEventListener('input',()=>{placeAttempt='';updatePlaceControls();});
routeGoalConfirm.onclick=async()=>{if(!canWrite()||!configured||!confirmed||!routeGoalReady||busy||!validSuggestionPoint(mapPoint)||nameInput.value.trim().length<2||(typeInput.value==='bar'&&!routeBarReady))return;const submittedIcon=typeInput.value;busy=true;updateControls();routeGoalStatus.textContent='Registrando sugestão…';placeAttempt=placeAttempt||crypto.randomUUID();try{const result=await durableWrite('mapSuggest',{submissionId:placeAttempt,place:{name:nameInput.value,address:addressInput.value,icon:typeInput.value,...mapPoint}});const synced=applyMapState(result);selectedPlace=null;placeResults=[];mapPoint=null;placeAttempt='';placeInput.value=nameInput.value=addressInput.value='';resetSuggestionType();renderPlaces();updatePoint();routeGoalStatus.textContent=synced?(window.ELSuggestions.isVisible(submittedIcon)?'Sugestão registrada e exibida no mapa!':'Sugestão registrada! Ative o filtro correspondente para vê-la no mapa.'):'Envio confirmado. '+mapSyncError;}catch(e){if(e.savedLocally){selectedPlace=null;placeResults=[];mapPoint=null;placeAttempt='';placeInput.value=nameInput.value=addressInput.value='';resetSuggestionType();renderPlaces();updatePoint();}routeGoalStatus.textContent=e.message;}finally{busy=false;updateControls();}};
function renderReview(){const p=reviewProgress(mapSuggestions,member);reviewList.replaceChildren();reviewStatus.textContent=reviewNotice||mapSyncError||(!canWrite()&&lastMapSync&&!readSyncActive?mapSuggestions.length+' sugestões · somente visualização':reviewReading?'Sincronizando sugestões…':!lastMapSync?'Aguardando confirmação da planilha.':!p.total?'Ainda não há sugestões de outros participantes.':p.done+'/'+p.total+' sugestões avaliadas.');syncReviewMeta();for(const s of mapSuggestions.filter(x=>x.author!==member).sort((a,b)=>Number(a.own!==null)-Number(b.own!==null))){const row=node('div',undefined,'review-item'),info=node('div',undefined,'review-info');info.append(node('div',s.name,'place-title'),node('div',s.address||'','place-address'),node('div','Sugestão de '+s.author,'suggest-author-text'));const actions=node('div',undefined,'review-actions');for(const v of [true,false]){const btn=node('button',v?'👍':'👎');btn.type='button';btn.dataset.positive=String(v);btn.setAttribute('aria-label',v?'Gostei':'Não gostei');btn.setAttribute('aria-pressed',String(s.own===v));btn.onclick=async()=>{if(!canWrite()||(!confirmed&&!reviewVerified)||!mapReviewReady||busy)return;busy=true;reviewNotice='Registrando avaliação…';updateControls();reviewStatus.textContent=reviewNotice;try{const r=await durableWrite('mapReview',{submissionId:crypto.randomUUID(),suggestionId:s.id,vote:v});reviewNotice='';applyMapState(r);rememberModule('map',r);renderReview();}catch(e){reviewNotice=e.message;reviewStatus.textContent=reviewNotice;}finally{busy=false;updateControls();}};actions.append(btn);}row.append(iconImage(s.icon),info,actions);reviewList.append(row);}updatePlaceControls();}
async function refreshMapSuggestions(interactive=false){if(!configured||!member||document.hidden||syncAuthFailed&&!interactive||busy||pending)return;return confirmed?refreshModule('map',interactive):load(interactive);}
function openReview(interactive=true){if(!member){reviewAfterIdentity=true;identify();return;}reviewNotice='';if(!reviewPanel.open)openContentModal(reviewPanel);renderReview();scheduleReviewRefresh();}
reviewPanel.addEventListener('close',stopReviewRefresh);$('goalReview').onclick=()=>openReview(true);$('reviewClose').onclick=()=>reviewPanel.close();
setInterval(refreshVisible,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshVisible();});
window.addEventListener('online',()=>{cancelFinanceRetry();if(member&&(!confirmed||bringPanel.open||panel.open)&&!syncAuthFailed)queueGoals(loginGeneration,0,true);if(reviewPanel.open)scheduleReviewRefresh();else refreshVisible();});
setInterval(()=>{if(financeRequested&&!document.hidden)flushFinanceRequest();},1000);
const validBringQuantity=n=>Number.isInteger(n)&&n>=1&&n<=999;
function bringQty(v,who){return validBringQuantity(v?.quantities?.[who])?v.quantities[who]:1;}
function bringCurrent(id){const v=votes[id];return Object.hasOwn(bringDraft,id)?(bringDraft[id]||0):v?.own===true?bringQty(v,member):0;}
function bringConfirmedQty(id){const v=votes[id];return v?.own===true?bringQty(v,member):0;}
function confirmedCarriers(v,who){if(!v||!Array.isArray(v.carriers)||v.carriers.length!==v.yes||new Set(v.carriers).size!==v.carriers.length||v.carriers.some(n=>!people.includes(n))||v.carriers.includes(who)!==(v.own===true))return null;return v.carriers;}
function confirmedBringQuantities(v,who){
  const names=confirmedCarriers(v,who);
  if(!names||!v.quantities||typeof v.quantities!=='object'||Array.isArray(v.quantities)||Object.keys(v.quantities).length!==names.length||names.some(n=>!validBringQuantity(v.quantities[n])))return null;
  return names.map(name=>({name,quantity:v.quantities[name]}));
}
function bringQuantityReady(){return confirmed&&extraReady&&allBring().every(item=>confirmedBringQuantities(votes[item.id],member)!==null);}
function updateBringControls(){
  const n=Object.keys(bringDraft).length,qtyReady=bringQuantityReady();
  $('bringDraftCount').textContent=n?n+' alteração(ões) a confirmar.':confirmed&&extraReady&&!qtyReady?'Aguardando as quantidades da integração.':'Nenhuma alteração pendente.';
  bringSubmit.disabled=!canWrite()||!configured||!qtyReady||busy||!n;bringSubmit.textContent=busy?'Aguarde…':'Confirmar o que vou levar';
  bringList.querySelectorAll('button').forEach(b=>{b.disabled=busy||!canWrite()||!qtyReady;});
  updateExtraControls();updateBringExport();
}
function currentShoppingExport(){
  if(!confirmed||!extraReady)return null;
  const blocks=['*🛒 LISTA DE COMPRAS — Entre Lagos*'];
  const icons=['☕','🍝','🥩','🍻','💡'];
  [...purchaseCats,'Sugestões'].forEach((cat,i)=>{
    const rows=order.filter(x=>x.category===cat).map(x=>'• '+x.name.replace(/\s+/g,' ').trim());
    if(rows.length)blocks.push(['*'+icons[i]+' '+cat+'*',...rows].join('\n'));
  });
  return blocks.join('\n\n');
}
function setShoppingExportStatus(message){const status=$('shoppingExportStatus');if(status){status.textContent=message;status.hidden=!message;}}
function updateShoppingExport(){
  const button=$('shoppingExport');if(!button)return;
  const report=currentShoppingExport(),available=report!==null;
  button.disabled=!available;
  button.title=available?'Exportar lista de compras':'Aguardando a lista de compras.';
  const modal=$('shoppingExportDialog');if(!modal.open)return;
  const area=$('shoppingExportText'),value=report||'';
  if(area.value!==value){area.value=value;setShoppingExportStatus('');}
  $('shoppingExportCopy').disabled=!available;
  if(!available)setShoppingExportStatus('Aguarde a sincronização da lista completa.');
}
function openShoppingExport(){
  const modal=$('shoppingExportDialog');if(!modal||currentShoppingExport()===null)return;
  setShoppingExportStatus('');
  if(!modal.open)modal.showModal();
  updateShoppingExport();
  $('shoppingExportTitle').focus({preventScroll:true});
}
async function copyShoppingExport(){
  const area=$('shoppingExportText');
  if(!area?.value||currentShoppingExport()===null)return;
  return copyListText(area,setShoppingExportStatus);
}
if($('shoppingExport')){
  $('shoppingExport').onclick=openShoppingExport;
  $('shoppingExportClose').onclick=()=>$('shoppingExportDialog').close();
  $('shoppingExportCopy').onclick=copyShoppingExport;
  panel.addEventListener('close',()=>{if($('shoppingExportDialog').open)$('shoppingExportDialog').close();});
}
function bringExportReport(items,data,who){
  const rows=[];
  const clean=value=>String(value).replace(/\s+/g,' ').trim();
  for(const item of items){
    const vote=data[item.id];
    if(!vote||!Number.isInteger(vote.yes)||vote.yes<0)return null;
    const names=confirmedBringQuantities(vote,who);
    // Não exportar quantidades que ainda não foram confirmadas pelo servidor.
    if(!names)return null;
    rows.push({name:clean(item.name),names});
  }
  const assigned=rows.filter(row=>row.names.length).sort((a,b)=>b.names.length-a.names.length);
  const unassigned=rows.filter(row=>!row.names.length);
  return [
    '*🎒 EU LEVO! — Entre Lagos*',
    '*✅ Itens que alguém está levando*',
    assigned.length?assigned.map(row=>'• *'+row.name+'*\n> Pessoal levando: '+row.names.map(entry=>clean(entry.name)+' ('+entry.quantity+')').join(', ')).join('\n\n'):'• Nenhum item confirmado.',
    '*⚠️ Ninguém está levando:*',
    unassigned.length?unassigned.map(row=>'• '+row.name).join('\n'):'• Todos os itens têm responsáveis!'
  ].join('\n\n');
}
function currentBringExport(){return bringQuantityReady()?bringExportReport(allBring(),votes,member):null;}
function setBringExportStatus(message){const status=$('bringExportStatus');if(status){status.textContent=message;status.hidden=!message;}}
function updateBringExport(){
  const button=$('bringExport');if(!button)return;
  const report=currentBringExport(),available=report!==null;
  button.disabled=!available;
  button.title=available?'Exportar lista de itens':'Aguardando confirmação de todos os itens e responsáveis.';
  const modal=$('bringExportDialog');if(!modal.open)return;
  const area=$('bringExportText'),value=report||'';
  if(area.value!==value){area.value=value;setBringExportStatus('');}
  $('bringExportCopy').disabled=!available;
  if(!available)setBringExportStatus('Aguarde a sincronização da lista completa.');
}
function openBringExport(){
  const modal=$('bringExportDialog');if(!modal||currentBringExport()===null)return;
  setBringExportStatus('');
  if(!modal.open)modal.showModal();
  updateBringExport();
  $('bringExportTitle').focus({preventScroll:true});
}
async function copyBringExport(){
  const area=$('bringExportText');
  if(!area?.value||currentBringExport()===null)return;
  return copyListText(area,setBringExportStatus);
}
async function copyListText(area,setStatus){
  try{await navigator.clipboard.writeText(area.value);setStatus('Texto copiado! Pronto para enviar no WhatsApp.');}
  catch{
    area.focus();area.select();
    try{setStatus(document.execCommand('copy')?'Texto copiado! Pronto para enviar no WhatsApp.':'Copie o texto selecionado.');}
    catch{setStatus('Copie o texto selecionado.');}
  }
}
function bringDetail(v){
  const detail=node('div',undefined,'bring-detail');
  if(!confirmed&&!cachedGoals){detail.textContent='Aguardando confirmação da planilha.';return detail;}
  const names=confirmedCarriers(v,member);
  if(names&&names.length){
    const quantities=confirmedBringQuantities(v,member);
    const labels=quantities?quantities.map(entry=>entry.name+' ('+entry.quantity+')'):names;
    detail.classList.add('bring-carriers');detail.setAttribute('aria-label','Confirmado por '+labels.join(', '));
    for(const label of labels)detail.append(node('span',label,'bring-person-badge'));
  }else if(v.yes===0){detail.textContent='Ninguém confirmou ainda';}
  else{detail.textContent=v.yes+' '+(v.yes===1?'pessoa confirmou':'pessoas confirmaram')+' · nomes após atualizar a integração';}
  return detail;
}
let bringQuantityEdit=null;
function renderBring(){
  const scroll=bringPanel.querySelector('.shopping-body'),top=scroll.scrollTop;
  bringList.replaceChildren();
  for(const item of allBring()){
    const row=node('div',undefined,'shopping-item'),info=node('div'),name=node('div',item.name,'shopping-item-name'),v=votes[item.id]||{yes:0},detail=bringDetail(v);
    info.append(name,detail);
    const qty=bringCurrent(item.id),btn=node('button',qty>0?'✓ Eu levo ('+qty+')':'Eu levo','shopping-choice');
    btn.type='button';btn.dataset.itemId=item.id;btn.dataset.vote='yes';btn.setAttribute('aria-pressed',String(qty>0));
    btn.setAttribute('aria-label',qty>0?'Editar quantidade de '+item.name+': '+qty:'Eu levo — '+item.name);
    btn.title=qty>0?'Alterar quantidade ou remover compromisso':'Informar quantidade';
    btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-controls','bringQuantityDialog');
    btn.onclick=()=>{if(!canWrite()||busy||!bringQuantityReady())return;openBringQuantity(item);};
    row.append(info,btn);bringList.append(row);
  }
  updateBringControls();scroll.scrollTop=top;
}
function updateBringQuantityStepper(){
  const input=$('bringQuantityValue'),qty=Number(input.value);
  $('bringQuantityMinus').disabled=!validBringQuantity(qty)||qty<=1;
  $('bringQuantityPlus').disabled=!validBringQuantity(qty)||qty>=999;
}
function openBringQuantity(item,extra=false){
  const modal=$('bringQuantityDialog');if(!modal||!canWrite()||busy||!bringQuantityReady())return;
  const qty=extra?0:bringCurrent(item.id);
  bringQuantityEdit={item,extra,who:member};
  $('bringQuantityTitle').textContent=qty>0?'Editar quantidade':'Quanto você vai levar?';
  $('bringQuantityItem').textContent=item.name;
  $('bringQuantityValue').value=String(qty||1);
  $('bringQuantityStatus').textContent='';
  $('bringQuantityRemove').hidden=extra||qty===0;
  $('bringQuantitySubmit').textContent=extra?'Cadastrar item':qty>0?'Salvar quantidade':'Confirmar quantidade';
  updateBringQuantityStepper();
  if(!modal.open)modal.showModal();
  $('bringQuantityTitle').focus({preventScroll:true});
}
function applyBringQuantityDraft(id,qty){
  if(qty===bringConfirmedQty(id))delete bringDraft[id];
  else bringDraft[id]=qty||false;
  bringSaveId='';renderBring();
  bringStatus.textContent=Object.keys(bringDraft).length?'Quantidade atualizada no rascunho. Confirme o que você vai levar.':'Nenhuma alteração pendente.';
  const button=Array.from(bringList.querySelectorAll('button')).find(b=>b.dataset.itemId===id);
  button?.focus({preventScroll:true});
}
function closeBringQuantity(){const modal=$('bringQuantityDialog');if(modal?.open)modal.close();}
if($('bringQuantityDialog')){
  $('bringQuantityDialog').addEventListener('close',()=>{bringQuantityEdit=null;});
  $('bringQuantityClose').onclick=closeBringQuantity;$('bringQuantityCancel').onclick=closeBringQuantity;
  $('bringQuantityValue').addEventListener('input',()=>{$('bringQuantityStatus').textContent='';updateBringQuantityStepper();});
  $('bringQuantityMinus').onclick=()=>{$('bringQuantityValue').stepDown();updateBringQuantityStepper();};
  $('bringQuantityPlus').onclick=()=>{$('bringQuantityValue').stepUp();updateBringQuantityStepper();};
  $('bringQuantityRemove').onclick=()=>{
    const edit=bringQuantityEdit;if(!edit||edit.extra||edit.who!==member||!canWrite()||!bringQuantityReady())return;
    closeBringQuantity();applyBringQuantityDraft(edit.item.id,0);
  };
  $('bringQuantityForm').addEventListener('submit',e=>{
    e.preventDefault();
    const edit=bringQuantityEdit,qty=Number($('bringQuantityValue').value);
    if(!edit||edit.who!==member||!canWrite()||!bringQuantityReady())return;
    if(!validBringQuantity(qty)){$('bringQuantityStatus').textContent='Informe uma quantidade inteira entre 1 e 999.';return;}
    if(edit.extra&&busy){$('bringQuantityStatus').textContent='Aguarde o término da sincronização.';return;}
    closeBringQuantity();
    if(edit.extra){void addExtra('bringExtra','Deixa que eu levo',qty);return;}
    applyBringQuantityDraft(edit.item.id,qty);
  });
}
function openBring(){if(!member){bringAfterIdentity=true;identify();return;}if(!bringPanel.open){openContentModal(bringPanel);bringLaunch.setAttribute('aria-expanded','true');}if(!confirmed||Date.now()-(syncTimes.get('core')||0)>15000)queueGoals(loginGeneration,0,true);}
bringLaunch.onclick=openBring;$('bringClose').onclick=()=>bringPanel.close();bringPanel.addEventListener('close',()=>{bringLaunch.setAttribute('aria-expanded','false');const modal=$('bringExportDialog');if(modal?.open)modal.close();closeBringQuantity();});$('bringChange').onclick=()=>identify();
if($('bringExport')){$('bringExport').onclick=openBringExport;$('bringExportClose').onclick=()=>$('bringExportDialog').close();$('bringExportCopy').onclick=copyBringExport;}
async function saveBring(){if(!canWrite()||!bringQuantityReady()||busy||!configured||!Object.keys(bringDraft).length)return;busy=true;bringRetry.hidden=true;updateControls();bringStatus.textContent='Registrando o que você vai levar…';bringSaveId=bringSaveId||crypto.randomUUID();try{const result=await durableWrite('save',{submissionId:bringSaveId,changes:{...bringDraft},expectedVotes:Object.fromEntries(Object.keys(bringDraft).map(k=>[k,votes[k]?.own===true?bringQty(votes[k],member):votes[k]?.own??null]))});const p=applyState(result,false);bringDraft={};bringSaveId='';render();renderBring();status.textContent=contributionText(p);bringStatus.textContent='Compromissos confirmados!';}catch(e){if(e.savedLocally){bringDraft={};bringSaveId='';renderBring();bringStatus.textContent=e.message;}else{bringStatus.textContent=e.message+' Suas escolhas continuam no rascunho.';bringRetry.hidden=false;}}finally{busy=false;updateControls();}}
bringSubmit.onclick=saveBring;bringRetry.onclick=()=>{if(!busy&&ready&&confirmed&&Object.keys(bringDraft).length){saveBring();return;}syncAuthFailed=false;queueGoals(loginGeneration,0,true);};
function updateExtraControls(){const enabled=canWrite()&&configured&&confirmed&&extraReady&&!busy;for(const key of ['suggest','bringExtra']){const allowed=enabled&&(key!=='bringExtra'||bringQuantityReady());$(key+'Name').disabled=!allowed;$(key+'Add').disabled=!allowed;$(key+'Hint').textContent=!configured?'Integração não configurada.':!confirmed?'Aguardando confirmação da planilha.':!extraReady?'Novos itens exigem a atualização do Apps Script pelo organizador.':key==='suggest'?'Sua sugestão é registrada com seu voto Quero.':!bringQuantityReady()?'Aguardando as quantidades da integração.':'Informe a quantidade ao cadastrar o item.';}}
async function addExtra(key,type,quantity=null){if(!canWrite()||!configured||!confirmed||!extraReady||busy)return;if(key==='bringExtra'&&(!bringQuantityReady()||!validBringQuantity(quantity)))return;const input=$(key+'Name'),name=input.value.trim().replace(/\s+/g,' ');if(name.length<2||name.length>90||/^[=+@-]/.test(name)){input.setCustomValidity('Use de 2 a 90 caracteres, sem começar com =, +, @ ou -.');input.reportValidity();return;}const dest=key==='suggest'?status:bringStatus;busy=true;updateControls();dest.textContent='Registrando novo item…';if(!addAttempt||addAttempt.type!==type||addAttempt.name!==name||addAttempt.quantity!==quantity)addAttempt={type,name,quantity,id:crypto.randomUUID()};try{const res=await durableWrite('add',{submissionId:addAttempt.id,itemType:type,name,...(quantity!==null?{quantity}:{})});const p=applyState(res,false);input.value='';addAttempt=null;render();renderBring();status.textContent=contributionText(p);dest.textContent=key==='suggest'?'Sugestão registrada com seu voto Quero. '+contributionText(p):'Novo compromisso confirmado!';}catch(e){if(e.savedLocally){input.value='';addAttempt=null;dest.textContent=e.message;}else dest.textContent=e.message+' O texto foi preservado.';}finally{busy=false;updateControls();}}
suggestForm.addEventListener('submit',e=>{e.preventDefault();addExtra('suggest','Sugestões');});bringExtraForm.addEventListener('submit',e=>{e.preventDefault();const input=$('bringExtraName'),name=input.value.trim().replace(/\s+/g,' ');if(name.length<2||name.length>90||/^[=+@-]/.test(name)){input.setCustomValidity('Use de 2 a 90 caracteres, sem começar com =, +, @ ou -.');input.reportValidity();return;}openBringQuantity({name},true);});for(const key of ['suggest','bringExtra'])$(key+'Name').addEventListener('input',e=>{e.target.setCustomValidity('');});
function failPending(err){if(!pending)return;const p=pending;pending=null;clearTimeout(p.timer);p.reject(Error(err));}
function validOrigin(origin){try{const u=new URL(origin);return u.protocol==='https:'&&(u.hostname==='script.google.com'||u.hostname==='script.googleusercontent.com'||u.hostname.endsWith('.googleusercontent.com'));}catch{return false;}}
function ensureReadBridge(timeout){if(ready&&peer)return Promise.resolve();if(bridgeWait)return bridgeWait.promise;endConnectionWait();if(bridge)bridge.remove();peer=null;peerOrigin='';ready=false;connecting=true;nonce=crypto.randomUUID();const token=nonce;let resolveWait,rejectWait;const promise=new Promise((resolve,reject)=>{resolveWait=resolve;rejectWait=reject;});bridgeWait={promise,resolve:resolveWait,reject:rejectWait,token};connectionTimer=setTimeout(()=>{if(bridgeWait?.token!==token)return;const wait=bridgeWait;bridgeWait=null;endConnectionWait();bridge?.remove();bridge=null;nonce='';wait.reject(Error('Tempo limite de conexão com a planilha.'));syncOperationLoading();},timeout);try{bridge=node('iframe');bridge.className='shopping-bridge';bridge.title='Conexão segura à planilha';bridge.src=endpoint+'?bridge='+encodeURIComponent(token);document.body.append(bridge);syncOperationLoading();}catch(e){const wait=bridgeWait;bridgeWait=null;endConnectionWait();nonce='';wait.reject(Error('Falha ao conectar à planilha.'));}return promise;}
function connect(){return load(true);}
window.addEventListener('message',e=>{const d=e.data;if(!configured||!validOrigin(e.origin)||!d||d.kind!=='el-shopping'||d.nonce!==nonce)return;if(d.type==='ready'&&!peer){peer=e.source;peerOrigin=e.origin;ready=true;pushPublic=d.pushKey||'';if(pushBell){pushRefresh();pushMaybeOffer();}const wait=bridgeWait;bridgeWait=null;endConnectionWait();wait?.resolve();syncOperationLoading();return;}if(e.source!==peer||e.origin!==peerOrigin||d.type!=='reply'||!pending||d.requestId!==pending.id)return;const p=pending;pending=null;clearTimeout(p.timer);if(!d.result?.ok)p.reject(Error(d.result?.error||'Falha ao consultar a planilha.'));else p.resolve(d.result);});
function rpc(action,extra={},timeout=30000){return new Promise((resolve,reject)=>{if(!canWrite()&&!(member&&guestReadActions.has(action))&&!(canFinance()&&financeActions.has(action))&&!(member&&!isGuest()&&action==='pushSubscribe')&&action!=='expenseProfiles')return reject(Error('Perfil somente leitura.'));if(!peer||!ready)return reject(Error('Conexão ainda não disponível.'));if(pending)return reject(Error('Já existe uma operação em andamento.'));const id=++seq;pending={id,action,resolve,reject,timer:setTimeout(()=>failPending('Sem confirmação da planilha. Tente novamente.'),timeout)};syncOperationLoading();peer.postMessage({kind:'el-shopping-request',nonce,requestId:id,action,member,code:'',...extra},peerOrigin);});}
async function load(interactive=true){
  if(!configured||!member||busy||pending)return;
  const initial=!confirmed,who=member,generation=loginGeneration;
  busy=true;readSyncActive=true;passiveRefresh=true;reviewNotice='';
  retry.hidden=true;bringRetry.hidden=true;updateControls();
  say(confirmed||cachedGoals?'Atualizando lista e compromissos…':'Consultando os itens e compromissos do grupo…');
  if(reviewPanel.open)renderReview();
  try{
    const r=await readWithRetry('load',(_a,_b,budget)=>readModule('core',budget),ensureReadBridge);
    if(who!==member||generation!==loginGeneration)return;
    readSyncActive=false;const p=applyState(r,initial);
    coreFailures=0;clearTimeout(goalTimer);goalTimer=0;
    say(contributionText(p));routeGoalStatus.textContent=routeHint();
    render();renderBring();
    if(!mapReviewReady||Date.now()-(syncTimes.get('map')||0)>30000)queueMapBackground(generation);
  }catch(e){
    if(who!==member||generation!==loginGeneration)return;
    readSyncActive=false;
    const kind=syncErrorKind(e),reason=String(e?.message||e);
    console.warn('[Entre Lagos] lista:',reason);
    if(kind==='auth'){syncAuthFailed=true;say(syncErrorMessage(e));}
    else {
      const wait=Math.min(60000,3000*2**Math.min(5,coreFailures++));
      say((confirmed||cachedGoals?'Exibindo última lista salva. ':'')+(kind==='config'?syncErrorMessage(e):'Não foi possível atualizar os itens e compromissos.')+' Nova tentativa automática em '+wait/1000+' s.');
      if(/sem confirmação|tempo limite|conexão ainda não disponível/i.test(reason)&&!pending){ready=false;peer=null;}
      queueGoals(generation,wait,true);
    }
    if(!expenseReady&&expensesPanel.open&&!syncAuthFailed)financeRequested=true;
    retry.hidden=false;bringRetry.hidden=false;
    if(reviewPanel.open&&!syncAuthFailed)scheduleReviewRefresh();
  }finally{
    busy=false;readSyncActive=false;passiveRefresh=false;updateControls();
    if(reviewPanel.open)renderReview();
    if(confirmed){await updateOutbox();if(outboxRows.length&&!syncAuthFailed)void drainOutbox(false);}
    flushFinanceRequest();
  }
}
async function save(){if(!canWrite()||!confirmed||busy||!configured||!Object.keys(draft).length)return;busy=true;retry.hidden=true;updateControls();say('Registrando na sua coluna…');saveId=saveId||crypto.randomUUID();try{const result=await durableWrite('save',{submissionId:saveId,changes:{...draft}});const p=applyState(result);draft={};saveId='';say('Respostas registradas! '+contributionText(p));render();renderBring();}catch(e){if(e.savedLocally){draft={};saveId='';render();say(e.message);}else{say(e.message+' Suas escolhas continuam no rascunho.');retry.hidden=false;}}finally{busy=false;updateControls();}}

// Despesas privadas V1.56 — métodos de rateio, dívidas, acertos e histórico.
const expensesPanel=$('expensesPanel'),expensesLaunch=$('expensesLaunch'),expenseForm=$('expenseForm');
const expenseColors=['#557e76','#9b644a','#587e94','#596b52','#b46e66','#78956b','#9e7760','#597989'];
const expenseMoney=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const expenseMaxCents=1000000000,expenseModes={equal:'Igualitária',exact:'Por valores',percent:'Percentual'};
let paymentEditReady=false;
let expensesAfterIdentity=false,expenseReady=false,expenseAdvanced=false,expenseRecords=[],expensePayments=[],expenseEvents=[],expenseIssue='',expenseView='debts',expenseMode='equal',expenseTool='equal',expenseSimplified=false,expenseEditing=null,expenseDatesReady=false,expenseDeleteReady=false,expenseOverpaymentReady=false,expensePaymentDateEvents=[],expensePaymentEditing=null;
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
function financeDebts(records,payments,onDebtAdded=null){
  const balances=new Map(),key=(a,b)=>JSON.stringify([a,b]);
  function set(from,to,cents){const k=key(from,to);if(cents>0)balances.set(k,{debtor:from,creditor:to,cents});else balances.delete(k);}
  function amount(from,to){return balances.get(key(from,to))?.cents||0;}
  function add(from,to,cents){if(from!==to&&cents>0){set(from,to,amount(from,to)+cents);if(onDebtAdded)onDebtAdded(from,to,cents);}}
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
function calculateExpenseOverview(viewer,members,debts){
  const identified=members.includes(viewer),rows=members.filter(name=>name!==viewer).map((name,index)=>({name,index,receivable:identified?0:null,owed:identified?0:null,net:identified?0:null}));
  if(!identified)return {identified,rows,totalOwed:null,totalReceivable:null};
  const byName=new Map(rows.map(row=>[row.name,row]));
  for(const entry of debts){
    if(!entry||!members.includes(entry.debtor)||!members.includes(entry.creditor)||entry.debtor===entry.creditor||!Number.isSafeInteger(entry.cents)||entry.cents<=0)continue;
    if(entry.creditor===viewer){const row=byName.get(entry.debtor);row.receivable+=entry.cents;}
    if(entry.debtor===viewer){const row=byName.get(entry.creditor);row.owed+=entry.cents;}
  }
  let totalOwed=0,totalReceivable=0;
  for(const row of rows){row.net=row.receivable-row.owed;totalOwed+=row.owed;totalReceivable+=row.receivable;}
  rows.sort((a,b)=>b.receivable-a.receivable||a.index-b.index);
  return {identified,rows,totalOwed,totalReceivable};
}
function parseFinanceUnits(value,max,allowZero=false){
  const raw=String(value).trim();let normalized=raw;
  if(/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(raw))normalized=raw.replace(/\./g,'').replace(',','.');
  else if(/^\d+(?:[,.]\d{1,2})?$/.test(raw))normalized=raw.replace(',','.');
  else return null;
  const [whole,fraction='']=normalized.split('.'),units=Number(whole)*100+Number(fraction.padEnd(2,'0'));
  return Number.isSafeInteger(units)&&units>=0&&(allowZero||units>0)&&units<=max?units:null;
}
function parseExpenseCents(value){return parseFinanceUnits(value,expenseMaxCents);}
function expenseDecimal(units){return (units/100).toFixed(2).replace('.',',');}
function expenseFirstName(name){const first=name.trim().split(/\s+/)[0];return first==='Joao'?'João':first;}
function expenseDisplayName(name){return name==='Joao'?'João':name==='Pedro Picanco'?'Pedro Picanço':name;}
function expenseInitials(name){const parts=name.trim().split(/\s+/),letters=parts.length>1?parts[0][0]+parts[1][0]:Array.from(parts[0]).slice(0,2).join('');return letters.toLocaleUpperCase('pt-BR');}
function expenseAmount(cents,net=false){return cents===null?'—':(net&&cents>0?'+':'')+expenseMoney.format(cents/100);}
function expenseValidId(id){return typeof id==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id);}
function validExpenseDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1900-01-01'||value>'9999-12-31')return false;const d=new Date(value+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;}
function expenseLocalDate(ms=Date.now()){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms)),part=type=>parts.find(p=>p.type===type)?.value;
  return part('year')+'-'+part('month')+'-'+part('day');
}
function expenseDisplayDate(date){return validExpenseDate(date)?date.slice(8,10)+'/'+date.slice(5,7)+'/'+date.slice(0,4):'—';}
function compareFinanceDates(a,b){return b.date.localeCompare(a.date)||b.createdAt-a.createdAt||a.id.localeCompare(b.id);}
function normalizeExpenseRecord(e,roster=financePeople,dates=false){
  if(!e||!expenseValidId(e.id)||typeof e.name!=='string'||e.name.trim().length<2||e.name.length>90||!roster.includes(e.payer)||!Number.isSafeInteger(e.cents)||e.cents<=0||e.cents>expenseMaxCents||!Number.isSafeInteger(e.createdAt)||e.createdAt<0||!Array.isArray(e.members)||!e.members.length||e.members.length>roster.length||new Set(e.members).size!==e.members.length||e.members.some(x=>!roster.includes(x))||JSON.stringify(e.members)!==JSON.stringify(roster.filter(x=>e.members.includes(x))))throw Error('Resposta de despesas inválida.');
  const mode=e.mode??'equal',amounts=e.amounts??[];financeShares(e.cents,e.members,mode,amounts);
  const date=dates?e.date:expenseLocalDate(e.createdAt);if(!validExpenseDate(date))throw Error('Data da despesa inválida.');
  return {...e,mode,date,amounts:[...amounts],members:[...e.members]};
}
function normalizeExpensePayload(response){
  if(response?.expensesReady!==true||!Array.isArray(response.expenses)||response.expenses.length>1000)throw Error('Despesas indisponíveis.');
  const profiles=response.expenseProfilesReady===true,dates=response.expenseDatesReady===true,deletes=response.expenseDeleteReady===true,overpayments=response.expenseOverpaymentReady===true;
  const roster=profiles?response.expenseMembers:[...people];
  if(!Array.isArray(roster)||roster.length<people.length||roster.length>people.length+64||!people.every((x,i)=>roster[i]===x)||roster.slice(people.length).some(n=>!validFinanceName(n))||new Set(roster.map(financeNameKey)).size!==roster.length)throw Error('Lista de membros inválida.');
  const profileEvents=profiles?response.expenseMemberEvents:[];
  const known=new Set(people),profileIds=new Set();
  if(!Array.isArray(profileEvents)||profileEvents.length!==roster.length-people.length||profileEvents.some((e,i)=>{if(!e||!expenseValidId(e.id)||profileIds.has(e.id)||!Number.isSafeInteger(e.createdAt)||e.createdAt<0||e.name!==roster[people.length+i]||!known.has(e.author))return true;known.add(e.name);profileIds.add(e.id);return false;}))throw Error('Histórico de membros inválido.');
  const records=response.expenses.map(e=>normalizeExpenseRecord(e,roster,dates));
  if(new Set(records.map(x=>x.id)).size!==records.length)throw Error('Resposta de despesas inválida.');
  if(response.expensesVersion!==2)return {advanced:false,profiles:false,dates:false,deletes:false,overpayments:false,dateEvents:[],roster,profileEvents,records,payments:[],events:records.map(x=>({...x,ref:'',author:x.payer}))};
  if(!Array.isArray(response.expenseEvents)||response.expenseEvents.length>1000||!Array.isArray(response.settlements)||response.settlements.length>2000)throw Error('Histórico financeiro inválido.');
  const eventIds=new Set(profileIds),origins=new Map();
  const events=response.expenseEvents.map(raw=>{
    const e=normalizeExpenseRecord(raw,roster,dates),previous=e.ref?origins.get(e.ref):null;
    if(eventIds.has(e.id)||e.author!==e.payer||typeof e.ref!=='string'||e.ref&&(!previous||previous.payer!==e.payer)||e.deleted!==undefined&&typeof e.deleted!=='boolean')throw Error('Histórico inválido.');
    if(e.deleted&&(!deletes||!previous||e.expectedRevision!==previous.id||e.date!==previous.date||e.name!==previous.name||e.cents!==previous.cents||e.mode!==previous.mode||JSON.stringify(e.members)!==JSON.stringify(previous.members)||JSON.stringify(e.amounts)!==JSON.stringify(previous.amounts)))throw Error('Histórico de exclusão inválido.');
    eventIds.add(e.id);if(e.deleted)origins.delete(e.ref);else origins.set(e.ref||e.id,e);return e;
  });
  const payments=response.settlements.map(p=>{if(!p||!expenseValidId(p.id)||eventIds.has(p.id)||!roster.includes(p.author)||!roster.includes(p.from)||!roster.includes(p.to)||p.from===p.to||!Number.isSafeInteger(p.cents)||p.cents<=0||p.cents>expenseMaxCents||!Number.isSafeInteger(p.createdAt)||p.createdAt<0)throw Error('Acertos inválidos.');eventIds.add(p.id);const date=dates?p.date:expenseLocalDate(p.createdAt),dateRevision=dates?p.dateRevision:p.id;if(!validExpenseDate(date)||!expenseValidId(dateRevision))throw Error('Data do acerto inválida.');return {...p,date,dateRevision};});
  if(records.length!==origins.size||records.some(x=>!origins.has(x.id)||origins.get(x.id).payer!==x.payer||!expenseValidId(x.revision)||origins.get(x.id).id!==x.revision))throw Error('Revisões inválidas.');
  const dateEvents=dates?response.settlementDateEvents:[];
  if(!Array.isArray(dateEvents)||dateEvents.length>3000)throw Error('Histórico de datas inválido.');
  const paymentMap=new Map(payments.map(p=>[p.id,p])),lastChanges=new Map();
  const validSnapshot=x=>x&&roster.includes(x.from)&&roster.includes(x.to)&&x.from!==x.to&&Number.isSafeInteger(x.cents)&&x.cents>0&&x.cents<=expenseMaxCents;
  const involved=(x,n)=>n===x.from||n===x.to;
  for(const change of dateEvents){
    const p=change&&paymentMap.get(change.paymentId),prev=change&&lastChanges.get(change.paymentId);
    if(!p)throw Error('Pagamento não encontrado.');
    const before=change.previous??p,after=change.payment??p;
    if(!validSnapshot(before)||!validSnapshot(after)||!involved(before,change.author)||!involved(after,change.author)||
      (prev?!sameSettlement(prev.payment??p,before):!involved(before,p.author)))throw Error('Histórico de pagamentos inválido.');
    if(!change||!p||!expenseValidId(change.id)||eventIds.has(change.id)||!Number.isSafeInteger(change.createdAt)||change.createdAt<0||!validExpenseDate(change.before)||!validExpenseDate(change.date)||change.before===change.date&&sameSettlement(before,after)||change.expectedRevision!==(prev?.id||p.id)||prev&&change.before!==prev.date)throw Error('Histórico de datas inválido.');
    eventIds.add(change.id);lastChanges.set(change.paymentId,change);
  }
  if(payments.some(p=>{const last=lastChanges.get(p.id);return p.dateRevision!==(last?.id||p.id)||(last?p.date!==last.date||!sameSettlement(p,last.payment??p):!involved(p,p.author));}))throw Error('Revisão de data inválida.');
  return {advanced:true,profiles,dates,deletes,overpayments,dateEvents,roster,profileEvents,records,payments,events};
}
function applyExpensesState(response){
  try{
    if(isGuest())throw Error('Entre como membro para consultar despesas.');
    const payload=normalizeExpensePayload(response);
    if(!payload.roster.includes(member))throw Error('Perfil financeiro não confirmado.');
    paymentEditReady=response.expensePaymentEditReady===true;expenseReady=true;expenseAdvanced=payload.advanced;expenseProfilesReady=payload.profiles;expenseMemberEvents=payload.profileEvents;expenseDatesReady=payload.dates;expenseDeleteReady=payload.deletes;expenseOverpaymentReady=payload.overpayments;expensePaymentDateEvents=payload.dateEvents;
    if(JSON.stringify(financePeople)!==JSON.stringify(payload.roster)){financePeople=[...payload.roster];buildExpenseParticipants(true);fillExpenseMemberSelects();}
    expenseRecords=payload.records;expensePayments=payload.payments;expenseEvents=payload.events;
    if(payload.profiles&&response.expenseMembers&&response!==syncSnapshots.get('finance')&&financeVerified)rememberProfiles(payload.roster.slice(people.length));
    expenseIssue=expenseAdvanced?'':'Atualize a implantação do Apps Script para habilitar os novos rateios e acertos.';
  }catch(e){expenseReady=false;expenseAdvanced=false;expenseProfilesReady=false;expenseDatesReady=false;expenseDeleteReady=false;expenseOverpaymentReady=false;expensePaymentDateEvents=[];expenseRecords=[];expensePayments=[];expenseEvents=[];expenseIssue=isGuest()?'Entre como membro para consultar despesas.':response?.expensesReady===false?'Não foi possível consultar as despesas.':'Atualize a implantação do Apps Script ou consulte novamente as despesas.';}
  if(expenseReady&&response.ok&&response.expensesReady&&!response.votes&&financeVerified)rememberModule('finance',response);
  if(expensesPanel.open)renderExpenses();
}

function expenseAvailability(){if(isGuest())return 'Entre como membro para consultar despesas.';if(!configured)return 'Integração com a planilha não configurada.';return expenseIssue||(expenseReady?'':busy?'Consultando despesas…':'Aguardando sincronização.');}
function expenseAllDebts(){return expenseReady?financeDebts(expenseRecords,expensePayments):[];}
function calculateGroupExpenseExport(members,records,payments){
  const rows=new Map(members.map((name,index)=>[name,{name,index,paid:0,owed:0,totalOwed:0}]));
  // Accumulate every actual obligation before its settlement; ordinary payments
  // reduce the pending balance, but never reduce the total originally due.
  const debts=financeDebts(records,payments,(debtor,creditor,cents)=>{
    if(rows.has(debtor)&&rows.has(creditor))rows.get(debtor).totalOwed+=cents;
  });
  for(const entry of debts){
    if(!entry||!rows.has(entry.debtor)||!rows.has(entry.creditor)||entry.debtor===entry.creditor||!Number.isSafeInteger(entry.cents)||entry.cents<=0)continue;
    rows.get(entry.debtor).owed+=entry.cents;
  }
  for(const payment of payments){
    if(!payment||!rows.has(payment.from)||!rows.has(payment.to)||payment.from===payment.to||!Number.isSafeInteger(payment.cents)||payment.cents<=0)continue;
    rows.get(payment.from).paid+=payment.cents;
  }
  return [...rows.values()].filter(row=>row.owed>0).sort((a,b)=>b.paid-a.paid||a.index-b.index);
}
function expenseGroupExportReport(){
  const rows=calculateGroupExpenseExport(financePeople,expenseRecords,expensePayments);
  const lines=rows.map(row=>'- '+expenseDisplayName(row.name)+': ('+expenseAmount(row.paid)+' / '+expenseAmount(row.totalOwed)+')');
  return ['Resumo de despesas e pagamentos','(Pago / total devido)','',...(lines.length?lines:['Nenhum membro possui saldo devedor em aberto.'])].join('\n');
}
function setGroupExpenseExportStatus(message){
  const status=$('expenseGroupExportStatus');if(!status)return;
  status.textContent=message;status.hidden=!message;
}
function renderGroupExpenseExport(){
  const modal=$('expenseGroupExportDialog');if(!modal?.open)return;
  const ready=expenseReady&&canFinance(),area=$('expenseGroupExportText'),value=ready?expenseGroupExportReport():'';
  if(area.value!==value){area.value=value;setGroupExpenseExportStatus('');}
  $('expenseGroupExportCopy').disabled=!ready;
  if(!ready)setGroupExpenseExportStatus('Resumo indisponível. Aguarde a sincronização das despesas.');
}
function openGroupExpenseExport(){
  const modal=$('expenseGroupExportDialog');if(!modal||!expenseReady||!canFinance())return;
  setGroupExpenseExportStatus('');
  if(!modal.open)modal.showModal();
  renderGroupExpenseExport();
  $('expenseGroupExportTitle').focus({preventScroll:true});
}
async function copyGroupExpenseExport(){
  const area=$('expenseGroupExportText');if(!area?.value||!expenseReady||!canFinance())return;
  try{await navigator.clipboard.writeText(area.value);setGroupExpenseExportStatus('Texto copiado.');}
  catch{
    area.focus();area.select();
    try{setGroupExpenseExportStatus(document.execCommand('copy')?'Texto copiado.':'Copie o texto selecionado.');}
    catch{setGroupExpenseExportStatus('Copie o texto selecionado.');}
  }
}

function expenseDetail(label,cents,cls){const line=node('div',undefined,'expense-detail-line');line.append(node('span',label,'expense-detail-label'),node('strong',expenseAmount(cents),'expense-detail-amount '+cls));return line;}
function renderExpenses(){
  const raw=expenseAllDebts(),overview=calculateExpenseOverview(member,financePeople,expenseSimplified?financeSimplify(raw,financePeople):raw),known=overview.identified&&expenseReady,list=$('expensesMembers');
  $('expensesTotalOwed').textContent=expenseAmount(known?overview.totalOwed:null);$('expensesTotalReceivable').textContent=expenseAmount(known?overview.totalReceivable:null);
  $('expensesStatus').textContent=known?(expenseSimplified?'Dívidas simplificadas':expenseIssue||(expenseRecords.length?expenseFirstName(member):'Nenhuma despesa cadastrada.')):expenseAvailability();
  const toggle=$('expenseToggleSimplify');toggle.hidden=!known;toggle.textContent=expenseSimplified?'Ver dívidas originais':'Simplificar';toggle.setAttribute('aria-pressed',String(expenseSimplified));
  list.replaceChildren();
  for(const item of overview.rows){const row=node('li',undefined,'expense-member-row'),net=node('strong',expenseAmount(known?item.net:null,true),'expense-member-net');net.setAttribute('aria-label','Saldo líquido: '+expenseAmount(known?item.net:null,true));const person=node('div',undefined,'expense-member-person'),avatar=node('span',expenseInitials(item.name),'expense-member-avatar');avatar.setAttribute('aria-hidden','true');avatar.style.setProperty('--member-color',expenseColors[financePeople.indexOf(item.name)]||'#557e76');person.append(avatar,node('span',expenseFirstName(item.name),'expense-member-name'));const details=node('div',undefined,'expense-member-details');details.append(expenseDetail('Valor devido a você:',known?item.receivable:null,'expense-positive'),expenseDetail('Você deve:',known?item.owed:null,'expense-negative'));row.append(person,details,net);list.append(row);}
  if(expenseView==='list')renderExpenseRecords();
  if(expenseView==='debts')renderExpensePayments();
  if(expenseView==='editor')renderExpenseUtility();
  updateExpenseControls();renderGroupExpenseExport();
}
function showPendingEntries(list,action,confirmedRows){
  for(const entry of outboxRows){
    if(entry.action!==action||entry.blocked||confirmedRows.some(row=>row.id===entry.payload.submissionId||row.revision===entry.payload.submissionId))continue;
    const item=node('div',undefined,'expense-payment-group');
    item.append(node('strong',pendingPreview(action,entry.payload)),node('p','Aguardando confirmação','expense-status'));
    list.append(item);
  }
}
function renderExpenseRecords(){
  const list=$('expenseRecords'),opened=new Set(Array.from(list.querySelectorAll('details[open]'),x=>x.dataset.id));list.replaceChildren();
  $('expenseListStatus').textContent=expenseReady?expenseRecords.length+' despesa(s)'+(expenseIssue?' · '+expenseIssue:''):expenseAvailability();
  if(!expenseReady)return;showPendingEntries(list,'expenseAdd',expenseRecords);if(!expenseRecords.length&&!list.children.length){list.append(node('p','Nenhuma despesa cadastrada.','expense-record-empty'));return;}
  for(const e of [...expenseRecords].sort(compareFinanceDates)){
    const details=node('details',undefined,'expense-record');details.dataset.id=e.id;details.open=opened.has(e.id);const summary=node('summary');const label=node('span',undefined,'expense-record-label');label.append(node('span',e.name,'expense-record-name'),node('small',expenseDisplayDate(e.date),'expense-record-date'));summary.append(label,node('strong',expenseAmount(e.cents),'expense-record-total'));
    const body=node('div',undefined,'expense-record-body');body.append(node('p','Pago por '+expenseFirstName(e.payer)+' · '+expenseModes[e.mode],'expense-record-payer'));
    for(const share of financeShares(e.cents,e.members,e.mode,e.amounts)){const row=node('div',undefined,'expense-record-share');row.append(node('span',expenseFirstName(share.name)+(share.name===e.payer?' (pagador)':'')),node('strong',expenseAmount(share.cents)));body.append(row);}
    if(expenseAdvanced&&e.payer===member){
      const actions=node('div',undefined,'expense-record-actions'),button=node('button','Editar despesa','quiet'),remove=node('button','Excluir despesa','quiet expense-delete-action');
      button.type='button';button.disabled=busy;button.onclick=()=>editExpense(e);
      remove.type='button';remove.dataset.expenseDelete=e.id;remove.disabled=!expenseWritable()||expenseDeletePending(e.id);remove.onclick=()=>deleteExpense(e);remove.setAttribute('aria-label','Excluir despesa '+e.name);
      if(!expenseDeleteReady)remove.title='Atualize o Apps Script para habilitar a exclusão.';
      actions.append(button,remove);body.append(actions);
    }
    details.append(summary,body);list.append(details);
  }
}
function renderExpensePayments(){
  const list=$('expensePaymentRows');list.replaceChildren();
  if(!expenseReady){list.append(node('p',expenseAvailability(),'expense-status'));return;}
  showPendingEntries(list,'expenseSettle',expensePayments);
  if(!expensePayments.length&&!list.children.length){list.append(node('p','Nenhum pagamento registrado.','expense-status'));return;}
  const byPayer=new Map();
  for(const p of [...expensePayments].sort(compareFinanceDates)){if(!byPayer.has(p.from))byPayer.set(p.from,[]);byPayer.get(p.from).push(p);}
  for(const [payer,payments] of byPayer){
    const group=node('section',undefined,'expense-payment-group'),heading=node('h4',undefined,'expense-payment-group-heading');
    const total=payments.reduce((sum,p)=>sum+p.cents,0);
    heading.append(node('span',expenseDisplayName(payer)),node('strong','Total: '+expenseAmount(total),'expense-payment-amount expense-payment-total'));
    group.append(heading);
    for(const p of payments){
      const row=node('div',undefined,'expense-payment-row'),info=node('div',undefined,'expense-payment-info');
      info.append(node('span','Pagou a '+expenseDisplayName(p.to)),node('small',expenseDisplayDate(p.date)));
      row.append(info,node('strong',expenseAmount(p.cents),'expense-payment-amount'));
      if(expenseDatesReady&&(p.from===member||p.to===member)){const edit=node('button','Editar geral','quiet expense-payment-edit');edit.type='button';edit.disabled=!expenseWritable();edit.onclick=()=>openPaymentDialog(p);edit.setAttribute('aria-label','Editar pagamento de '+expenseDisplayName(p.from)+' a '+expenseDisplayName(p.to)+' de '+expenseAmount(p.cents));row.append(edit);}
      group.append(row);
    }list.append(group);
  }
}

function closeExpenseAddMenu(restoreFocus=false){
  const menu=$('expenseAddMenu'),button=$('expenseNew');
  if(menu.hidden)return;
  menu.hidden=true;button.setAttribute('aria-expanded','false');
  if(restoreFocus&&!button.hidden&&!button.disabled)button.focus();
}
function toggleExpenseAddMenu(){
  const menu=$('expenseAddMenu'),button=$('expenseNew');
  if(!canFinance()||busy)return;
  if(!menu.hidden){closeExpenseAddMenu(true);return;}
  menu.hidden=false;button.setAttribute('aria-expanded','true');
  const first=menu.querySelector('button:not(:disabled)');first?.focus();
}
function openNewExpense(){
  closeExpenseAddMenu();
  if(!canFinance()||busy)return;
  if(expenseEditing)resetExpenseEditor();setExpenseTool(expenseMode,true);setExpenseForm(true);
}
function setExpenseView(view,focus=false){
  if(!['debts','list','editor'].includes(view))return;
  expenseView=view;const debtsView=view==='debts',listView=view==='list',editingView=view==='editor';
  $('expensesSummary').hidden=!debtsView;$('expenseDebtsView').hidden=!debtsView;$('expenseListView').hidden=!listView;expenseForm.hidden=!editingView;
  if(expensesPanel.open){if(listView)renderExpenseRecords();else if(debtsView)renderExpensePayments();else renderExpenseUtility();}
  closeExpenseAddMenu();
  for(const [id,selected] of [['expenseDebtsTab',debtsView],['expenseListTab',listView]]){
    const tab=$(id);tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected||editingView&&id==='expenseListTab'?0:-1;if(selected&&focus)tab.focus();
  }
  expensesPanel.querySelector('.shopping-body').scrollTop=0;
}
function expenseParticipantInputs(){return Array.from($('expenseParticipants').querySelectorAll('input[type=checkbox]'));}
function expenseSelected(){return expenseParticipantInputs().filter(x=>x.checked).map(x=>x.value);}
function allocationInput(name){return Array.from($('expenseParticipants').querySelectorAll('input[data-allocation]')).find(x=>x.dataset.allocation===name);}
function updateAllocationPreview(){
  const members=expenseSelected(),cents=parseExpenseCents($('expenseValue').value),custom=expenseMode!=='equal',status=$('expenseAllocationStatus');
  $('expenseParticipants').classList.toggle('expense-custom',custom);
  for(const box of expenseParticipantInputs()){const input=allocationInput(box.value),wrap=input.parentElement;wrap.hidden=!custom||!box.checked;input.disabled=busy||!canFinance()||!custom||!box.checked;input.nextElementSibling.textContent=expenseMode==='percent'?'%':'R$';input.setAttribute('aria-label',(expenseMode==='percent'?'Percentual de ':'Valor de ')+expenseDisplayName(box.value));}
  status.classList.remove('expense-allocation-error');
  if(!members.length){status.textContent='Selecione pelo menos um membro.';status.classList.add('expense-allocation-error');return;}
  if(expenseMode==='equal'){status.textContent=cents===null?members.length+' participante(s)':expenseAmount(Math.floor(cents/members.length))+' por pessoa'+(cents%members.length?' · diferença de centavos distribuída':'');return;}
  const amounts=members.map(n=>parseFinanceUnits(allocationInput(n).value,expenseMode==='percent'?10000:expenseMaxCents,true)),sum=amounts.reduce((a,b)=>a+(b??0),0),target=expenseMode==='percent'?10000:cents,fmt=expenseMode==='percent'?v=>expenseDecimal(v)+'%':v=>expenseAmount(v);
  status.textContent='Distribuído: '+fmt(sum)+(target===null?'':' / '+fmt(target));
  if(amounts.some(v=>v===null)||target===null||sum!==target)status.classList.add('expense-allocation-error');
}
function syncExpenseParticipants(){const boxes=expenseParticipantInputs(),count=boxes.filter(x=>x.checked).length,all=$('expenseSelectAll');all.checked=count===boxes.length;all.indeterminate=count>0&&count<boxes.length;updateAllocationPreview();}
function buildExpenseParticipants(preserve=false){
  const previous=new Map(expenseParticipantInputs().map(box=>[box.value,{checked:box.checked,value:allocationInput(box.value).value}]));
  const container=$('expenseParticipants');container.replaceChildren();
  for(const name of financePeople){const row=node('div',undefined,'expense-participant-row'),label=node('label'),box=node('input');box.type='checkbox';box.value=name;box.checked=preserve?(previous.get(name)?.checked??expenseForm.hidden):true;box.addEventListener('change',syncExpenseParticipants);label.append(box,node('span',expenseDisplayName(name)));
    const wrapper=node('div',undefined,'expense-member-allocation'),amount=node('input'),unit=node('span','R$');amount.type='text';amount.inputMode='decimal';amount.maxLength=15;amount.placeholder='0,00';amount.dataset.allocation=name;amount.value=preserve?previous.get(name)?.value||'':'';amount.addEventListener('input',updateAllocationPreview);wrapper.append(amount,unit);wrapper.hidden=true;row.append(label,wrapper);container.append(row);}
  syncExpenseParticipants();
}
function prefillExpenseAllocation(){
  const selected=expenseSelected(),total=expenseMode==='percent'?10000:parseExpenseCents($('expenseValue').value);
  for(const name of financePeople)allocationInput(name).value='';
  if(expenseMode!=='equal'&&selected.length&&total!==null)for(const share of financeShares(total,selected,'equal'))allocationInput(share.name).value=expenseDecimal(share.cents);
}
function setExpenseTool(tool,preserve=false){
  if(Object.hasOwn(expenseModes,tool)){if(expenseMode!==tool&&!preserve){expenseMode=tool;prefillExpenseAllocation();}else expenseMode=tool;}
  expenseTool=tool;
  const split=Object.hasOwn(expenseModes,tool)||tool==='members';
  $('expenseSplitPane').hidden=!split;
  for(const [name,id] of [['simplify','expenseSimplifyPane'],['export','expenseExportPane'],['history','expenseHistoryPane']])$(id).hidden=tool!==name;
  for(const button of expenseForm.querySelectorAll('[data-expense-tool]'))button.setAttribute('aria-pressed',String(button.dataset.expenseTool===tool));
  $('expenseModeHint').textContent=expenseMode==='equal'?'O valor será dividido igualmente entre os membros selecionados.':expenseMode==='exact'?'Informe o valor de cada membro. A soma deve ser igual ao total.':'Informe a porcentagem de cada membro. A soma deve ser 100%.';
  if(split)updateAllocationPreview();else renderExpenseUtility();
  updateExpenseControls();
}
function resetExpenseEditor(){
  expenseEditing=null;expenseMode='equal';expenseForm.reset();$('expenseDate').value=expenseLocalDate();for(const input of expenseParticipantInputs())input.checked=true;for(const name of financePeople)allocationInput(name).value='';$('expenseEditorTitle').textContent='Nova despesa';$('expenseSubmit').textContent='Cadastrar despesa';$('expenseFormStatus').textContent='';$('expenseSettleStatus').textContent='';syncExpenseParticipants();setExpenseTool('equal',true);
}
let newMemberAttempt=null;
const memberDialog=$('expenseMemberDialog');
function suggestedMemberAllocation(mode,total,selectedValues){
  if(mode==='percent')return 0;
  if(total===null)return null;
  if(mode==='equal')return Math.floor(total/(selectedValues.length+1));
  if(selectedValues.some(x=>x===null))return null;
  return Math.max(0,total-selectedValues.reduce((a,b)=>a+b,0));
}
function expenseMemberBlockReason(){
  if(!canFinance())return 'Entre como membro para cadastrar perfis.';
  if(!configured)return 'A integração com a planilha não está configurada.';
  if(busy||pending!==null)return 'Aguarde a sincronização com a planilha.';
  if(!confirmed||!expenseReady)return expenseAvailability()||'Aguardando sincronização com a planilha.';
  if(!expenseAdvanced||!expenseProfilesReady)return 'A versão implantada do Apps Script não confirmou suporte a novos membros. Atualize a implantação e recarregue o site.';
  return '';
}
function openNewExpenseMember(){
  if(!canFinance())return;
  const cents=parseExpenseCents($('expenseValue').value),selected=expenseSelected();
  if(cents===null){$('expenseFormStatus').textContent='Informe o valor total da despesa primeiro.';$('expenseValue').focus();return;}
  const amounts=selected.map(n=>expenseMode==='exact'?(allocationInput(n).value.trim()===''?0:parseFinanceUnits(allocationInput(n).value,expenseMaxCents,true)):0);
  const suggested=suggestedMemberAllocation(expenseMode,cents,amounts);
  if(suggested===null){$('expenseFormStatus').textContent='Confira os valores dos membros já selecionados.';return;}
  newMemberAttempt=null;$('expenseMemberForm').reset();$('expenseMemberValue').value=expenseDecimal(suggested);$('expenseMemberValue').readOnly=expenseMode==='equal';$('expenseMemberValueLabel').textContent=expenseMode==='percent'?'Percentual (%)':'Valor (R$)';
  $('expenseMemberHint').textContent=expenseMode==='equal'?'Cota de '+(selected.length+1)+' participantes, com ajuste de centavos no rateio.':expenseMode==='exact'?'Saldo ainda não distribuído. Você pode ajustar as cotas antes de salvar a despesa.':'Começa em 0%. Ajuste as porcentagens para totalizar 100%.';
  $('expenseMemberStatus').textContent='';memberDialog.showModal();updateExpenseControls();$('expenseMemberName').focus();
}
$('expenseAddMember').onclick=openNewExpenseMember;
$('expenseMemberCancel').onclick=()=>{if(!busy)memberDialog.close();};
memberDialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
$('expenseMemberForm').addEventListener('submit',async e=>{
  e.preventDefault();const block=expenseMemberBlockReason();if(block){$('expenseMemberStatus').textContent=block;return;}
  const name=$('expenseMemberName').value.trim().replace(/\s+/g,' '),status=$('expenseMemberStatus');
  if(!validFinanceName(name)){status.textContent='Informe um nome válido, de 2 a 60 caracteres.';return;}
  if(financePeople.some(n=>financeNameKey(n)===financeNameKey(name))){status.textContent='Esse membro já está na lista. Selecione o perfil existente.';return;}
  const units=parseFinanceUnits($('expenseMemberValue').value,expenseMode==='percent'?10000:expenseMaxCents,true);
  if(units===null){status.textContent='Informe um valor válido.';return;}
  if(!newMemberAttempt||newMemberAttempt.name!==name)newMemberAttempt={name,id:crypto.randomUUID()};
  busy=true;passiveRefresh=true;status.textContent='Cadastrando perfil…';for(const el of $('expenseMemberForm').querySelectorAll('input,button'))el.disabled=true;updateControls();
  try{
    await ensureReadBridge(6000);
    const response=await rpc('expenseMemberAdd',{submissionId:newMemberAttempt.id,name},15000);
    const payload=normalizeExpensePayload(response);
    if(response.registeredMember!==name||!payload.roster.includes(name))throw Error('Perfil não confirmado. Tente novamente.');
    applyExpensesState(response);
    if(!expenseReady||!financePeople.includes(name))throw Error('Perfil não confirmado. Tente novamente.');
    const box=expenseParticipantInputs().find(x=>x.value===name);box.checked=true;if(expenseMode!=='equal')allocationInput(name).value=expenseDecimal(units);syncExpenseParticipants();
    $('expenseFormStatus').textContent='Perfil de '+name+' cadastrado e selecionado.';memberDialog.close();newMemberAttempt=null;
  }catch(err){status.textContent=String(err.message||err)+' Você pode tentar novamente sem duplicar o cadastro.';}
  finally{busy=false;passiveRefresh=false;for(const el of $('expenseMemberForm').querySelectorAll('input,button'))el.disabled=false;updateControls();}
});
function setExpenseForm(open,reset=false){if(reset)resetExpenseEditor();setExpenseView(open?'editor':'list');if(open){if(!expenseEditing&&!$('expenseName').value.trim()&&!$('expenseValue').value.trim())$('expenseDate').value=expenseLocalDate();$('expensePayer').textContent='Pago por '+expenseFirstName(member);$('expenseName').focus();}}
function editExpense(e){if(!expenseAdvanced||e.payer!==member||busy)return;resetExpenseEditor();expenseEditing={id:e.id,revision:e.revision};$('expenseEditorTitle').textContent='Editar despesa';$('expenseSubmit').textContent='Salvar alteração';$('expenseName').value=e.name;$('expenseValue').value=expenseDecimal(e.cents);$('expenseDate').value=e.date;for(const x of expenseParticipantInputs())x.checked=e.members.includes(x.value);expenseMode=e.mode;if(e.mode!=='equal')e.members.forEach((n,i)=>allocationInput(n).value=expenseDecimal(e.amounts[i]));syncExpenseParticipants();setExpenseTool(e.mode,true);setExpenseForm(true);}
function expenseDeletePending(id){return outboxRows.some(row=>row.action==='expenseDelete'&&row.payload?.deletion?.expenseId===id);}
async function deleteExpense(e){
  if(!expenseWritable()||e.payer!==member||expenseDeletePending(e.id))return;
  if(!expenseDeleteReady){setExpenseSaveStatus('Atualize a implantação do Apps Script para excluir despesas e recarregue o site.');return;}
  const current=expenseRecords.find(x=>x.id===e.id);
  if(!current||current.payer!==member||current.revision!==e.revision){setExpenseSaveStatus('A despesa mudou. Atualize e tente novamente.');return;}
  if(!window.confirm('Excluir a despesa "'+e.name+'" de '+expenseAmount(e.cents)+'? Os saldos serão recalculados e pagamentos já registrados serão mantidos. A exclusão ficará no histórico.'))return;
  busy=true;setExpenseSaveStatus('Excluindo despesa…');updateControls();
  try{
    const result=await durableWrite('expenseDelete',{submissionId:crypto.randomUUID(),deletion:{expenseId:e.id,expectedRevision:e.revision}});
    applyExpensesState(result);
    setExpenseSaveStatus(expenseReady&&!expenseRecords.some(x=>x.id===e.id)?'Despesa excluída. Saldos atualizados.':'Não foi possível confirmar a lista atualizada. Recarregue o site.');
  }catch(error){setExpenseSaveStatus(String(error.message||error));}
  finally{busy=false;updateControls();}
}
function expenseSettlementPair(){const other=$('expenseSettleMember').value;return $('expenseSettleDirection').value==='sent'?{from:member,to:other}:{from:other,to:member};}
function validSettlementPair(pair){return !!pair&&financePeople.includes(pair.from)&&financePeople.includes(pair.to)&&pair.from!==pair.to&&(pair.from===member||pair.to===member);}
function sameSettlement(a,b){return a.from===b.from&&a.to===b.to&&a.cents===b.cents;}
function settlementDebts(){
  if(!expensePaymentEditing)return expenseAllDebts();
  return financeDebts(expenseRecords,expensePayments.filter(p=>p.id!==expensePaymentEditing.paymentId));
}
function expenseLimit(){const pair=expenseSettlementPair();return expenseReady&&validSettlementPair(pair)?financePaymentLimit(settlementDebts(),financePeople,pair.from,pair.to):0;}
function settlementExcess(debts,from,to,cents){const direct=debts.find(d=>d.debtor===from&&d.creditor===to)?.cents||0;return Math.max(0,cents-direct);}
function expensePaymentExcess(pair,cents){return expenseReady&&validSettlementPair(pair)&&cents!==null?settlementExcess(settlementDebts(),pair.from,pair.to,cents):0;}
function canEnterSettlement(pair,cents,limit,overpayments){return validSettlementPair(pair)&&Number.isSafeInteger(cents)&&cents>0&&cents<=expenseMaxCents&&(overpayments||cents<=limit);}
function preferredSettlementDirection(debts,roster,viewer,other,current='sent'){
  if(!roster.includes(viewer)||!roster.includes(other)||viewer===other)return current;
  const sent=financePaymentLimit(debts,roster,viewer,other),received=financePaymentLimit(debts,roster,other,viewer);
  if(sent>0&&received===0)return 'sent';if(received>0&&sent===0)return 'received';return current;
}
let expenseMovementManuallySelected=false;
function syncExpenseMovementButtons(disabled){
  const direction=$('expenseSettleDirection').value;
  for(const [id,value] of [['expenseMovementSent','sent'],['expenseMovementReceived','received']]){
    const button=$(id);if(!button)continue;
    button.setAttribute('aria-pressed',String(direction===value));button.disabled=disabled;
  }
}
function selectExpenseMovement(value){
  if(!['sent','received'].includes(value)||busy||!canFinance())return;
  expenseMovementManuallySelected=true;$('expenseSettleDirection').value=value;renderExpenseSettle();
}
function chooseSettlementDirection(){
  const direction=$('expenseSettleDirection');if(expenseReady&&!expenseMovementManuallySelected)direction.value=preferredSettlementDirection(expenseAllDebts(),financePeople,member,$('expenseSettleMember').value,direction.value);renderExpenseSettle();
}
function fillExpenseMemberSelects(){
  for(const [id,options] of [['expenseSettleMember',financePeople.filter(x=>x!==member)],['expenseExportMember',financePeople]]){
    const select=$(id),prev=select.value,isPayment=id==='expenseSettleMember';select.replaceChildren();
    if(isPayment){const prompt=node('option','Selecione um membro');prompt.value='';select.append(prompt);}
    for(const n of options){const o=node('option',expenseDisplayName(n));o.value=n;select.append(o);}
    select.value=options.includes(prev)?prev:isPayment?'':options.includes(member)?member:options[0]||'';
  }
}
function expenseToolRow(title,info,amount){const row=node('div',undefined,'expense-tool-row'),desc=node('div');desc.append(node('strong',title));if(info)desc.append(node('small',info));row.append(desc);if(amount!==undefined)row.append(node('strong',amount));return row;}
function renderExpenseSimplify(){
  const target=$('expenseSimplifyRows');target.replaceChildren();
  if(!expenseReady){target.append(node('p',expenseAvailability(),'expense-status'));return;}
  const transfers=financeSimplify(expenseAllDebts(),financePeople);
  if(!transfers.length){target.append(node('p','Não há saldos líquidos em aberto.','expense-status'));return;}
  for(const x of transfers){const row=expenseToolRow(expenseFirstName(x.debtor)+' → '+expenseFirstName(x.creditor),'Transferência sugerida',expenseAmount(x.cents));target.append(row);}
}
function showPaymentNotice(message){const status=$('expensePaymentNotice');status.textContent=message;status.hidden=!message;}
function openPaymentDialog(payment=null){
  if(!expenseWritable()||payment&&(!expenseDatesReady||payment.from!==member&&payment.to!==member))return;
  expensePaymentEditing=payment?{paymentId:payment.id,expectedRevision:payment.dateRevision,original:payment}:null;
  const dialog=$('expensePaymentDialog'),form=$('expensePaymentForm');form.reset();fillExpenseMemberSelects();$('expenseSettleMember').value='';expenseMovementManuallySelected=false;$('expenseSettleDirection').value='sent';$('expenseSettleDirectionLabel').hidden=false;
  $('expensePaymentDialogTitle').textContent=payment?'Editar pagamento':'Registrar pagamento';
  $('expensePaymentEditSummary').hidden=!payment;$('expensePaymentEditSummary').textContent=payment?expenseDisplayName(payment.from)+' → '+expenseDisplayName(payment.to)+' · '+expenseAmount(payment.cents):'';
  if(payment){
    const sent=payment.from===member;
    expenseMovementManuallySelected=true;
    $('expenseSettleDirection').value=sent?'sent':'received';
    $('expenseSettleMember').value=sent?payment.to:payment.from;
    $('expenseSettleValue').value=expenseDecimal(payment.cents);
  }
  $('expenseSettlePane').hidden=false;$('expenseSettleDate').value=payment?payment.date:expenseLocalDate();$('expenseSettleStatus').textContent='';$('expenseSettleSave').textContent=payment?'Salvar alterações':'Registrar pagamento';
  showPaymentNotice('');renderExpenseSettle();dialog.showModal();$('expensePaymentDialogTitle').focus({preventScroll:true});
}
function updateExpenseSettleHint(limit,entered){
  const other=$('expenseSettleMember').value,sent=$('expenseSettleDirection').value==='sent',pair=expenseSettlementPair();$('expenseSettleMemberLabel').textContent=sent?'Para quem?':'De quem?';
  const hint=$('expenseSettleLimit'),warning=$('expenseSettleOverpayment');if(warning){warning.hidden=true;warning.textContent='';}
  if(!expenseReady){hint.textContent=expenseAvailability();return;}if(!validSettlementPair(pair)){hint.textContent='Selecione o membro.';return;}
  const opposite=limit===0?financePaymentLimit(settlementDebts(),financePeople,sent?other:member,sent?member:other):0;
  hint.textContent='Saldo disponível para acerto: '+expenseAmount(limit)+(limit===0?(opposite>0?' · Existe saldo na direção '+(sent?'Recebi':'Eu paguei')+'.':' · Não há saldo em aberto nesta direção.'): '');
  if(expensePaymentEditing&&!paymentEditReady){
    hint.textContent='A implantação atual permite salvar apenas a data. Atualize o Apps Script para editar os demais campos.';
    return;
  }
  if(!warning||entered===null)return;
  const excess=expensePaymentExcess(pair,entered);
  if(entered>limit&&!expenseOverpaymentReady){warning.textContent='Atualize a implantação do Apps Script para registrar pagamentos acima do saldo.';warning.hidden=false;}
  else if(excess>0){warning.textContent=expenseAmount(excess)+' excedem o saldo direto e serão contabilizados como crédito para '+expenseDisplayName(pair.from)+'.';warning.hidden=false;}
}
function renderExpenseSettle(){updateExpenseControls();}
function expenseExportReport(who){
  if(!expenseReady||!financePeople.includes(who))return '';
  const lines=['Entre Lagos — Despesas de '+expenseDisplayName(who),''];
  const relevant=expenseRecords.filter(e=>e.payer===who||e.members.includes(who));
  for(const e of relevant){const share=financeShares(e.cents,e.members,e.mode,e.amounts).find(x=>x.name===who)?.cents||0;lines.push('• '+e.name+' · '+expenseDisplayDate(e.date)+' — total '+expenseAmount(e.cents)+' | sua cota '+expenseAmount(share)+' | pago por '+expenseDisplayName(e.payer)+(e.payer===who?' (você)':''));}
  if(!relevant.length)lines.push('Nenhuma despesa vinculada.');
  const overview=calculateExpenseOverview(who,financePeople,expenseSimplified?financeSimplify(expenseAllDebts(),financePeople):expenseAllDebts());
  lines.push('','Saldos'+(expenseSimplified?' simplificados':'')+':','Você deve: '+expenseAmount(overview.totalOwed),'Devem a você: '+expenseAmount(overview.totalReceivable));
  for(const r of overview.rows.filter(x=>x.owed||x.receivable))lines.push('• '+expenseDisplayName(r.name)+': deve a você '+expenseAmount(r.receivable)+' | você deve '+expenseAmount(r.owed)+' | saldo '+expenseAmount(r.net,true));
  const relevantPayments=expensePayments.filter(x=>x.from===who||x.to===who);
  if(relevantPayments.length){lines.push('','Acertos registrados:');for(const p of relevantPayments)lines.push('• '+expenseDisplayName(p.from)+' → '+expenseDisplayName(p.to)+' · '+expenseDisplayDate(p.date)+': '+expenseAmount(p.cents));}
  return lines.join('\n');
}
function renderExpenseExport(){$('expenseExportText').value=expenseExportReport($('expenseExportMember').value);$('expenseExportStatus').textContent=expenseReady?'Confira o resumo e selecione o contato correspondente no WhatsApp.':expenseAvailability();}
function expenseEventDescription(e){const shares=financeShares(e.cents,e.members,e.mode,e.amounts);return expenseModes[e.mode]+' · '+shares.map((x,i)=>expenseFirstName(x.name)+' '+expenseAmount(x.cents)+(e.mode==='percent'?' ('+expenseDecimal(e.amounts[i])+'%)':'')).join(', ');}
function renderExpenseHistory(){
  const target=$('expenseHistoryRows');target.replaceChildren();if(!expenseReady){target.append(node('p',expenseAvailability(),'expense-status'));return;}
  const entries=expenseMemberEvents.map(e=>({id:e.id,createdAt:e.createdAt,title:'Novo membro: '+e.name,info:'Cadastrado por '+expenseDisplayName(e.author),amount:'Perfil'})),versions=new Map(),date=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'});
  for(const e of expenseEvents){const previous=e.ref?versions.get(e.ref):null;entries.push({id:e.id,createdAt:e.createdAt,title:(e.deleted?'Excluiu: ':previous?'Editou: ':'Cadastrou: ')+e.name,info:expenseFirstName(e.author)+' · '+date.format(new Date(e.createdAt))+' · Data da despesa: '+expenseDisplayDate(e.date)+' · '+(previous&&!e.deleted?previous.name+' '+expenseAmount(previous.cents)+' · '+expenseDisplayDate(previous.date)+' · '+expenseEventDescription(previous)+' → ':'')+expenseEventDescription(e),amount:expenseAmount(e.cents)});if(e.deleted)versions.delete(e.ref);else versions.set(e.ref||e.id,e);}
  for(const current of expensePayments){
    const first=expensePaymentDateEvents.find(c=>c.paymentId===current.id);
    const p={...current,...first?.previous,date:first?.before??current.date};
    entries.push({id:p.id,createdAt:p.createdAt,title:'Acerto: '+expenseFirstName(p.from)+' → '+expenseFirstName(p.to),info:'Registrado por '+expenseFirstName(p.author)+' · '+date.format(new Date(p.createdAt))+' · Data do pagamento: '+expenseDisplayDate(p.date),amount:expenseAmount(p.cents)});
  }
  for(const change of expensePaymentDateEvents){const p=change.payment??expensePayments.find(p=>p.id===change.paymentId);if(p)entries.push({id:change.id,createdAt:change.createdAt,title:'Editou pagamento: '+expenseDisplayName(p.from)+' → '+expenseDisplayName(p.to),info:expenseDisplayName(change.author)+' · '+date.format(new Date(change.createdAt))+' · '+(change.previous?expenseDisplayName(change.previous.from)+' → '+expenseDisplayName(change.previous.to)+' · '+expenseAmount(change.previous.cents)+' · ':'')+expenseDisplayDate(change.before)+' → '+expenseDisplayDate(change.date),amount:expenseAmount(p.cents)});}
  if(!entries.length){target.append(node('p','Nenhum movimento registrado.','expense-status'));return;}
  for(const entry of entries.sort((a,b)=>b.createdAt-a.createdAt||a.id.localeCompare(b.id)))target.append(expenseToolRow(entry.title,entry.info,entry.amount));
}
function renderExpenseUtility(){if(expenseTool==='simplify')renderExpenseSimplify();else if(expenseTool==='settle')renderExpenseSettle();else if(expenseTool==='export')renderExpenseExport();else if(expenseTool==='history')renderExpenseHistory();}
function expenseWritable(){return financeVerified&&canFinance()&&expenseReady&&expenseAdvanced&&configured&&!busy&&pending===null;}
function updateExpenseControls(){

  const allowed=canFinance(),writable=expenseWritable();
  $('expenseAddMember').disabled=!allowed;$('expenseAddMember').title='Adicionar novo membro';
  const memberBlock=expenseMemberBlockReason(),memberAvailability=$('expenseMemberAvailability');
  memberAvailability.textContent=memberBlock;memberAvailability.hidden=!memberBlock;
  $('expenseMemberSubmit').disabled=!!memberBlock||!writable;$('expenseMemberCancel').disabled=busy;
  $('expenseNew').hidden=!allowed;$('expenseNew').disabled=busy&&!readSyncActive;$('expenseNew').parentElement.classList.toggle('has-expense-add',allowed);$('expenseAddExpense').disabled=!allowed||busy&&!readSyncActive;$('expenseAddPayment').disabled=!writable;if(!allowed||busy&&!readSyncActive)closeExpenseAddMenu();
  for(const remove of $('expenseRecords').querySelectorAll('[data-expense-delete]'))remove.disabled=!writable||expenseDeletePending(remove.dataset.expenseDelete);
  $('expenseSubmit').disabled=!writable;
  $('expenseDate').readOnly=!expenseDatesReady;$('expenseDateHint').hidden=expenseDatesReady||!expenseReady;
  for(const control of expenseForm.querySelectorAll('input,select'))control.disabled=(busy&&!readSyncActive)||!allowed;
  for(const box of expenseParticipantInputs())allocationInput(box.value).disabled=busy||!allowed||expenseMode==='equal'||!box.checked;
  $('expenseCancel').disabled=busy;
  const limit=expenseLimit(),entered=parseExpenseCents($('expenseSettleValue').value),dateOK=validExpenseDate($('expenseSettleDate').value);updateExpenseSettleHint(limit,entered);
  $('expenseSettleDate').readOnly=!expenseDatesReady;$('expenseSettleDateHint').hidden=expenseDatesReady||!expenseReady;
  for(const input of $('expensePaymentForm').querySelectorAll('input,select'))input.disabled=(busy&&!readSyncActive)||!allowed;
  syncExpenseMovementButtons(busy||!allowed);
  $('expenseSettleSave').disabled=!writable||!dateOK||!canEnterSettlement(expenseSettlementPair(),entered,limit,expenseOverpaymentReady)||!!expensePaymentEditing&&(!expenseDatesReady||!paymentEditReady&&!sameSettlement(expensePaymentEditing.original,{...expenseSettlementPair(),cents:entered}));$('expenseSettleFull').disabled=!writable||limit===0;$('expensePaymentCancel').disabled=busy;
  for(const edit of $('expensePaymentRows').querySelectorAll('button'))edit.disabled=!writable;
  $('expenseApplySimplify').disabled=!expenseReady;$('expenseCopy').disabled=!expenseReady;$('expenseWhatsApp').disabled=!expenseReady;
  if($('expensesExport'))$('expensesExport').disabled=!expenseReady||!allowed;
  if(isGuest())expenseForm.hidden=true;
}
function setExpenseSaveStatus(message){const status=$('expenseSaveStatus');status.textContent=message;status.hidden=!message;}
function resetExpenseAccount(){financeVerified=false;expenseReady=false;expenseAdvanced=false;expenseProfilesReady=false;expenseDatesReady=false;expenseDeleteReady=false;expenseOverpaymentReady=false;expensePaymentDateEvents=[];expenseMemberEvents=[];expensePaymentEditing=null;if($('expenseGroupExportDialog')?.open)$('expenseGroupExportDialog').close();if($('expensePaymentDialog').open)$('expensePaymentDialog').close();showPaymentNotice('');financePeople=[...people];expenseRecords=[];expenseEvents=[];expensePayments=[];buildExpenseParticipants();expenseIssue='';expenseSimplified=false;expenseForm.hidden=true;$('expenseNew').setAttribute('aria-expanded','false');fillExpenseMemberSelects();resetExpenseEditor();setExpenseSaveStatus('');$('expenseRecords').replaceChildren();$('expensesMembers').replaceChildren();$('expensePaymentRows').replaceChildren();setExpenseView('debts');}
async function submitExpense(event){
  event.preventDefault();if(!expenseWritable()||!Object.hasOwn(expenseModes,expenseTool)&&expenseTool!=='members')return;
  const name=$('expenseName').value.trim().replace(/\s+/g,' '),cents=parseExpenseCents($('expenseValue').value),members=expenseSelected(),status=$('expenseFormStatus');
  if(name.length<2||name.length>90||/^[=+@-]/.test(name)||/[\x00-\x1f\x7f]/.test(name)){status.textContent='Informe um nome válido (2 a 90 caracteres).';return;}
  if(cents===null){status.textContent='Informe um valor maior que zero, com até duas casas decimais.';return;}if(!members.length){status.textContent='Selecione pelo menos um membro.';return;}
  const amounts=expenseMode==='equal'?[]:members.map(n=>parseFinanceUnits(allocationInput(n).value,expenseMode==='percent'?10000:expenseMaxCents,true));
  try{financeShares(cents,members,expenseMode,amounts);}catch(e){status.textContent=expenseMode==='percent'?'A soma dos percentuais deve ser 100%.':'A soma dos valores deve ser igual ao total da despesa.';return;}
  const editing=expenseEditing?{editId:expenseEditing.id,expectedRevision:expenseEditing.revision}:{},date=$('expenseDate').value;
  if(expenseDatesReady&&!validExpenseDate(date)){status.textContent='Informe uma data válida.';return;}
  busy=true;status.textContent='Registrando despesa…';setExpenseSaveStatus('');updateControls();
  try{const result=await durableWrite('expenseAdd',{submissionId:crypto.randomUUID(),expense:{name,cents,members,mode:expenseMode,amounts,...editing,...(expenseDatesReady?{date}:{})}});applyExpensesState(result);setExpenseForm(false,true);setExpenseSaveStatus(editing.editId?'Alteração registrada.':'Despesa registrada.');}
  catch(error){if(error.savedLocally){setExpenseForm(false,true);setExpenseSaveStatus(error.message);}else status.textContent=error.message;}
  finally{busy=false;passiveRefresh=false;updateControls();}
}
async function submitExpenseSettlement(event){
  event?.preventDefault();if(!expenseWritable())return;
  const date=$('expenseSettleDate').value,status=$('expenseSettleStatus'),editing=expensePaymentEditing;
  if(!validExpenseDate(date)){status.textContent='Informe uma data válida.';return;}
  if(editing&&!expenseDatesReady)return;
  const payment={...expenseSettlementPair(),cents:parseExpenseCents($('expenseSettleValue').value),...(expenseDatesReady?{date}:{})};
  const changed=editing&&!sameSettlement(editing.original,payment);
  if(changed&&!paymentEditReady){status.textContent='Atualize a implantação do Apps Script para editar o pagamento.';return;}
  if(!editing||changed){
    if(!validSettlementPair(payment)){status.textContent='Selecione um membro válido.';return;}
    if(payment.cents===null){status.textContent='Informe um valor maior que zero.';return;}
    const limit=expenseLimit();
    if(payment.cents>limit&&!expenseOverpaymentReady){status.textContent='Atualize a implantação do Apps Script para registrar pagamentos acima do saldo.';return;}
    if(!canEnterSettlement(payment,payment.cents,limit,expenseOverpaymentReady)){status.textContent='Confira o valor e o participante.';return;}
    if(payment.cents>limit){const credit=expensePaymentExcess(payment,payment.cents);if(!window.confirm(expenseDisplayName(payment.from)+' pagou '+expenseAmount(payment.cents)+' a '+expenseDisplayName(payment.to)+'. O excedente de '+expenseAmount(credit)+' será contabilizado como crédito para o pagador. Confirmar registro?'))return;}
  }
  busy=true;passiveRefresh=true;status.textContent=editing?'Salvando alterações…':'Registrando pagamento…';updateControls();
  try{
    const id=crypto.randomUUID(),result=editing?await durableWrite('expensePaymentDate',{submissionId:id,change:{paymentId:editing.paymentId,expectedRevision:editing.expectedRevision,date,...(changed?{payment}:{})}}):await durableWrite('expenseSettle',{submissionId:id,payment});
    applyExpensesState(result);$('expensePaymentDialog').close();expensePaymentEditing=null;showPaymentNotice(editing?'Pagamento atualizado.':'Pagamento registrado.');
  }catch(error){if(error.savedLocally){$('expensePaymentDialog').close();expensePaymentEditing=null;showPaymentNotice(error.message);}else status.textContent=error.message;}
  finally{busy=false;passiveRefresh=false;renderExpenseSettle();updateControls();}
}
$('expenseDebtsTab').onclick=()=>setExpenseView('debts');$('expenseListTab').onclick=()=>setExpenseView('list');
for(const id of ['expenseDebtsTab','expenseListTab'])$(id).addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();setExpenseView(e.key==='Home'?'debts':e.key==='End'?'list':id==='expenseDebtsTab'?'list':'debts',true);}});
$('expenseNew').onclick=toggleExpenseAddMenu;
$('expenseAddExpense').onclick=openNewExpense;
$('expenseAddPayment').onclick=()=>{closeExpenseAddMenu();if(!expenseWritable())return;setExpenseView('debts');openPaymentDialog();};
$('expenseAddMenu').addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeExpenseAddMenu(true);return;}
  if(e.key==='Tab'){closeExpenseAddMenu();return;}
  if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  e.preventDefault();const buttons=[...$('expenseAddMenu').querySelectorAll('button:not(:disabled)')];if(!buttons.length)return;
  const i=buttons.indexOf(document.activeElement),next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();
});
document.addEventListener('click',e=>{if(!$('expenseAddMenu').hidden&&!$('expenseAddMenu').contains(e.target)&&!$('expenseNew').contains(e.target))closeExpenseAddMenu();});
expensesPanel.addEventListener('cancel',e=>{if(!$('expenseAddMenu').hidden){e.preventDefault();closeExpenseAddMenu(true);}});
$('expenseCancel').onclick=()=>setExpenseForm(false,true);
$('expenseSelectAll').addEventListener('change',e=>{for(const input of expenseParticipantInputs())input.checked=e.target.checked;syncExpenseParticipants();});
$('expenseValue').addEventListener('input',updateAllocationPreview);
for(const b of expenseForm.querySelectorAll('[data-expense-tool]'))b.onclick=()=>{if(!busy){setExpenseTool(b.dataset.expenseTool);if(b.dataset.expenseTool==='members')$('expenseSelectAll').focus();}};
$('expenseToggleSimplify').onclick=()=>{expenseSimplified=!expenseSimplified;renderExpenses();};
$('expenseApplySimplify').onclick=()=>{expenseSimplified=true;renderExpenses();setExpenseView('debts');};
$('expenseSettleMember').onchange=chooseSettlementDirection;$('expenseSettleDirection').onchange=()=>{expenseMovementManuallySelected=true;renderExpenseSettle();};$('expenseSettleValue').oninput=updateExpenseControls;
if($('expenseMovementSent'))$('expenseMovementSent').onclick=()=>selectExpenseMovement('sent');
if($('expenseMovementReceived'))$('expenseMovementReceived').onclick=()=>selectExpenseMovement('received');
$('expenseSettleFull').onclick=()=>{const limit=expenseLimit();if(limit>0){$('expenseSettleValue').value=expenseDecimal(limit);updateExpenseControls();}};
$('expensePaymentForm').addEventListener('submit',submitExpenseSettlement);
$('expenseSettleDate').oninput=updateExpenseControls;
$('expensePaymentCancel').onclick=()=>{if(!busy)$('expensePaymentDialog').close();};
$('expensePaymentDialog').addEventListener('cancel',e=>{if(busy)e.preventDefault();});
$('expensePaymentDialog').addEventListener('close',()=>{expensePaymentEditing=null;});
$('expenseExportMember').onchange=renderExpenseExport;
$('expenseCopy').onclick=async()=>{const value=$('expenseExportText').value;if(!value)return;try{await navigator.clipboard.writeText(value);$('expenseExportStatus').textContent='Resumo copiado.';}catch{const area=$('expenseExportText');area.focus();area.select();try{$('expenseExportStatus').textContent=document.execCommand('copy')?'Resumo copiado.':'Copie o texto selecionado.';}catch{$('expenseExportStatus').textContent='Copie o texto selecionado.';}}};
$('expenseWhatsApp').onclick=()=>{const value=$('expenseExportText').value;if(!value)return;const encoded=encodeURIComponent(value);if(encoded.length>10000){$('expenseExportStatus').textContent='Resumo longo: copie o texto e cole no WhatsApp após escolher o contato.';window.open('https://wa.me/','_blank','noopener,noreferrer');}else window.open('https://wa.me/?text='+encoded,'_blank','noopener,noreferrer');};
expenseForm.addEventListener('submit',submitExpense);buildExpenseParticipants();fillExpenseMemberSelects();setExpenseTool('equal',true);
function openExpenses(){if(!member){expensesAfterIdentity=true;if(!dialog.open)identify();return;}renderExpenses();if(!expensesPanel.open){openContentModal(expensesPanel);expensesLaunch.setAttribute('aria-expanded','true');}if(configured&&!isGuest())requestFinance();}
if($('expenseGroupExportDialog')){
  $('expensesExport').onclick=openGroupExpenseExport;
  $('expenseGroupExportClose').onclick=()=>$('expenseGroupExportDialog').close();
  $('expenseGroupExportCopy').onclick=copyGroupExpenseExport;
}
expensesLaunch.onclick=openExpenses;$('expensesClose').onclick=()=>expensesPanel.close();expensesPanel.addEventListener('close',()=>{cancelFinanceRetry();financeRequested=false;if($('expenseGroupExportDialog')?.open)$('expenseGroupExportDialog').close();closeExpenseAddMenu();expensesLaunch.setAttribute('aria-expanded','false');if(expenseView==='editor')setExpenseView('list');});

function openShopping(){if(!member){openAfterIdentity=true;identify();return;}if(!panel.open){resetPurchaseAccordions();openContentModal(panel);launch.setAttribute('aria-expanded','true');}if(!confirmed||Date.now()-(syncTimes.get('core')||0)>15000)queueGoals(loginGeneration,0,true);}
launch.onclick=openShopping;$('shoppingClose').onclick=()=>panel.close();panel.addEventListener('close',()=>launch.setAttribute('aria-expanded','false'));
const identityMobile=window.matchMedia('(max-width:700px)');
function contentModalRect(layoutWidth,layoutHeight,viewport,safe={}){const w=Math.min(layoutWidth,viewport?.width||layoutWidth),h=Math.min(layoutHeight,viewport?.height||layoutHeight),x=viewport?.offsetLeft||0,y=viewport?.offsetTop||0;const gap=w<=350?8:10,l=Math.max(gap,safe.left||0),r=Math.max(gap,safe.right||0),t=Math.max(gap,safe.top||0),b=Math.max(gap,safe.bottom||0),available=Math.max(0,w-l-r),width=Math.min(540,available);return {left:x+l+(available-width)/2,top:y+t,width,height:Math.max(0,h-t-b)};}
function modalSafeInsets(){const root=document.documentElement,probe=document.createElement('div');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';root.append(probe);const st=getComputedStyle(probe),v={top:parseFloat(st.paddingTop)||0,right:parseFloat(st.paddingRight)||0,bottom:parseFloat(st.paddingBottom)||0,left:parseFloat(st.paddingLeft)||0};probe.remove();return v;}
function syncContentModal(target){const keys=['--content-modal-left','--content-modal-top','--content-modal-width','--content-modal-height'];if(!identityMobile.matches){for(const k of keys)target.style.removeProperty(k);return;}const root=document.documentElement,p=contentModalRect(root.clientWidth||innerWidth,root.clientHeight||innerHeight,window.visualViewport,modalSafeInsets());[p.left,p.top,p.width,p.height].forEach((v,i)=>target.style.setProperty(keys[i],v+'px'));}
function syncOpenContentModals(){document.querySelectorAll('dialog.shopping-modal[open]').forEach(syncContentModal);}
function openContentModal(target){syncContentModal(target);target.showModal();syncOperationLoading();if(identityMobile.matches){target.querySelector('.shopping-close')?.focus({preventScroll:true});requestAnimationFrame(()=>{if(target.open)syncContentModal(target);});}}
window.addEventListener('resize',syncOpenContentModals);
window.visualViewport?.addEventListener('resize',syncOpenContentModals);
window.visualViewport?.addEventListener('scroll',syncOpenContentModals);
identityMobile.addEventListener('change',syncOpenContentModals);

function identityViewportRect(layoutWidth,layoutHeight,viewport){const w=Math.min(layoutWidth,viewport?.width||layoutWidth),h=Math.min(layoutHeight,viewport?.height||layoutHeight),x=viewport?.offsetLeft||0,y=viewport?.offsetTop||0;const gutter=w<=350?8:12,width=Math.max(0,Math.min(420,w-2*gutter));return {left:x+(w-width)/2,center:y+h/2,width,maxHeight:Math.max(0,h-24)};}
function syncIdentityViewport(){if(!identityMobile.matches){for(const key of ['--identity-left','--identity-center-y','--identity-width','--identity-max-height'])dialog.style.removeProperty(key);return;}const root=document.documentElement,rect=identityViewportRect(root.clientWidth||innerWidth,root.clientHeight||innerHeight,window.visualViewport);for(const [key,value] of Object.entries({'--identity-left':rect.left,'--identity-center-y':rect.center,'--identity-width':rect.width,'--identity-max-height':rect.maxHeight}))dialog.style.setProperty(key,value+'px');}
function openIdentityDialog(){const heading=$('shoppingTitle');if(identityMobile.matches){heading.setAttribute('tabindex','-1');heading.setAttribute('autofocus','');syncIdentityViewport();}else{heading.removeAttribute('autofocus');heading.removeAttribute('tabindex');}dialog.showModal();if(identityMobile.matches){heading.focus({preventScroll:true});dialog.scrollTop=0;requestAnimationFrame(syncIdentityViewport);}}
window.addEventListener('resize',()=>{if(dialog.open)syncIdentityViewport();});
window.visualViewport?.addEventListener('resize',()=>{if(dialog.open)syncIdentityViewport();});
window.visualViewport?.addEventListener('scroll',()=>{if(dialog.open)syncIdentityViewport();});
identityMobile.addEventListener('change',()=>{if(dialog.open)syncIdentityViewport();});
let identityExtraProfiles=[],profileRequest=null,profileRevision=0,profileFreshAt=0;
const profileKey='entre-lagos:profiles:v1:'+endpoint;
function validProfileList(names){
  return Array.isArray(names)&&names.length<=64&&names.every(n=>validFinanceName(n)&&!people.some(p=>financeNameKey(p)===financeNameKey(n)))&&new Set(names.map(financeNameKey)).size===names.length;
}
function rememberProfiles(names){
  if(!validProfileList(names))return;
  profileRevision++;profileFreshAt=Date.now();identityExtraProfiles=[...names];
  try{localStorage.setItem(profileKey,JSON.stringify({names,time:Date.now()}));}catch{}
}
function restoreProfiles(){
  try{
    const data=JSON.parse(localStorage.getItem(profileKey));
    if(data&&Date.now()-data.time<86400000&&validProfileList(data.names)){identityExtraProfiles=data.names;profileFreshAt=data.time;}
  }catch{}
}
function setIdentityProfileStatus(message){const status=$('expenseProfileStatus');status.textContent=message;status.hidden=!message;}
function renderIdentityProfiles(){
  const grid=$('shoppingIdentify').querySelector('.member-grid'),selected=grid.querySelector('input[name="shoppingPerson"]:checked')?.value||member;
  grid.querySelectorAll('[data-identity-extra]').forEach(el=>el.remove());
  for(const name of identityExtraProfiles){
    const label=node('label',undefined,'member-avatar'),input=node('input'),content=node('span',undefined,'member-avatar-content'),art=node('span',expenseInitials(name),'member-avatar-art extra-profile-art'),nameLabel=node('span',expenseDisplayName(name),'member-avatar-name'),check=node('span','✓','member-avatar-check');
    label.dataset.identityExtra='true';input.type='radio';input.name='shoppingPerson';input.value=name;input.required=true;input.checked=selected===name;art.setAttribute('aria-hidden','true');check.setAttribute('aria-hidden','true');content.append(art,nameLabel,check);label.append(input,content);grid.append(label);
  }
}
async function refreshIdentityProfiles(){
  if(!configured||busy||profileRequest||pending||Date.now()-profileFreshAt<30000)return;
  const revision=profileRevision;
  setIdentityProfileStatus(identityExtraProfiles.length?'':'Consultando outros membros…');
  profileRequest=(async()=>{
    try{
      await ensureReadBridge(8000);
      if(!dialog.open||busy||pending)return;
      const response=await rpc('expenseProfiles',{},15000);
      if(!validProfileList(response.profiles))throw Error('Lista inválida.');
      if(revision!==profileRevision)return;
      rememberProfiles(response.profiles);
      if(dialog.open){renderIdentityProfiles();setIdentityProfileStatus('');}
    }catch{
      if(dialog.open){
        setIdentityProfileStatus('Atualizando membros adicionais…');
        setTimeout(()=>{if(dialog.open)void refreshIdentityProfiles();},8000);
      }
    }
  })();
  try{await profileRequest;}finally{profileRequest=null;}
}
function identify(){
  if(busy)return;
  if((Object.keys(draft).length||Object.keys(bringDraft).length||$('suggestName').value.trim()||$('bringExtraName').value.trim())&&!window.confirm('Descartar alterações ainda não enviadas e trocar de pessoa?'))return;
  restoreProfiles();
  renderIdentityProfiles();document.querySelectorAll('input[name="shoppingPerson"]').forEach(input=>{input.checked=input.value===member;});
  setIdentityProfileStatus('');$('shoppingCancel').hidden=!member;openIdentityDialog();void refreshIdentityProfiles();
}
$('shoppingCancel').onclick=()=>{if(member)dialog.close();};dialog.addEventListener('cancel',e=>{if(!member)e.preventDefault();});$('shoppingChange').onclick=identify;
$('shoppingIdentify').addEventListener('submit',e=>{e.preventDefault();const next=document.querySelector('input[name="shoppingPerson"]:checked')?.value||'';if(busy)return;if(!people.includes(next)&&!identityExtraProfiles.includes(next)){setIdentityProfileStatus('Selecione seu nome.');return;}member=next;resetModuleCache();resetExpenseAccount();document.body.classList.toggle('guest-mode',!canWrite());$('goalRoute').querySelector('.goal-label').textContent=!canWrite()?'Ver sugestões':'Sugerir roteiro';$('goalReview').querySelector('.goal-label').textContent=!canWrite()?'Sugestões do grupo':'Avaliar sugestões';$('reviewTitle').textContent=!canWrite()?'Sugestões do grupo':'Avaliar sugestões';extraReady=false;extras=[game];routeSuggested=false;routeGoalReady=false;routeSearchReady=false;routeBarReady=false;mapReviewReady=false;mapSuggestions=[];lastMapSync=null;mapSyncError='';syncAuthFailed=false;reviewNotice='';rankingRows=[];rankingLastSync=null;rankingIssue='';outboxRows=[];outboxError='';window.ELSuggestions.set([]);mapPoint=null;nameInput.value=addressInput.value='';selectedPlace=null;placeResults=[];placeAttempt='';placeInput.value='';resetSuggestionType();renderPlaces();addAttempt=null;$('suggestName').value='';$('bringExtraName').value='';draft={};bringDraft={};saveId='';bringSaveId='';confirmed=false;votes=empty();order=[...purchaseItems];resetPurchaseAccordions();alert.hidden=true;banner.hidden=true;launch.classList.remove('needs-vote');$('shoppingIdentity').textContent=isGuest()?'CONVIDADE · somente visualização':member;$('bringIdentity').textContent=isGuest()?'CONVIDADE · somente visualização':member;dialog.close();render();renderBring();if(configured){void startMemberSync();void pushLogin();}if(openAfterIdentity){openAfterIdentity=false;openShopping();}if(expensesAfterIdentity){expensesAfterIdentity=false;openExpenses();}if(bringAfterIdentity){bringAfterIdentity=false;openBring();}if(routeAfterIdentity){routeAfterIdentity=false;openRouteGoal();}if(reviewAfterIdentity){reviewAfterIdentity=false;openReview(false);}if(rankingAfterIdentity){rankingAfterIdentity=false;openRanking(false);}if(!configured){say(isGuest()?'Prévia somente leitura: integração não implantada.':'Prévia: integração não implantada. As escolhas não serão enviadas.');}});
submit.onclick=save;retry.onclick=()=>{if(!busy&&ready&&confirmed&&Object.keys(draft).length){save();return;}syncAuthFailed=false;queueGoals(loginGeneration,0,true);};
votes=empty();order=[...purchaseItems];render();renderBring();identify();
})();
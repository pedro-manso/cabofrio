// Entre Lagos — integração Google Sheets. Configure SPREADSHEET_ID e GROUP_CODE em Propriedades do script.
// Não coloque o código de acesso nem credenciais no repositório público.
const QUESTIONS = [["barco","Passeio de barco"],["forno","Praia do Forno"],["prainhas","Prainhas do Pontal do Atalaia"],["grande","Praia Grande"],["japones","Jantar em restaurante japonês"],["compras","Compras no supermercado"]];
const HEADERS = ["Data/hora","ID do envio","Participante","Passeio de barco","Praia do Forno","Prainhas do Pontal do Atalaia","Praia Grande","Jantar em restaurante japonês","Compras no supermercado","Observações"];
const ANSWERS = ['Quero','Não quero','Talvez'];
function doGet(){return receipt_(false,'Abra o checklist pelo site Entre Lagos.');}
function doPost(e){
  let lock;
  try {
    const p=e&&e.parameter||{}, props=PropertiesService.getScriptProperties();
    const spreadsheetId=props.getProperty('SPREADSHEET_ID'), code=props.getProperty('GROUP_CODE');
    if(!spreadsheetId||!code||code.length<16)return receipt_(false,'Integração ainda não configurada pelo organizador.');
    if(String(p.group_code||'')!==code)return receipt_(false,'Código do grupo incorreto. Volte ao checklist e tente novamente.');
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(p.submission_id||'')))return receipt_(false,'Identificador de envio inválido.');
    const name=String(p.participant||'').trim(), note=String(p.notes||'').trim();
    if(!name||name.length>80||note.length>500)return receipt_(false,'Confira o nome e as observações.');
    const answers=QUESTIONS.map(q=>String(p[q[0]]||''));
    if(answers.some(a=>!ANSWERS.includes(a)))return receipt_(false,'Responda todas as perguntas antes de enviar.');
    lock=LockService.getScriptLock();lock.waitLock(10000);
    const ss=SpreadsheetApp.openById(spreadsheetId);
    let sh=ss.getSheetByName('Respostas');
    if(!sh)sh=ss.insertSheet('Respostas');
    if(sh.getLastRow()===0){sh.appendRow(HEADERS);sh.setFrozenRows(1);}
    else if(JSON.stringify(sh.getRange(1,1,1,HEADERS.length).getValues()[0])!==JSON.stringify(HEADERS))return receipt_(false,'Estrutura da aba Respostas diferente da esperada. Avise o organizador.');
    const id=String(p.submission_id).toLowerCase();
    if(sh.getLastRow()>1&&sh.getRange(2,2,sh.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).findNext())return receipt_(true,'Este envio já foi registrado.');
    sh.appendRow([new Date(),id,safeCell_(name),...answers,safeCell_(note)]);SpreadsheetApp.flush();
    return receipt_(true,'Respostas registradas com sucesso!');
  } catch(err){console.error(String(err));return receipt_(false,'Não foi possível registrar as respostas. Volte ao checklist e tente novamente.');}
  finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
function safeCell_(value){return /^[\s]*[=+\-@]/.test(value)?"'"+value:value;}
function receipt_(ok,message){
  // All messages are fixed server-side text; no user-provided HTML is interpolated.
  return HtmlService.createHtmlOutput('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#e5d9bd;color:#263b3a;font:16px system-ui;padding:24px"><main style="max-width:440px;margin:35px auto;background:#fbf5e6;border:1px solid #d3c7ad;border-radius:18px;padding:28px"><p style="font-size:12px;letter-spacing:2px">ENTRE LAGOS</p><h1 style="font-size:25px">'+(ok?'✓ Envio confirmado':'Envio não concluído')+'</h1><p>'+message+'</p><p>Você pode fechar esta aba e retornar ao mapa.</p><a target="_top" href="https://pedro-manso.github.io/cabofrio/">Voltar ao Entre Lagos</a></main></body></html>').setTitle('Entre Lagos — Checklist').addMetaTag('viewport','width=device-width, initial-scale=1');
}

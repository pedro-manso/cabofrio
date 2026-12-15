'use strict';
const form=document.getElementById('checklist'), send=document.getElementById('send'), status=document.getElementById('status');
const endpoint=window.ENTRELAGOS_SHEETS_ENDPOINT||'';
const configured=/^https:\/\/script\.google\.com\/(?:macros\/s\/|a\/macros\/[A-Za-z0-9.-]+\/s\/)[A-Za-z0-9_-]+\/exec$/.test(endpoint);
if(configured){form.action=endpoint;send.disabled=false;status.textContent='As respostas serão registradas na planilha privada do organizador. A confirmação abrirá em outra aba.';}else{status.textContent='Checklist em prévia: integração com Google Sheets ainda não configurada. Nenhuma resposta será enviada.';}
form.addEventListener('submit',e=>{
  if(!configured){e.preventDefault();return;}
  if(!document.getElementById('submission_id').value)document.getElementById('submission_id').value=crypto.randomUUID();
  status.textContent='Confira a confirmação na aba do Google Apps Script. Não considere o envio salvo antes da confirmação.';
});
form.addEventListener('input',e=>{if(e.target.name!=='group_code')document.getElementById('submission_id').value='';});

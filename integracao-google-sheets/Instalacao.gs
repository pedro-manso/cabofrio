// Executar no editor do Apps Script. Não é necessário publicar este arquivo.
function ativarNotificacoes() {
  if (typeof instalarPush_ !== 'function') {
    throw new Error('Atualize o Código.gs do Entre Lagos para a versão 1.90 ou posterior.');
  }
  instalarPush_();
  const ativo = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'processarPush_');
  if (!ativo || !pushProps_().getProperty('PUSH_PUBLIC')) {
    throw new Error('Não foi possível confirmar o acionador e a chave pública.');
  }
  console.log('Web Push configurado. Chave pública e acionador confirmados.');
}

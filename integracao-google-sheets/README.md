# Entre Lagos — Google Sheets

## Configuração (uma vez)
1. Crie uma planilha privada em https://sheets.google.com/ com o nome Entre Lagos — Checklist.
2. Copie o ID que aparece entre /d/ e /edit na URL da planilha.
3. Na planilha, abra Extensões > Apps Script. Cole o conteúdo de Code.gs no editor, substituindo o código inicial.
4. Em Configurações do projeto > Propriedades do script, adicione SPREADSHEET_ID com o ID da planilha e GROUP_CODE com um código aleatório de pelo menos 16 caracteres. Compartilhe o código apenas com o grupo; não publique no GitHub.
5. Implantar > Nova implantação > Aplicativo da Web. Executar como: Eu. Quem tem acesso: Qualquer pessoa (se a política da sua conta permitir). Autorize o acesso à planilha e copie a URL de implantação terminada em /exec.
6. No arquivo checklist-config.js da raiz, substitua a string vazia pela URL /exec. Não adicione a senha nem o ID privado da planilha. Faça commit e publique.
7. Abra https://pedro-manso.github.io/cabofrio/checklist.html e envie uma resposta de teste. Confira a confirmação em outra aba e a linha registrada na aba Respostas (criada automaticamente). Apague apenas a linha de teste se desejar.

## Funcionamento
Uma linha por envio, com data/hora, ID, nome, seis respostas e observações. O código do grupo não é gravado; a planilha não precisa ser pública. A mesma tentativa de envio (ID) não é registrada duas vezes; novas respostas podem ser enviadas separadamente. Nome autodeclarado, sem autenticação individual. Não existe consulta pública das respostas nem edição de linhas anteriores. O código compartilhado reduz acesso casual, mas não substitui autenticação e não impede abuso por quem o conhecer. Revogue/rotacione o código ou desative a implantação ao encerrar a viagem.

## Alteração das perguntas
As seis perguntas iniciais estão em checklist.html e QUESTIONS em Code.gs. Mantenha os identificadores e a ordem iguais. Se alterar o esquema de perguntas depois de receber respostas, crie uma nova aba de respostas ou migre o cabeçalho deliberadamente antes de usar a nova versão.

## Status
A interface está disponível em prévia. A publicação e autorização do Apps Script são feitas pelo dono da planilha; sem URL configurada o botão fica desabilitado. O formulário usa POST nativo em uma nova aba e somente a página de confirmação do Apps Script comprova a gravação.

# Entre Lagos V1.20 — Lista de compras

Planilha privada existente: Compras (106 itens e 8 colunas de booleanos) e Envios compras (auditoria). Preserve as abas Respostas e Resultados do checklist anterior. A planilha permanece privada.

1. Abra a planilha Google Sheets e entre em Extensões > Apps Script. Substitua o conteúdo de Code.gs pelo arquivo deste diretório.
2. Configurações do projeto > Propriedades do script: SPREADSHEET_ID = ID da planilha; GROUP_CODE = código aleatório com pelo menos 16 caracteres. Compartilhe o código somente com os oito membros. Não publique esse código no GitHub.
3. Implantar > Nova implantação > Aplicativo da Web. Executar como Eu; acesso Qualquer pessoa, se permitido pela conta. Se já existir uma implantação, atualize para uma nova versão. Autorize.
4. Copie apenas a URL /exec para checklist-config.js na raiz do GitHub. A página usa uma ponte em iframe do Apps Script, com origem e nonce verificados; não usa CORS nem armazena o código no repositório ou na URL.
5. Teste no mapa com um membro: confirmar que a contribuição aparece na coluna correta e uma linha em Envios compras. Testar voto TRUE, FALSE, envio parcial, recarregar, e conferir contagem. Até a configuração, a interface funciona como prévia e não grava nada.

Identificação por nome e código compartilhado, não autenticação individual: quem conhece o código pode escolher qualquer membro. As respostas de cada pessoa são consultadas mediante seleção do nome e código. Votos não respondidos são vazios. Envios escrevem só a coluna do membro e preservam as respostas anteriores não alteradas; o histórico registra cada envio. A ordem no site é por votos Quero confirmados, dentro de cada categoria, com empate na ordem original. A interface não altera a ordem durante o rascunho. Não reordene nem renomeie os IDs/colunas da aba Compras; a leitura confere estrutura e identifica itens por ID. Use o código privado e desative a implantação após a viagem.

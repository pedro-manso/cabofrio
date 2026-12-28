# Arraial · Web Push

## Ativação pelo organizador

1. Faça uma cópia da versão atual. No projeto Entre Lagos do Google Apps Script, substitua o conteúdo de Código.gs pelo arquivo Code.gs desta pasta. As dependências já estão incorporadas.
2. Na primeira instalação, gere um segredo no terminal local com `openssl rand -hex 32`. Em Configurações do projeto → Propriedades do script, adicione `PUSH_SEED` com os 64 caracteres gerados. Preserve as demais propriedades. Mantenha o segredo fora do GitHub, do HTML e da planilha. Não o substitua em atualizações.
3. Crie um arquivo de script chamado `Instalacao` no editor e cole o conteúdo de [Instalacao.gs](./Instalacao.gs). Salve, selecione `ativarNotificacoes` e clique em Executar com a conta proprietária. Autorize o acesso solicitado. Confira a propriedade pública PUSH_PUBLIC e o acionador de minuto para processarPush_. O instalador pode ser executado novamente sem duplicar o acionador da conta.
4. Se o projeto já foi publicado com o Code.gs da versão 1.90, pule esta etapa. O arquivo Instalacao.gs serve apenas para o editor. Caso contrário, remova o arquivo Instalacao.gs após a execução. Em Implantar → Gerenciar implantações, edite a implantação existente, escolha Nova versão e implante mantendo a URL e as permissões atuais.
5. Reabra o site. No iPhone com iOS 16.4 ou mais recente, use Safari → Compartilhar → Adicionar à Tela de Início e abra o ícone. Selecione o perfil e use o sino sobre os objetivos. Autorize os avisos neste dispositivo. Se trocar de pessoa, volte a ativar para o novo perfil.

## Comportamento

- A fila é processada a cada minuto. Os horários são de São Paulo. Em 30/12/2026, às 08h e 18h30, o primeiro ciclo disponível em até uma hora avisa quem tenha itens confirmados em Eu levo. O horário de entrega depende do Google, do serviço push e do aparelho.
- Novos pagamentos registrados pelo pagador avisam o destinatário. Despesas novas avisam participantes com parcela positiva, exceto quem pagou. O valor é a parcela individual. Novas sugestões avisam os outros membros habilitados para o roteiro. Não há disparo retroativo, por edição ou por alterações diretas na planilha.
- O toque abre a área correspondente após a identificação. Teste com perfis de teste em uma cópia isolada, sem registrar dados fictícios na planilha real. Confira Execuções no Apps Script. Respostas 404 e 410 removem a inscrição expirada. Falhas transitórias têm novas tentativas.
- O perfil atual é escolhido por nome, sem autenticação individual. Os avisos financeiros podem aparecer na tela bloqueada. Use somente em grupo confiável. A permissão do navegador pode ser revogada nas configurações do aparelho. Os registros de dispositivo e a fila ficam nas propriedades privadas do script.
- Para interromper o envio, remova o acionador processarPush_ e a propriedade PUSH_PUBLIC. Para apagar os dados de entrega, remova as propriedades com prefixos device: e job:. Não apague as propriedades das outras integrações.

## Dependências

Code.gs contém um pacote para o runtime V8 com @noble/curves 1.9.7, @noble/hashes 1.8.0 e @noble/ciphers 1.3.0. As licenças acompanham o código. Não é necessário configurar Firebase.

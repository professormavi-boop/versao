# Estabilização após auditoria — 26/09/2026

## Padronização visual — 27/09/2026
- [x] Unificar campos e seletores, incluindo eixo temático, sem alterar logo ou navegação.
- [x] Conferir teclado, opções desabilitadas, rolagem e limites da tela.
- [ ] Validar sintaxe, regressões e assets HTTP; publicar conforme autorização vigente.

## Retomada autorizada — 27/09/2026

- [x] Conferir produção e HEAD remoto: 4701bdf.
- [x] Confirmar as sete funções implantadas contra o pacote aprovado, sem diferenças de conteúdo.
- [x] Confirmar RPC de salvamento e recuperação de reservas, restritas ao service_role.
- [x] Executar check, regressões e teste HTTP: aprovados.
- [ ] Publicar frontend compatível e conferir arquivos servidos.
- [ ] Homologar jornada autenticada, OCR e pagamentos; não chamar de versão final comercial antes disso.

A publicação retoma a autorização explícita do usuário após a entrega do pacote. As restrições da antiga Etapa 12 não descrevem esta autorização posterior.

- [x] Unificar nota e conteúdo oficial, sem misturar análise antiga.
- [x] Preservar campos essenciais no contrato da API e distinguir dados ausentes.
- [x] Impedir edição de propostas com leitura incompleta.
- [x] Preparar salvamento atômico de propostas e repetição idempotente.
- [x] Corrigir recuperação de falhas de rede e cancelamento de análise.
- [x] Reparar check e adicionar regressões executáveis.
- [x] Revisar pagamentos e limpeza sem excluir dependências não verificadas.
- [x] Registrar testes, limites e commits.

As mudanças de backend serão preparadas em pacote privado. Não publicar fontes de backend ou dados da auditoria no repositório público. Produção preservada durante implementação e testes.

## Limites

Código e testes concluídos localmente; implantação e validação integrada permanecem pendentes. Pagamentos com contestação são registrados para conciliação humana; não foi implementada política automática de débito de créditos consumidos.

## Simplificação temporária da correção

- [x] Oferecer apenas redação completa em novos fluxos de correção. A fila abre direto na confirmação de crédito. Ao Vivo abre no envio da redação.
- [x] Preservar as etapas de planejamento e edição na Escrita guiada, além da leitura de devolutivas parciais existentes.
- [x] Atualizar a simulação dos rascunhos manuscritos para retornar a proposta salva. Conferir a navegação do professor pelo item atual Turmas.
- [x] Validar com `npm run check` e `npm test` (52 testes). Serviços externos simulados; homologação com contas reais e publicação pendentes.

Base auditada: `521db5e`. Sem alterações de banco, autenticação, domínios ou configuração da Vercel. Para devolver o seletor e o atalho de etapa, reativar `partialCorrectionVisible` no módulo de etapas.

Na revisão do menu do professor, os nomes “Receber redações” e “Correções” merecem validação com professores para esclarecer onde começa cada fluxo.

## Retorno ao login após sair

- [x] Fechar o menu e a camada de fundo antes de mostrar o login.
- [x] Testar saída pelo menu aberto e uma nova entrada com a verificação de segurança.

## Aplicação da matriz à nota preliminar de C1

- [x] Usar a faixa validada e recalcular o total no resumo, na revisão da fila e na revisão do Ao Vivo.
- [x] Identificar análises sem a matriz e preservar a conferência quando faltarem evidências.
- [x] Testar matrizes divergentes da nota livre, edições docentes, casos legados e ausência de alteração nas notas já aprovadas.

O login foi reproduzido e verificado em Chromium a 390 px, com Auth simulado. A faixa auditável, o total e a nota inicial de revisão coincidem na fila e no Ao Vivo. O professor pode alterar a nota e os casos sem matriz ou com pendência são identificados. Check, HTTP e suíte completa passaram na cópia local alinhada às funções ativas do Supabase (v35/v27), com o fixture de schema atualizado no diretório de teste. Preview vinculado a https://teste.versaoprofessor.com/.

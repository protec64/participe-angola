# Tarefas

- [x] Retirar o envio ao proprietário: o destinatário pretendido é outro endereço.
- [ ] Enviar novas encomendas para jwelington614@gmail.com, com dados guardados e protecção contra duplicação: aguarda configuração e verificação de domínio próprio de envio.

- [x] Reformular checkout compacto, produto no início e três etapas.
- [x] Configurar Redmi 15C de teste a 0,00 MT e entregas a 394,39 / 563,91 MT.
- [x] Identificar encomendas de teste, excluir de vendas reais e bloquear conversões Meta.
- [x] Verificar criação concorrente, persistência, preços no servidor, acesso de visitantes e nova encomenda no mesmo dispositivo.
- [x] Testar checkout em 320, 360, 375, 390, 414 e 430 px; confirmação explícita no painel coberta por teste de interface.
- [ ] Verificar painel autenticado e pagamento manual real: aguarda sessão de administrador autorizada; conta temporária de teste recusada.
- [x] Alinhar preços dos cinco produtos do checkout com os valores convertidos da loja, sem alterar portes nem encomendas anteriores.
- [x] Activar os cinco produtos para venda, sem modo de teste nas novas encomendas e preservando as anteriores.
- [ ] Confirmar prazos de entrega de exemplo: aguarda confirmação do utilizador.
- [x] Ligar a Meta e seleccionar o Pixel MOÇAMBIQUE na conta REAL 1.
- [x] Activar API de Conversões no Pixel MOÇAMBIQUE; Meta confirmou um evento fictício com TEST39538. Testes de autorização, pagamento e valores passaram; checkout sem autorização bloqueia Lead e Contact.
- [x] Activar Pixel no navegador em todas as páginas públicas.
- [ ] Verificar Purchase real após confirmação manual: aguarda administrador e pagamento real; nenhum pagamento fictício foi confirmado.
- [x] Aplicar portes por produto no checkout e na validação do servidor: normal grátis / expressa 80,90 MT nos produtos 3–5.
- [x] Enviar InitiateCheckout à Meta pela API de Conversões, com autorização de publicidade; envio confirmado pela Meta.
- [x] Corrigir o navegador identificador que não chegava ao servidor, necessário para Lead, Contact e Purchase.

## Meta Pixel + API de Conversões (especificação de 23/12/2026)
- [x] Medição activa por omissão fora das regiões de consentimento prévio; aviso oculto; recusa e sinal de privacidade respeitados; dados de contacto só com aceitação explícita.
- [x] Base de dados, servidor e site: seis eventos com IDs partilhados, atribuição, fila e reenvio (de hora a hora e a cada visita).
- [x] Painel: «Rastreamento e Integrações», «Histórico de eventos Meta», «Confirmar pagamento» na lista, novas métricas.
- [x] Verificado com eventos de teste da Meta (TEST39538): PageView, ViewContent, InitiateCheckout, Lead, Contact e Purchase aceites; segunda confirmação recusada.
- [ ] Ver o painel com sessão de administrador (confirmação pelo botão, histórico, definições): aguarda início de sessão de jwelington614@gmail.com; a confirmação foi verificada directamente na base de dados.
- [ ] Simular indisponibilidade real da Meta: não é possível provocá-la; regras de reenvio cobertas por testes automáticos e a fila enviou um Purchase pendente.
- [ ] Publicar o site para o Pixel e os novos eventos ficarem activos para os visitantes.
- [ ] Remover a encomenda antiga «Verificação Técnica CAPI» no painel.

## Angola (remix de 23/12/2026)
- [x] Checkout nativo de Angola: telefone +244, 21 províncias, moeda Kz (AOA), textos, nomes e formas de pagamento locais.
- [x] Converter os valores de MT para Kz à cotação de hoje (1 MT = 14,545628 Kz) em produtos, portes e loja.
- [x] Repor produtos, portes e definições do checkout na base de dados do remix; encomenda de verificação AO10001 criada e removida.
- [ ] Escolher o Pixel da Meta para Angola: aguarda o utilizador (medição desligada até lá).
- [ ] Acesso ao painel: aguarda o primeiro início de sessão de jwelington614@gmail.com em /admin.
- [ ] Confirmar número de WhatsApp de atendimento e formas de pagamento de Angola: aguarda o utilizador.

## Pagamentos de Angola (24/12/2026)
- [x] Apresentar MULTICAIXA Express e IBAN com dados fornecidos e botões de cópia.
- [x] Guardar comprovativos privados por encomenda e disponibilizar ao administrador.
- [x] Verificar envio JPG/PNG/PDF, persistência e pagamento pendente sem Purchase; acesso público bloqueado.
- [x] Adaptar o recibo ao modelo enviado: opções lado a lado, dados compactos e fotografia/galeria/PDF.
- [ ] Consultar comprovativos no painel com uma sessão de administrador: aguarda uma sessão autorizada; não foi possível iniciar sessão nesta verificação.

## Painel como aplicativo com notificações (26/12/2026)
- [x] Painel instalável: manifesto, ícones, tela cheia e botão «Instalar aplicativo».
- [x] Aviso push aos administradores a cada comprovante guardado, sem duplicados, com ligação directa à encomenda.
- [x] Botões «Ativar notificações», «Testar notificação» e «Desativar»; sair do painel desliga os avisos no dispositivo.
- [x] Verificado no servidor: envio assinado e cifrado executado, um único aviso para envios repetidos, pagamento e Purchase inalterados.
- [ ] Instalar e receber um aviso real num Android: aguarda publicação e um telemóvel com sessão de administrador.

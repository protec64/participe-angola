/** Only persisted order fields are used; never include guest access tokens. */
export interface OrderEmailData {
  id: string;
  order_number: string;
  created_at: string;
  customer_name: string;
  phone: string;
  email: string | null;
  province: string;
  city: string;
  neighbourhood: string;
  street: string;
  house_number: string;
  reference_point: string;
  notes: string;
  product_name: string;
  quantity: number;
  unit_price_cents: number;
  shipping_name: string;
  shipping_cents: number;
  total_cents: number;
  is_test: boolean;
}

function money(cents: number): string {
  const [whole, fraction] = (cents / 100).toFixed(2).split('.');
  return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${fraction} MT`;
}

export function orderNotificationKey(orderId: string): string {
  return `new-order-${orderId}`;
}

export function buildOrderEmail(order: OrderEmailData) {
  const created = new Intl.DateTimeFormat('pt-MZ', {
    timeZone: 'Africa/Maputo', dateStyle: 'short', timeStyle: 'short',
  }).format(new Date(order.created_at));
  return {
    subject: 'Nova encomenda registada — Xiaomi',
    ...(order.email ? { replyTo: order.email } : {}),
    text: [
      `Encomenda: ${order.order_number}`,
      `Data: ${created} (hora de Moçambique)`,
      'Estado: Aguardando pagamento',
      ...(order.is_test ? ['ENCOMENDA DE TESTE — não contabilizada como venda real.'] : []),
      '', 'CLIENTE',
      `Nome: ${order.customer_name}`,
      `Telefone: +${order.phone}`,
      `E-mail: ${order.email || 'Não indicado'}`,
      '', 'MORADA DE ENTREGA',
      `Província: ${order.province}`,
      `Cidade: ${order.city}`,
      `Bairro: ${order.neighbourhood}`,
      `Rua: ${order.street || 'Não indicada'}`,
      `Número da casa: ${order.house_number || 'Não indicado'}`,
      `Ponto de referência: ${order.reference_point}`,
      `Observações: ${order.notes || 'Nenhuma'}`,
      '', 'PEDIDO',
      `Produto: ${order.product_name}`,
      `Quantidade: ${order.quantity}`,
      `Preço unitário: ${money(order.unit_price_cents)}`,
      `Subtotal: ${money(order.unit_price_cents * order.quantity)}`,
      `Entrega: ${order.shipping_name}`,
      `Portes: ${order.shipping_cents === 0 ? 'Frete grátis' : money(order.shipping_cents)}`,
      `Total: ${money(order.total_cents)}`,
      '', 'O pagamento ainda não foi confirmado. Confirme-o manualmente no painel após verificar o recebimento.',
      'Painel de encomendas: https://participe-smart.lovable.app/admin',
    ].join('\n'),
  };
}
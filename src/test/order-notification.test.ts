import { describe, expect, it } from 'vitest';
import { buildOrderEmail, orderNotificationKey, type OrderEmailData } from '../../supabase/functions/manual-checkout/order-email';

const order: OrderEmailData = {
  id: 'order-1', order_number: 'AO10001', created_at: '2026-12-23T04:50:00Z',
  customer_name: 'Verificação de e-mail', phone: '244923456789', email: 'cliente@example.com',
  province: 'Benguela', city: 'Lobito', neighbourhood: 'Restinga', street: 'Rua de teste',
  house_number: '1', reference_point: 'Referência de teste', notes: 'Sem entrega real',
  product_name: 'POCO X7 Pro', quantity: 1, unit_price_cents: 1591088,
  shipping_name: 'Entrega Expressa', shipping_cents: 117674, total_cents: 1708762, is_test: false,
};

describe('notificações de novas encomendas', () => {
  it('inclui os dados guardados, portes e total real em Kz, sem confirmar pagamento', () => {
    const email = buildOrderEmail(order);
    for (const text of [order.order_number, order.customer_name, '+244923456789',
      order.email!, order.province, order.city, order.neighbourhood, order.street,
      order.reference_point, order.notes, order.product_name, 'Quantidade: 1',
      'Preço unitário: 15.910,88 Kz', 'Portes: 1.176,74 Kz', 'Total: 17.087,62 Kz',
      'Estado: Aguardando pagamento', '05:50']) {
      expect(email.text).toContain(text);
    }
    expect(email.replyTo).toBe(order.email);
    expect(email.subject).not.toContain(order.customer_name);
  });

  it('usa a mesma chave para repetições e chaves distintas para novas encomendas', () => {
    expect(orderNotificationKey('order-1')).toBe('new-order-order-1');
    expect(orderNotificationKey('order-2')).not.toBe(orderNotificationKey('order-1'));
  });

  it('mostra frete grátis sem inventar contacto quando não há e-mail', () => {
    const email = buildOrderEmail({ ...order, email: '', shipping_cents: 0, total_cents: 1591088 });
    expect(email.text).toContain('Portes: Frete grátis');
    expect(email.text).toContain('Total: 15.910,88 Kz');
    expect(email).not.toHaveProperty('replyTo');
  });

  it('identifica encomendas de teste sem as apresentar como vendas reais', () => {
    expect(buildOrderEmail({ ...order, is_test: true }).text).toContain('ENCOMENDA DE TESTE');
    expect(buildOrderEmail(order).text).not.toContain('ENCOMENDA DE TESTE');
  });
});
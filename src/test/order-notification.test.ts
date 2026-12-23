import { describe, expect, it } from 'vitest';
import { buildOrderEmail, orderNotificationKey, type OrderEmailData } from '../../supabase/functions/manual-checkout/order-email';

const order: OrderEmailData = {
  id: 'order-1', order_number: 'MZ10001', created_at: '2026-12-23T04:50:00Z',
  customer_name: 'Verificação de e-mail', phone: '258841234567', email: 'cliente@example.com',
  province: 'Sofala', city: 'Beira', neighbourhood: 'Macuti', street: 'Rua de teste',
  house_number: '1', reference_point: 'Referência de teste', notes: 'Sem entrega real',
  product_name: 'POCO X7 Pro', quantity: 1, unit_price_cents: 109386,
  shipping_name: 'Entrega Expressa', shipping_cents: 8090, total_cents: 117476, is_test: false,
};

describe('notificações de novas encomendas', () => {
  it('inclui os dados guardados, portes e total real em MT, sem confirmar pagamento', () => {
    const email = buildOrderEmail(order);
    for (const text of [order.order_number, order.customer_name, '+258841234567',
      order.email!, order.province, order.city, order.neighbourhood, order.street,
      order.reference_point, order.notes, order.product_name, 'Quantidade: 1',
      'Preço unitário: 1.093,86 MT', 'Portes: 80,90 MT', 'Total: 1.174,76 MT',
      'Estado: Aguardando pagamento', '06:50']) {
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
    const email = buildOrderEmail({ ...order, email: '', shipping_cents: 0, total_cents: 109386 });
    expect(email.text).toContain('Portes: Frete grátis');
    expect(email.text).toContain('Total: 1.093,86 MT');
    expect(email).not.toHaveProperty('replyTo');
  });

  it('identifica encomendas de teste sem as apresentar como vendas reais', () => {
    expect(buildOrderEmail({ ...order, is_test: true }).text).toContain('ENCOMENDA DE TESTE');
    expect(buildOrderEmail(order).text).not.toContain('ENCOMENDA DE TESTE');
  });
});
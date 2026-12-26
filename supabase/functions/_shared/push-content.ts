/** Pure rules for administrator push notifications; kept free of network code so they can be tested. */
export interface PushPayload { title: string; body: string; url: string; tag: string }

/** Kwanza amount from integer cents, e.g. 573665 -> "5.736,65 Kz". */
export function kwanza(cents: number): string {
  const [whole, fraction] = (cents / 100).toFixed(2).split('.');
  return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${fraction} Kz`;
}

/** The notice sent when a payment proof is saved. It only announces: the payment stays unconfirmed. */
export function proofNotification(proofId: string, order: { id: string; total_cents: number }): PushPayload {
  return {
    title: '💰 Novo comprovante recebido!',
    body: `Valor: ${kwanza(order.total_cents)}\nStatus: Aguardando confirmação\n\nToque para verificar o comprovante.`,
    url: `/admin?tab=orders&order=${order.id}`,
    // One tag per proof: a repeated delivery replaces the same notification instead of stacking.
    tag: `proof-${proofId}`,
  };
}

export function testNotification(): PushPayload {
  return { title: '🔔 Notificações ativas', body: 'Este dispositivo vai avisar quando chegar um novo comprovante.', url: '/admin?tab=orders', tag: 'push-test' };
}

/** The server only ever posts to the browsers' own push services, never to an arbitrary address. */
export function allowedPushEndpoint(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com|push\.apple\.com)$/.test(url.hostname);
  } catch { return false; }
}

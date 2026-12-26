import { allowedPushEndpoint, kwanza, proofNotification } from './push-content.ts';
function equal(a: unknown, b: unknown) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); }
Deno.test('aviso de comprovante: valor em Kz, a aguardar confirmação e ligação directa à encomenda', () => {
  const n = proofNotification('p1', { id: 'o1', total_cents: 573665 });
  equal(n.title, '💰 Novo comprovante recebido!');
  equal(n.body.includes('Valor: 5.736,65 Kz'), true);
  equal(n.body.includes('Status: Aguardando confirmação'), true);
  equal(n.url, '/admin?tab=orders&order=o1');
  equal(kwanza(0), '0,00 Kz');
});
Deno.test('o mesmo comprovante usa sempre a mesma etiqueta, para não duplicar no dispositivo', () => {
  equal(proofNotification('p1', { id: 'o1', total_cents: 1 }).tag, proofNotification('p1', { id: 'o1', total_cents: 1 }).tag);
  equal(proofNotification('p1', { id: 'o1', total_cents: 1 }).tag === proofNotification('p2', { id: 'o1', total_cents: 1 }).tag, false);
});
Deno.test('só serviços de push dos navegadores são aceites como destino', () => {
  equal(allowedPushEndpoint('https://fcm.googleapis.com/fcm/send/abc'), true);
  equal(allowedPushEndpoint('https://updates.push.services.mozilla.com/wpush/v2/abc'), true);
  equal(allowedPushEndpoint('http://fcm.googleapis.com/fcm/send/abc'), false);
  equal(allowedPushEndpoint('https://evil.example/fcm.googleapis.com'), false);
  equal(allowedPushEndpoint('https://fcm.googleapis.com.evil.example/x'), false);
});

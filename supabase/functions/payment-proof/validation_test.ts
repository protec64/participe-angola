import { acceptsProof, MAX_PROOF_BYTES, proofType } from './validation.ts';
function equal(a: unknown, b: unknown) { if (JSON.stringify(a)!==JSON.stringify(b)) throw new Error(`Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); }
Deno.test('aceita assinaturas JPG, PNG e PDF; recusa HTML disfarçado', () => {
  equal(proofType(new Uint8Array([255,216,255]))?.mime, 'image/jpeg');
  equal(proofType(new Uint8Array([137,80,78,71,13,10,26,10]))?.mime,'image/png');
  equal(proofType(new TextEncoder().encode('%PDF-1.4'))?.mime,'application/pdf');
  equal(proofType(new TextEncoder().encode('<html>fake.pdf</html>')),null);
  equal(MAX_PROOF_BYTES,5242880);
});
Deno.test('apenas encomendas de Angola pendentes aceitam comprovativos; nunca confirmação automática', () => {
  const o={currency:'AOA',status:'awaiting_payment',paid_at:null,deleted_at:null};
  equal(acceptsProof(o),true); equal(acceptsProof({...o,status:'in_service'}),true);
  equal(acceptsProof({...o,currency:'MZN'}),false); equal(acceptsProof({...o,status:'cancelled'}),false);
  equal(acceptsProof({...o,paid_at:'2026-12-24'}),false); equal(acceptsProof({...o,deleted_at:'2026-12-24'}),false);
});

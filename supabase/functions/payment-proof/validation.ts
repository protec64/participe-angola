export const MAX_PROOF_BYTES = 5 * 1024 * 1024;
export function proofType(bytes: Uint8Array): { mime: string; extension: string } | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { mime: 'image/jpeg', extension: 'jpg' };
  if (bytes.length >= 8 && [137,80,78,71,13,10,26,10].every((n, i) => bytes[i] === n)) return { mime: 'image/png', extension: 'png' };
  if (bytes.length >= 5 && new TextDecoder().decode(bytes.slice(0, 5)) === '%PDF-') return { mime: 'application/pdf', extension: 'pdf' };
  return null;
}
export function acceptsProof(order: { currency: string; status: string; paid_at: string | null; deleted_at: string | null }): boolean {
  return order.currency === 'AOA' && !order.paid_at && !order.deleted_at && ['awaiting_payment', 'in_service'].includes(order.status);
}

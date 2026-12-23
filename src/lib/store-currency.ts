// Fixed quotations: refresh explicitly, never change an order's agreed price.
// The catalogue is kept in BRL; it is converted to MZN and then to AOA with the same
// two steps used for the checkout prices, so the shop and the checkout always agree.
export const storeExchange = {
  brlToMzn: 11.173272,
  mznToAoa: 14.545628,
  date: '23/12/2026',
  source: 'https://open.er-api.com/v6/latest/MZN',
} as const;

export function storePriceCents(brl: number): number {
  if (!Number.isFinite(brl) || brl < 0) throw new RangeError('Preço inválido');
  const mznCents = Math.round(brl * storeExchange.brlToMzn * 100);
  return Math.round(mznCents * storeExchange.mznToAoa);
}

export function formatStorePrice(brl: number): string {
  return `${(storePriceCents(brl) / 100).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} Kz`;
}

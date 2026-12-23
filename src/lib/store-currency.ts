// Fixed quotation: refresh explicitly, never change an order's agreed price.
export const storeExchange = {
  brlToMzn: 11.173272,
  date: '23/12/2026',
  source: 'https://exa.ai/library/markets/forex/c7tzyzsc9k3?quote=MZN&rate=k5mrk0kkjw7fv9860y3pd1nv4&cross=ln5f4cqvvwtyn24stmd4w5l10',
} as const;

export function storePriceCents(brl: number): number {
  if (!Number.isFinite(brl) || brl < 0) throw new RangeError('Preço inválido');
  return Math.round(brl * storeExchange.brlToMzn * 100);
}

export function formatStorePrice(brl: number): string {
  return `${(storePriceCents(brl) / 100).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} MT`;
}
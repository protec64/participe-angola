import { describe, expect, it } from 'vitest';
import { formatStorePrice, storePriceCents } from './store-currency';

describe('conversão BRL para Kz na loja', () => {
  it('converte os valores pela cotação de 23/12/2026, arredondando a centavos', () => {
    expect(storePriceCents(97.90)).toBe(1591088);
    expect(storePriceCents(126.90)).toBe(2062410);
    expect(storePriceCents(180)).toBe(2925402);
    expect(storePriceCents(927)).toBe(15065809);
  });
  it('preserva zero sem o transformar num preço pago', () => {
    expect(storePriceCents(0)).toBe(0);
    expect(formatStorePrice(0)).toBe('0,00 Kz');
  });
  it('recusa valores inválidos', () => {
    expect(() => storePriceCents(-1)).toThrow(RangeError);
    expect(() => storePriceCents(NaN)).toThrow(RangeError);
  });
});
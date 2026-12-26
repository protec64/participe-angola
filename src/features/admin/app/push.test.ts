import { describe, it, expect } from 'vitest';
import { keyBytes } from './push';
describe('chave pública das notificações', () => {
  it('converte a chave em base64 seguro para URL nos bytes que o navegador exige', () => {
    expect(Array.from(keyBytes('BP-_'))).toEqual([4, 255, 191]);
    expect(keyBytes('A'.repeat(87)).length).toBe(65);
  });
});

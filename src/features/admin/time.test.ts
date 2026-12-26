import { describe, it, expect } from 'vitest';
import { adminToday, adminWhen, adminPeriod } from './time';

describe('painel no horário de Brasília', () => {
  const now = new Date('2026-12-26T02:29:00Z');
  it('mostra 25/12 às 23:29 quando em UTC já é dia 26', () => {
    expect(adminToday(now)).toBe('2026-12-25');
    expect(adminWhen(now.toISOString())).toContain('25/12/2026');
    expect(adminWhen(now.toISOString())).toContain('23:29:00');
  });
  it.each([
    ['today', '2026-12-25T03:00:00.000Z', '2026-12-26T03:00:00.000Z'],
    ['yesterday', '2026-12-24T03:00:00.000Z', '2026-12-25T03:00:00.000Z'],
    ['7', '2026-12-19T03:00:00.000Z', '2026-12-26T03:00:00.000Z'],
    ['30', '2026-11-26T03:00:00.000Z', '2026-12-26T03:00:00.000Z'],
  ])('filtra %s pela meia-noite de Brasília', (period, from, to) => {
    expect(adminPeriod(period, '', '', now)).toEqual({ from, to });
  });
  it('inclui o último dia do intervalo personalizado em Brasília', () => {
    expect(adminPeriod('custom', '2026-12-24', '2026-12-25', now)).toEqual({
      from: '2026-12-24T03:00:00.000Z', to: '2026-12-26T03:00:00.000Z',
    });
  });
  it('muda o dia exactamente à meia-noite de Brasília', () => {
    expect(adminToday(new Date('2026-12-26T02:59:59Z'))).toBe('2026-12-25');
    expect(adminToday(new Date('2026-12-26T03:00:00Z'))).toBe('2026-12-26');
  });
});

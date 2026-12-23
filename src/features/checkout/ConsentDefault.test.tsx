import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { canTrack, readChoice, saveChoices } from '@/lib/consent';

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

beforeEach(() => {
  localStorage.clear();
  Object.assign(window, { consentAskEverywhere: false });
  // jsdom has no AbortSignal.timeout, which the region lookup uses.
  if (!AbortSignal.timeout) Object.assign(AbortSignal, { timeout: () => new AbortController().signal });
  // A visitor in Mozambique: outside the regions that require prior consent.
  vi.stubGlobal('fetch', vi.fn(async () => new Response(`h=${location.hostname}\nloc=MZ\n`, { status: 200 })));
});

describe('medição por omissão fora das regiões de consentimento prévio', () => {
  it('permite a medição sem uma resposta guardada', async () => {
    expect(readChoice('advertising')).toBeNull();
    expect(await canTrack('advertising')).toBe(true);
  });

  it('uma recusa guardada continua a bloquear a medição', async () => {
    saveChoices({ advertising: 'denied' });
    expect(readChoice('advertising')).toBe('denied');
    expect(await canTrack('advertising')).toBe(false);
  });
});

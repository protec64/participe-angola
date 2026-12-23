import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { canTrack, readChoice } from '@/lib/consent';
import { ConsentPanel } from './ConsentPanel';

afterEach(cleanup);
beforeEach(() => {
  localStorage.clear();
  Object.assign(window, { consentAskEverywhere: false });
  // jsdom has no AbortSignal.timeout, which the region lookup uses.
  if (!AbortSignal.timeout) Object.assign(AbortSignal, { timeout: () => new AbortController().signal });
  // A visitor in Mozambique: outside the regions that require prior consent.
  vi.stubGlobal('fetch', vi.fn(async () => new Response(`h=${location.hostname}\nloc=MZ\n`, { status: 200 })));
});

describe('medição por omissão fora das regiões de consentimento prévio', () => {
  it('permite a medição sem resposta, mas guardar sem tocar no interruptor não é aceitação explícita', async () => {
    expect(await canTrack('advertising')).toBe(true);
    render(<MemoryRouter initialEntries={['/loja']}><ConsentPanel /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Definições de cookies' }));
    const ads = await screen.findByRole('switch', { name: /Publicidade/ });
    await waitFor(() => expect(ads).toBeChecked());
    fireEvent.click(screen.getByRole('button', { name: 'Guardar preferências' }));
    expect(readChoice('advertising')).toBeNull();
  });

  it('desligar o interruptor guarda a recusa e bloqueia a medição', async () => {
    render(<MemoryRouter initialEntries={['/loja']}><ConsentPanel /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Definições de cookies' }));
    const ads = await screen.findByRole('switch', { name: /Publicidade/ });
    await waitFor(() => expect(ads).toBeChecked());
    fireEvent.click(ads);
    fireEvent.click(screen.getByRole('button', { name: 'Guardar preferências' }));
    expect(readChoice('advertising')).toBe('denied');
    expect(await canTrack('advertising')).toBe(false);
  });
});

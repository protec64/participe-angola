import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { canTrack, readChoice } from '@/lib/consent';
import { ConsentPanel } from './ConsentPanel';

afterEach(cleanup);

describe('preferências de privacidade sem aviso automático', () => {
 it('não concede autorização ao ocultar o aviso', async () => {
  localStorage.clear();
  Object.assign(window, { consentAskEverywhere: true });
  render(<MemoryRouter initialEntries={['/admin']}><ConsentPanel /></MemoryRouter>);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(readChoice('advertising')).toBeNull();
  expect(await canTrack('advertising')).toBe(false);
  expect(await canTrack('analytics')).toBe(false);
  expect(screen.getByRole('button', { name: 'Definições de cookies' })).toBeInTheDocument();
 });
});
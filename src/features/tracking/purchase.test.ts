import { describe, it, expect, vi } from 'vitest';
vi.mock('@/integrations/supabase/client', () => ({supabase:{}}));
import { confirmedPurchase } from './tracker';
describe('Purchase apenas depois da confirmação efectiva', () => {
  it('não autoriza Purchase para encomenda pendente com comprovativo', () => { expect(confirmedPurchase({paid_at:null,status:'awaiting_payment',is_test:false})).toBe(false); });
  it('autoriza Purchase para pagamento confirmado, nunca para testes ou cancelamentos', () => {
    expect(confirmedPurchase({paid_at:'2026-12-24T00:00:00Z',status:'paid',is_test:false})).toBe(true);
    expect(confirmedPurchase({paid_at:'2026-12-24T00:00:00Z',status:'paid',is_test:true})).toBe(false);
    expect(confirmedPurchase({paid_at:'2026-12-24T00:00:00Z',status:'cancelled',is_test:false})).toBe(false);
  });
});

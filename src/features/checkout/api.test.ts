import { describe,it,expect,vi } from 'vitest';
vi.mock('@/integrations/supabase/client',()=>({supabase:{}}));
import { capability,newCapability } from './api';
describe('idempotência por encomenda',()=>{it('reutiliza a mesma chave em tentativas e permite nova encomenda voluntária',()=>{localStorage.clear();const first=capability('1');expect(capability('1')).toBe(first);const second=newCapability('1');expect(second).not.toBe(first);expect(capability('1')).toBe(second);});});

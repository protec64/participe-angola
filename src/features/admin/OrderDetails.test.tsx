import { describe,it,expect,vi } from 'vitest';
import { render,screen,fireEvent,waitFor } from '@testing-library/react';
import { QueryClient,QueryClientProvider } from '@tanstack/react-query';
import { OrderDetails } from './OrderDetails';
import type { Order } from '@/features/checkout/types';
const invoke=vi.hoisted(()=>vi.fn(async()=>({meta:null})));
vi.mock('./PaymentProofs',()=>({PaymentProofs:()=>null}));
vi.mock('@/features/checkout/api',()=>({invoke}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{from:()=>({select:()=>({eq:()=>({order:async()=>({data:[],error:null}),then:(resolve:(v:unknown)=>void)=>resolve({data:[],error:null})})})})}}));
describe('confirmação manual explícita',()=>{
 // Rule: Purchase exists only after the administrator explicitly confirms the receipt.
 it('não altera pagamento ao abrir confirmação ou voltar; só envia após confirmar recebimento',async()=>{
  invoke.mockClear();const order={id:'11111111-1111-4111-8111-111111111111',order_number:'AOTEST',status:'awaiting_payment',customer_name:'Cliente Teste',phone:'244923456789',product_name:'Telemóvel Teste',quantity:1,unit_price_cents:0,shipping_cents:39439,total_cents:39439,paid_at:null,utm:{},is_test:true} as Order;
  render(<QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}><OrderDetails order={order} onClose={()=>{}}/></QueryClientProvider>);
  fireEvent.click(screen.getByRole('button',{name:'CONFIRMAR PAGAMENTO'}));expect(screen.getByText('Confirma que recebeu o pagamento desta encomenda?')).toBeInTheDocument();expect(invoke).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button',{name:'CANCELAR'}));expect(invoke).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button',{name:'CONFIRMAR PAGAMENTO'}));fireEvent.click(screen.getByRole('button',{name:'CONFIRMAR RECEBIMENTO'}));
  await waitFor(()=>expect(invoke).toHaveBeenCalledTimes(1));expect(invoke).toHaveBeenCalledWith('manual-admin',{action:'confirm_payment',order_id:order.id,expected_total:39439,method:undefined,reference:undefined});
 });
});

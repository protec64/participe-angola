import type { Database } from '@/integrations/supabase/types';
export type CatalogueProduct=Database['public']['Tables']['checkout_products']['Row'];
export type Shipping=Database['public']['Tables']['shipping_methods']['Row'];
export type Settings=Database['public']['Tables']['checkout_settings']['Row'];
export type Order=Database['public']['Tables']['orders']['Row'];
export interface Receipt {paid_at?:string|null;id:string;order_number:string;product_id:string;product_name:string;product_image:string;quantity:number;unit_price_cents:number;shipping_cents:number;total_cents:number;shipping_name:string;status:string;is_test:boolean}
export interface ReceiptResponse {proof_received?:boolean;order:Receipt|null;whatsapp_url?:string|null;event_id?:string;events?:Record<string,string>}
export const provinces=['Bengo','Benguela','Bié','Cabinda','Cuando','Cubango','Cuanza Norte','Cuanza Sul','Cunene','Huambo','Huíla','Icolo e Bengo','Luanda','Lunda Norte','Lunda Sul','Malanje','Moxico','Moxico Leste','Namibe','Uíge','Zaire'] as const;
export const statusLabels:Record<string,string>={awaiting_payment:'Aguardando pagamento',in_service:'Em atendimento',paid:'Pagamento confirmado',preparing:'Em preparação',shipped:'Enviado',delivered:'Entregue',cancelled:'Cancelado'};
export function money(cents:number){const [whole,fraction]=(cents/100).toFixed(2).split('.');return whole.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+fraction+' Kz';}
export function totalCents(unit:number,quantity:number,shipping:number){return unit*quantity+shipping;}
export function validPrice(price:unknown):price is number{return typeof price==='number'&&Number.isSafeInteger(price)&&price>=0;}

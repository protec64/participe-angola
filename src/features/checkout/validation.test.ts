import { describe,it,expect } from 'vitest';
import { customerSchema,addressSchema,formSchema,shippingAvailable } from './validation';
import { money,totalCents,validPrice } from './types';
import { storePriceCents } from '@/lib/store-currency';
describe('checkout angolano',()=>{
 it('aceita telefone local válido, não CPF nem número brasileiro',()=>{const c={customer_name:'Cliente Teste',phone:'923456789',email:''};expect(customerSchema.safeParse(c).success).toBe(true);expect(customerSchema.safeParse({...c,phone:'5582981803668'}).success).toBe(false);expect(customerSchema.safeParse({...c,phone:'841234567'}).success).toBe(false);});
 it('permite morada sem rua e número, mas exige referência e província válida',()=>{const a={province:'Benguela',city:'Lobito',neighbourhood:'Restinga',street:'',house_number:'',reference_point:'Junto ao mercado',notes:''};expect(addressSchema.safeParse(a).success).toBe(true);expect(addressSchema.safeParse({...a,reference_point:''}).success).toBe(false);expect(addressSchema.safeParse({...a,province:'São Paulo'}).success).toBe(false);});
 it('restringe entregas por província e activação',()=>{const m={active:true,nationwide:false,provinces:['Benguela']};expect(shippingAvailable(m,'Benguela')).toBe(true);expect(shippingAvailable(m,'Huambo')).toBe(false);expect(shippingAvailable({...m,nationwide:true},'Huambo')).toBe(true);expect(shippingAvailable({...m,active:false,nationwide:true},'Huambo')).toBe(false);});
 it('requer quantidade válida e recusa envios automáticos',()=>{const d={customer_name:'Cliente Teste',phone:'923456789',email:'',province:'Benguela',city:'Lobito',neighbourhood:'Restinga',street:'',house_number:'',reference_point:'Junto ao mercado',notes:'',shipping_id:'00000000-0000-4000-8000-000000000001',quantity:1,website:''};expect(formSchema.safeParse(d).success).toBe(true);expect(formSchema.safeParse({...d,quantity:0}).success).toBe(false);expect(formSchema.safeParse({...d,website:'spam'}).success).toBe(false);});
 it('formata valor real em kwanzas',()=>{expect(money(150000)).toBe('1.500,00 Kz');});
});
describe('valores e novas encomendas',()=>{
 it('produtos 3–5 têm normal grátis e expressa de 1.176,74 Kz, sem mudar os portes dos produtos 1–2',()=>{
  const base={active:true,nationwide:true,provinces:[]};
  const original={...base,product_legacy_ids:[1,2]};
  const promotional={...base,product_legacy_ids:[3,4,5]};
  for(const id of [3,4,5]){
   expect(shippingAvailable(promotional,'Benguela',id)).toBe(true);
   expect(shippingAvailable(original,'Benguela',id)).toBe(false);
  }
  for(const id of [1,2]){
   expect(shippingAvailable(original,'Benguela',id)).toBe(true);
   expect(shippingAvailable(promotional,'Benguela',id)).toBe(false);
  }
  expect(money(totalCents(1591088,1,0))).toBe('15.910,88 Kz');
  expect(money(totalCents(1591088,1,117674))).toBe('17.087,62 Kz');
 });
 it('soma os portes em AOA ao produto convertido, sem reconverter a entrega',()=>{
  const unit=storePriceCents(97.90);
  expect(money(unit)).toBe('15.910,88 Kz');
  expect(money(totalCents(unit,1,573665))).toBe('21.647,53 Kz');
  expect(money(totalCents(unit,1,820243))).toBe('24.113,31 Kz');
 });
 it('zero e preço positivo são válidos; nulo, negativo e inválido não são',()=>{expect(validPrice(0)).toBe(true);expect(validPrice(150000)).toBe(true);expect(validPrice(null)).toBe(false);expect(validPrice(-1)).toBe(false);expect(validPrice(NaN)).toBe(false);});
 it('aceita preço zero e calcula apenas entrega normal ou expressa',()=>{expect(money(0)).toBe('0,00 Kz');expect(money(totalCents(0,1,573665))).toBe('5.736,65 Kz');expect(money(totalCents(0,1,820243))).toBe('8.202,43 Kz');expect(money(totalCents(150000,2,573665))).toBe('8.736,65 Kz');});
});

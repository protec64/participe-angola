import { describe,it,expect } from 'vitest';
import { customerSchema,addressSchema,formSchema,shippingAvailable } from './validation';
import { money } from './types';
describe('checkout moçambicano',()=>{
 it('aceita telefone local válido, não CPF nem número brasileiro',()=>{const c={customer_name:'Cliente Teste',phone:'841234567',email:''};expect(customerSchema.safeParse(c).success).toBe(true);expect(customerSchema.safeParse({...c,phone:'5582981803668'}).success).toBe(false);});
 it('permite morada sem rua e número, mas exige referência e província válida',()=>{const a={province:'Sofala',city:'Beira',neighbourhood:'Macuti',street:'',house_number:'',reference_point:'Junto ao mercado',notes:''};expect(addressSchema.safeParse(a).success).toBe(true);expect(addressSchema.safeParse({...a,reference_point:''}).success).toBe(false);expect(addressSchema.safeParse({...a,province:'São Paulo'}).success).toBe(false);});
 it('restringe entregas por província e activação',()=>{const m={active:true,nationwide:false,provinces:['Sofala']};expect(shippingAvailable(m,'Sofala')).toBe(true);expect(shippingAvailable(m,'Gaza')).toBe(false);expect(shippingAvailable({...m,nationwide:true},'Gaza')).toBe(true);expect(shippingAvailable({...m,active:false,nationwide:true},'Gaza')).toBe(false);});
 it('requer autorização do tratamento e quantidade válida',()=>{const d={customer_name:'Cliente Teste',phone:'841234567',email:'',province:'Sofala',city:'Beira',neighbourhood:'Macuti',street:'',house_number:'',reference_point:'Junto ao mercado',notes:'',shipping_id:'00000000-0000-4000-8000-000000000001',quantity:1,privacy:true,website:''};expect(formSchema.safeParse(d).success).toBe(true);expect(formSchema.safeParse({...d,privacy:false}).success).toBe(false);expect(formSchema.safeParse({...d,quantity:0}).success).toBe(false);expect(formSchema.safeParse({...d,website:'spam'}).success).toBe(false);});
 it('formata valor real em meticais',()=>{expect(money(150000)).toBe('1.500,00 MT');});
});

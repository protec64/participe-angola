import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
export async function invoke<T>(name:string,body:unknown):Promise<T>{
 const {data,error}=await supabase.functions.invoke(name,{body});
 if(error){let message=error.message;if(error instanceof FunctionsHttpError){const payload=await error.context.json().catch(()=>null);message=payload?.error??message;}throw new Error(message);}
 if(data?.error)throw new Error(data.error);return data as T;
}
// Only opaque capabilities live on the device; order/customer data always lives in Cloud.
export function capability(productId:string){const key=`mz-order-capability:${productId}`;try{let value=localStorage.getItem(key);if(!value){value=crypto.randomUUID();localStorage.setItem(key,value);}return value;}catch{throw new Error('Permita o armazenamento essencial para recuperar a encomenda sem duplicação.');}}
export function visitor(){try{let value=localStorage.getItem('mz-visitor');if(!value){value=crypto.randomUUID();localStorage.setItem('mz-visitor',value);}return value;}catch{return crypto.randomUUID();}}

export function newCapability(productId:string){const value=crypto.randomUUID();localStorage.setItem(`mz-order-capability:${productId}`,value);return value;}

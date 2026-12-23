import { z } from 'npm:zod@3';
import { adminClient, corsHeaders, response, hash, provinces, receipt, sendMeta, sendMetaVisit } from '../_shared/manual.ts';
const short=z.string().trim().max(100);
const base=z.object({capability:z.string().uuid()});
const consent=base.extend({action:z.literal('consent'),advertising:z.boolean(),analytics:z.boolean(),gpc:z.boolean().default(false)});
const visit=base.extend({action:z.literal('visit'),visitor_id:z.string().uuid(),event_id:z.string().uuid(),kind:z.enum(['PageView','InitiateCheckout']),product_id:z.string().uuid(),source_url:z.string().url().max(500),user_agent:z.string().max(500).optional(),fbp:z.string().max(300).optional(),fbc:z.string().max(300).optional()});
const order=base.extend({action:z.literal('create'),user_agent:z.string().max(500).optional(),data:z.object({customer_name:short.min(2),phone:z.string().regex(/^2588[2-7][0-9]{7}$/),email:z.union([z.string().email().max(255),z.literal('')]),province:z.enum(provinces),city:short.min(2),neighbourhood:short.min(2),street:z.string().trim().max(150),house_number:z.string().trim().max(30),reference_point:z.string().trim().min(3).max(300),notes:z.string().trim().max(1000),product_id:z.string().uuid(),shipping_id:z.string().uuid(),quantity:z.number().int().min(1).max(10),expected_unit:z.number().int().min(0),expected_shipping:z.number().int().min(0),utm:z.record(z.string().max(300)).refine(v=>Object.keys(v).length<=15),fbclid:z.string().max(300).optional(),fbp:z.string().max(300).optional(),fbc:z.string().max(300).optional(),source_url:z.string().url().max(500),privacy:z.literal(true),website:z.string().max(0)})});
const schema=z.discriminatedUnion('action',[consent,visit,order,base.extend({action:z.literal('receipt')}),base.extend({action:z.literal('contact'),event_id:z.string().uuid()})]);
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 if(req.method!=='POST')return response({error:'Método não permitido'},405);
 try {
  if(Number(req.headers.get('content-length'))>20000)return response({error:'Pedido demasiado grande'},413);
  const input=schema.safeParse(await req.json());if(!input.success)return response({error:'Verifique os dados introduzidos'},400);
  const body=input.data;const db=adminClient();const capabilityHash=await hash(body.capability);
  if(body.action==='consent') {
   const advertising=body.advertising&&!body.gpc; const analytics=body.analytics&&!body.gpc;
   const {data:old}=await db.from('checkout_consents').select('accepted_at').eq('capability_hash',capabilityHash).maybeSingle();
   const {error}=await db.from('checkout_consents').upsert({capability_hash:capabilityHash,advertising,analytics,notice_version:'mz-checkout-v1',notice:'Publicidade Meta: eventos de início do formulário, encomenda e contacto; identificadores e dados de contacto para correspondência, apenas com autorização. Estatísticas do checkout com autorização independente. Pode retirar em Definições de cookies.',accepted_at:advertising?(old?.accepted_at??new Date().toISOString()):old?.accepted_at,withdrawn_at:advertising?null:new Date().toISOString(),updated_at:new Date().toISOString()},{onConflict:'capability_hash'});
   if(error)throw error;return response({ok:true});
  }
  const {data:c}=await db.from('checkout_consents').select('*').eq('capability_hash',capabilityHash).maybeSingle();
  if(!c)return response({error:'Defina as suas preferências de privacidade'},400);
  if(body.action==='visit'){
   const {data:product}=await db.from('checkout_products').select('is_test,id').eq('id',body.product_id).maybeSingle();
   if(!product)return response({error:'Produto inválido'},400);
   if(c.analytics){const {error}=await db.from('checkout_visits').upsert({visitor_id:body.visitor_id,event_id:body.event_id,kind:body.kind,consent_id:c.id,is_test:product.is_test},{onConflict:'event_id',ignoreDuplicates:true});if(error)throw error;}
   // The Meta visit event is independent of the statistics record: it needs the advertising permission only.
   let metaEventId:string|undefined;
   if(body.kind==='InitiateCheckout'&&c.advertising&&!product.is_test){
    const source=new URL(body.source_url);source.search='';source.hash='';
    const {data:ev,error}=await db.from('meta_visit_events').insert({visitor_id:body.visitor_id,consent_id:c.id,product_id:product.id,event_name:body.kind,event_id:body.event_id,client_user_agent:(body.user_agent??req.headers.get('user-agent')??'').slice(0,500),client_ip:req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()??null,fbp:body.fbp??null,fbc:body.fbc??null,source_url:source.href,is_test:false}).select('id').maybeSingle();
    if(error)throw error;
    metaEventId=ev?.id;
   }
   if(metaEventId)await sendMetaVisit(metaEventId);
   return response({ok:true});
  }
  if(body.action==='create'){
   const origin=req.headers.get('origin');const source=new URL(body.data.source_url);if(origin && source.origin!==origin)return response({error:'Origem inválida'},400);
   // Strip all URL identifiers before forwarding the page URL to Meta.
   source.search='';source.hash='';
   const {data:o,error}=await db.rpc('create_manual_order',{p_hash:capabilityHash,p_data:{...body.data,source_url:source.href,client_user_agent:(body.user_agent??req.headers.get('user-agent')??'').slice(0,500),client_ip:req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()??null}});
   if(error)return response({error:error.message},400);
   await sendMeta(o.id,'Lead');return response({order:receipt(o),event_id:`${o.id}:Lead`});
  }
  let o; if(body.action==='contact'){const result=await db.rpc('record_order_contact',{p_hash:capabilityHash,p_event:body.event_id});if(result.error)throw result.error;o=result.data;}else{const result=await db.from('orders').select('*').eq('capability_hash',capabilityHash).maybeSingle();if(result.error)throw result.error;o=result.data;}
  if(!o)return response({order:null});
  const {data:cfg}=await db.from('checkout_settings').select('whatsapp,whatsapp_message').eq('id',1).maybeSingle();
  if(body.action==='contact')await sendMeta(o.id,'Contact');
  const [whole,fraction]=(o.total_cents/100).toFixed(2).split('.');const money=whole.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+fraction+' MT';
  const text=(cfg?.whatsapp_message??'Encomenda #{pedido}: {produto}, quantidade {quantidade}, total {total}.').replaceAll('{pedido}',o.order_number).replaceAll('{produto}',o.product_name).replaceAll('{entrega}',o.shipping_name).replaceAll('{quantidade}',String(o.quantity)).replaceAll('{total}',money);
  return response({order:receipt(o),whatsapp_url:cfg?.whatsapp?`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`:null,event_id:`${o.id}:Contact`});
 }catch{return response({error:'Não foi possível concluir. Tente novamente; a encomenda não será duplicada.'},500);}
});

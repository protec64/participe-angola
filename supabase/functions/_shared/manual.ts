import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
export { corsHeaders };
export function adminClient() { return createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {auth:{persistSession:false,autoRefreshToken:false}}); }
export function response(data: unknown, status=200) { return new Response(JSON.stringify(data),{status,headers:{...corsHeaders,'Content-Type':'application/json'}}); }
export async function hash(value: string) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(v=>v.toString(16).padStart(2,'0')).join(''); }
export const provinces=['Cidade de Maputo','Província de Maputo','Gaza','Inhambane','Sofala','Manica','Tete','Zambézia','Nampula','Cabo Delgado','Niassa'] as const;
export function receipt(o: Record<string, unknown>) { return {id:o.id,order_number:o.order_number,product_name:o.product_name,product_image:o.product_image,quantity:o.quantity,unit_price_cents:o.unit_price_cents,shipping_cents:o.shipping_cents,total_cents:o.total_cents,shipping_name:o.shipping_name,status:o.status,is_test:o.is_test}; }
export const META_PIXEL_ID='1620139303476747';

export interface MetaOrderPermission { is_test?:boolean; deleted_at?:string|null; status:string; advertising_at_order:boolean; paid_at?:string|null; paid_by?:string|null; whatsapp_clicked_at?:string|null; client_user_agent:string }
export function metaAllowed(o:MetaOrderPermission,eventName:string,advertising:boolean):boolean {
 if(!['Lead','Contact','Purchase'].includes(eventName)||o.is_test||o.deleted_at||o.status==='cancelled'||!o.advertising_at_order||!advertising||!o.client_user_agent)return false;
 if(eventName==='Purchase')return !!o.paid_at&&!!o.paid_by;
 if(eventName==='Contact')return !!o.whatsapp_clicked_at;
 return true;
}
export function metaCustomData(totalCents:number,productId:string,quantity:number) {
 if(!Number.isSafeInteger(totalCents)||totalCents<0||!Number.isInteger(quantity)||quantity<1)throw new Error('Valores de encomenda inválidos');
 return {currency:'MZN',value:totalCents/100,content_ids:[productId],content_type:'product',num_items:quantity};
}

// A visit event has no order yet: it carries only the browser identifiers the visitor already has.
export interface MetaVisitPermission { event_name:string; is_test:boolean; deleted_at?:string|null; client_user_agent:string }
export function metaVisitAllowed(e:MetaVisitPermission,advertising:boolean):boolean {
 return e.event_name==='InitiateCheckout'&&!e.is_test&&!e.deleted_at&&advertising&&!!e.client_user_agent;
}

// Both order and visit events leave through the same gateway call, with the URL stripped of its identifiers.
async function transmitMetaEvent(input:{eventName:string;eventId:string;eventTime:number;userData:Record<string,unknown>;sourceUrl:string;customData:Record<string,unknown>}):Promise<{ok:boolean;details?:string}> {
 const gatewayKey=Deno.env.get('LOVABLE_API_KEY'); const connectionKey=Deno.env.get('META_ADS_API_KEY');
 if(!gatewayKey||!connectionKey)return {ok:false,details:'Credenciais de envio em falta'};
 try {
  const source=new URL(input.sourceUrl);source.search='';source.hash='';
  const result=await fetch(`https://connector-gateway.lovable.dev/meta_ads/v26.0/${META_PIXEL_ID}/events`,{method:'POST',signal:AbortSignal.timeout(8000),headers:{Authorization:`Bearer ${gatewayKey}`,'X-Connection-Api-Key':connectionKey,'Content-Type':'application/json'},body:JSON.stringify({partner_agent:'lovable',data:[{event_name:input.eventName,event_id:input.eventId,event_time:input.eventTime,action_source:'website',event_source_url:source.href,user_data:input.userData,custom_data:input.customData}]})});
  // Never log provider bodies: they can echo credentials or personal identifiers.
  const body=await result.json().catch(()=>({}));
  if(!result.ok||body.events_received!==1)return {ok:false,details:JSON.stringify({status:result.status,code:body.error?.code,subcode:body.error?.error_subcode,type:body.error?.type})};
  return {ok:true};
 } catch(error) {return {ok:false,details:error instanceof Error?error.message:'Falha no envio'};}
}

// A durable claim prevents concurrent sends. Failed/uncertain sends keep the same event ID.
export async function sendMeta(orderId:string, eventName:string) {
 if(!['Lead','Contact','Purchase'].includes(eventName))return {state:'blocked'};
 const db=adminClient();
 try {
  const {data:cfg}=await db.from('checkout_settings').select('pixel_id').eq('id',1).maybeSingle();
  if(cfg?.pixel_id!==META_PIXEL_ID) return {state:'configuration_required'};
  const {data:o}=await db.from('orders').select('*').eq('id',orderId).maybeSingle();
  if(!o) return {state:'blocked'};
  const {data:c}=await db.from('checkout_consents').select('advertising').eq('id',o.consent_id).maybeSingle();
  if(!metaAllowed(o,eventName,c?.advertising===true)) {await db.from('meta_events').update({state:'blocked'}).eq('order_id',orderId).eq('event_name',eventName).in('state',['pending','failed']);return {state:'blocked'};}
  const {data:e}=await db.from('meta_events').update({state:'sending',attempted_at:new Date().toISOString()}).eq('order_id',orderId).eq('event_name',eventName).in('state',['pending','failed']).select().maybeSingle();
  if(!e) return {state:'already_claimed'};
  // Recheck the latest permission immediately before delayed transmission.
  const {data:latest}=await db.from('checkout_consents').select('advertising').eq('id',o.consent_id).maybeSingle();
  if(!latest?.advertising){await db.from('meta_events').update({state:'blocked'}).eq('id',e.id);return {state:'blocked'};}
  const eventTime=Math.floor(new Date(e.event_time).getTime()/1000);
  if(Date.now()/1000-eventTime>7*86400) {await db.from('meta_events').update({state:'failed',last_error:'Evento fora do prazo de envio'}).eq('id',e.id);return {state:'failed',error:'Evento fora do prazo de envio'};}
  const userData:Record<string,unknown>={client_user_agent:o.client_user_agent,external_id:[await hash(o.id)],ph:[await hash(o.phone)]};
  if(o.email) userData.em=[await hash(o.email.trim().toLowerCase())];
  if(o.client_ip) userData.client_ip_address=o.client_ip;
  if(o.fbp) userData.fbp=o.fbp;if(o.fbc) userData.fbc=o.fbc;
  const sent=await transmitMetaEvent({eventName,eventId:e.event_id,eventTime,userData,sourceUrl:o.source_url,customData:metaCustomData(o.total_cents,o.product_id,o.quantity)});
  if(!sent.ok) {await db.from('meta_events').update({state:'failed',last_error:sent.details??'Envio não confirmado'}).eq('id',e.id);return {state:'failed',error:sent.details};}
  await db.from('meta_events').update({state:'sent',sent_at:new Date().toISOString(),last_error:null}).eq('id',e.id);
  return {state:'sent'};
 } catch(error) {const message=error instanceof Error?error.message:'Falha no envio';await db.from('meta_events').update({state:'failed',last_error:message}).eq('order_id',orderId).eq('event_name',eventName);return {state:'failed',error:message};}
}

// InitiateCheckout happens before any order exists, so it is claimed from its own table.
export async function sendMetaVisit(visitEventId:string) {
 const db=adminClient();
 try {
  const {data:cfg}=await db.from('checkout_settings').select('pixel_id').eq('id',1).maybeSingle();
  if(cfg?.pixel_id!==META_PIXEL_ID) return {state:'configuration_required'};
  const {data:e}=await db.from('meta_visit_events').select('*').eq('id',visitEventId).maybeSingle();
  if(!e) return {state:'blocked'};
  const {data:c}=await db.from('checkout_consents').select('advertising').eq('id',e.consent_id).maybeSingle();
  if(!metaVisitAllowed(e,c?.advertising===true)) {await db.from('meta_visit_events').update({state:'blocked',updated_at:new Date().toISOString()}).eq('id',e.id).in('state',['pending','failed']);return {state:'blocked'};}
  const {data:claimed}=await db.from('meta_visit_events').update({state:'sending',attempted_at:new Date().toISOString(),updated_at:new Date().toISOString()}).eq('id',e.id).in('state',['pending','failed']).select().maybeSingle();
  if(!claimed) return {state:'already_claimed'};
  // Recheck the latest permission immediately before delayed transmission.
  const {data:latest}=await db.from('checkout_consents').select('advertising').eq('id',e.consent_id).maybeSingle();
  if(!latest?.advertising){await db.from('meta_visit_events').update({state:'blocked',updated_at:new Date().toISOString()}).eq('id',e.id);return {state:'blocked'};}
  const eventTime=Math.floor(new Date(e.event_time).getTime()/1000);
  if(Date.now()/1000-eventTime>7*86400) {await db.from('meta_visit_events').update({state:'failed',last_error:'Evento fora do prazo de envio',updated_at:new Date().toISOString()}).eq('id',e.id);return {state:'failed',error:'Evento fora do prazo de envio'};}
  const userData:Record<string,unknown>={client_user_agent:e.client_user_agent};
  if(e.client_ip) userData.client_ip_address=e.client_ip;
  if(e.fbp) userData.fbp=e.fbp;if(e.fbc) userData.fbc=e.fbc;
  const {data:product}=await db.from('checkout_products').select('price_cents').eq('id',e.product_id).maybeSingle();
  const price=product?.price_cents;
  const customData=typeof price==='number'&&Number.isSafeInteger(price)&&price>=0?metaCustomData(price,e.product_id,1):{currency:'MZN'};
  const sent=await transmitMetaEvent({eventName:e.event_name,eventId:e.event_id,eventTime,userData,sourceUrl:e.source_url,customData});
  if(!sent.ok) {await db.from('meta_visit_events').update({state:'failed',last_error:sent.details??'Envio não confirmado',updated_at:new Date().toISOString()}).eq('id',e.id);return {state:'failed',error:sent.details};}
  await db.from('meta_visit_events').update({state:'sent',sent_at:new Date().toISOString(),last_error:null,updated_at:new Date().toISOString()}).eq('id',e.id);
  return {state:'sent'};
 } catch(error) {const message=error instanceof Error?error.message:'Falha no envio';await db.from('meta_visit_events').update({state:'failed',last_error:message,updated_at:new Date().toISOString()}).eq('id',visitEventId);return {state:'failed',error:message};}
}

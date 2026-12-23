import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
export { corsHeaders };
export function adminClient() { return createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {auth:{persistSession:false,autoRefreshToken:false}}); }
export function response(data: unknown, status=200) { return new Response(JSON.stringify(data),{status,headers:{...corsHeaders,'Content-Type':'application/json'}}); }
export async function hash(value: string) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(v=>v.toString(16).padStart(2,'0')).join(''); }
export const provinces=['Cidade de Maputo','Província de Maputo','Gaza','Inhambane','Sofala','Manica','Tete','Zambézia','Nampula','Cabo Delgado','Niassa'] as const;
export function receipt(o: Record<string, unknown>) { return {id:o.id,order_number:o.order_number,product_name:o.product_name,product_image:o.product_image,quantity:o.quantity,unit_price_cents:o.unit_price_cents,shipping_cents:o.shipping_cents,total_cents:o.total_cents,shipping_name:o.shipping_name,status:o.status,is_test:o.is_test}; }
// A durable claim prevents concurrent sends. Failed/uncertain sends keep the same event ID.
export async function sendMeta(orderId:string, eventName:string) {
 // Owner explicitly chose not to activate Meta in this version.
 const enabled=false; if(!enabled)return {state:'configuration_required'};
 const db=adminClient(); const {data:cfg}=await db.from('checkout_settings').select('pixel_id').eq('id',1).maybeSingle();
 const connectionKey=Deno.env.get('META_ADS_API_KEY'); const gatewayKey=Deno.env.get('LOVABLE_API_KEY');
 if(!cfg?.pixel_id || !connectionKey || !gatewayKey) return {state:'configuration_required'};
 const {data:o}=await db.from('orders').select('*').eq('id',orderId).maybeSingle();
 if(!o || o.is_test || (eventName==='Purchase' && !o.paid_at)) return {state:'blocked'};
 const {data:c}=await db.from('checkout_consents').select('advertising').eq('id',o.consent_id).maybeSingle();
 if(!o.advertising_at_order || !c?.advertising) {await db.from('meta_events').update({state:'blocked'}).eq('order_id',orderId).eq('event_name',eventName).neq('state','sent');return {state:'blocked'};}
 const {data:e}=await db.from('meta_events').update({state:'sending',attempted_at:new Date().toISOString()}).eq('order_id',orderId).eq('event_name',eventName).in('state',['pending','failed']).select().maybeSingle();
 if(!e) return {state:'already_claimed'};
 try {
  // Recheck the latest permission immediately before delayed transmission.
  const {data:latest}=await db.from('checkout_consents').select('advertising').eq('id',o.consent_id).maybeSingle();
  if(!latest?.advertising){await db.from('meta_events').update({state:'blocked'}).eq('id',e.id);return {state:'blocked'};}
  const eventTime=Math.floor(new Date(e.event_time).getTime()/1000);
  if(Date.now()/1000-eventTime>7*86400) throw new Error('Evento fora do prazo de envio');
  const userData:Record<string,unknown>={client_user_agent:o.client_user_agent,external_id:[await hash(o.id)],ph:[await hash(o.phone)]};
  if(o.email) userData.em=[await hash(o.email.trim().toLowerCase())];
  if(o.client_ip) userData.client_ip_address=o.client_ip;
  if(o.fbp) userData.fbp=o.fbp;if(o.fbc) userData.fbc=o.fbc;
  const result=await fetch(`https://connector-gateway.lovable.dev/meta_ads/v25.0/${cfg.pixel_id}/events`,{method:'POST',headers:{Authorization:`Bearer ${gatewayKey}`,'X-Connection-Api-Key':connectionKey,'Content-Type':'application/json'},body:JSON.stringify({partner_agent:'lovable',data:[{event_name:eventName,event_id:e.event_id,event_time:eventTime,action_source:'website',event_source_url:o.source_url,user_data:userData,custom_data:{currency:'MZN',value:o.total_cents/100,content_ids:[o.product_id],content_type:'product',num_items:o.quantity}}]})});
  // Never log provider bodies: they can echo credentials or personal identifiers.
  const resultData=await result.json().catch(()=>({}));
  if(!result.ok || resultData.events_received!==1) throw new Error(`Meta não confirmou o evento (HTTP ${result.status})`);
  await db.from('meta_events').update({state:'sent',sent_at:new Date().toISOString(),last_error:null}).eq('id',e.id);
  return {state:'sent'};
 } catch(error) {const message=error instanceof Error?error.message:'Falha no envio';await db.from('meta_events').update({state:'failed',last_error:message}).eq('id',e.id);return {state:'failed',error:message};}
}

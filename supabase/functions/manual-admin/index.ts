import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';
import { corsHeaders,response,sendMeta } from '../_shared/manual.ts';
const schema=z.object({order_id:z.string().uuid(),action:z.enum(['status','retry']),status:z.enum(['awaiting_payment','in_service','paid','preparing','shipped','delivered','cancelled']).optional(),confirm:z.boolean().default(false),event_name:z.enum(['Lead','Contact','Purchase']).optional()});
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 if(req.method!=='POST')return response({error:'Método não permitido'},405);
 try {
  const authorization=req.headers.get('Authorization')??'';if(!authorization.startsWith('Bearer '))return response({error:'Inicie sessão'},401);
  const client=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!,{global:{headers:{Authorization:authorization}},auth:{persistSession:false}});
  const {data:{user},error:authError}=await client.auth.getUser();if(authError||!user)return response({error:'Sessão inválida'},401);
  const {data:allowed,error:roleError}=await client.rpc('has_role',{_user_id:user.id,_role:'admin'});if(roleError||!allowed)return response({error:'Acesso reservado a administradores'},403);
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return response({error:'Dados inválidos'},400);const b=parsed.data;
  if(b.action==='status'){
   if(!b.status)return response({error:'Estado em falta'},400);
   const {data:o,error}=await client.rpc('change_order_status',{p_order:b.order_id,p_status:b.status,p_confirm:b.confirm});if(error)return response({error:error.message},400);
   const meta=b.status==='paid'?await sendMeta(o.id,'Purchase'):null;return response({ok:true,meta});
  }
  if(!b.event_name)return response({error:'Evento em falta'},400);
  return response({ok:true,meta:await sendMeta(b.order_id,b.event_name)});
 }catch{return response({error:'Não foi possível actualizar a encomenda'},500);}
});

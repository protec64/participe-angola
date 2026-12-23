alter table public.checkout_settings
 add column meta_integration_name text not null default 'Meta Pixel' check (length(meta_integration_name) between 1 and 100),
 add column meta_pixel_enabled boolean not null default true,
 add column meta_capi_enabled boolean not null default true,
 add column meta_test_mode boolean not null default false,
 add column meta_test_event_code text not null default '' check (meta_test_event_code ~ '^[A-Za-z0-9_-]{0,40}$'),
 add column meta_events_enabled jsonb not null default '{"PageView":true,"ViewContent":true,"InitiateCheckout":true,"Lead":true,"Contact":true,"Purchase":true}'::jsonb;
update public.checkout_settings set meta_integration_name='Pixel MOÇAMBIQUE', meta_test_event_code='TEST39538' where id=1;

alter table public.checkout_consents add column advertising_explicit boolean not null default false;
update public.checkout_consents set advertising_explicit=advertising where advertising;

alter table public.orders
 add column matching_at_order boolean not null default false,
 add column payment_method text check (payment_method is null or payment_method in ('M-Pesa','e-Mola','mKesh','Transferência bancária','Outro')),
 add column payment_reference text check (payment_reference is null or length(payment_reference)<=100),
 add column whatsapp_click_count integer not null default 0 check (whatsapp_click_count>=0);
update public.orders set matching_at_order=advertising_at_order where advertising_at_order;
update public.orders o set whatsapp_click_count=c.n from (select order_id,count(*)::int as n from public.order_contacts group by order_id) c where c.order_id=o.id;

alter table public.meta_events
 add column attempts integer not null default 0,
 add column response_code integer,
 add column events_received integer,
 add column fbtrace_id text,
 add column environment text not null default 'production' check (environment in ('production','test')),
 add column pixel_id text,
 add column next_attempt_at timestamptz;
create index meta_events_retry_idx on public.meta_events(state,next_attempt_at);

create table public.meta_site_events (
 id uuid primary key default gen_random_uuid(),
 visitor_id uuid not null,
 consent_id uuid not null references public.checkout_consents(id) on delete cascade,
 event_name text not null check (event_name in ('PageView','ViewContent','InitiateCheckout')),
 event_id text not null unique,
 event_time timestamptz not null default now(),
 state text not null default 'pending' check (state in ('pending','sending','sent','failed','blocked')),
 last_error text,
 attempts integer not null default 0,
 attempted_at timestamptz,
 next_attempt_at timestamptz,
 sent_at timestamptz,
 response_code integer,
 events_received integer,
 fbtrace_id text,
 environment text not null default 'production' check (environment in ('production','test')),
 pixel_id text,
 client_user_agent text not null,
 client_ip text,
 fbp text,
 fbc text,
 source_url text not null,
 product_id uuid references public.checkout_products(id) on delete cascade,
 content_name text check (content_name is null or length(content_name)<=250),
 content_category text check (content_category is null or length(content_category)<=60),
 value_cents integer check (value_cents is null or value_cents>=0),
 is_test boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 deleted_at timestamptz
);
create index meta_site_events_consent_idx on public.meta_site_events(consent_id);
create index meta_site_events_product_idx on public.meta_site_events(product_id);
create index meta_site_events_retry_idx on public.meta_site_events(state,next_attempt_at);
create index meta_site_events_created_idx on public.meta_site_events(created_at desc,event_name);
grant all on public.meta_site_events to service_role;
grant select on public.meta_site_events to authenticated;
alter table public.meta_site_events enable row level security;
create policy admin_read on public.meta_site_events for select to authenticated using ((select public.has_role((select auth.uid()),'admin')));
insert into public.meta_site_events(id,visitor_id,consent_id,event_name,event_id,event_time,state,last_error,attempted_at,sent_at,client_user_agent,client_ip,fbp,fbc,source_url,product_id,is_test,created_at,updated_at,deleted_at)
 select v.id,v.visitor_id,v.consent_id,v.event_name,v.event_id,v.event_time,v.state,v.last_error,v.attempted_at,v.sent_at,v.client_user_agent,v.client_ip,v.fbp,v.fbc,v.source_url,p.id,v.is_test,v.created_at,v.updated_at,v.deleted_at
 from public.meta_visit_events v left join public.checkout_products p on p.id=v.product_id;
comment on table public.meta_visit_events is 'DEPRECATED: replaced by meta_site_events';

do $$ declare d text; begin
 select pg_get_functiondef('public.create_manual_order(text,jsonb)'::regprocedure) into d;
 if position('result.id||'':Lead''' in d)=0 or position('advertising_at_order,source_url,client_user_agent,client_ip)' in d)=0 or position('case when c.advertising then p_data->>''client_ip'' end)' in d)=0 then raise exception 'create_manual_order differs from the expected definition'; end if;
 d:=replace(d,'result.id||'':Lead''','''lead_''||result.id');
 d:=replace(d,'advertising_at_order,source_url,client_user_agent,client_ip)','advertising_at_order,source_url,client_user_agent,client_ip,matching_at_order)');
 d:=replace(d,'case when c.advertising then p_data->>''client_ip'' end)','case when c.advertising then p_data->>''client_ip'' end,c.advertising and c.advertising_explicit)');
 execute d;
 select pg_get_functiondef('public.change_order_status(uuid,text,boolean)'::regprocedure) into d;
 if position('o.id||'':Purchase''' in d)=0 then raise exception 'change_order_status differs from the expected definition'; end if;
 d:=replace(d,'o.id||'':Purchase''','''purchase_''||o.id');
 execute d;
end $$;

create or replace function public.record_order_contact(p_hash text,p_event uuid) returns public.orders language plpgsql security definer set search_path=public as $$
declare o public.orders; repeated boolean; begin
 select * into o from public.orders where capability_hash=p_hash for update;
 if not found then raise exception 'Encomenda não encontrada'; end if;
 -- A retry of the same click, or another click within 30 seconds, is the same contact.
 select exists(select 1 from public.order_contacts where order_id=o.id and (event_id=p_event or created_at>now()-interval '30 seconds')) into repeated;
 insert into public.order_contacts(order_id,event_id) values(o.id,p_event) on conflict(event_id) do nothing;
 update public.orders set whatsapp_clicked_at=coalesce(whatsapp_clicked_at,now()),whatsapp_click_count=whatsapp_click_count+case when repeated then 0 else 1 end,updated_at=now() where id=o.id returning * into o;
 insert into public.meta_events(order_id,event_name,event_id,state) values(o.id,'Contact','contact_'||o.id,case when o.advertising_at_order then 'pending' else 'blocked' end) on conflict(order_id,event_name) do nothing;
 return o; end $$;
revoke all on function public.record_order_contact(text,uuid) from public,anon,authenticated;
grant execute on function public.record_order_contact(text,uuid) to service_role;

create function public.confirm_order_payment(p_order uuid,p_expected_total integer,p_method text default null,p_reference text default null) returns public.orders language plpgsql security definer set search_path=public as $$
declare o public.orders; begin
 if not public.has_role(auth.uid(),'admin') then raise exception 'Acesso não autorizado'; end if;
 select * into o from public.orders where id=p_order for update;
 if not found or o.deleted_at is not null then raise exception 'Encomenda não encontrada'; end if;
 if o.paid_at is not null then raise exception 'Pagamento já confirmado'; end if;
 if o.status='cancelled' then raise exception 'Encomenda cancelada'; end if;
 if o.total_cents<>p_expected_total then raise exception 'O valor da encomenda mudou. Actualize a página e confirme de novo'; end if;
 o:=public.change_order_status(p_order,'paid',true);
 update public.orders set payment_method=nullif(btrim(coalesce(p_method,'')),''),payment_reference=nullif(left(btrim(coalesce(p_reference,'')),100),''),updated_at=now() where id=p_order returning * into o;
 return o; end $$;
revoke all on function public.confirm_order_payment(uuid,integer,text,text) from public,anon;
grant execute on function public.confirm_order_payment(uuid,integer,text,text) to authenticated;

create view public.meta_event_logs with (security_invoker=true) as
 select e.id,'order'::text as source,e.event_name,e.event_id,e.order_id,o.order_number,e.pixel_id,'server'::text as channel,o.total_cents as value_cents,'MZN'::text as currency,e.event_time,e.environment,e.state,e.attempts,e.response_code,e.events_received,e.fbtrace_id,e.last_error,e.attempted_at,e.next_attempt_at,e.sent_at,e.created_at
 from public.meta_events e join public.orders o on o.id=e.order_id where e.deleted_at is null
 union all
 select s.id,'site'::text,s.event_name,s.event_id,null::uuid,null::text,s.pixel_id,'server'::text,s.value_cents,'MZN'::text,s.event_time,s.environment,s.state,s.attempts,s.response_code,s.events_received,s.fbtrace_id,s.last_error,s.attempted_at,s.next_attempt_at,s.sent_at,s.created_at
 from public.meta_site_events s where s.deleted_at is null;
revoke all on public.meta_event_logs from public,anon;
grant select on public.meta_event_logs to authenticated,service_role;

create or replace function public.checkout_metrics(p_from timestamptz,p_to timestamptz) returns jsonb language sql stable security invoker set search_path=public as $$with o as(select * from public.orders where created_at>=p_from and created_at<p_to and deleted_at is null and not is_test),v as(select * from public.checkout_visits where created_at>=p_from and created_at<p_to and not is_test),s as(select * from public.meta_site_events where created_at>=p_from and created_at<p_to and not is_test and deleted_at is null),pe as(select e.* from public.meta_events e join public.orders x on x.id=e.order_id where e.event_name='Purchase' and e.event_time>=p_from and e.event_time<p_to and not x.is_test),payments as(select * from public.orders where paid_at>=p_from and paid_at<p_to and status<>'cancelled' and deleted_at is null and not is_test) select jsonb_build_object('visitors',(select count(distinct visitor_id) from v where kind='PageView'),'initiated',(select count(distinct visitor_id) from v where kind='InitiateCheckout'),'page_views',(select count(*) from s where event_name='PageView'),'view_contents',(select count(*) from s where event_name='ViewContent'),'meta_checkouts',(select count(*) from s where event_name='InitiateCheckout'),'purchase_accepted',(select count(*) from pe where state='sent'),'purchase_failed',(select count(*) from pe where state='failed'),'purchase_pending',(select count(*) from pe where state in ('pending','sending')),'orders',count(*),'test_orders',(select count(*) from public.orders where created_at>=p_from and created_at<p_to and deleted_at is null and is_test),'pending',count(*) filter(where paid_at is null and status<>'cancelled'),'clicked',count(*) filter(where whatsapp_clicked_at is not null),'not_clicked',count(*) filter(where whatsapp_clicked_at is null),'paid',(select count(*) from payments),'cancelled',count(*) filter(where status='cancelled'),'generated_cents',coalesce(sum(total_cents),0),'pending_cents',coalesce(sum(total_cents) filter(where paid_at is null and status<>'cancelled'),0),'revenue_cents',(select coalesce(sum(total_cents),0) from payments),'average_cents',(select coalesce(avg(total_cents),0) from payments),'cohort_paid',count(*) filter(where paid_at is not null and status<>'cancelled'),'provinces',(select coalesce(jsonb_agg(x),'[]') from(select province,count(*) as orders,sum(total_cents) as revenue_cents from payments group by province order by sum(total_cents) desc)x)) from o$$;
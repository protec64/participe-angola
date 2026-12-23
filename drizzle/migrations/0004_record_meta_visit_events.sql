create table public.meta_visit_events (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null,
  consent_id uuid not null references public.checkout_consents(id) on delete cascade,
  product_id uuid not null,
  event_name text not null check (event_name in ('InitiateCheckout')),
  event_id text not null unique,
  event_time timestamptz not null default now(),
  state text not null default 'pending' check (state in ('pending','sending','sent','failed','blocked')),
  last_error text,
  attempted_at timestamptz,
  sent_at timestamptz,
  client_user_agent text not null,
  client_ip text,
  fbp text,
  fbc text,
  source_url text not null,
  is_test boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index meta_visit_events_consent_id_idx on public.meta_visit_events (consent_id);
create index meta_visit_events_state_idx on public.meta_visit_events (state);

grant all on public.meta_visit_events to service_role;

alter table public.meta_visit_events enable row level security;

create policy "Admins can select meta visit events"
on public.meta_visit_events for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
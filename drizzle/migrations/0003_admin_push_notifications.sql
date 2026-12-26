CREATE TABLE public.admin_push_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  endpoint TEXT NOT NULL UNIQUE CHECK (endpoint ~ '^https://' AND length(endpoint) <= 2000),
  p256dh TEXT NOT NULL CHECK (length(p256dh) BETWEEN 40 AND 200),
  auth TEXT NOT NULL CHECK (length(auth) BETWEEN 16 AND 100),
  user_agent TEXT NOT NULL DEFAULT '' CHECK (length(user_agent) <= 500),
  failure_count INTEGER NOT NULL DEFAULT 0 CHECK (failure_count >= 0),
  last_success_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX admin_push_subscriptions_user_id_idx ON public.admin_push_subscriptions (user_id);
-- Only server code (service role) reaches this table; it verifies the administrator before every read or write.
GRANT ALL ON public.admin_push_subscriptions TO service_role;
ALTER TABLE public.admin_push_subscriptions ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.admin_push_subscriptions IS 'Web Push endpoints of administrators. No client policies on purpose: reachable only through the manual-admin function.';

ALTER TABLE public.order_payment_proofs ADD COLUMN push_notified_at TIMESTAMPTZ;
COMMENT ON COLUMN public.order_payment_proofs.push_notified_at IS 'Claimed once when the administrators are notified of this proof; prevents duplicate notifications.';
-- Proofs that already exist were handled before notifications existed.
UPDATE public.order_payment_proofs SET push_notified_at = created_at WHERE push_notified_at IS NULL;
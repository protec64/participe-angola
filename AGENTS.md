# Architecture
- The existing Vite/React Router app keeps marketing pages unchanged; checkout and administration live in src/features/checkout and src/features/admin so manual commerce remains isolated.
- Manual orders are guest capability-protected through server functions; personal data is never stored on the device and public Data API grants never expose orders.
- Administrators come from the protected user_roles table; payment confirmation and its unique Purchase outbox event are committed together in a locked database operation.
- Monetary catalogue values are integer AOA cents (kwanza) configured independently from the legacy BRL catalogue; never silently relabel or convert them.
- Browser identity for Meta conversions is passed by the client in the request body, because the User-Agent header does not reach the edge function; server code uses the body value and falls back to the header only when it is absent.
- Site-wide ad measurement lives in src/features/tracking (browser) and supabase/functions/_shared/meta.ts (server); every Meta send goes through the persisted event queue so retries reuse the same event ID, and no page calls the Pixel or the gateway directly.
- Meta permission is decided once by currentPermission() (saved choice, else regional default) and re-read on the server before each send; contact-matching fields require an explicit acceptance, never the default.

- Angola payment proofs use a private Storage bucket and capability-verified upload function; a database trigger locks the order and records receipt without changing payment, so only explicit admin confirmation creates Purchase.
- Only the admin panel is installable (manifest injected on /admin) and its sole service worker is the push-only public/admin-push-sw.js at scope /admin, with no fetch handler or cache, so store pages can never be served stale.
- Admin Web Push uses VAPID through supabase/functions/_shared/push.ts; the public key is derived on the server from the private secret, subscriptions are reachable only via manual-admin, and each proof is claimed once before sending so notifying never touches payment state.

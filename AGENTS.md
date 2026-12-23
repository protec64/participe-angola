# Architecture
- The existing Vite/React Router app keeps marketing pages unchanged; checkout and administration live in src/features/checkout and src/features/admin so manual commerce remains isolated.
- Manual orders are guest capability-protected through server functions; personal data is never stored on the device and public Data API grants never expose orders.
- Administrators come from the protected user_roles table; payment confirmation and its unique Purchase outbox event are committed together in a locked database operation.
- Monetary catalogue values are integer MZN cents configured independently from the legacy BRL catalogue; never silently relabel or convert them.
- Browser identity for Meta conversions is passed by the client in the request body, because the User-Agent header does not reach the edge function; server code uses the body value and falls back to the header only when it is absent.

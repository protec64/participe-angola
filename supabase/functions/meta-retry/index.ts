// Scheduled worker: retries Meta events that failed temporarily. Only the platform scheduler may call it.
import { authenticateCronRequest } from '../_shared/cron-auth.ts';
import { processDueMetaEvents } from '../_shared/meta.ts';

Deno.serve(async (req) => {
  const denied = authenticateCronRequest(req);
  if (denied) return denied;
  try {
    const result = await processDueMetaEvents(25);
    return new Response(JSON.stringify(result), { headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'retry failed' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
});

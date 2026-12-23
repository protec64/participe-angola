import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { invoke } from '@/features/checkout/api';
import { money } from '@/features/checkout/types';
import type { Database } from '@/integrations/supabase/types';
import { Choice } from './Controls';

type EventLog = Database['public']['Views']['meta_event_logs']['Row'];
const EVENTS = ['PageView', 'ViewContent', 'InitiateCheckout', 'Lead', 'Contact', 'Purchase'];
const PAGE = 30;
const when = (value: string | null) => (value ? new Date(value).toLocaleString('pt-PT', { timeZone: 'Africa/Maputo' }) : '—');

export function statusOf(state: string | null): { icon: string; label: string } {
  if (state === 'sent') return { icon: '🟢', label: 'Aceite pela API' };
  if (state === 'failed') return { icon: '🔴', label: 'Falha no envio' };
  if (state === 'blocked') return { icon: '⚪', label: 'Não enviado' };
  return { icon: '🟡', label: 'Aguardando envio' };
}

export function EventHistory({ from, to }: { from: string; to: string }) {
  const [params, setParams] = useSearchParams();
  const qc = useQueryClient();
  const name = params.get('event') ?? 'all';
  const status = params.get('estado') ?? 'all';
  const environment = params.get('ambiente') ?? 'all';
  const order = params.get('pedido') ?? '';
  const page = Math.max(0, Number(params.get('page')) || 0);
  function filter(key: string, value: string) {
    setParams((p) => { p.set(key, value); p.set('page', '0'); return p; });
  }
  const q = useQuery({
    queryKey: ['admin-meta-events', from, to, name, status, environment, order, page],
    queryFn: async () => {
      let query = supabase.from('meta_event_logs').select('*', { count: 'exact' }).gte('created_at', from).lt('created_at', to).order('created_at', { ascending: false }).order('id');
      if (name !== 'all') query = query.eq('event_name', name);
      if (status === 'pending') query = query.in('state', ['pending', 'sending']);
      else if (status !== 'all') query = query.eq('state', status);
      if (environment !== 'all') query = query.eq('environment', environment);
      const safe = order.replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
      if (safe) query = query.ilike('order_number', `%${safe}%`);
      const { data, error, count } = await query.range(page * PAGE, page * PAGE + PAGE - 1);
      if (error) throw error;
      return { rows: (data ?? []) as EventLog[], count: count ?? 0 };
    },
  });
  const resend = useMutation({
    mutationFn: (e: EventLog) => invoke('manual-admin', e.source === 'order' ? { action: 'retry', order_id: e.order_id, event_name: e.event_name } : { action: 'retry_site', event_row_id: e.id }),
    onSettled: () => { qc.invalidateQueries({ queryKey: ['admin-meta-events'] }); qc.invalidateQueries({ queryKey: ['admin-metrics'] }); },
  });

  return (
    <section className="space-y-5">
      <h2 className="font-semibold text-xl">Histórico de eventos Meta</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Choice label="Evento" value={name} onChange={(v) => filter('event', v)} options={[{ value: 'all', label: 'Todos' }, ...EVENTS.map((e) => ({ value: e, label: e }))]} />
        <Choice label="Estado" value={status} onChange={(v) => filter('estado', v)} options={[{ value: 'all', label: 'Todos' }, { value: 'sent', label: '🟢 Aceite pela API' }, { value: 'pending', label: '🟡 Aguardando envio' }, { value: 'failed', label: '🔴 Falha no envio' }, { value: 'blocked', label: '⚪ Não enviado' }]} />
        <Choice label="Ambiente" value={environment} onChange={(v) => filter('ambiente', v)} options={[{ value: 'all', label: 'Todos' }, { value: 'production', label: 'Produção' }, { value: 'test', label: 'Teste' }]} />
        <label className="text-sm">Pedido<Input className="bg-card mt-2" value={order} maxLength={20} placeholder="Nº da encomenda" onChange={(e) => filter('pedido', e.target.value)} /></label>
      </div>
      <p className="text-xs text-muted-foreground">«Aceite pela API» significa que a Meta recebeu o evento pelo servidor. Não significa que foi atribuído a um anúncio — a atribuição só é visível no Gestor de Anúncios. Os envios feitos pelo navegador (Pixel) não aparecem aqui.</p>
      {resend.error && <p role="alert" className="text-sm text-destructive">{resend.error.message}</p>}
      {q.isPending ? <p role="status">A carregar eventos…</p> : q.error ? <p role="alert">Não foi possível carregar o histórico.</p> : (
        <>
          <p className="text-xs text-muted-foreground">{q.data.count} eventos encontrados</p>
          <div className="space-y-3">
            {q.data.rows.length ? q.data.rows.map((e) => {
              const s = statusOf(e.state);
              return (
                <article key={`${e.source}-${e.id}`} className="bg-card border rounded-xl p-4 text-sm flex flex-col md:flex-row md:items-center gap-3">
                  <div className="flex-1 space-y-1 min-w-0">
                    <p className="font-semibold">{s.icon} {e.event_name} <span className="font-normal text-muted-foreground">· {s.label}{e.environment === 'test' ? ' · TESTE' : ''}</span></p>
                    <p className="text-xs text-muted-foreground break-all">ID: {e.event_id}{e.order_number ? ` · Encomenda #${e.order_number}` : ''}{e.pixel_id ? ` · Pixel ${e.pixel_id}` : ''}</p>
                    <p className="text-xs text-muted-foreground">Evento: {when(e.event_time)} · Canal: servidor{typeof e.value_cents === 'number' ? ` · ${money(e.value_cents)} MZN` : ''}</p>
                    <p className="text-xs text-muted-foreground">Tentativas: {e.attempts ?? 0} · Última: {when(e.attempted_at)}{e.response_code ? ` · Resposta ${e.response_code}` : ''}{typeof e.events_received === 'number' ? ` · events_received ${e.events_received}` : ''}{e.fbtrace_id ? ` · fbtrace ${e.fbtrace_id}` : ''}</p>
                    {e.last_error && <p className="text-xs text-destructive">{e.last_error}</p>}
                    {e.state === 'failed' && <p className="text-xs text-muted-foreground">{e.next_attempt_at ? `Nova tentativa automática: ${when(e.next_attempt_at)}` : 'Sem nova tentativa automática: requer intervenção.'}</p>}
                  </div>
                  {(e.state === 'failed' || e.state === 'pending') && <Button variant="outline" disabled={resend.isPending} onClick={() => resend.mutate(e)}>Reenviar evento</Button>}
                </article>
              );
            }) : <p className="border rounded-xl bg-card p-8 text-muted-foreground text-sm">Nenhum evento neste período.</p>}
          </div>
          <div className="flex justify-between">
            <Button variant="outline" disabled={page === 0} onClick={() => setParams((p) => { p.set('page', String(page - 1)); return p; })}>Anterior</Button>
            <span className="text-sm self-center">Página {page + 1}</span>
            <Button variant="outline" disabled={(page + 1) * PAGE >= q.data.count} onClick={() => setParams((p) => { p.set('page', String(page + 1)); return p; })}>Seguinte</Button>
          </div>
        </>
      )}
    </section>
  );
}

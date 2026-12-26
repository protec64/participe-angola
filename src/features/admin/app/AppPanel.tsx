import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, BellRing, CheckCircle2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { installApp, useInstallState } from './install';
import { disablePush, enablePush, readPushState, testPush, type PushState } from './push';

const pushHelp: Record<Exclude<PushState, 'on' | 'off'>, string> = {
  unsupported: 'Este navegador não permite notificações. No Android use o Chrome; no iPhone, instale primeiro o aplicativo.',
  framed: 'Abra o painel no endereço publicado do site para ativar as notificações.',
  blocked: 'As notificações estão bloqueadas. Permita-as nas definições do navegador para este site.',
};

/** Install and notification controls of the administration panel. */
export function AppPanel() {
  const install = useInstallState();
  const qc = useQueryClient();
  const [message, setMessage] = useState('');
  const push = useQuery({ queryKey: ['admin-push-state'], queryFn: readPushState, staleTime: Infinity, retry: false });
  const refresh = () => qc.invalidateQueries({ queryKey: ['admin-push-state'] });
  const enable = useMutation({ mutationFn: enablePush, onSuccess: () => { setMessage('Notificações ativas neste dispositivo.'); refresh(); } });
  const disable = useMutation({ mutationFn: disablePush, onSuccess: () => { setMessage('Notificações desativadas neste dispositivo.'); refresh(); } });
  const test = useMutation({ mutationFn: testPush, onSuccess: () => setMessage('Notificação de teste enviada. Deve aparecer em alguns segundos.') });
  const error = enable.error ?? disable.error ?? test.error ?? push.error;
  const busy = enable.isPending || disable.isPending || test.isPending;
  const state = push.data;

  return (
    <section aria-label="Aplicativo e notificações" className="bg-card border rounded-xl p-4 mb-6 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {install === 'installed' ? (
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-4 h-4 text-primary" aria-hidden="true" />Aplicativo instalado</span>
        ) : (
          <Button variant="outline" disabled={install !== 'available'} onClick={async () => { if (await installApp()) setMessage('Aplicativo instalado.'); }}>
            <Download className="w-4 h-4" aria-hidden="true" />Instalar aplicativo
          </Button>
        )}
        {state === 'on' ? (
          <>
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><BellRing className="w-4 h-4 text-primary" aria-hidden="true" />Notificações ativas</span>
            <Button disabled={busy} onClick={() => { setMessage(''); test.mutate(); }}>Testar notificação</Button>
            <Button variant="outline" disabled={busy} onClick={() => { setMessage(''); disable.mutate(); }}>Desativar</Button>
          </>
        ) : (
          <Button disabled={busy || state !== 'off'} onClick={() => { setMessage(''); enable.mutate(); }}>
            <Bell className="w-4 h-4" aria-hidden="true" />Ativar notificações
          </Button>
        )}
      </div>
      {install === 'manual' && <p className="text-xs text-muted-foreground">Para instalar no Android, abra o painel no Chrome, toque no menu ⋮ e escolha «Instalar aplicativo» ou «Adicionar à tela inicial».</p>}
      {state && state !== 'on' && state !== 'off' && <p className="text-xs text-muted-foreground">{pushHelp[state]}</p>}
      {state === 'off' && <p className="text-xs text-muted-foreground">Receba um aviso neste dispositivo sempre que um cliente enviar um comprovante, mesmo com o painel fechado.</p>}
      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
      {message && !error && <p role="status" className="text-sm">{message}</p>}
    </section>
  );
}

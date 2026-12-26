import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { invoke } from '@/features/checkout/api';
import { Button } from '@/components/ui/button';
export interface PaymentProofsProps { orderId: string }
export function PaymentProofs({ orderId }: PaymentProofsProps) {
  const [url, setUrl] = useState('');
  const proofs = useQuery({ queryKey: ['admin-payment-proofs', orderId], queryFn: async () => {
    const result = await supabase.from('order_payment_proofs').select('id,file_name,mime_type,size_bytes,created_at').eq('order_id', orderId).is('deleted_at', null).order('created_at', { ascending: false }).limit(100);
    if (result.error) throw result.error; return result.data;
  }});
  const open = useMutation({ mutationFn: (id: string) => invoke<{ url: string }>('manual-admin', { action: 'proof_url', proof_id: id }), onSuccess: result => setUrl(result.url) });
  return <section className="border rounded-lg p-3 space-y-3"><h3 className="font-semibold">Comprovativos de pagamento</h3><p className="text-xs text-muted-foreground">Verifique o recebimento na conta antes de confirmar o pagamento. O envio do comprovativo não confirma a compra.</p>
    {proofs.isPending ? <p role="status">A carregar comprovativos…</p> : proofs.error ? <div><p role="alert">Não foi possível carregar os comprovativos.</p><Button variant="outline" onClick={() => proofs.refetch()}>Tentar novamente</Button></div> : proofs.data.length === 0 ? <p className="text-sm text-muted-foreground">Sem comprovativos enviados.</p> : proofs.data.map(proof => <div key={proof.id} className="border rounded-lg p-3 space-y-2"><p className="text-sm break-all">{proof.file_name}</p><p className="text-xs text-muted-foreground">{new Date(proof.created_at).toLocaleString('pt-AO', { timeZone: 'Africa/Luanda' })} · {Math.ceil(proof.size_bytes / 1024)} KB</p><Button variant="outline" disabled={open.isPending} onClick={() => { setUrl(''); open.mutate(proof.id); }}>Consultar comprovativo</Button></div>)}
    {url && <a href={url} target="_blank" rel="noopener noreferrer" className="block text-primary underline">Abrir comprovativo (ligação válida durante 1 minuto)</a>}
    {open.error && <p role="alert" className="text-destructive text-sm">{open.error.message}</p>}
  </section>;
}

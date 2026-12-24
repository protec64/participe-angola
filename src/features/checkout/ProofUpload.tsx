import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Upload, LoaderCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { invoke } from './api';
export interface ProofUploadProps { capability: string; received: boolean }
export function ProofUpload({ capability, received }: ProofUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const qc = useQueryClient();
  const upload = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error('Seleccione o comprovativo.');
      const body = new FormData(); body.append('capability', capability); body.append('file', file);
      return invoke<{ ok: boolean }>('payment-proof', body);
    },
    onSuccess: () => { setFile(null); void qc.invalidateQueries({ queryKey: ['receipt', capability] }); },
  });
  const done = received || upload.isSuccess;
  return <section aria-label="Enviar comprovativo" className="border rounded-xl p-4 space-y-3">
    <h2 className="font-semibold">Enviar comprovativo</h2>
    {done && <div role="status" className="rounded-lg bg-accent p-3 text-sm space-y-2"><CheckCircle2 className="w-5 h-5 text-primary"/><p className="font-semibold">Comprovativo recebido com sucesso!</p><p>O seu pagamento encontra-se em verificação.</p><p>O pedido será confirmado após a validação do pagamento.</p></div>}
    <p className="text-xs text-muted-foreground">JPG, PNG ou PDF · até 5 MB. O comprovativo fica associado a este pedido e disponível apenas para verificação pela nossa equipa.</p>
    <label htmlFor="payment-proof-file" className="text-sm block">{done ? 'Enviar outro comprovativo (opcional)' : 'Seleccione o comprovativo'}</label>
    <Input id="payment-proof-file" type="file" accept="image/jpeg,image/png,application/pdf,.jpg,.jpeg,.png,.pdf" className="h-auto min-h-12 py-3 text-xs file:mr-2 file:text-xs" disabled={upload.isPending} onChange={e => {
      upload.reset(); setFileError(''); const next = e.target.files?.[0] ?? null;
      if (next && (next.size === 0 || next.size > 5 * 1024 * 1024 || !['image/jpeg','image/png','application/pdf'].includes(next.type))) { setFile(null); setFileError('Seleccione um ficheiro JPG, PNG ou PDF com até 5 MB.'); return; }
      setFile(next);
    }}/>
    <Button type="button" className="w-full min-h-[52px]" disabled={!file || upload.isPending} onClick={() => upload.mutate()}>{upload.isPending ? <LoaderCircle className="w-4 h-4 animate-spin"/> : <Upload className="w-4 h-4"/>}{upload.isPending ? 'A enviar comprovativo…' : 'Enviar comprovativo'}</Button>
    {(fileError || upload.error) && <p role="alert" className="text-sm text-destructive">{fileError || upload.error?.message}</p>}
  </section>;
}

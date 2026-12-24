import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Upload, LoaderCircle, CheckCircle2, Camera, Image, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { invoke } from './api';
export interface ProofUploadProps { capability: string; received: boolean }
export function ProofUpload({ capability, received }: ProofUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const camera = useRef<HTMLInputElement>(null), gallery = useRef<HTMLInputElement>(null), pdf = useRef<HTMLInputElement>(null);
  const qc = useQueryClient();
  const upload = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error('Seleccione o comprovativo.');
      const body = new FormData(); body.append('capability', capability); body.append('file', file);
      return invoke<{ ok: boolean }>('payment-proof', body);
    },
    onSuccess: () => { setFile(null); void qc.invalidateQueries({ queryKey: ['receipt', capability] }); },
  });
  function selectFile(next: File | null) {
    upload.reset(); setFileError('');
    if (next && (next.size === 0 || next.size > 5 * 1024 * 1024 || !['image/jpeg','image/png','application/pdf'].includes(next.type))) { setFile(null); setFileError('Seleccione um ficheiro JPG, PNG ou PDF com até 5 MB.'); return; }
    setFile(next);
  }
  const done = received || upload.isSuccess;
  return <section aria-label="Enviar comprovativo" className="space-y-2.5 pt-2">
    <h2 className="text-xs font-semibold">Envie o comprovativo de pagamento</h2>
    {done && <div role="status" className="rounded-lg bg-accent p-3 text-xs space-y-2"><CheckCircle2 className="w-5 h-5 text-primary"/><p className="font-semibold">Comprovativo recebido com sucesso!</p><p>O seu pagamento encontra-se em verificação.</p><p>O pedido será confirmado após a validação do pagamento.</p></div>}
    <input ref={camera} type="file" aria-label="Tirar uma fotografia" accept="image/jpeg,image/png" capture="environment" hidden onChange={e => selectFile(e.target.files?.[0]??null)}/>
    <input ref={gallery} type="file" aria-label="Seleccione o comprovativo" accept="image/jpeg,image/png,application/pdf,.jpg,.jpeg,.png,.pdf" hidden onChange={e => selectFile(e.target.files?.[0]??null)}/>
    <input ref={pdf} type="file" aria-label="Anexar um ficheiro PDF" accept="application/pdf,.pdf" hidden onChange={e => selectFile(e.target.files?.[0]??null)}/>
    {[{label:'Tirar uma fotografia',Icon:Camera,ref:camera},{label:'Escolher uma imagem da galeria',Icon:Image,ref:gallery},{label:'Anexar um ficheiro PDF',Icon:FileText,ref:pdf}].map(item => <Button key={item.label} type="button" variant="outline" className="w-full min-h-10 justify-start text-[11px] font-normal" disabled={upload.isPending} onClick={() => item.ref.current?.click()}><item.Icon className="w-4 h-4 text-muted-foreground"/>{item.label}</Button>)}
    <p className="text-[10px] text-muted-foreground">JPG, JPEG, PNG ou PDF · até 5 MB. Envio privado à nossa equipa.</p>
    {file && <p className="text-xs break-all text-primary">Seleccionado: {file.name}</p>}
    <Button type="button" className="w-full min-h-11 text-xs" disabled={!file || upload.isPending} onClick={() => upload.mutate()}>{upload.isPending ? <LoaderCircle className="w-4 h-4 animate-spin"/> : <Upload className="w-4 h-4"/>}{upload.isPending ? 'A enviar comprovativo…' : 'Enviar comprovativo'}</Button>
    {(fileError || upload.error) && <p role="alert" className="text-xs text-destructive">{fileError || upload.error?.message}</p>}
  </section>;
}

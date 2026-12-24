import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money } from './types';

export interface PaymentOptionsProps { totalCents: number }
function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copy() {
    setCopied(false); setError(false);
    try { await navigator.clipboard.writeText(value); setCopied(true); }
    catch { setError(true); }
  }
  return <div><Button type="button" variant="outline" className="w-full min-h-11" onClick={copy}>{copied ? <Check className="w-4 h-4"/> : <Copy className="w-4 h-4"/>}{label}</Button>{copied && <p role="status" className="text-xs text-primary mt-1">Copiado!</p>}{error && <p role="alert" className="text-xs text-destructive mt-1">Não foi possível copiar. Seleccione e copie o dado apresentado.</p>}</div>;
}
const expressSteps = ['Abra a aplicação MULTICAIXA Express.', 'Seleccione a opção Transferência Express.', 'Introduza o número de telemóvel indicado.', 'Introduza o valor total do pedido.', 'Confira os dados do destinatário e confirme a transferência.', 'Envie o comprovativo de pagamento.'];
const bankSteps = ['Abra a aplicação do seu banco ou o MULTICAIXA Express.', 'Seleccione a opção de transferência por IBAN.', 'Introduza o IBAN indicado.', 'Introduza o valor total do pedido.', 'Confira os dados do beneficiário e confirme a transferência.', 'Envie o comprovativo de pagamento.'];
export function PaymentOptions({ totalCents }: PaymentOptionsProps) {
  return <div className="space-y-4">
    <div className="rounded-xl border bg-accent p-4 text-center space-y-2"><p className="text-sm text-muted-foreground">Valor total a pagar</p><p className="text-2xl font-bold tabular-nums">{money(totalCents)}</p><CopyButton label="Copiar valor" value={(totalCents / 100).toFixed(2).replace('.', ',')}/></div>
    {[{ title: 'MULTICAIXA Express', label: 'Número de telemóvel', value: '946 119 156', copy: '946119156', holder: 'Maurício C.', button: 'Copiar número', steps: expressSteps }, { title: 'Transferência Bancária (IBAN)', label: 'IBAN', value: 'AO06 0005 0000 1490 5813 1011 5', copy: 'AO06000500001490581310115', holder: 'Maurício Caveto Sanbuanda Calembe', button: 'Copiar IBAN', steps: bankSteps }].map((option, index) => <section key={option.title} aria-label={option.title} className="border rounded-xl p-4 space-y-3">
      <h2 className="font-semibold text-base"><span className="text-primary">Opção {index + 1}</span> — {option.title}</h2>
      <dl className="text-sm space-y-2"><div><dt className="text-muted-foreground text-xs">{option.label}</dt><dd className="font-semibold select-all break-words mt-1">{option.value}</dd></div><div><dt className="text-muted-foreground text-xs">Titular</dt><dd className="mt-1">{option.holder}</dd></div></dl>
      <CopyButton label={option.button} value={option.copy}/>
      <details><summary className="text-sm font-medium cursor-pointer py-2 focus-visible:outline focus-visible:outline-primary">Como pagar</summary><ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground pt-2">{option.steps.map(step => <li key={step}>{step}</li>)}</ol></details>
    </section>)}
  </div>;
}

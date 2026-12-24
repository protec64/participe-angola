import { useState } from 'react';
import { Copy, Check, Smartphone, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { money } from './types';
import multicaixaLogo from '@/assets/multicaixa-express-logo.jpg.asset.json';

export interface PaymentOptionsProps { totalCents: number }
function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copy() {
    setCopied(false); setError(false);
    try { await navigator.clipboard.writeText(value); setCopied(true); }
    catch { setError(true); }
  }
  return <div className="shrink-0"><Button type="button" aria-label={label} variant="outline" size="sm" className="h-9 gap-1.5 px-2.5 text-[11px] bg-muted/50" onClick={copy}>{copied ? <Check className="w-3.5 h-3.5"/> : <Copy className="w-3.5 h-3.5"/>}{copied ? 'Copiado' : 'Copiar'}</Button>{copied && <span role="status" className="sr-only">Copiado!</span>}{error && <p role="alert" className="text-[10px] text-destructive max-w-24 mt-1">Seleccione e copie manualmente.</p>}</div>;
}
const options = [
  { title: 'MULTICAIXA Express', label: 'Número de telemóvel para transferência', value: '946 119 156', copy: '946119156', holder: 'Maurício C.', button: 'Copiar número', Icon: Smartphone, steps: ['Abra a aplicação MULTICAIXA Express.', 'Seleccione a opção Transferência Express.', 'Introduza o número de telemóvel indicado.', 'Introduza o valor total do pedido.', 'Confira os dados do destinatário e confirme a transferência.', 'Envie o comprovativo de pagamento.'] },
  { title: 'Transferência Bancária', label: 'IBAN para transferência', value: 'AO06 0005 0000 1490 5813 1011 5', copy: 'AO06000500001490581310115', holder: 'Maurício Caveto Sanbuanda Calembe', button: 'Copiar IBAN', Icon: Landmark, steps: ['Abra a aplicação do seu banco ou o MULTICAIXA Express.', 'Seleccione a opção de transferência por IBAN.', 'Introduza o IBAN indicado.', 'Introduza o valor total do pedido.', 'Confira os dados do beneficiário e confirme a transferência.', 'Envie o comprovativo de pagamento.'] },
] as const;
export function PaymentOptions({ totalCents }: PaymentOptionsProps) {
  const [selected, setSelected] = useState(0);
  const option = options[selected];
  return <div className="space-y-3">
    <p className="text-[11px] text-muted-foreground">Escolha a forma de pagamento para concluir o seu pedido.</p>
    <div role="group" aria-label="Formas de pagamento" className="grid grid-cols-2 gap-2">
      {options.map((item, index) => <button key={item.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={cn('border rounded-lg min-h-20 px-2 py-3 flex flex-col items-center justify-center gap-2 focus-visible:outline focus-visible:outline-primary transition-colors',selected===index ? 'border-primary bg-accent' : 'bg-card')}>{index === 0 ? <img src={multicaixaLogo.url} alt="" width={40} height={40} className="w-10 h-10 rounded-lg object-contain"/> : <item.Icon className="w-7 h-7 text-primary" aria-hidden="true"/>}<span className="text-[11px] font-semibold">{item.title}</span></button>)}
    </div>
    <section aria-label={option.title} className="border rounded-lg divide-y px-3">
      <div className="flex justify-between gap-2 items-center py-3"><div className="min-w-0"><p className="text-[10px] text-muted-foreground mb-1">{option.label}</p><p className={cn('font-bold select-all break-words',selected===0 ? 'text-xl tracking-wide' : 'text-sm')}>{option.value}</p></div><CopyButton key={option.button} label={option.button} value={option.copy}/></div>
      <div className="py-3"><p className="text-[10px] text-muted-foreground mb-1">Titular</p><p className="font-medium text-xs">{option.holder}</p></div>
      <div className="flex justify-between gap-2 items-center py-3"><div><p className="text-[10px] text-muted-foreground mb-1">Valor exacto a pagar</p><p className="font-bold text-base">{money(totalCents)}</p></div><CopyButton label="Copiar valor" value={(totalCents / 100).toFixed(2).replace('.', ',')}/></div>
    </section>
    <section className="pt-1"><h2 className="text-xs font-semibold mb-3">Como efectuar o pagamento</h2><ol className="space-y-2">{option.steps.map((step,index) => <li key={step} className="flex gap-2 items-start text-[11px] leading-4"><span className="bg-accent text-primary rounded-full w-4 h-4 shrink-0 text-center text-[10px]">{index+1}</span><span>{step}</span></li>)}</ol><p className="text-[10px] text-muted-foreground mt-3 leading-4">Nunca partilhe o seu PIN ou códigos de segurança. Confira o destinatário antes de transferir.</p></section>
  </div>;
}

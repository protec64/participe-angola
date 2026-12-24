import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery,useMutation } from '@tanstack/react-query';
import { CheckCircle2,MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { capability,invoke } from '@/features/checkout/api';
import type { ReceiptResponse } from '@/features/checkout/types';
import { statusLabels } from '@/features/checkout/types';
import { PaymentOptions } from '@/features/checkout/PaymentOptions';
import { ProofUpload } from '@/features/checkout/ProofUpload';
import { ReceiptSummary } from '@/features/checkout/Summary';
import { OrderLoading } from '@/features/checkout/OrderLoading';
import { onConsentChange } from '@/lib/consent';
import { currentPermission,trackOrderEvent } from '@/features/tracking/tracker';
export default function OrderReceipt(){const {id='1'}=useParams();const cap=capability(id);
 async function syncConsent(){await invoke('manual-checkout',{action:'consent',capability:cap,...await currentPermission()});}
 const query=useQuery({queryKey:['receipt',cap],queryFn:async()=>{await syncConsent();return invoke<ReceiptResponse>('manual-checkout',{action:'receipt',capability:cap});},refetchInterval:30000,refetchIntervalInBackground:false});
 useEffect(()=>onConsentChange(()=>{void syncConsent().catch(()=>query.refetch());}),[cap]);
 // Lead in the browser: once per order on this device, never again on reload. The server sent the same event ID.
 const order=query.data?.order;const leadId=query.data?.events?.Lead;const purchaseId=query.data?.events?.Purchase;
 useEffect(()=>{if(order&&['paid','preparing','shipped','delivered'].includes(order.status))void trackOrderEvent('Purchase',purchaseId,order);},[order,purchaseId]);
 useEffect(()=>{if(order)void trackOrderEvent('Lead',leadId,order);},[order,leadId]);
 const contact=useMutation({mutationFn:async()=>{await syncConsent();return invoke<ReceiptResponse>('manual-checkout',{action:'contact',capability:cap,event_id:crypto.randomUUID()});},onSuccess:r=>{if(r.order)void trackOrderEvent('Contact',r.events?.Contact,r.order);}});
 function openWhatsApp(){if(!query.data?.whatsapp_url)return;window.open(query.data.whatsapp_url,'_blank','noopener,noreferrer');contact.mutate();}
 return <main className="checkout-theme min-h-screen bg-background text-foreground px-4 py-6 md:py-12"><section className="max-w-lg mx-auto bg-card border rounded-xl p-5 md:p-7 space-y-5">{query.isPending?<OrderLoading/>:query.error?<><p role="alert">{query.error.message}</p><Button onClick={()=>query.refetch()}>Tentar novamente</Button></>:query.data.order?<><CheckCircle2 className="w-12 h-12 text-primary mx-auto"/><div className="text-center"><h1 className="text-xl font-semibold">{['paid','preparing','shipped','delivered'].includes(query.data.order.status)?'Pagamento confirmado':query.data.order.status==='cancelled'?'Encomenda cancelada':'Conclua o pagamento do seu pedido'}</h1><p className="text-sm mt-2">Encomenda nº <strong>#{query.data.order.order_number}</strong></p></div><ReceiptSummary order={query.data.order}/><p className="text-xs font-semibold text-center bg-accent rounded-lg py-2">{statusLabels[query.data.order.status]}</p>{['awaiting_payment','in_service'].includes(query.data.order.status)&&<><PaymentOptions totalCents={query.data.order.total_cents}/><ProofUpload capability={cap} received={query.data.proof_received??false}/></>}<Button className="w-full h-auto min-h-[52px] rounded-xl py-3 whitespace-normal leading-5" disabled={!query.data.whatsapp_url} onClick={openWhatsApp}><MessageCircle className="w-5 h-5 shrink-0"/>Contactar a equipa pelo WhatsApp</Button>{contact.error&&<p role="alert" className="text-xs text-destructive">O WhatsApp foi aberto, mas o clique não ficou registado. <button className="underline" onClick={()=>contact.mutate()}>Tentar registar novamente</button></p>}</>:<><h1 className="font-semibold text-xl">Nenhuma encomenda neste dispositivo</h1><a className="underline" href={`/checkout/${id}`+window.location.search}>Voltar ao checkout</a></>}</section><footer className="text-center text-xs text-muted-foreground mt-5"><a href={'/privacidade'+window.location.search}>Privacidade</a></footer></main>;
}

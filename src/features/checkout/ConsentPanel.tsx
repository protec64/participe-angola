import { useEffect,useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Dialog,DialogContent,DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { onConsentChange,readChoice,saveChoices } from '@/lib/consent';
import { revokePixel } from './MetaPixel';
export function ConsentPanel(){
 const [open,setOpen]=useState(false);const [settings,setSettings]=useState(false);const [analytics,setAnalytics]=useState(false);const [ads,setAds]=useState(false);const {pathname}=useLocation();
 const commerce=pathname.startsWith('/checkout/')||pathname.startsWith('/encomenda/');
 const gpc=(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl===true;
 // Open preferences only on request; hiding the notice never grants consent.
 useEffect(()=>onConsentChange(()=>{if(readChoice('advertising')!=='granted')revokePixel();}),[]);
 function show(){setAnalytics(readChoice('analytics')==='granted');setAds(readChoice('advertising')==='granted');setSettings(true);setOpen(true);}
 function save(a:boolean,b:boolean){saveChoices({analytics:a?'granted':'denied',advertising:b?'granted':'denied'});setOpen(false);setSettings(false);}
 const content=<><h2 id="consent-title" className="font-semibold text-lg">As suas preferências de privacidade</h2><p id="consent-description" className="text-sm text-muted-foreground">Contamos visitas sem o identificar. Se aceitar, medimos cliques e acções para melhorar o site. A publicidade usa cookies e dados autorizados para medir os anúncios. Pode encomendar mesmo recusando.</p><a className="underline text-sm" href={'/privacidade'+window.location.search}>Ler política de privacidade</a>{settings?<div className="space-y-4"><p className="text-sm">Essenciais — sempre activos, para recuperar a encomenda.</p><label className="flex justify-between gap-4 text-sm">Estatísticas, fornecidas por Lovable<Switch checked={analytics} disabled={gpc} onCheckedChange={setAnalytics}/></label><label className="flex justify-between gap-4 text-sm">Publicidade, fornecida por UTMify (Meta desactivada)<Switch checked={ads} disabled={gpc} onCheckedChange={setAds}/></label>{gpc&&<p className="text-sm">Aplica-se o sinal de privacidade do navegador.</p>}<Button onClick={()=>save(analytics,ads)}>Guardar preferências</Button></div>:<><div className="grid grid-cols-2 gap-3"><Button variant="outline" onClick={()=>save(false,false)}>Recusar tudo</Button><Button variant="outline" onClick={()=>save(true,true)}>Aceitar tudo</Button></div><Button variant="ghost" onClick={show}>Definições de cookies</Button></>}</>;
 return <div className={commerce?"checkout-theme bg-background text-foreground pt-1 pb-1":""}><button className={commerce?"block mx-auto text-xs text-muted-foreground underline mb-5":"fixed bottom-2 left-2 z-40 bg-card text-card-foreground border rounded-md px-3 py-1 text-xs shadow-sm"} onClick={show}>Definições de cookies</button>{pathname==='/privacidade'||commerce?open&&<section className="bg-card text-card-foreground border rounded-lg m-4 p-5 space-y-4">{content}</section>:<Dialog open={open}><DialogContent aria-describedby="consent-description" className="bg-card text-card-foreground [&>button]:hidden" onEscapeKeyDown={e=>e.preventDefault()} onPointerDownOutside={e=>e.preventDefault()}><DialogTitle className="sr-only">As suas preferências de privacidade</DialogTitle>{content}</DialogContent></Dialog>}</div>;
}

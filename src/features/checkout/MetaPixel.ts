import { canTrack,readChoice } from '@/lib/consent';
type Pixel=((...args:unknown[])=>void)&{callMethod?:(...args:unknown[])=>void;queue:unknown[][];push?:Pixel;loaded:boolean;version:string};
declare global {interface Window {fbq?:Pixel;_fbq?:Pixel}}
let installed='';const emitted=new Set<string>();
export async function pixelEvent(pixelId:string,name:string,id:string,params:Record<string,unknown>={}){
 // Meta remains disabled until the owner explicitly requests activation.
 const enabled=false;
 if(!enabled||!pixelId||readChoice('advertising')!=='granted'||!await canTrack('advertising'))return;
 if(!window.fbq){const fbq:Pixel=Object.assign(function(...args:unknown[]){if(fbq.callMethod)fbq.callMethod.apply(fbq,args);else fbq.queue.push(args);},{queue:[] as unknown[][],loaded:true,version:'2.0'});fbq.push=fbq;window.fbq=fbq;window._fbq=fbq;const script=document.createElement('script');script.src='https://connect.facebook.net/en_US/fbevents.js';script.async=true;document.head.appendChild(script);}
 if(installed!==pixelId){window.fbq('init',pixelId,{}, {agent:'lovable'});installed=pixelId;}
 if(emitted.has(id))return;emitted.add(id);window.fbq('consent','grant');window.fbq('track',name,params,{eventID:id});
}
export function revokePixel(){window.fbq?.('consent','revoke');}

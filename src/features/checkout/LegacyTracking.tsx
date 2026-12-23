import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canTrack,onConsentChange,readChoice } from '@/lib/consent';
let installed=false;
export function LegacyTracking(){const {pathname}=useLocation();useEffect(()=>{const commerce=pathname.startsWith('/checkout')||pathname.startsWith('/encomenda')||pathname.startsWith('/admin')||pathname.startsWith('/auth');if(commerce)return;async function init(){if(installed||readChoice('advertising')!=='granted'||!await canTrack('advertising'))return;installed=true;(window as Window&{pixelId?:string}).pixelId='699aaa1a40bb230ab14a0fc1';for(const src of ['https://cdn.utmify.com.br/scripts/pixel/pixel.js','https://cdn.utmify.com.br/scripts/utms/latest.js']){const s=document.createElement('script');s.src=src;s.async=true;s.defer=true;s.setAttribute('data-utmify-prevent-xcod-sck','');s.setAttribute('data-utmify-prevent-subids','');document.head.appendChild(s);}}
 void init();return onConsentChange(()=>{if(installed&&readChoice('advertising')!=='granted')window.location.reload();else void init();});},[pathname]);return null;}

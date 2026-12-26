import { useSyncExternalStore } from 'react';

/** Chrome's install offer; not part of the standard DOM typings. */
interface InstallPromptEvent extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }
export type InstallState = 'available' | 'installed' | 'manual';

let offer: InstallPromptEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(listener => listener());

// Registered when the module loads, because the browser may make its offer before the panel renders.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); offer = event as InstallPromptEvent; emit(); });
  window.addEventListener('appinstalled', () => { offer = null; installed = true; emit(); });
}

function standalone(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}
function state(): InstallState { return installed || standalone() ? 'installed' : offer ? 'available' : 'manual'; }

export function useInstallState(): InstallState {
  return useSyncExternalStore(listener => { listeners.add(listener); return () => { listeners.delete(listener); }; }, state);
}

/** Shows the browser's own install dialog; resolves to whether the administrator accepted. */
export async function installApp(): Promise<boolean> {
  if (!offer) return false;
  const current = offer; offer = null;
  await current.prompt();
  const { outcome } = await current.userChoice;
  emit();
  return outcome === 'accepted';
}

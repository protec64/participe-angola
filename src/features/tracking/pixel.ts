// Meta Pixel in the browser. Loaded once, only when advertising measurement is permitted.
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: Pixel;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};
declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

let initialised = '';
const emitted = new Set<string>();

function install() {
  if (window.fbq) return;
  const fbq: Pixel = Object.assign(
    function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue.push(args);
    },
    { queue: [] as unknown[][], loaded: true, version: '2.0' },
  );
  fbq.push = fbq;
  // Page views are sent explicitly with a shared event ID; the automatic ones would duplicate them.
  fbq.disablePushState = true;
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement('script');
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  script.async = true;
  document.head.appendChild(script);
}

/** Sends one browser event. The same event name and ID go to the server, so Meta counts the pair once. */
export function pixelTrack(pixelId: string, name: string, eventId: string, params: Record<string, unknown> = {}) {
  if (!/^[0-9]{5,30}$/.test(pixelId)) return;
  install();
  if (initialised !== pixelId) {
    // No automatic button or page-metadata events: only the events configured for this site are sent.
    window.fbq!('set', 'autoConfig', false, pixelId);
    window.fbq!('init', pixelId, {}, { agent: 'lovable' });
    initialised = pixelId;
  }
  const key = `${name}:${eventId}`;
  if (emitted.has(key)) return;
  emitted.add(key);
  window.fbq!('consent', 'grant');
  window.fbq!('track', name, params, { eventID: eventId });
}

export function revokePixel() {
  window.fbq?.('consent', 'revoke');
}

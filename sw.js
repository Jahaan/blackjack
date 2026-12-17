// Offline support: keep a copy of every page and icon. Online, always fetch the latest (and refresh the copy);
// offline, serve the saved copy. Your stats live in the browser's localStorage, so they work offline too.
const CACHE = 'count-trainer-v1';
const PAGES = ['/', '/trainer', '/manifest.webmanifest', '/icons/icon-180.png', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const key = url => {                     // /trainer.html, /trainer?x and /trainer share one saved copy
  const u = new URL(url);
  let p = u.pathname.replace(/\.html$/, '');
  if (p === '/index') p = '/';
  return p;
};
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.startsWith('/api/')) return;      // sync calls always go to the network
  const k = key(req.url);
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && !res.redirected) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(k, copy)); }
      return res;
    }).catch(() => caches.match(k).then(hit => hit || caches.match(req.mode === 'navigate' ? '/trainer' : k)).then(hit => hit || Response.error()))
  );
});

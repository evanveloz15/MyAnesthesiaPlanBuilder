/* Keeps a copy so the page opens with no signal. Online, the newest version always wins. */
const C = 'map-v6-1-1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png', 'favicon.svg'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k.startsWith('map-')).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const net = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(key, k)); } return r; });
  e.respondWith(Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))]).catch(async () => (await caches.match(key)) || net));
});

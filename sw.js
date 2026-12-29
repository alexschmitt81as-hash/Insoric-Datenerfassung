/* Startet die App auch ohne Internet. Neue Fassungen von GitHub haben immer Vorrang. */
const NAME = 'messprotokoll-v3';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'jspdf.umd.min.js', 'pdf.js?v=3'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('messprotokoll-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(NAME), key = r.mode === 'navigate' ? './' : r;
    const net = fetch(r).then(async a => { if (a.ok) await cache.put(key, a.clone()); return a; });
    net.catch(() => {});
    const slow = new Promise((_, no) => setTimeout(no, 4000));
    try { return await Promise.race([net, slow]); }
    catch { return await cache.match(key) || net; }
  })());
});

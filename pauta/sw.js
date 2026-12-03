// Service worker de Pauta de Producción SH: red primero, copia local solo como respaldo sin internet.
const CACHE = 'pauta-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // los datos (Apps Script) siempre en vivo
  e.respondWith(
    fetch(req).then(res => { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return res; })
              .catch(() => caches.match(req))
  );
});

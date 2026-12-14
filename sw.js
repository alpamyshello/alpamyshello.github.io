// Офлайн: сначала сеть (чтобы обновления приходили сразу), без сети — сохранённая копия.
const CACHE = 'alpamys-hello-v5';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png','./fonts/manrope-cyrillic-500-normal.woff2','./fonts/manrope-cyrillic-600-normal.woff2','./fonts/manrope-cyrillic-700-normal.woff2','./fonts/manrope-cyrillic-800-normal.woff2','./fonts/manrope-latin-500-normal.woff2','./fonts/manrope-latin-600-normal.woff2','./fonts/manrope-latin-700-normal.woff2','./fonts/manrope-latin-800-normal.woff2','./fonts/press-start-2p-cyrillic-400-normal.woff2','./fonts/press-start-2p-latin-400-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
});

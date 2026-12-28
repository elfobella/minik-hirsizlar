// İnternet yokken de açılsın: önce ağdan taze sürüm, olmazsa kayıtlı kopya.
const AD = 'minik-hirsizlar-1', DOSYA = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('minik-hirsizlar-') && n !== AD).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return; const k = r.mode === 'navigate' && !/\.html$/.test(new URL(r.url).pathname) ? './' : r;
  e.respondWith(fetch(r).then(y => { if (y.ok) { const z = y.clone(); e.waitUntil(caches.open(AD).then(c => c.put(k, z))); } return y; }).catch(() => caches.match(k, { ignoreSearch: true }).then(y => y || Response.error())));
});

const V = 'v3', SHELL = ['/', '/app.css', '/core.js', '/screens.js', '/plan.js', '/sync.js', '/manifest.json', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => 0)))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => clients.claim())
));
// Network first (so updates arrive), but fall back to the saved copy when offline or the network hangs.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const key = r.mode === 'navigate' ? '/' : r;
  e.respondWith(
    Promise.race([fetch(r), new Promise((_, no) => setTimeout(no, 6000))])
      .then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(h => h.put(key, c)); } return x; })
      .catch(() => caches.match(key, { ignoreSearch: true }).then(m => m || Response.error()))
  );
});

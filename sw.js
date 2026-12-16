// App files: network first so updates arrive; cached copy when offline.
// Big files that only change with a new version (engine, icons, samples): cache first.
const CACHE = 'ifcv-v6';
const FILES = ['./', 'index.html', 'app.js', 'worker.js', 'web-ifc.wasm', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'samples/sample-arch.ifc', 'samples/sample-mep.ifc'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isPage = req.mode === 'navigate';
  const isCode = isPage || /\/(index\.html|app\.js|manifest\.webmanifest)?$/.test(url.pathname);
  const put = (res) => { if (res && res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(isPage ? 'index.html' : req, cp)); } return res; };
  if (isCode) {
    const cached = () => caches.match(isPage ? 'index.html' : req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'));
    const net = fetch(req, { cache: 'no-cache' }).then(put);
    // slow network: use the saved copy after 5 seconds if there is one
    const slow = new Promise((res) => setTimeout(res, 5000)).then(() => cached()).then((r) => r || net);
    e.respondWith(Promise.race([net, slow]).catch(() => cached()));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).then(put)));
});

// Päivitä versio aina kun julkaiset muutoksia, niin puhelin hakee uudet tiedostot.
const CACHE = 'salitreeni-v11';
const ASSETS = ['./', './index.html', './app.js', './figs.js', './style.css', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Verkko ensin (päivitykset näkyvät heti), välimuisti jos verkko ei vastaa 3 s:ssa.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req, { cache: 'no-cache' }).then((res) => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      });
      if (!cached) return network;
      const timeout = new Promise((r) => setTimeout(() => r(cached), 3000));
      return Promise.race([network.catch(() => cached), timeout]);
    })
  );
});

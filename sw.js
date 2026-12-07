// Stickreel service worker: caches the whole app so it works offline.
// Bump VERSION when you upload a new release so phones pick up the update.
const VERSION = 'stickreel-v1.0.0';
const FILES = [
  './', './index.html', './styles.css', './manifest.webmanifest',
  './js/main.js', './js/engine.js', './js/audio.js', './js/schema.js', './js/store.js', './js/sample.js', './js/util.js',
  './js/draw/backgrounds.js', './js/draw/characters.js', './js/draw/props.js', './js/draw/camera.js', './js/draw/overlay.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
      return hit || net;
    })
  );
});

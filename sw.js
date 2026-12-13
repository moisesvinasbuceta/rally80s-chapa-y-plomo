const CACHE_NAME = 'rally80s-chapa-y-plomo-v3';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles/app.css',
  './src/platform.js',
  './src/i18n.js',
  './src/assets.js',
  './src/game.js',
  './assets/icon.svg',
  './assets/portraits.jpg',
  './assets/seat127.jpg',
  './assets/seat127_dmg.jpg',
  './assets/r4.jpg',
  './assets/r4_dmg.jpg',
  './assets/fiesta.jpg',
  './assets/fiesta_dmg.jpg',
  './assets/taunus.jpg',
  './assets/taunus_dmg.jpg',
  './assets/audi80.jpg',
  './assets/audi80_dmg.jpg',
  './assets/porsche911.jpg',
  './assets/porsche911_dmg.jpg',
  './assets/testarossa.jpg',
  './assets/testarossa_dmg.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});

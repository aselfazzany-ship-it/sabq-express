self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});
const CACHE_NAME = 'sabq-express-v2';
const PRECACHE_URLS = [
  '/sabq-express/',
  '/sabq-express/index.html',
  '/sabq-express/manifest.json',
  '/sabq-express/icon-192.png',
  '/sabq-express/icon-512.png',
  '/sabq-express/bg-overview-shipments.jpg',
  '/sabq-express/bg-merchants-couriers.jpg',
  '/sabq-express/bg-courier-settlement.jpg',
  '/sabq-express/bg-merchant-settlement.jpg',
  '/sabq-express/bg-treasury.jpg',
  '/sabq-express/bg-areas.jpg',
  '/sabq-express/bg-profits.jpg',
  '/sabq-express/bg-expenses.jpg',
  '/sabq-express/bg-activity-log.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});

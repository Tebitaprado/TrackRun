// TrackRun Service Worker
// Enables background operation, GPS tracking while screen locked, and offline support

const CACHE_NAME = 'trackrun-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap'
];

// Install: cache core assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Activate: clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: network first, fallback to cache
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(res => {
      const clone = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
      return res;
    }).catch(() => caches.match(event.request))
  );
});

// Background Sync: keep session alive
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'KEEP_ALIVE') {
    // Respond to keep-alive pings from the main app
    event.source.postMessage({ type: 'ALIVE', timestamp: Date.now() });
  }
  if (event.data && event.data.type === 'KM_NOTIFICATION') {
    // Show notification for km milestone
    const { km, time } = event.data;
    self.registration.showNotification('TrackRun 🏃', {
      body: `${km} km completado${km > 1 ? 's' : ''} en ${time}`,
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: 'km-milestone',
      renotify: true,
      silent: false,
      vibrate: [200, 100, 200]
    });
  }
});

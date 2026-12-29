const CACHE_NAME = 'calisfight-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './img/male-1.jpg',
  './img/male-2.jpg',
  './img/female-1.jpg',
  './img/female-2.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});

const CACHE_NAME = 'calisfight-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

// Install & langsung aktif tanpa nunggu aplikasi ditutup
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Hapus semua cache versi lama secara otomatis
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// NETWORK FIRST: Selalu ambil versi terbaru dari GitHub kalau ada internet,
// dan baru pakai cache kalau sedang offline.
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

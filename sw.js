const CACHE_NAME = 'gestomed-v1';
const urlsToCache = [
  './GestoMed.html',
  './manifest.json'
];

// Instalar el motor y guardar los archivos en el celular
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Cuando la app pida internet, responder con los archivos guardados (Offline)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});

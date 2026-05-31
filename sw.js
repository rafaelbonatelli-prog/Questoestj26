const CACHE_NAME = 'tjsc-app-v7';
const urlsToCache = [
  './',
  './index.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  // Regra de Ouro: Ignorar requisições POST e ligações à API do Google
  if (event.request.method !== 'GET' || event.request.url.includes('googleapis.com')) {
      return; 
  }
  
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

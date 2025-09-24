self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
  event.waitUntil(
      caches.open('app-cache-v1').then((cache) => {
        return cache.addAll([
          '/',
          '/index.html',
          '/styles.css',
          '/script.js',
          '/vite.svg'
        ]);
      })
  )
  // Perform install steps
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker activating.');
    event.waitUntil(
        self.clients.claim()
          );
    self.addEventListener('fetch', (event) => {
        event.respondWith(
          caches.match(event.request)
            .then((response) => {
              // Cache hit - return response
              if (response) {
                return response;
              }
              return fetch(event.request).catch(() => {
                  catches.match('/offline.html');
              })
            }
          )
        );
    })
})
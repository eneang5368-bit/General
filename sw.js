const CACHE_NAME = 'filehub-pwa-v35';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (
    url.hostname.includes('firebasedatabase.app') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('googleusercontent.com') ||
    e.request.method !== 'GET'
  ) {
    return;
  }

  // Versioned static assets (?v=N, icons, manifest) -> 0ms CACHE-FIRST for instant native launch!
  const isVersionedAsset = url.origin === self.location.origin && (
    url.searchParams.has('v') ||
    /\.(png|jpg|jpeg|webp|svg|ico|json)$/i.test(url.pathname)
  );
  if (isVersionedAsset) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request.url, { cache: 'no-cache' }).then((resp) => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
          }
          return resp;
        });
      })
    );
    return;
  }

  // HTML shell -> STALE-WHILE-REVALIDATE (0ms instant cold start + silent background update!)
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const netPromise = fetch(e.request.url, { cache: 'no-cache' })
        .then((resp) => {
          if (resp && resp.ok && url.origin === self.location.origin) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
          }
          return resp;
        })
        .catch(() => cached);
      return cached || netPromise;
    })
  );
});

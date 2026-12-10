const CACHE_NAME = 'formulas-v106';
const APP_ASSETS = [
  './',
  './index.html',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  './manifest.webmanifest',
  './css/styles.css',
  './css/tailwind.css',
  './js/core/app.js',
  './js/core/engine-3d.js',
  './js/core/registry.js',
  './js/core/var-colors.js',
  './js/formulas/breakdowns.js',
  './js/formulas/drill.js',
  './js/formulas/examples.js',
  './js/formulas/extra-slides.js',
  './js/formulas/mesl-diagrams.js',
  './js/formulas/mesl-drills-calc.js',
  './js/formulas/slide-notes.js',
  './js/problems/problem-caltech.js',
  './js/problems/problem-concepts.js',
  './js/problems/problem-diagrams.js',
  './js/problems/problem-stage.js',
  './js/problems/problems-rs2.js',
  './js/problems/problems-rs3.js',
  './js/problems/problems-rs4.js',
  './js/problems/problems.js',
  './js/subjects/geometry-base.js',
  './js/subjects/math.js',
  './js/subjects/mesl-econ.js',
  './js/subjects/mesl-math-1.js',
  './js/subjects/mesl-math-2.js',
  './js/subjects/mesl-notes.js',
  './js/subjects/mesl-sci-notes.js',
  './js/subjects/mesl-sciences.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS))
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
    fetch(event.request)
      .then((response) => {
        if (response && (response.status === 200 || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return cached;
        })
      )
  );
});
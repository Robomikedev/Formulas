const CACHE_NAME = 'formulas-v64';
const APP_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './registry.js',
  './subjects/math.js',
  './mesl-diagrams.js',
  './subjects/mesl-math-1.js',
  './subjects/mesl-math-2.js',
  './subjects/mesl-econ.js',
  './subjects/mesl-sciences.js',
  './subjects/mesl-notes.js',
  './subjects/mesl-sci-notes.js',
  './problems.js',
  './var-colors.js',
  './slide-notes.js',
  './calc.js',
  './extra-slides.js',
  './breakdowns.js',
  './drill.js',
  './problem-concepts.js',
  './problem-caltech.js',
  './problem-diagrams.js',
  './problem-stage.js',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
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
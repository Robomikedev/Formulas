const CACHE_NAME = 'formulas-v108';
const NAV_TIMEOUT_MS = 2500;

const PRECACHE_ASSETS = [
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

function isHttpUrl(url) {
  return url.protocol === 'http:' || url.protocol === 'https:';
}

function fetchWithTimeout(request, ms) {
  if (typeof AbortController === 'undefined') return fetch(request);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(request, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const local = PRECACHE_ASSETS.filter(u => !/^https?:\/\//i.test(u));
      const remote = PRECACHE_ASSETS.filter(u => /^https?:\/\//i.test(u));
      await cache.addAll(local);
      if (remote.length) {
        await Promise.allSettled(remote.map(u => cache.add(u)));
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith('formulas-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (!isHttpUrl(url)) return;

  const sameOrigin = url.origin === self.location.origin;
  const isNav = req.mode === 'navigate' ||
    (sameOrigin && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')));

  // 1. HTML Navigation: Network-first with short timeout so flaky connections never stall
  if (isNav) {
    event.respondWith(
      fetchWithTimeout(req, NAV_TIMEOUT_MS)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req)
            .then((hit) => hit || caches.match('./index.html'))
            .then((hit) => hit || caches.match('./'))
        )
    );
    return;
  }

  // 2. Static Assets (Same-Origin & Cross-Origin): Cache-first for instant load & weak-network resilience
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});

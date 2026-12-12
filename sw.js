const CACHE_NAME = 'formulas-v153';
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
  './vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  './vendor/katex/katex.min.css',
  './vendor/katex/katex.min.js',
  './js/core/app.js',
  './js/core/diagram-editor.js',
  './js/core/diagram-loader.js',
  './js/core/diagram-manifest.js',
  './js/core/engine-3d.js',
  './js/core/exam-sets.js',
  './js/core/overview-modal.js',
  './js/core/registry.js',
  './js/core/slide-swipe.js',
  './js/core/var-colors.js',
  './js/formulas/breakdowns.js',
  './js/formulas/drill.js',
  './js/formulas/examples.js',
  './js/formulas/extra-slides.js',
  './js/formulas/mesl-diagrams.js',
  './js/formulas/mesl-drills-calc.js',
  './js/formulas/slide-notes.js',
  './js/problems/problem-stage.js',
  './js/problems/problems-rs2.js',
  './js/problems/problems-rs3.js',
  './js/problems/problems-rs4.js',
  './js/problems/problems.js',
  './js/problems/walkthrough-engine.js',
  './js/problems/walkthroughs-b1.js',
  './js/problems/walkthroughs-b2.js',
  './js/problems/walkthroughs-b3.js',
  './js/problems/walkthroughs-b4.js',
  './js/problems/walkthroughs-b5.js',
  './js/problems/walkthroughs-b6.js',
  './js/problems/walkthroughs-b7.js',
  './js/subjects/geometry-base.js',
  './js/subjects/math.js',
  './js/subjects/mesl-econ.js',
  './js/subjects/mesl-math-1.js',
  './js/subjects/mesl-math-2.js',
  './js/subjects/mesl-notes.js',
  './js/subjects/mesl-ode-char.js',
  './js/subjects/mesl-orthogonal-notes.js',
  './js/subjects/mesl-sci-notes.js',
  './js/subjects/mesl-sciences.js',
  './js/subjects/mesl-study-notes.js',
  './js/subjects/pipe-b1.js',
  './js/subjects/pipe-b2.js',
  './js/subjects/pipe-b3.js',
  './js/subjects/pipe-b4.js',
  './js/subjects/pipe-b5.js',
  './js/subjects/pipe-b6.js',
  './js/subjects/pipe-thermo.js',
  './diagrams/formulas/math/circles/annulus.svg',
  './diagrams/formulas/math/circles/arc-length.svg',
  './diagrams/formulas/math/circles/circle-area.svg',
  './diagrams/formulas/math/circles/circle-circumference.svg',
  './diagrams/formulas/math/circles/circular-sector.svg',
  './diagrams/formulas/math/circles/circular-segment.svg',
  './diagrams/formulas/math/circles/ellipse.svg',
  './diagrams/formulas/math/circles/parabolic-segment.svg',
  './diagrams/formulas/math/polygons/polygon-angles.svg',
  './diagrams/formulas/math/polygons/regular-polygon.svg',
  './diagrams/formulas/math/quadrilaterals/parallelogram.svg',
  './diagrams/formulas/math/quadrilaterals/rectangle.svg',
  './diagrams/formulas/math/quadrilaterals/rhombus.svg',
  './diagrams/formulas/math/quadrilaterals/square.svg',
  './diagrams/formulas/math/quadrilaterals/trapezoid.svg',
  './diagrams/formulas/math/triangles/equilateral-triangle.svg',
  './diagrams/formulas/math/triangles/heron.svg',
  './diagrams/formulas/math/triangles/law-of-cosines.svg',
  './diagrams/formulas/math/triangles/law-of-sines.svg',
  './diagrams/formulas/math/triangles/pythagorean.svg',
  './diagrams/formulas/math/triangles/triangle-area.svg',
  './diagrams/formulas/math/triangles/triangle-circumradius.svg',
  './diagrams/formulas/math/triangles/triangle-inradius.svg',
  './diagrams/formulas/math/triangles/triangle-sas.svg',
  './diagrams/formulas/math/triangles/triangle-semiperimeter.svg'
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

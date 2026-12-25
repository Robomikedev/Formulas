const CACHE_NAME = 'formulas-v243';
const NAV_TIMEOUT_MS = 2500;

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  './manifest.webmanifest',
  './css/fonts.css',
  './css/styles.css',
  './css/tailwind.css',
  './vendor/fonts/jetbrains-mono-greek-wght-normal.woff2',
  './vendor/fonts/jetbrains-mono-latin-ext-wght-normal.woff2',
  './vendor/fonts/jetbrains-mono-latin-wght-normal.woff2',
  './vendor/fonts/lcd-5x7.woff2',
  './vendor/fonts/space-grotesk-latin-ext-wght-normal.woff2',
  './vendor/fonts/space-grotesk-latin-wght-normal.woff2',
  './vendor/fonts/stix-two-text-greek-400-italic.woff2',
  './vendor/fonts/stix-two-text-greek-400-normal.woff2',
  './vendor/fonts/stix-two-text-greek-600-italic.woff2',
  './vendor/fonts/stix-two-text-greek-600-normal.woff2',
  './vendor/fonts/stix-two-text-latin-400-italic.woff2',
  './vendor/fonts/stix-two-text-latin-400-normal.woff2',
  './vendor/fonts/stix-two-text-latin-600-italic.woff2',
  './vendor/fonts/stix-two-text-latin-600-normal.woff2',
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
  './js/core/calc-view.js',
  './js/core/diagram-editor.js',
  './js/core/diagram-loader.js',
  './js/core/diagram-manifest.js',
  './js/core/engine-3d.js',
  './js/core/formula-editor.js',
  './js/core/overview-modal.js',
  './js/core/pack-loader.js',
  './js/core/registry.js',
  './js/core/scene-3d.js',
  './js/core/search.js',
  './js/core/sheet-order.js',
  './js/core/slide-swipe.js',
  './js/core/spotlight.js',
  './js/core/studio-2d.js',
  './js/core/studio-3d.js',
  './js/core/var-colors.js',
  './js/formulas/breakdowns.js',
  './js/formulas/calc-tech.js',
  './js/formulas/drill.js',
  './js/formulas/examples.js',
  './js/formulas/extra-slides.js',
  './js/formulas/formula-details.js',
  './js/formulas/formula-overrides.js',
  './js/formulas/md-drills.js',
  './js/formulas/mesl-diagrams.js',
  './js/formulas/mesl-drills-calc.js',
  './js/formulas/scene-3d-overrides.js',
  './js/formulas/slide-notes.js',
  './js/formulas/symbol-notes.js',
  './js/subjects/cs-mdsp.js',
  './js/subjects/cs-mesl.js',
  './js/subjects/cs-pipe.js',
  './js/subjects/details-math.js',
  './js/subjects/details-mdsp.js',
  './js/subjects/details-pipe.js',
  './js/subjects/geometry-base.js',
  './js/subjects/math.js',
  './js/subjects/mdsp-b1.js',
  './js/subjects/mdsp-b2.js',
  './js/subjects/mdsp-b3.js',
  './js/subjects/mdsp-b4.js',
  './js/subjects/mdsp-b5.js',
  './js/subjects/mdsp-b6.js',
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
  './js/subjects/pipe-thermo.js'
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
  if (event.request.url.includes('/__local/')) return;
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


// ---- Offline diagrams --------------------------------------------------------
// Diagrams are not in PRECACHE_ASSETS (about 1,400 SVGs, around 6 MB), so a fresh install
// would show blank diagrams offline until each one had been viewed online.
// The page sends { type: 'cache-diagrams' } after load. This reads the diagram manifest and
// downloads any diagram missing from the cache, a few at a time. The app works during the
// download, failures are skipped, and diagrams already cached are not downloaded again.
const DIAGRAM_BATCH = 6;
let diagramJob = null;

async function cacheAllDiagrams() {
  const cache = await caches.open(CACHE_NAME);
  const manifestRes = (await cache.match('./js/core/diagram-manifest.js')) ||
    (await fetch('./js/core/diagram-manifest.js'));
  if (!manifestRes || !manifestRes.ok) return { cached: 0, total: 0 };
  const text = await manifestRes.clone().text();
  const paths = [...new Set(text.match(/diagrams\/[A-Za-z0-9_./-]+\.svg/g) || [])].map(p => './' + p);

  const missing = [];
  for (const p of paths) {
    if (!(await cache.match(p))) missing.push(p);
  }

  let cached = paths.length - missing.length;
  for (let i = 0; i < missing.length; i += DIAGRAM_BATCH) {
    const batch = missing.slice(i, i + DIAGRAM_BATCH);
    const results = await Promise.allSettled(batch.map(async (p) => {
      const res = await fetch(p, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`${res.status} ${p}`);
      await cache.put(p, res);
    }));
    cached += results.filter(r => r.status === 'fulfilled').length;
  }
  return { cached, total: paths.length };
}

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type !== 'cache-diagrams') return;
  if (!diagramJob) {
    diagramJob = cacheAllDiagrams()
      .catch(() => ({ cached: 0, total: 0 }))
      .finally(() => { diagramJob = null; });
  }
  const job = diagramJob.then((result) => {
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: 'diagrams-cached', ...result });
    }
  });
  if (event.waitUntil) event.waitUntil(job);
});

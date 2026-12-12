const CACHE_NAME = 'formulas-v154';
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
  './diagrams/formulas/math/algebra/alg-binomial-cube.svg',
  './diagrams/formulas/math/algebra/alg-binomial-term.svg',
  './diagrams/formulas/math/algebra/alg-binomial-thm.svg',
  './diagrams/formulas/math/algebra/alg-clock.svg',
  './diagrams/formulas/math/algebra/alg-complex-arg.svg',
  './diagrams/formulas/math/algebra/alg-complex-modulus.svg',
  './diagrams/formulas/math/algebra/alg-complex-polar.svg',
  './diagrams/formulas/math/algebra/alg-demoivre-roots.svg',
  './diagrams/formulas/math/algebra/alg-demoivre.svg',
  './diagrams/formulas/math/algebra/alg-diff-squares.svg',
  './diagrams/formulas/math/algebra/alg-discriminant.svg',
  './diagrams/formulas/math/algebra/alg-exp-negative.svg',
  './diagrams/formulas/math/algebra/alg-exp-power.svg',
  './diagrams/formulas/math/algebra/alg-exp-product.svg',
  './diagrams/formulas/math/algebra/alg-exp-quotient.svg',
  './diagrams/formulas/math/algebra/alg-exp-radical.svg',
  './diagrams/formulas/math/algebra/alg-factoring-cubes.svg',
  './diagrams/formulas/math/algebra/alg-matrix-adjoint.svg',
  './diagrams/formulas/math/algebra/alg-matrix-cofactor.svg',
  './diagrams/formulas/math/algebra/alg-matrix-inverse.svg',
  './diagrams/formulas/math/algebra/alg-mixture.svg',
  './diagrams/formulas/math/algebra/alg-perfect-square.svg',
  './diagrams/formulas/math/algebra/alg-pf-linear.svg',
  './diagrams/formulas/math/algebra/alg-pf-quadratic.svg',
  './diagrams/formulas/math/algebra/alg-pf-repeated.svg',
  './diagrams/formulas/math/algebra/alg-quadratic.svg',
  './diagrams/formulas/math/algebra/alg-rate-avg.svg',
  './diagrams/formulas/math/algebra/alg-rate-dist.svg',
  './diagrams/formulas/math/algebra/alg-sig-figs.svg',
  './diagrams/formulas/math/algebra/alg-trinomial-square.svg',
  './diagrams/formulas/math/algebra/alg-var-direct.svg',
  './diagrams/formulas/math/algebra/alg-var-inverse.svg',
  './diagrams/formulas/math/algebra/alg-var-joint.svg',
  './diagrams/formulas/math/algebra/alg-vector-cross-mag.svg',
  './diagrams/formulas/math/algebra/alg-vector-cross.svg',
  './diagrams/formulas/math/algebra/alg-vector-dot-comp.svg',
  './diagrams/formulas/math/algebra/alg-vector-dot.svg',
  './diagrams/formulas/math/algebra/alg-vieta-prod.svg',
  './diagrams/formulas/math/algebra/alg-vieta-sum.svg',
  './diagrams/formulas/math/algebra/alg-work-rate.svg',
  './diagrams/formulas/math/algebra/alg-work-sim.svg',
  './diagrams/formulas/math/analytic-geom/ag-angle-lines.svg',
  './diagrams/formulas/math/analytic-geom/ag-circle-radius.svg',
  './diagrams/formulas/math/analytic-geom/ag-circle-std.svg',
  './diagrams/formulas/math/analytic-geom/ag-conic-disc.svg',
  './diagrams/formulas/math/analytic-geom/ag-coord-area.svg',
  './diagrams/formulas/math/analytic-geom/ag-dir-cosine.svg',
  './diagrams/formulas/math/analytic-geom/ag-dist-2d.svg',
  './diagrams/formulas/math/analytic-geom/ag-dist-3d.svg',
  './diagrams/formulas/math/analytic-geom/ag-ellipse-focus.svg',
  './diagrams/formulas/math/analytic-geom/ag-ellipse-lr.svg',
  './diagrams/formulas/math/analytic-geom/ag-ellipse-std.svg',
  './diagrams/formulas/math/analytic-geom/ag-hyperbola-asymp.svg',
  './diagrams/formulas/math/analytic-geom/ag-hyperbola-focus.svg',
  './diagrams/formulas/math/analytic-geom/ag-hyperbola-std.svg',
  './diagrams/formulas/math/analytic-geom/ag-line-general.svg',
  './diagrams/formulas/math/analytic-geom/ag-line-intercept.svg',
  './diagrams/formulas/math/analytic-geom/ag-line-pt-slope.svg',
  './diagrams/formulas/math/analytic-geom/ag-line-slope-int.svg',
  './diagrams/formulas/math/analytic-geom/ag-midpoint.svg',
  './diagrams/formulas/math/analytic-geom/ag-parabola-area.svg',
  './diagrams/formulas/math/analytic-geom/ag-parabola-horiz.svg',
  './diagrams/formulas/math/analytic-geom/ag-parabola-vert.svg',
  './diagrams/formulas/math/analytic-geom/ag-parallel-lines.svg',
  './diagrams/formulas/math/analytic-geom/ag-polar-dist.svg',
  './diagrams/formulas/math/analytic-geom/ag-polar-x.svg',
  './diagrams/formulas/math/analytic-geom/ag-polar-y.svg',
  './diagrams/formulas/math/analytic-geom/ag-pt-to-line.svg',
  './diagrams/formulas/math/analytic-geom/ag-pt-to-plane.svg',
  './diagrams/formulas/math/analytic-geom/ag-slope.svg',
  './diagrams/formulas/math/circles/annulus.svg',
  './diagrams/formulas/math/circles/arc-length.svg',
  './diagrams/formulas/math/circles/circle-area.svg',
  './diagrams/formulas/math/circles/circle-circumference.svg',
  './diagrams/formulas/math/circles/circular-sector.svg',
  './diagrams/formulas/math/circles/circular-segment.svg',
  './diagrams/formulas/math/circles/ellipse.svg',
  './diagrams/formulas/math/circles/parabolic-segment.svg',
  './diagrams/formulas/math/diff-calc/dc-accel.svg',
  './diagrams/formulas/math/diff-calc/dc-cos.svg',
  './diagrams/formulas/math/diff-calc/dc-critical-pts.svg',
  './diagrams/formulas/math/diff-calc/dc-curvature.svg',
  './diagrams/formulas/math/diff-calc/dc-exp-a.svg',
  './diagrams/formulas/math/diff-calc/dc-exp-e.svg',
  './diagrams/formulas/math/diff-calc/dc-inflection.svg',
  './diagrams/formulas/math/diff-calc/dc-lhopital.svg',
  './diagrams/formulas/math/diff-calc/dc-ln.svg',
  './diagrams/formulas/math/diff-calc/dc-normal-line.svg',
  './diagrams/formulas/math/diff-calc/dc-partial-rates.svg',
  './diagrams/formulas/math/diff-calc/dc-power-rule.svg',
  './diagrams/formulas/math/diff-calc/dc-product-rule.svg',
  './diagrams/formulas/math/diff-calc/dc-quotient-rule.svg',
  './diagrams/formulas/math/diff-calc/dc-radius-curv.svg',
  './diagrams/formulas/math/diff-calc/dc-sec.svg',
  './diagrams/formulas/math/diff-calc/dc-sin.svg',
  './diagrams/formulas/math/diff-calc/dc-tan.svg',
  './diagrams/formulas/math/diff-calc/dc-tangent-line.svg',
  './diagrams/formulas/math/diff-calc/dc-vel.svg',
  './diagrams/formulas/math/int-calc-de/de-2nd-complex.svg',
  './diagrams/formulas/math/int-calc-de/de-2nd-distinct.svg',
  './diagrams/formulas/math/int-calc-de/de-2nd-equal.svg',
  './diagrams/formulas/math/int-calc-de/de-exact.svg',
  './diagrams/formulas/math/int-calc-de/de-homog.svg',
  './diagrams/formulas/math/int-calc-de/de-separable.svg',
  './diagrams/formulas/math/int-calc-de/ic-area-horiz.svg',
  './diagrams/formulas/math/int-calc-de/ic-area-vert.svg',
  './diagrams/formulas/math/int-calc-de/ic-cos.svg',
  './diagrams/formulas/math/int-calc-de/ic-exp-a.svg',
  './diagrams/formulas/math/int-calc-de/ic-exp-e.svg',
  './diagrams/formulas/math/int-calc-de/ic-ln.svg',
  './diagrams/formulas/math/int-calc-de/ic-power.svg',
  './diagrams/formulas/math/int-calc-de/ic-sec2.svg',
  './diagrams/formulas/math/int-calc-de/ic-sin.svg',
  './diagrams/formulas/math/int-calc-de/ic-tan.svg',
  './diagrams/formulas/math/int-calc-de/ic-vol-disk.svg',
  './diagrams/formulas/math/int-calc-de/ic-vol-ring.svg',
  './diagrams/formulas/math/polygons/polygon-angles.svg',
  './diagrams/formulas/math/polygons/polygon-diagonals.svg',
  './diagrams/formulas/math/polygons/regular-polygon.svg',
  './diagrams/formulas/math/prisms-cylinders/truncated-cylinder.svg',
  './diagrams/formulas/math/prisms-cylinders/truncated-tri-prism.svg',
  './diagrams/formulas/math/prob-stat/stat-binomial-dist.svg',
  './diagrams/formulas/math/prob-stat/stat-comb.svg',
  './diagrams/formulas/math/prob-stat/stat-expectation.svg',
  './diagrams/formulas/math/prob-stat/stat-mean.svg',
  './diagrams/formulas/math/prob-stat/stat-perm-alike.svg',
  './diagrams/formulas/math/prob-stat/stat-perm-circle.svg',
  './diagrams/formulas/math/prob-stat/stat-perm.svg',
  './diagrams/formulas/math/prob-stat/stat-prob-comp.svg',
  './diagrams/formulas/math/prob-stat/stat-prob-total.svg',
  './diagrams/formulas/math/prob-stat/stat-rms.svg',
  './diagrams/formulas/math/prob-stat/stat-sd-pop.svg',
  './diagrams/formulas/math/prob-stat/stat-sd-sample.svg',
  './diagrams/formulas/math/prob-stat/stat-variance.svg',
  './diagrams/formulas/math/prob-stat/stat-venn3.svg',
  './diagrams/formulas/math/progressions/prog-am.svg',
  './diagrams/formulas/math/progressions/prog-ap-sum.svg',
  './diagrams/formulas/math/progressions/prog-ap-term.svg',
  './diagrams/formulas/math/progressions/prog-gm.svg',
  './diagrams/formulas/math/progressions/prog-gp-inf.svg',
  './diagrams/formulas/math/progressions/prog-gp-sum.svg',
  './diagrams/formulas/math/progressions/prog-gp-term.svg',
  './diagrams/formulas/math/progressions/prog-hm.svg',
  './diagrams/formulas/math/progressions/prog-hp-term.svg',
  './diagrams/formulas/math/progressions/prog-mean-rel.svg',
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
  './diagrams/formulas/math/triangles/triangle-semiperimeter.svg',
  './diagrams/formulas/math/trigonometry/trig-angles.svg',
  './diagrams/formulas/math/trigonometry/trig-cos.svg',
  './diagrams/formulas/math/trigonometry/trig-double-cos.svg',
  './diagrams/formulas/math/trigonometry/trig-double-sin.svg',
  './diagrams/formulas/math/trigonometry/trig-exp-decay.svg',
  './diagrams/formulas/math/trigonometry/trig-half-life.svg',
  './diagrams/formulas/math/trigonometry/trig-log-base.svg',
  './diagrams/formulas/math/trigonometry/trig-log-pow.svg',
  './diagrams/formulas/math/trigonometry/trig-log-prod.svg',
  './diagrams/formulas/math/trigonometry/trig-log-quot.svg',
  './diagrams/formulas/math/trigonometry/trig-pyth-cot-csc.svg',
  './diagrams/formulas/math/trigonometry/trig-pyth-sin-cos.svg',
  './diagrams/formulas/math/trigonometry/trig-pyth-tan-sec.svg',
  './diagrams/formulas/math/trigonometry/trig-sin.svg',
  './diagrams/formulas/math/trigonometry/trig-sum-cos.svg',
  './diagrams/formulas/math/trigonometry/trig-sum-sin.svg',
  './diagrams/formulas/math/trigonometry/trig-tan.svg'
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

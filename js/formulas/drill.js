window.FormulaDrill = (() => {
  // Curated exam-trap fill-in-the-blank templates (extensible for future ME subjects)
  const BLANK_SPECS = {
    'triangle-area':          { prompt: String.raw`A = \boxed{?}\,bh`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`\frac{1}{3}`, String.raw`2`, String.raw`\frac{2}{3}`] },
    'heron':                  { prompt: String.raw`A = \sqrt{s(\,\boxed{?}\,)(s-b)(s-c)}`, answer: String.raw`s-a`, distractors: [String.raw`s+a`, String.raw`a-s`, String.raw`2s-a`] },
    'triangle-semiperimeter': { prompt: String.raw`s = \frac{a + b + c}{\boxed{?}}`, answer: String.raw`2`, distractors: [String.raw`3`, String.raw`4`, String.raw`6`] },
    'triangle-sas':           { prompt: String.raw`A = \frac{1}{2}ab\,\boxed{?}`, answer: String.raw`\sin\theta`, distractors: [String.raw`\cos\theta`, String.raw`\tan\theta`, String.raw`2\sin\theta`] },
    'equilateral-triangle':   { prompt: String.raw`A = \boxed{?}\,a^2`, answer: String.raw`\frac{\sqrt{3}}{4}`, distractors: [String.raw`\frac{\sqrt{3}}{2}`, String.raw`\frac{1}{2}`, String.raw`\frac{\sqrt{2}}{4}`] },
    'pythagorean':            { prompt: String.raw`c^2 = \boxed{?}`, answer: String.raw`a^2 + b^2`, distractors: [String.raw`a^2 - b^2`, String.raw`(a + b)^2`, String.raw`2ab`] },
    'rectangle':              { prompt: String.raw`A = \boxed{?}`, answer: String.raw`lw`, distractors: [String.raw`2(l+w)`, String.raw`\frac{1}{2}lw`, String.raw`l^2 + w^2`] },
    'square':                 { prompt: String.raw`A = \boxed{?}`, answer: String.raw`s^2`, distractors: [String.raw`4s`, String.raw`2s^2`, String.raw`s\sqrt{2}`] },
    'parallelogram':          { prompt: String.raw`A = \boxed{?}`, answer: String.raw`bh`, distractors: [String.raw`\frac{1}{2}bh`, String.raw`2(b+h)`, String.raw`b^2h`] },
    'trapezoid':              { prompt: String.raw`A = \boxed{?}\,h`, answer: String.raw`\frac{a + b}{2}`, distractors: [String.raw`a + b`, String.raw`\frac{a - b}{2}`, String.raw`\sqrt{ab}`] },
    'rhombus':                { prompt: String.raw`A = \boxed{?}\,d_1 d_2`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`1`, String.raw`2`, String.raw`\frac{1}{4}`] },
    'regular-polygon':        { prompt: String.raw`A = \boxed{?}\,Pa`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`1`, String.raw`\frac{1}{3}`, String.raw`2`] },
    'circle-area':            { prompt: String.raw`A = \pi\,\boxed{?}`, answer: String.raw`r^2`, distractors: [String.raw`2r`, String.raw`r^3`, String.raw`4r^2`] },
    'circle-circumference':   { prompt: String.raw`C = \boxed{?}\,r`, answer: String.raw`2\pi`, distractors: [String.raw`\pi`, String.raw`4\pi`, String.raw`\frac{1}{2}\pi`] },
    'arc-length':             { prompt: String.raw`s = \boxed{?}`, answer: String.raw`r\theta`, distractors: [String.raw`\frac{1}{2}r^2\theta`, String.raw`2r\theta`, String.raw`\frac{r}{\theta}`] },
    'circular-sector':        { prompt: String.raw`A = \boxed{?}\,r^2\theta`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`1`, String.raw`\frac{1}{3}`, String.raw`2`] },
    'circular-segment':       { prompt: String.raw`A = \frac{1}{2}r^2(\,\boxed{?}\,)`, answer: String.raw`\theta - \sin\theta`, distractors: [String.raw`\theta + \sin\theta`, String.raw`\theta - \cos\theta`, String.raw`1 - \cos\theta`] },
    'annulus':                { prompt: String.raw`A = \pi(\,\boxed{?}\,)`, answer: String.raw`R^2 - r^2`, distractors: [String.raw`(R - r)^2`, String.raw`R^2 + r^2`, String.raw`2(R - r)`] },
    'ellipse':                { prompt: String.raw`A = \boxed{?}\,ab`, answer: String.raw`\pi`, distractors: [String.raw`2\pi`, String.raw`\frac{1}{2}\pi`, String.raw`4\pi`] },
    'polygon-angles':         { prompt: String.raw`\theta = \frac{\boxed{?} \cdot 180^\circ}{n}`, answer: String.raw`(n - 2)`, distractors: [String.raw`(n - 1)`, String.raw`(n + 2)`, String.raw`n`] },
    'parabolic-segment':      { prompt: String.raw`A = \boxed{?}\,bh`, answer: String.raw`\frac{2}{3}`, distractors: [String.raw`\frac{1}{3}`, String.raw`\frac{1}{2}`, String.raw`\frac{3}{4}`] },
    'triangle-inradius':      { prompt: String.raw`r = \boxed{?}`, answer: String.raw`\frac{A}{s}`, distractors: [String.raw`\frac{s}{A}`, String.raw`\frac{2A}{s}`, String.raw`\frac{A}{2s}`] },
    'triangle-circumradius':  { prompt: String.raw`R = \frac{abc}{\boxed{?}\,A}`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`3`, String.raw`6`] },
    'law-of-sines':           { prompt: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \boxed{?}`, answer: String.raw`2R`, distractors: [String.raw`R`, String.raw`4R`, String.raw`2r`] },
    'law-of-cosines':         { prompt: String.raw`c^2 = a^2 + b^2 - 2ab\,\boxed{?}`, answer: String.raw`\cos C`, distractors: [String.raw`\sin C`, String.raw`\tan C`, String.raw`2\cos C`] },

    'cube-vol':               { prompt: String.raw`V = \boxed{?}`, answer: String.raw`a^3`, distractors: [String.raw`6a^2`, String.raw`a^2`, String.raw`4a^3`] },
    'cube-sa':                { prompt: String.raw`SA = \boxed{?}\,a^2`, answer: String.raw`6`, distractors: [String.raw`4`, String.raw`8`, String.raw`12`] },
    'rect-prism-vol':         { prompt: String.raw`V = \boxed{?}`, answer: String.raw`lwh`, distractors: [String.raw`2(lw+lh+wh)`, String.raw`\frac{1}{3}lwh`, String.raw`2lwh`] },
    'rect-prism-sa':          { prompt: String.raw`SA = \boxed{?}\,(lw + lh + wh)`, answer: String.raw`2`, distractors: [String.raw`4`, String.raw`6`, String.raw`1`] },
    'right-prism-vol':        { prompt: String.raw`V = \boxed{?}`, answer: String.raw`Bh`, distractors: [String.raw`\frac{1}{3}Bh`, String.raw`\frac{1}{2}Bh`, String.raw`2Bh`] },
    'cylinder-vol':           { prompt: String.raw`V = \boxed{?}\,r^2 h`, answer: String.raw`\pi`, distractors: [String.raw`\frac{1}{3}\pi`, String.raw`2\pi`, String.raw`\frac{4}{3}\pi`] },
    'cylinder-sa':            { prompt: String.raw`SA = 2\pi r(\,\boxed{?}\,)`, answer: String.raw`r + h`, distractors: [String.raw`r + 2h`, String.raw`2r + h`, String.raw`rh`] },
    'pyramid-vol':            { prompt: String.raw`V = \boxed{?}\,Bh`, answer: String.raw`\frac{1}{3}`, distractors: [String.raw`\frac{1}{2}`, String.raw`\frac{2}{3}`, String.raw`1`] },
    'cone-vol':               { prompt: String.raw`V = \boxed{?}\,\pi r^2 h`, answer: String.raw`\frac{1}{3}`, distractors: [String.raw`\frac{1}{2}`, String.raw`\frac{2}{3}`, String.raw`\frac{4}{3}`] },
    'cone-sa':                { prompt: String.raw`SA = \pi r(\,\boxed{?}\,)`, answer: String.raw`r + l`, distractors: [String.raw`r + h`, String.raw`2r + l`, String.raw`r + 2l`] },
    'cone-slant-height':      { prompt: String.raw`l = \sqrt{\,\boxed{?}\,}`, answer: String.raw`r^2 + h^2`, distractors: [String.raw`h^2 - r^2`, String.raw`r + h`, String.raw`2rh`] },
    'frustum-cone-vol':       { prompt: String.raw`V = \frac{1}{3}\pi h(\,\boxed{?}\,)`, answer: String.raw`R^2 + Rr + r^2`, distractors: [String.raw`R^2 + r^2`, String.raw`R^2 - Rr + r^2`, String.raw`(R + r)^2`] },
    'frustum-pyramid-vol':    { prompt: String.raw`V = \frac{1}{3}h\left(B_1 + B_2 + \boxed{?}\right)`, answer: String.raw`\sqrt{B_1 B_2}`, distractors: [String.raw`B_1 B_2`, String.raw`\frac{B_1+B_2}{2}`, String.raw`2\sqrt{B_1 B_2}`] },
    'sphere-vol':             { prompt: String.raw`V = \boxed{?}\,\pi r^3`, answer: String.raw`\frac{4}{3}`, distractors: [String.raw`\frac{2}{3}`, String.raw`\frac{1}{3}`, String.raw`4`] },
    'sphere-sa':              { prompt: String.raw`SA = \boxed{?}\,\pi r^2`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`3`, String.raw`\frac{4}{3}`] },
    'spherical-cap-vol':      { prompt: String.raw`V = \frac{1}{3}\pi h^2(\,\boxed{?}\,)`, answer: String.raw`3R - h`, distractors: [String.raw`3R + h`, String.raw`2R - h`, String.raw`R - 3h`] },
    'torus-vol':              { prompt: String.raw`V = \boxed{?}\,R r^2`, answer: String.raw`2\pi^2`, distractors: [String.raw`4\pi^2`, String.raw`2\pi`, String.raw`\pi^2`] },
    'ellipsoid-vol':          { prompt: String.raw`V = \boxed{?}\,\pi abc`, answer: String.raw`\frac{4}{3}`, distractors: [String.raw`\frac{1}{3}`, String.raw`\frac{2}{3}`, String.raw`4`] },
    'prismoidal':             { prompt: String.raw`V = \frac{L}{6}(A_1 + \boxed{?}\,A_m + A_2)`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`3`, String.raw`6`] },
    'hollow-cylinder-vol':    { prompt: String.raw`V = \pi(\,\boxed{?}\,)h`, answer: String.raw`R^2 - r^2`, distractors: [String.raw`(R - r)^2`, String.raw`R^2 + r^2`, String.raw`R - r`] },
    'hemisphere-vol':         { prompt: String.raw`V = \boxed{?}\,\pi r^3`, answer: String.raw`\frac{2}{3}`, distractors: [String.raw`\frac{4}{3}`, String.raw`\frac{1}{3}`, String.raw`\frac{1}{2}`] },
    'spherical-zone-sa':      { prompt: String.raw`A = \boxed{?}\,Rh`, answer: String.raw`2\pi`, distractors: [String.raw`\pi`, String.raw`4\pi`, String.raw`\frac{2}{3}\pi`] },
    'spherical-sector-vol':   { prompt: String.raw`V = \boxed{?}\,\pi R^2 h`, answer: String.raw`\frac{2}{3}`, distractors: [String.raw`\frac{1}{3}`, String.raw`\frac{4}{3}`, String.raw`\frac{1}{2}`] },
    'spherical-segment-2b':   { prompt: String.raw`V = \boxed{?}\,\pi h(3a^2 + 3b^2 + h^2)`, answer: String.raw`\frac{1}{6}`, distractors: [String.raw`\frac{1}{3}`, String.raw`\frac{1}{2}`, String.raw`\frac{2}{3}`] },
    'pappus-guldinus':        { prompt: String.raw`V = \boxed{?}\,\bar{r} A`, answer: String.raw`2\pi`, distractors: [String.raw`\pi`, String.raw`4\pi`, String.raw`\frac{1}{2}\pi`] }
  };

  let drillKind = 'mix'; // 'mix' | 'match' | 'blank'
  let deck = [];
  let idx = 0;
  let streak = 0;
  let bestStreak = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let locked = false;
  let activeQuestion = null;
  let autoTimer = null;
  let initialized = false;

  // DOM refs
  let hudEl, progressEl, streakEl, modeBadgeEl, svgEl, canvasWrapEl, canvasEl, measurePillEl, measureSwatchEl, measureLabelEl, hiddenTopicSwatchEl, hiddenTopicLabelEl;
  let titleEl, promptBoxEl, promptOutEl, choicesEl, nextBtnEl, doneCardEl, activeGridEl;
  let doneAccEl, doneStreakEl, doneSolveBtnEl, doneAgainBtnEl, doneHomeBtnEl;

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function initDom() {
    if (initialized) return;
    hudEl = document.querySelector('#drillStage .drill-hud');
    progressEl = document.getElementById('drillProgress');
    streakEl = document.getElementById('drillStreak');
    modeBadgeEl = document.getElementById('drillModeBadge');
    svgEl = document.getElementById('drillSvg');
    canvasWrapEl = document.getElementById('drillCanvasWrap');
    canvasEl = document.getElementById('drillCanvas');
    measurePillEl = document.getElementById('drillMeasurePill');
    measureSwatchEl = document.getElementById('drillMeasureSwatch');
    measureLabelEl = document.getElementById('drillMeasureLabel');
    hiddenTopicSwatchEl = document.getElementById('drillHiddenTopicSwatch');
    hiddenTopicLabelEl = document.getElementById('drillHiddenTopicLabel');
    titleEl = document.getElementById('drillTitle');
    promptBoxEl = document.getElementById('drillPromptBox');
    promptOutEl = document.getElementById('drillPromptOut');
    choicesEl = document.getElementById('drillChoices');
    nextBtnEl = document.getElementById('drillNextBtn');
    doneCardEl = document.getElementById('drillDoneCard');
    activeGridEl = document.getElementById('drillActiveGrid');
    doneAccEl = document.getElementById('drillDoneAcc');
    doneStreakEl = document.getElementById('drillDoneStreak');
    doneAgainBtnEl = document.getElementById('drillDoneAgainBtn');
    doneSolveBtnEl = document.getElementById('drillDoneSolveBtn');
    doneHomeBtnEl = document.getElementById('drillDoneHomeBtn');

    if (nextBtnEl) nextBtnEl.addEventListener('click', advance);
    if (doneAgainBtnEl) {
      doneAgainBtnEl.addEventListener('click', () => start(deck));
    }
    if (doneSolveBtnEl) {
      doneSolveBtnEl.addEventListener('click', () => {
        if (window.AppBridge && window.AppBridge.openProblemsModal) {
          window.AppBridge.openProblemsModal();
        }
      });
    }
    if (doneHomeBtnEl) {
      doneHomeBtnEl.addEventListener('click', () => {
        if (window.AppBridge) window.AppBridge.showHomeView();
      });
    }

    initialized = true;
  }

  function syncKindTabs() {
    if (modeBadgeEl) {
      const labels = { mix: 'Mix', match: 'Match', blank: 'Blank' };
      modeBadgeEl.textContent = labels[drillKind] || 'Mix';
    }
  }

  function renderLatex(tex, el, slideId = null, displayMode = false) {
    if (!el) return;
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(tex, el, { displayMode, throwOnError: false });
        return;
      } catch (e) {}
    }
    el.textContent = tex;
  }

  function fitAllDrillMath() {
    const bridge = window.AppBridge;
    if (!bridge) return;
    requestAnimationFrame(() => {
      if (promptBoxEl && promptOutEl && !promptBoxEl.classList.contains('hidden')) {
        bridge.fitMathToBox(promptBoxEl, promptOutEl);
      }
      if (choicesEl) {
        choicesEl.querySelectorAll('.drill-choice').forEach(btn => {
          const inner = btn.querySelector('.drill-choice-math');
          if (inner) bridge.fitMathToBox(btn, inner);
        });
      }
    });
  }

  function pickSmartDistractors(slide, pool) {
    const usedLatex = new Set([slide.latex]);
    const sameTopic = [];
    const sameCatMeasure = [];
    const sameCat = [];
    const rest = [];

    pool.forEach(cand => {
      if (!cand || cand.id === slide.id || usedLatex.has(cand.latex)) return;
      const sharesTopic = (slide.topics || []).some(t => (cand.topics || []).includes(t));
      if (sharesTopic) sameTopic.push(cand);
      else if (cand.category === slide.category && cand.measure === slide.measure) sameCatMeasure.push(cand);
      else if (cand.category === slide.category) sameCat.push(cand);
      else rest.push(cand);
    });

    const ordered = [
      ...shuffle(sameTopic),
      ...shuffle(sameCatMeasure),
      ...shuffle(sameCat),
      ...shuffle(rest)
    ];

    const picked = [];
    for (const c of ordered) {
      if (usedLatex.has(c.latex)) continue;
      usedLatex.add(c.latex);
      picked.push(c.latex);
      if (picked.length === 3) break;
    }
    return picked;
  }

  function buildQuestion(slide) {
    const bridge = window.AppBridge;
    const spec = BLANK_SPECS[slide.id] || null;
    let mode = drillKind;
    if (mode === 'mix') {
      mode = (spec && idx % 2 === 1) ? 'blank' : 'match';
    }
    if (mode === 'blank' && !spec) {
      mode = 'match';
    }

    if (mode === 'blank') {
      const opts = shuffle([
        { tex: spec.answer, correct: true },
        ...spec.distractors.slice(0, 3).map(d => ({ tex: d, correct: false }))
      ]);
      return { mode: 'blank', slide, promptLatex: spec.prompt, fullLatex: slide.latex, choices: opts };
    }

    const allPool = bridge ? bridge.getAllSlides() : [];
    const dists = pickSmartDistractors(slide, allPool);
    const opts = shuffle([
      { tex: slide.latex, correct: true },
      ...dists.map(d => ({ tex: d, correct: false }))
    ]);
    return { mode: 'match', slide, promptLatex: null, fullLatex: slide.latex, choices: opts };
  }

  function updateHud() {
    if (progressEl) progressEl.textContent = `${Math.min(idx + 1, deck.length)} / ${deck.length}`;
    if (streakEl) streakEl.textContent = String(streak);
    StreakFire.update(streakEl, streak);
  }


  // ==================== BALATRO FLOWING FIRE & SHAKE ENGINE ====================
  const StreakFire = (() => {
    let wrap = null;
    let canvas = null;
    let ctx = null;
    let bufCanvas = null;
    let bufCtx = null;
    let boxEl = null;
    let numEl = null;
    let rafId = 0;
    let lastTime = 0;

    // Generous headroom so Streak 10 flames roar cleanly OVER the top nav bar
    const PAD_SIDE = 30;
    const PAD_TOP = 68;
    const PAD_BOT = 14;

    let cssW = 148, cssH = 114, dpr = 1;
    let bw = 88, bh = 32;

    let lastStreak = 0;
    let targetLevel = 0;   // 0..10 (11+ caps visuals at 10, shake triggers every hit)
    let smoothOn = 0;      // 0 (off) -> 1 (lit at Streak >= 2)
    let smoothProg = 0;    // 0.0 (Streak 2) -> 1.0 (Streak 10), linear per streak
    let smoothColorT = 0;  // Smooth continuous Orange -> Red -> Blue transition
    let sparks = [];

    // JS-driven spring shake so the DOM box and portal fire canvas stay 100% pixel-locked
    let shakeElapsed = 99;
    let shakeDur = 0.28;
    let shakeAmpX = 0;
    let shakeAmpY = 0;
    let shakeAmpR = 0;
    let shakeAmpS = 0;
    let shakePhase = 0;

    const lerp = (a, b, t) => a + (b - a) * t;
    const clamp01 = (v) => v < 0 ? 0 : (v > 1 ? 1 : v);
    const smoothstep = (e0, e1, x) => {
      const t = clamp01((x - e0) / (e1 - e0));
      return t * t * (3 - 2 * t);
    };
    const lerpRGB = (c1, c2, t) => [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
    const rgbStr = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

    // High-chroma 6-stop heat ramp (crisp on both cream Light and pure-black Dark modes)
    const STOPS = [
      { t: 0.00, bot: [234, 96, 18],  outer: [250, 122, 22], mid: [255, 174, 34], tip: [255, 218, 72],  core: [255, 247, 174] },
      { t: 0.25, bot: [226, 62, 18],  outer: [246, 94, 22],  mid: [255, 146, 28], tip: [255, 206, 60],  core: [255, 242, 152] },
      { t: 0.50, bot: [198, 22, 30],  outer: [234, 44, 34],  mid: [255, 88, 36],  tip: [255, 166, 52],  core: [255, 230, 134] },
      { t: 0.72, bot: [112, 30, 214], outer: [152, 48, 244], mid: [122, 114, 255],tip: [106, 198, 255], core: [216, 246, 255] },
      { t: 0.88, bot: [14, 84, 232],  outer: [18, 126, 255], mid: [26, 184, 255], tip: [102, 228, 255], core: [220, 250, 255] },
      { t: 1.00, bot: [8, 98, 245],   outer: [10, 146, 255], mid: [16, 206, 255], tip: [114, 240, 255], core: [232, 254, 255] }
    ];

    function samplePalette(t) {
      const c = clamp01(t);
      let a = STOPS[0], b = STOPS[STOPS.length - 1];
      for (let i = 0; i < STOPS.length - 1; i++) {
        if (c >= STOPS[i].t && c <= STOPS[i + 1].t) {
          a = STOPS[i]; b = STOPS[i + 1]; break;
        }
      }
      const u = b.t > a.t ? (c - a.t) / (b.t - a.t) : 0;
      return {
        bot:   lerpRGB(a.bot,   b.bot,   u),
        outer: lerpRGB(a.outer, b.outer, u),
        mid:   lerpRGB(a.mid,   b.mid,   u),
        tip:   lerpRGB(a.tip,   b.tip,   u),
        core:  lerpRGB(a.core,  b.core,  u)
      };
    }

    // Asymmetric slender flame tongues with varied heights & upward-traveling wave phases
    // minProg lets extra flames ignite organically as the streak climbs from 2 -> 10
    const OUTER_LICKS = [
      { pos: -0.90, hMul: 0.78, wMul: 0.86, freq: 8.6, f2: 13.4, p1: 0.4, p2: 2.1, lean: -0.22, minProg: 0.00 },
      { pos: -0.68, hMul: 1.24, wMul: 1.06, freq: 7.4, f2: 11.8, p1: 2.2, p2: 0.7, lean: -0.10, minProg: 0.00 },
      { pos: -0.44, hMul: 0.92, wMul: 0.96, freq: 9.1, f2: 14.2, p1: 4.5, p2: 3.1, lean: -0.05, minProg: 0.14 },
      { pos: -0.18, hMul: 1.18, wMul: 1.08, freq: 7.8, f2: 12.6, p1: 1.3, p2: 4.9, lean: -0.02, minProg: 0.00 },
      { pos:  0.10, hMul: 1.32, wMul: 1.12, freq: 7.1, f2: 11.3, p1: 3.7, p2: 1.5, lean:  0.03, minProg: 0.00 },
      { pos:  0.38, hMul: 0.96, wMul: 0.98, freq: 8.8, f2: 13.9, p1: 5.4, p2: 2.8, lean:  0.06, minProg: 0.10 },
      { pos:  0.66, hMul: 1.20, wMul: 1.04, freq: 7.6, f2: 12.1, p1: 0.9, p2: 4.2, lean:  0.11, minProg: 0.00 },
      { pos:  0.90, hMul: 0.80, wMul: 0.86, freq: 8.4, f2: 13.1, p1: 3.0, p2: 0.3, lean:  0.22, minProg: 0.00 }
    ];

    const MID_LICKS = [
      { pos: -0.78, hMul: 0.76, wMul: 0.74, freq: 9.4,  f2: 14.8, p1: 1.6, p2: 3.7, lean: -0.14, minProg: 0.06 },
      { pos: -0.48, hMul: 0.94, wMul: 0.82, freq: 8.5,  f2: 13.5, p1: 4.1, p2: 1.2, lean: -0.05, minProg: 0.00 },
      { pos: -0.12, hMul: 1.02, wMul: 0.86, freq: 8.0,  f2: 12.9, p1: 0.7, p2: 4.8, lean:  0.00, minProg: 0.00 },
      { pos:  0.24, hMul: 0.96, wMul: 0.84, freq: 8.7,  f2: 13.8, p1: 5.0, p2: 2.3, lean:  0.05, minProg: 0.00 },
      { pos:  0.56, hMul: 0.88, wMul: 0.80, freq: 9.2,  f2: 14.4, p1: 2.5, p2: 5.1, lean:  0.10, minProg: 0.04 },
      { pos:  0.80, hMul: 0.72, wMul: 0.72, freq: 9.8,  f2: 15.1, p1: 3.9, p2: 0.9, lean:  0.15, minProg: 0.14 }
    ];

    const CORE_LICKS = [
      { pos: -0.58, hMul: 0.52, wMul: 0.54, freq: 10.4, f2: 16.0, p1: 0.8, p2: 2.9, lean: -0.07, minProg: 0.00 },
      { pos: -0.20, hMul: 0.64, wMul: 0.62, freq: 9.6,  f2: 15.1, p1: 3.3, p2: 5.2, lean: -0.02, minProg: 0.00 },
      { pos:  0.18, hMul: 0.62, wMul: 0.60, freq: 9.9,  f2: 15.5, p1: 5.5, p2: 1.7, lean:  0.02, minProg: 0.00 },
      { pos:  0.56, hMul: 0.50, wMul: 0.52, freq: 10.7, f2: 16.4, p1: 2.1, p2: 4.3, lean:  0.07, minProg: 0.06 }
    ];

    function resolveStreakBox(el) {
      if (!el) return null;
      const p = el.parentElement;
      if (p && p.classList && p.classList.contains('streak-fire-wrap')) {
        return p.querySelector('.streak-fire-box') || el;
      }
      if (p && /streak/i.test(p.textContent || '') && !/\//.test(p.textContent || '')) {
        return p;
      }
      return el;
    }

    function ensureMounted(el) {
      if (!el) return false;
      numEl = el;
      const targetBox = resolveStreakBox(el);
      if (!targetBox) return false;

      if (boxEl !== targetBox) {
        boxEl = targetBox;
        boxEl.classList.add('streak-fire-box');
        if (numEl !== boxEl) {
          numEl.style.backgroundColor = '';
          numEl.style.borderColor = '';
          numEl.style.color = '';
        }

        if (boxEl.parentElement && boxEl.parentElement.classList.contains('streak-fire-wrap')) {
          wrap = boxEl.parentElement;
          const oldInline = wrap.querySelector('.streak-fire-canvas');
          if (oldInline) oldInline.remove();
        } else if (boxEl.parentNode) {
          wrap = document.createElement('span');
          wrap.className = 'streak-fire-wrap';
          boxEl.parentNode.insertBefore(wrap, boxEl);
          wrap.appendChild(boxEl);
        }

        let anc = wrap ? wrap.parentElement : null;
        for (let k = 0; k < 3 && anc; k++) {
          if (anc.style) anc.style.overflow = 'visible';
          if (anc.classList && /justify-between/.test(anc.className || '')) {
            anc.classList.add('streak-fire-hud-row');
          }
          anc = anc.parentElement;
        }
      }

      if (!canvas) {
        canvas = document.getElementById('streakFirePortalCanvas');
        if (!canvas && document.body) {
          canvas = document.createElement('canvas');
          canvas.id = 'streakFirePortalCanvas';
          canvas.className = 'streak-fire-portal';
          document.body.appendChild(canvas);
        }
        ctx = canvas ? canvas.getContext('2d') : null;
      }
      if (!bufCanvas) {
        bufCanvas = document.createElement('canvas');
        bufCtx = bufCanvas.getContext('2d');
      }

      return !!(ctx && bufCtx && wrap);
    }

    function syncPortalRect() {
      if (!wrap || !canvas || !bufCanvas) return null;
      const r = wrap.getBoundingClientRect ? wrap.getBoundingClientRect() : null;
      if (!r || r.width < 10 || r.height < 10) return null;

      const nextBw = Math.round(r.width);
      const nextBh = Math.round(r.height);
      const nextW = nextBw + PAD_SIDE * 2;
      const nextH = nextBh + PAD_TOP + PAD_BOT;
      const nextDpr = Math.min(2, window.devicePixelRatio || 1);

      if (nextW !== cssW || nextH !== cssH || nextDpr !== dpr) {
        bw = nextBw;
        bh = nextBh;
        cssW = nextW;
        cssH = nextH;
        dpr = nextDpr;
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        canvas.style.width = cssW + 'px';
        canvas.style.height = cssH + 'px';
        bufCanvas.width = canvas.width;
        bufCanvas.height = canvas.height;
      }

      const px = r.left - PAD_SIDE;
      const py = r.top - PAD_TOP;
      canvas.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      return r;
    }

    function triggerShake(level) {
      if (level <= 0) return;
      const lvl = Math.min(level, 10);
      const frac = (lvl - 1) / 9;
      shakeElapsed = 0;
      shakeDur = 0.24 + frac * 0.16;
      shakeAmpX = 1.4 + frac * 5.6;
      shakeAmpY = 0.7 + frac * 3.4;
      shakeAmpR = 0.9 + frac * 4.4;
      shakeAmpS = 0.02 + frac * 0.095;
      shakePhase = Math.random() * 0.6;
    }

    function computeShake() {
      if (shakeElapsed >= shakeDur) {
        return { active: false, x: 0, y: 0, rotRad: 0, rotDeg: 0, scale: 1 };
      }
      const p = shakeElapsed / shakeDur;
      const decay = Math.pow(1 - p, 2.0);
      const osc = Math.sin(p * Math.PI * 4.5 + shakePhase);
      const oscY = Math.cos(p * Math.PI * 5.5 + shakePhase);
      const pop = Math.sin(Math.min(1, p * 2.2) * Math.PI) * (1 - p * 0.6);
      const x = osc * shakeAmpX * decay;
      const y = oscY * shakeAmpY * decay;
      const rotDeg = osc * shakeAmpR * decay;
      const scale = 1 + pop * shakeAmpS;
      return { active: true, x, y, rotRad: (rotDeg * Math.PI) / 180, rotDeg, scale };
    }

    function updateBoxStyle(onAmt, prog, colorT, shake) {
      if (!boxEl) return;
      if (numEl && numEl !== boxEl) {
        numEl.style.backgroundColor = '';
        numEl.style.borderColor = '';
        numEl.style.color = '';
      }

      if (shake.active) {
        boxEl.style.transform = `translate3d(${shake.x.toFixed(2)}px, ${shake.y.toFixed(2)}px, 0) rotate(${shake.rotDeg.toFixed(2)}deg) scale(${shake.scale.toFixed(4)})`;
      } else {
        boxEl.style.transform = '';
      }

      if (onAmt < 0.025) {
        boxEl.style.background = '';
        boxEl.style.borderColor = '';
        boxEl.style.color = '';
        boxEl.style.boxShadow = '';
        boxEl.style.textShadow = '';
        return;
      }

      const dark = document.documentElement.classList.contains('dark');
      const surf = dark ? [22, 22, 22] : [255, 255, 255];
      const pal = samplePalette(colorT);

      // Gentle warm heat blush at Streak 2 -> full molten Balatro box fill by Streak 5+
      const fillMix = onAmt * (0.16 + smoothstep(0.0, 0.45, prog) * 0.84);
      const cBot = lerpRGB(surf, pal.bot, fillMix);
      const cMid = lerpRGB(surf, pal.outer, fillMix);
      const cTop = lerpRGB(surf, pal.mid, fillMix);

      // Keep crisp warm rim at Streak 2..3, then dissolve border into the roaring flames at Streak 4+
      const bdrAlpha = clamp01(1 - onAmt * smoothstep(0.16, 0.48, prog));
      const bdrCol = lerpRGB(dark ? [120, 120, 120] : [24, 24, 24], pal.outer, onAmt * 0.9);
      const glowR = (7 + prog * 17).toFixed(1);
      const glowA = (onAmt * (0.22 + prog * 0.36)).toFixed(2);
      const lipAlpha = (fillMix * 0.26).toFixed(2);

      boxEl.style.background = `linear-gradient(to top, ${rgbStr(cBot)} 0%, ${rgbStr(cMid)} 58%, ${rgbStr(cTop)} 100%)`;
      boxEl.style.borderColor = bdrAlpha < 0.04 ? 'transparent' : rgba(bdrCol, bdrAlpha);
      boxEl.style.color = fillMix > 0.40 ? '#FFFFFF' : '';
      boxEl.style.textShadow = fillMix > 0.40 ? '0 1px 2px rgba(0,0,0,0.38)' : '';
      boxEl.style.boxShadow = `inset 0 -3px 0 rgba(0,0,0,${lipAlpha}), 0 0 ${glowR}px ${rgba(pal.outer, Number(glowA))}`;
    }

    function traceRoundRect(c, x, y, w, h, r) {
      const rr = Math.min(r, w * 0.5, h * 0.5);
      c.beginPath();
      c.moveTo(x + rr, y);
      c.lineTo(x + w - rr, y);
      c.quadraticCurveTo(x + w, y, x + w, y + rr);
      c.lineTo(x + w, y + h - rr);
      c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
      c.lineTo(x + rr, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - rr);
      c.lineTo(x, y + rr);
      c.quadraticCurveTo(x, y, x + rr, y);
      c.closePath();
    }

    // Upward-flowing, wave-curled flame tongue: height is measured strictly ABOVE topY (zero buried flat tips!)
    function traceWaveTongue(c, ax, topY, rootDepth, visH, halfW, lean, swayAmp, t, freq, phase) {
      const rootY = topY + rootDepth;
      const totalH = visH + rootDepth;
      const STEPS = 7;
      const leftPts = [];
      const rightPts = [];

      for (let i = 0; i < STEPS; i++) {
        const u = i / STEPS;
        const y = rootY - u * totalH;
        const wave = Math.sin(u * 4.6 - t * freq + phase) * swayAmp * Math.pow(u, 1.3);
        const cxPt = ax + lean * Math.pow(u, 1.4) + wave;
        // Teardrop taper: grounded base -> slight lower swell -> slender sharp pointed tip
        const w = halfW * Math.pow(1 - u, 1.15) * (0.86 + 0.34 * Math.sin(u * Math.PI));
        leftPts.push([cxPt - w, y]);
        rightPts.push([cxPt + w, y]);
      }

      const tipWave = Math.sin(4.6 - t * freq + phase) * swayAmp;
      const tipX = ax + lean + tipWave;
      const tipY = topY - visH;

      c.beginPath();
      c.moveTo(leftPts[0][0], leftPts[0][1]);
      for (let i = 1; i < STEPS; i++) {
        const prev = leftPts[i - 1], cur = leftPts[i];
        c.quadraticCurveTo(prev[0], prev[1], (prev[0] + cur[0]) * 0.5, (prev[1] + cur[1]) * 0.5);
      }
      c.quadraticCurveTo(leftPts[STEPS - 1][0], leftPts[STEPS - 1][1], tipX, tipY);
      c.quadraticCurveTo(rightPts[STEPS - 1][0], rightPts[STEPS - 1][1], (rightPts[STEPS - 1][0] + rightPts[STEPS - 2][0]) * 0.5, (rightPts[STEPS - 1][1] + rightPts[STEPS - 2][1]) * 0.5);
      for (let i = STEPS - 2; i >= 1; i--) {
        const cur = rightPts[i], nxt = rightPts[i - 1];
        c.quadraticCurveTo(cur[0], cur[1], (cur[0] + nxt[0]) * 0.5, (cur[1] + nxt[1]) * 0.5);
      }
      c.lineTo(rightPts[0][0], rightPts[0][1]);
      c.closePath();
      c.fill();
    }

    // Curved Balatro side-corner horn sweeping cleanly up the left/right edges
    function traceCornerHorn(c, side, edgeX, topY, baseY, reachX, visH, sway) {
      const s = side;
      const tipX = edgeX + s * (reachX * 0.32) + sway;
      const tipY = topY - visH;
      c.beginPath();
      c.moveTo(edgeX - s * 3, baseY);
      c.bezierCurveTo(
        edgeX + s * (reachX * 1.12), baseY - (baseY - topY) * 0.42,
        tipX + s * (reachX * 0.52), tipY + visH * 0.45,
        tipX, tipY
      );
      c.bezierCurveTo(
        edgeX + s * 2 + sway * 0.25, tipY + visH * 0.52,
        edgeX - s * 2, topY + 7,
        edgeX - s * 5, baseY
      );
      c.closePath();
      c.fill();
    }

    function hidePortal() {
      if (canvas) canvas.style.display = 'none';
      if (boxEl) boxEl.style.transform = '';
      rafId = 0;
    }

    function step(now) {
      const dt = Math.min(0.05, Math.max(0.008, (now - (lastTime || now)) / 1000));
      lastTime = now;
      const t = now * 0.001;

      const dv = document.getElementById('drillStage');
      const hidden = !boxEl || !boxEl.isConnected || !wrap || (dv && dv.classList.contains('hidden')) || boxEl.offsetParent === null;
      if (hidden) {
        hidePortal();
        return;
      }

      const rect = syncPortalRect();
      if (!rect) {
        hidePortal();
        return;
      }

      shakeElapsed += dt;
      const shake = computeShake();

      // Exact Streak 0..10 ladder:
      // 0: none | 1: light shake | 2: weak slender flickering licks | 3..10: steady linear growth
      const targetOn = targetLevel >= 2 ? 1 : 0;
      const targetProg = targetLevel >= 2 ? (Math.min(targetLevel, 10) - 2) / 8 : 0;

      smoothOn += (targetOn - smoothOn) * Math.min(1, dt * 6.0);
      smoothProg += (targetProg - smoothProg) * Math.min(1, dt * 4.5);
      smoothColorT += (targetProg - smoothColorT) * Math.min(1, dt * 2.5);

      updateBoxStyle(smoothOn, smoothProg, smoothColorT, shake);

      const fireActive = smoothOn >= 0.015 || sparks.length > 0;
      if (!fireActive) {
        if (canvas) canvas.style.display = 'none';
        if (shake.active) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = 0;
        }
        return;
      }

      canvas.style.display = 'block';

      const pal = samplePalette(smoothColorT);
      const cx = cssW * 0.5;
      const leftX = PAD_SIDE;
      const rightX = PAD_SIDE + bw;
      const topY = PAD_TOP;
      const botY = PAD_TOP + bh;
      const cy = topY + bh * 0.5;
      const halfSpan = bw * 0.5 - 5;

      // Strictly visible height ABOVE topY (proportional slender aspect ratio at every streak!):
      // Streak 2: avg 9px (peaks ~12px), narrow halfW 3.2px -> delicate real flame licks, ZERO flat crust!
      // Streak 10: avg 43px (peaks ~56px), full halfW 10.6px -> roaring Balatro fire over the nav bar!
      const visHBase = smoothOn * (9.0 + smoothProg * 34.0);
      const baseHalfW = 3.2 + smoothProg * 7.4;
      const rootDepth = 4.0 + smoothProg * 5.0;
      const sideReach = smoothOn * (2.0 + smoothProg * 9.0);
      const speedMul = 0.85 + smoothProg * 0.55;

      // Spawn rising flame droplets / embers peeling off the dancing flame peaks
      const sparkChance = smoothOn * (0.06 + smoothProg * 0.42);
      if (Math.random() < sparkChance && sparks.length < 20) {
        const u = (Math.random() - 0.5) * 1.8;
        sparks.push({
          x: cx + u * halfSpan,
          y: topY - visHBase * (0.48 + Math.random() * 0.52),
          vx: (Math.random() - 0.5) * 16 + u * 7,
          vy: -(20 + Math.random() * 26 + smoothProg * 18),
          size: 1.2 + Math.random() * (1.0 + smoothProg * 1.6),
          life: 0.26 + Math.random() * 0.34,
          wobble: Math.random() * 6.28
        });
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.vx += Math.sin(t * 14 + sp.wobble) * 18 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.life -= dt;
        if (sp.life <= 0 || sp.y < 3 || sp.x < 3 || sp.x > cssW - 3) sparks.splice(i, 1);
      }

      bufCtx.save();
      bufCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bufCtx.clearRect(0, 0, cssW, cssH);

      // Apply exact JS shake transform matching boxEl
      if (shake.active) {
        bufCtx.translate(cx + shake.x, cy + shake.y);
        bufCtx.rotate(shake.rotRad);
        bufCtx.scale(shake.scale, shake.scale);
        bufCtx.translate(-cx, -cy);
      }

      // 1. Soft elliptical heat radiation aura around the pill
      const haloRX = bw * 0.56 + smoothProg * 16;
      const haloRY = bh * 0.52 + visHBase * 0.58;
      const haloCY = topY + bh * 0.25 - visHBase * 0.18;
      bufCtx.save();
      bufCtx.translate(cx, haloCY);
      bufCtx.scale(1, haloRY / Math.max(1, haloRX));
      const haloG = bufCtx.createRadialGradient(0, 0, bw * 0.14, 0, 0, haloRX);
      haloG.addColorStop(0, rgba(pal.mid, smoothOn * (0.24 + smoothProg * 0.28)));
      haloG.addColorStop(0.55, rgba(pal.outer, smoothOn * (0.12 + smoothProg * 0.18)));
      haloG.addColorStop(1, rgba(pal.outer, 0));
      bufCtx.fillStyle = haloG;
      bufCtx.beginPath();
      bufCtx.arc(0, 0, haloRX, 0, Math.PI * 2);
      bufCtx.fill();
      bufCtx.restore();

      const outerGrad = bufCtx.createLinearGradient(0, topY + rootDepth, 0, topY - visHBase * 1.35);
      outerGrad.addColorStop(0.00, rgba(pal.outer, 0.96 * smoothOn));
      outerGrad.addColorStop(0.50, rgba(pal.mid,   0.95 * smoothOn));
      outerGrad.addColorStop(1.00, rgba(pal.tip,   0.90 * smoothOn));

      const midGrad = bufCtx.createLinearGradient(0, topY + rootDepth, 0, topY - visHBase * 1.05);
      midGrad.addColorStop(0.00, rgba(pal.mid,  0.96 * smoothOn));
      midGrad.addColorStop(0.58, rgba(pal.tip,  0.95 * smoothOn));
      midGrad.addColorStop(1.00, rgba(pal.core, 0.88 * smoothOn));

      const coreGrad = bufCtx.createLinearGradient(0, topY + rootDepth * 0.8, 0, topY - visHBase * 0.65);
      coreGrad.addColorStop(0.00, rgba(pal.tip,  0.95 * smoothOn));
      coreGrad.addColorStop(0.60, rgba(pal.core, 0.92 * smoothOn));
      coreGrad.addColorStop(1.00, rgba(pal.core, 0));

      // 2. Molten top-edge fusion ONLY engages from Streak 4+ (zero flat crust at Streak 2..3!)
      const bridgeMix = smoothstep(0.18, 0.55, smoothProg);
      if (bridgeMix > 0.02) {
        bufCtx.fillStyle = outerGrad;
        bufCtx.globalAlpha = bridgeMix;
        bufCtx.beginPath();
        bufCtx.moveTo(leftX + 1, topY + rootDepth);
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const wx = lerp(leftX + 1, rightX - 1, u);
          const wave = Math.sin(u * 12 - t * 8.5 * speedMul) * (1.2 + smoothProg * 2.2);
          const lift = (1.5 + visHBase * 0.14) * (0.4 + 0.6 * Math.sin(u * Math.PI)) + wave;
          bufCtx.lineTo(wx, topY - lift);
        }
        bufCtx.lineTo(rightX - 1, topY + rootDepth);
        bufCtx.closePath();
        bufCtx.fill();
        bufCtx.globalAlpha = 1;
      }

      // 3. Sweeping Balatro corner horns (delicate flicks at Streak 2..3, bold wrap at Streak 5..10)
      bufCtx.fillStyle = outerGrad;
      const hornH = visHBase * (0.62 + smoothProg * 0.34);
      const hornBaseY = topY + bh * (0.28 + smoothProg * 0.52);
      const lSway = Math.sin(t * 7.2 * speedMul + 0.6) * (1.6 + smoothProg * 3.0);
      const rSway = Math.sin(t * 7.6 * speedMul + 2.9) * (1.6 + smoothProg * 3.0);
      traceCornerHorn(bufCtx, -1, leftX,  topY, hornBaseY, sideReach, hornH * (0.85 + 0.20 * Math.sin(t * 8.4)), lSway);
      traceCornerHorn(bufCtx,  1, rightX, topY, hornBaseY, sideReach, hornH * (0.85 + 0.20 * Math.cos(t * 7.9)), rSway);

      // 4. Outer Upward-Flowing Wave-Curled Tongues
      for (const lk of OUTER_LICKS) {
        const gain = lk.minProg > 0 ? smoothstep(lk.minProg, lk.minProg + 0.24, smoothProg) : 1;
        if (gain < 0.04) continue;
        const w1 = Math.sin(t * (lk.freq * 0.72) * speedMul + lk.p1);
        const w2 = Math.sin(t * (lk.f2 * 0.72) * speedMul + lk.p2);
        const h = visHBase * lk.hMul * gain * (0.72 + 0.30 * w1 + 0.12 * w2);
        if (h < 2.2) continue;
        const w = baseHalfW * lk.wMul * (0.88 + 0.14 * w2);
        const lean = lk.lean * h + w1 * (1.4 + smoothProg * 2.4);
        const swayAmp = (1.1 + smoothProg * 2.8) * (0.7 + 0.3 * lk.hMul);
        traceWaveTongue(bufCtx, cx + lk.pos * halfSpan, topY, rootDepth, h, w, lean, swayAmp, t, lk.freq * speedMul, lk.p1);
      }

      // 5. Vibrant Mid-Body Flowing Tongues
      bufCtx.fillStyle = midGrad;
      for (const lk of MID_LICKS) {
        const gain = lk.minProg > 0 ? smoothstep(lk.minProg, lk.minProg + 0.24, smoothProg) : 1;
        if (gain < 0.04) continue;
        const w1 = Math.sin(t * (lk.freq * 0.75) * speedMul + lk.p1);
        const w2 = Math.cos(t * (lk.f2 * 0.75) * speedMul + lk.p2);
        const h = visHBase * lk.hMul * gain * (0.72 + 0.28 * w1 + 0.12 * w2);
        if (h < 2.0) continue;
        const w = baseHalfW * lk.wMul * (0.88 + 0.12 * w2);
        const lean = lk.lean * h + w1 * (1.1 + smoothProg * 1.8);
        const swayAmp = 0.9 + smoothProg * 2.2;
        traceWaveTongue(bufCtx, cx + lk.pos * halfSpan, topY, rootDepth * 0.85, h, w, lean, swayAmp, t, lk.freq * speedMul, lk.p1);
      }

      // 6. Luminous Hot Inner Core Tongues
      bufCtx.fillStyle = coreGrad;
      for (const lk of CORE_LICKS) {
        const gain = lk.minProg > 0 ? smoothstep(lk.minProg, lk.minProg + 0.24, smoothProg) : 1;
        if (gain < 0.04) continue;
        const w1 = Math.sin(t * (lk.freq * 0.78) * speedMul + lk.p1);
        const h = visHBase * lk.hMul * gain * (0.70 + 0.32 * w1);
        if (h < 1.8) continue;
        const w = baseHalfW * lk.wMul;
        const lean = lk.lean * h;
        const swayAmp = 0.7 + smoothProg * 1.5;
        traceWaveTongue(bufCtx, cx + lk.pos * halfSpan, topY, rootDepth * 0.7, h, w, lean, swayAmp, t, lk.freq * speedMul, lk.p1);
      }

      // 7. Rising Teardrop Embers & Detached Flame Droplets
      for (const sp of sparks) {
        const a = clamp01(sp.life / 0.24) * smoothOn;
        const sz = sp.size * (0.45 + 0.55 * a);
        const angle = Math.atan2(sp.vy, sp.vx) + Math.PI * 0.5;
        bufCtx.save();
        bufCtx.translate(sp.x, sp.y);
        bufCtx.rotate(angle);
        bufCtx.fillStyle = rgba(a > 0.52 ? pal.core : pal.tip, a);
        bufCtx.beginPath();
        bufCtx.moveTo(0, -sz * 1.9);
        bufCtx.quadraticCurveTo(sz * 0.95, 0, 0, sz * 1.0);
        bufCtx.quadraticCurveTo(-sz * 0.95, 0, 0, -sz * 1.9);
        bufCtx.fill();
        bufCtx.restore();
      }

      // 8. Clean Feather Mask over Pill Interior:
      // At Streak 2..3 punches clean right at the top rim so delicate licks sprout cleanly off the pill;
      // At Streak 4..10 feathers 6px across the top border so flames melt seamlessly into the molten box.
      bufCtx.globalCompositeOperation = 'destination-out';
      const featherSpan = 1.5 + bridgeMix * 7.5;
      const cutGrad = bufCtx.createLinearGradient(0, topY + 0.5, 0, topY + 0.5 + featherSpan);
      cutGrad.addColorStop(0, 'rgba(0,0,0,0)');
      cutGrad.addColorStop(1, 'rgba(0,0,0,1)');
      bufCtx.fillStyle = cutGrad;
      traceRoundRect(bufCtx, leftX + 1, topY + 0.5, bw - 2, bh - 0.5, 7);
      bufCtx.fill();

      bufCtx.restore();

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bufCanvas, 0, 0);

      if (targetLevel >= 2 || smoothOn >= 0.015 || sparks.length > 0 || shake.active) {
        rafId = requestAnimationFrame(step);
      } else {
        hidePortal();
        updateBoxStyle(0, 0, 0, { active: false, x: 0, y: 0, rotRad: 0, rotDeg: 0, scale: 1 });
      }
    }

    return {
      update(el, streakVal) {
        if (!ensureMounted(el)) return;
        const s = Math.max(0, Number(streakVal) || 0);
        const increased = s > lastStreak;
        lastStreak = s;
        targetLevel = Math.min(s, 10);

        if (increased && s >= 1) {
          triggerShake(targetLevel);
        }
        if ((targetLevel >= 2 || smoothOn >= 0.015 || shakeElapsed < shakeDur) && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(step);
        }
        if (s === 0 && !rafId) {
          updateBoxStyle(0, 0, 0, { active: false, x: 0, y: 0, rotRad: 0, rotDeg: 0, scale: 1 });
          hidePortal();
        }
      },
      reset(el) {
        lastStreak = 0;
        targetLevel = 0;
        sparks = [];
        shakeElapsed = 99;
        if (el) ensureMounted(el);
        if (smoothOn >= 0.015 && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(step);
        } else if (!rafId) {
          updateBoxStyle(0, 0, 0, { active: false, x: 0, y: 0, rotRad: 0, rotDeg: 0, scale: 1 });
          hidePortal();
        }
      },
      hideNow() {
        lastStreak = 0;
        targetLevel = 0;
        smoothOn = 0;
        smoothProg = 0;
        smoothColorT = 0;
        sparks = [];
        shakeElapsed = 99;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
        updateBoxStyle(0, 0, 0, { active: false, x: 0, y: 0, rotRad: 0, rotDeg: 0, scale: 1 });
        hidePortal();
      }
    };
  })();

  function updateMeasureBadge(slide) {
    if (!measurePillEl || !measureLabelEl || !measureSwatchEl) return;
    const dark = document.documentElement.classList.contains('dark');
    const primaryTopic = Array.isArray(slide.topics) && slide.topics[0] ? slide.topics[0] : null;
    const topicLabel = (primaryTopic && window.FormulaRegistry)
      ? window.FormulaRegistry.getTopicLabel(primaryTopic)
      : (slide.category === '3d' ? '3D Solids' : '2D Geometry');
    const subColors = {
      'math': dark ? '#E87452' : '#D45432',
      'machine-design': dark ? '#5AC18E' : '#2B7A57',
      'power-plant': dark ? '#E6B14A' : '#B87B14'
    };
    const swatchColor = subColors[slide.subject] || (dark ? '#E87452' : '#D45432');
    measureLabelEl.textContent = topicLabel;
    measureSwatchEl.style.backgroundColor = swatchColor;
    if (hiddenTopicLabelEl) hiddenTopicLabelEl.textContent = topicLabel;
    if (hiddenTopicSwatchEl) hiddenTopicSwatchEl.style.backgroundColor = swatchColor;
  }

  function renderDiagram(slide) {
    const bridge = window.AppBridge;
    if (!bridge || !slide) return;
    updateMeasureBadge(slide);
    const diagramsHidden = document.body && document.body.classList.contains('hide-diagrams');
    if (slide.category === '2d') {
      bridge.Engine3D.stop();
      if (canvasWrapEl) canvasWrapEl.classList.add('hidden');
      if (svgEl) {
        svgEl.classList.remove('hidden');
        if (!diagramsHidden) {
          if (window.DiagramLoader) {
            window.DiagramLoader.renderInto(svgEl, slide.id, { scope: 'drill', fallbackFn: bridge.get2DSVG });
            const nxt = deck[idx + 1];
            if (nxt && nxt.category === '2d') window.DiagramLoader.prefetch(nxt.id);
          } else {
            svgEl.innerHTML = bridge.get2DSVG(slide.id);
          }
        }
      }
    } else {
      if (svgEl) svgEl.classList.add('hidden');
      if (canvasWrapEl) canvasWrapEl.classList.remove('hidden');
      if (diagramsHidden) bridge.Engine3D.stop();
      else bridge.Engine3D.start(slide.id, canvasEl);
    }
  }

  function renderQuestion() {
    clearTimeout(autoTimer);
    locked = false;
    if (hudEl) hudEl.classList.remove('hidden');
    if (nextBtnEl) nextBtnEl.classList.add('hidden');
    if (doneCardEl) doneCardEl.classList.add('hidden');
    if (activeGridEl) activeGridEl.classList.remove('hidden');

    const slide = deck[idx];
    if (!slide) {
      showDone();
      return;
    }

    activeQuestion = buildQuestion(slide);
    updateHud();
    renderDiagram(slide);

    if (titleEl) titleEl.textContent = slide.title;

    if (activeQuestion.mode === 'blank') {
      promptBoxEl.classList.remove('hidden');
      renderLatex(activeQuestion.promptLatex, promptOutEl, slide.id, true);
    } else {
      promptBoxEl.classList.add('hidden');
      promptOutEl.innerHTML = '';
    }

    choicesEl.innerHTML = activeQuestion.choices.map((opt, i) => `
      <button type="button" data-choice-idx="${i}" class="drill-choice">
        <span class="drill-choice-key">${i + 1}</span>
        <span class="drill-choice-math"></span>
      </button>
    `).join('');

    choicesEl.querySelectorAll('.drill-choice').forEach((btn, i) => {
      const mathEl = btn.querySelector('.drill-choice-math');
      renderLatex(activeQuestion.choices[i].tex, mathEl, slide.id, false);
      btn.addEventListener('click', () => handlePick(i));
    });

    fitAllDrillMath();
  }

  function handlePick(choiceIdx) {
    if (locked || !activeQuestion) return;
    const choice = activeQuestion.choices[choiceIdx];
    if (!choice) return;
    locked = true;

    const bridge = window.AppBridge;
    const slide = activeQuestion.slide;
    const buttons = [...choicesEl.querySelectorAll('.drill-choice')];
    buttons.forEach(b => { b.disabled = true; });

    const pickedBtn = buttons[choiceIdx];
    const correctIdx = activeQuestion.choices.findIndex(c => c.correct);
    const correctBtn = buttons[correctIdx];

    if (activeQuestion.mode === 'blank') {
      renderLatex(activeQuestion.fullLatex, promptOutEl, slide.id, true);
      fitAllDrillMath();
    }

    if (choice.correct) {
      if (pickedBtn) pickedBtn.classList.add('is-correct');
      correctCount++;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      if (bridge) {
        bridge.haptic(12);
        bridge.recordDrillResult(slide.id, true);
      }
      updateHud();
      autoTimer = setTimeout(advance, 620);
    } else {
      if (pickedBtn) pickedBtn.classList.add('is-wrong');
      if (correctBtn) correctBtn.classList.add('is-correct');
      streak = 0;
      wrongCount++;
      if (bridge) {
        bridge.haptic([18, 28, 18]);
        bridge.recordDrillResult(slide.id, false);
      }
      updateHud();
      if (nextBtnEl) nextBtnEl.classList.remove('hidden');
    }
  }

  function advance() {
    clearTimeout(autoTimer);
    if (idx < deck.length - 1) {
      idx++;
      renderQuestion();
    } else {
      showDone();
    }
  }

  function showDone() {
    clearTimeout(autoTimer);
    StreakFire.hideNow();
    if (window.AppBridge) window.AppBridge.Engine3D.stop();
    if (hudEl) hudEl.classList.add('hidden');
    if (activeGridEl) activeGridEl.classList.add('hidden');
    if (doneCardEl) doneCardEl.classList.remove('hidden');

    const total = deck.length || 1;
    const acc = Math.round((correctCount / total) * 100);
    if (doneAccEl) doneAccEl.textContent = `${acc}%`;
    if (doneStreakEl) doneStreakEl.textContent = String(bestStreak);

    if (doneSolveBtnEl && window.AppBridge && window.AppBridge.getMatchingProblemsCount) {
      const scopedCnt = window.AppBridge.getMatchingProblemsCount();
      const allCnt = window.AppBridge.getSubjectProblemsCount
        ? window.AppBridge.getSubjectProblemsCount()
        : scopedCnt;
      const activeSub = window.AppBridge.getActiveSubject ? window.AppBridge.getActiveSubject() : 'math';
      const canLazyLoad = activeSub === 'math' && window.PackLoader && !window.PackLoader.isLoaded('problems-math');
      doneSolveBtnEl.classList.toggle('hidden', allCnt === 0 && !canLazyLoad);
      if (allCnt > 0) {
        const n = scopedCnt > 0 ? scopedCnt : allCnt;
        doneSolveBtnEl.textContent = `Solve Problems (${n})`;
      } else if (canLazyLoad) {
        doneSolveBtnEl.textContent = 'Solve Problems';
        window.PackLoader.ensure('problems-math').then(() => {
          if (doneCardEl && !doneCardEl.classList.contains('hidden')) {
            const sCnt = window.AppBridge.getMatchingProblemsCount();
            const aCnt = window.AppBridge.getSubjectProblemsCount ? window.AppBridge.getSubjectProblemsCount() : sCnt;
            doneSolveBtnEl.classList.toggle('hidden', aCnt === 0);
            if (aCnt > 0) doneSolveBtnEl.textContent = `Solve Problems (${sCnt > 0 ? sCnt : aCnt})`;
          }
        });
      }
    }
  }

  function start(slides, kind = null) {
    initDom();
    clearTimeout(autoTimer);
    StreakFire.hideNow();
    if (kind === 'mix' || kind === 'match' || kind === 'blank') {
      drillKind = kind;
    }
    deck = shuffle(Array.isArray(slides) ? slides : []);
    idx = 0;
    streak = 0;
    bestStreak = 0;
    correctCount = 0;
    wrongCount = 0;
    syncKindTabs();
    renderQuestion();
  }

  function stop() {
    clearTimeout(autoTimer);
    StreakFire.hideNow();
    activeQuestion = null;
  }

  function refreshDiagrams() {
    if (!activeQuestion) return;
    renderDiagram(activeQuestion.slide);
    fitAllDrillMath();
  }

  function refreshTheme() {
    if (!activeQuestion) return;
    renderDiagram(activeQuestion.slide);
    if (activeQuestion.mode === 'blank') {
      renderLatex(locked ? activeQuestion.fullLatex : activeQuestion.promptLatex, promptOutEl, activeQuestion.slide.id, true);
    }
    if (choicesEl) {
      choicesEl.querySelectorAll('.drill-choice').forEach((btn, i) => {
        const mathEl = btn.querySelector('.drill-choice-math');
        if (activeQuestion.choices[i]) {
          renderLatex(activeQuestion.choices[i].tex, mathEl, activeQuestion.slide.id, false);
        }
      });
    }
    fitAllDrillMath();
  }

  function handleKey(key) {
    if (!activeQuestion) return false;
    if (key >= '1' && key <= '4' && !locked) {
      handlePick(Number(key) - 1);
      return true;
    }
    if ((key === 'Enter' || key === ' ') && locked) {
      advance();
      return true;
    }
    return false;
  }

  function register(map) {
    if (!map) return;
    Object.entries(map).forEach(([id, spec]) => {
      if (id && spec) BLANK_SPECS[id] = spec;
    });
  }

  return {
    register,
    hasBlank: (id) => !!(id && BLANK_SPECS[id]),
    start,
    stop,
    refreshDiagrams,
    refreshTheme,
    fitAllDrillMath,
    handleKey
  };
})();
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
  let progressEl, streakEl, scoreEl, modeBadgeEl, svgEl, canvasWrapEl, canvasEl, measurePillEl, measureSwatchEl, measureLabelEl;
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
    progressEl = document.getElementById('drillProgress');
    streakEl = document.getElementById('drillStreak');
    scoreEl = document.getElementById('drillScore');
    modeBadgeEl = document.getElementById('drillModeBadge');
    svgEl = document.getElementById('drillSvg');
    canvasWrapEl = document.getElementById('drillCanvasWrap');
    canvasEl = document.getElementById('drillCanvas');
    measurePillEl = document.getElementById('drillMeasurePill');
    measureSwatchEl = document.getElementById('drillMeasureSwatch');
    measureLabelEl = document.getElementById('drillMeasureLabel');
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
        if (slideId && window.VarColors) window.VarColors.colorizeFormula(el, slideId);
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
    const answered = correctCount + wrongCount;
    const pct = answered > 0 ? Math.round((correctCount / answered) * 100) : 100;
    if (scoreEl) scoreEl.textContent = `${pct}%`;
  }


  // ==================== BALATRO BLENDED PORTAL FIRE & SHAKE ENGINE ====================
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

    // Generous top headroom so tall flames roar cleanly OVER the nav bar without clipping
    const PAD_SIDE = 30;
    const PAD_TOP = 64;
    const PAD_BOT = 14;

    let cssW = 148, cssH = 110, dpr = 1;
    let bw = 88, bh = 32;

    let lastStreak = 0;
    let targetLevel = 0;   // 0..10 (11+ caps visuals at 10, shake triggers every hit)
    let smoothOn = 0;      // 0 (off) -> 1 (lit at Streak >= 2)
    let smoothProg = 0;    // 0.0 (Streak 2) -> 1.0 (Streak 10), strictly linear per streak
    let smoothColorT = 0;  // Smooth continuous color transition: Orange -> Red -> Blue
    let sparks = [];

    // JS-driven spring hit-shake so the DOM box and portal fire canvas stay 100% pixel-locked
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

    // High-chroma 6-stop Balatro heat ramp:
    // bot (box bottom) -> outer (box upper / flame root) -> mid (flame body) -> tip (upper tongues) -> core (white-hot crest)
    const STOPS = [
      { t: 0.00, bot: [232, 92, 18],  outer: [248, 124, 24], mid: [255, 174, 34], tip: [255, 218, 76],  core: [255, 246, 172] },
      { t: 0.25, bot: [224, 62, 18],  outer: [244, 96, 22],  mid: [255, 146, 28], tip: [255, 204, 62],  core: [255, 240, 152] },
      { t: 0.50, bot: [198, 22, 30],  outer: [232, 46, 34],  mid: [255, 88, 36],  tip: [255, 166, 52],  core: [255, 228, 132] },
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

    // Organic asymmetric Balatro flame plumes (varied widths & billowing heights — zero uniform sawtooth!)
    const BACK_PLUMES = [
      { pos: -0.92, hMul: 0.96, wMul: 1.05, f1: 5.8, f2: 9.7,  p1: 0.4, p2: 2.1, curl: -0.22 },
      { pos: -0.62, hMul: 1.18, wMul: 1.32, f1: 4.9, f2: 8.3,  p1: 2.3, p2: 0.6, curl: -0.10 },
      { pos: -0.26, hMul: 1.04, wMul: 1.24, f1: 6.1, f2: 10.4, p1: 4.1, p2: 3.2, curl: -0.04 },
      { pos:  0.08, hMul: 1.24, wMul: 1.38, f1: 5.2, f2: 8.9,  p1: 1.2, p2: 4.7, curl:  0.03 },
      { pos:  0.46, hMul: 1.12, wMul: 1.26, f1: 5.7, f2: 9.5,  p1: 3.4, p2: 1.5, curl:  0.08 },
      { pos:  0.86, hMul: 0.98, wMul: 1.08, f1: 6.0, f2: 10.1, p1: 5.1, p2: 2.8, curl:  0.22 }
    ];

    const MID_PLUMES = [
      { pos: -0.78, hMul: 0.86, wMul: 0.95, f1: 6.8, f2: 11.4, p1: 1.5, p2: 3.9, curl: -0.14 },
      { pos: -0.44, hMul: 0.96, wMul: 1.06, f1: 6.2, f2: 10.6, p1: 3.8, p2: 1.1, curl: -0.06 },
      { pos: -0.08, hMul: 1.02, wMul: 1.10, f1: 5.9, f2: 10.1, p1: 0.6, p2: 4.5, curl:  0.00 },
      { pos:  0.28, hMul: 0.94, wMul: 1.04, f1: 6.5, f2: 11.0, p1: 4.9, p2: 2.2, curl:  0.06 },
      { pos:  0.66, hMul: 0.88, wMul: 0.98, f1: 7.1, f2: 11.8, p1: 2.4, p2: 5.2, curl:  0.14 }
    ];

    const CORE_PLUMES = [
      { pos: -0.58, hMul: 0.56, wMul: 0.78, f1: 7.6, f2: 12.8, p1: 0.9, p2: 2.7, curl: -0.08 },
      { pos: -0.18, hMul: 0.66, wMul: 0.88, f1: 7.0, f2: 11.9, p1: 3.1, p2: 5.1, curl: -0.02 },
      { pos:  0.22, hMul: 0.64, wMul: 0.86, f1: 7.3, f2: 12.4, p1: 5.4, p2: 1.8, curl:  0.03 },
      { pos:  0.60, hMul: 0.54, wMul: 0.76, f1: 7.9, f2: 13.1, p1: 2.0, p2: 4.0, curl:  0.08 }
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
          // Clean up any legacy inline canvas left from earlier builds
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

      // Mount fixed portal canvas directly on document.body so fire renders ON TOP of the nav bar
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
      const frac = (lvl - 1) / 9; // 0 at Streak 1 -> 1 at Streak 10
      shakeElapsed = 0;
      shakeDur = 0.24 + frac * 0.16;
      shakeAmpX = 1.4 + frac * 5.6;
      shakeAmpY = 0.7 + frac * 3.4;
      shakeAmpR = 0.9 + frac * 4.4; // degrees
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

      // Blend from subtle warm glow at Streak 2 into a seamless molten vertical gradient box by Streak 4+
      const fillMix = onAmt * (0.24 + smoothstep(0.0, 0.42, prog) * 0.76);
      const cBot = lerpRGB(surf, pal.bot, fillMix);
      const cMid = lerpRGB(surf, pal.outer, fillMix);
      const cTop = lerpRGB(surf, pal.mid, fillMix);

      // Border fades completely to transparent so top & side edges melt seamlessly into the flames!
      const bdrAlpha = clamp01(1 - onAmt * smoothstep(0.0, 0.30, prog));
      const bdrCol = lerpRGB(dark ? [120, 120, 120] : [24, 24, 24], pal.outer, onAmt * 0.85);
      const glowR = (8 + prog * 16).toFixed(1);
      const glowA = (onAmt * (0.24 + prog * 0.34)).toFixed(2);
      const lipAlpha = (fillMix * 0.26).toFixed(2);

      boxEl.style.background = `linear-gradient(to top, ${rgbStr(cBot)} 0%, ${rgbStr(cMid)} 58%, ${rgbStr(cTop)} 100%)`;
      boxEl.style.borderColor = bdrAlpha < 0.04 ? 'transparent' : rgba(bdrCol, bdrAlpha);
      boxEl.style.color = fillMix > 0.38 ? '#FFFFFF' : '';
      boxEl.style.textShadow = fillMix > 0.38 ? `0 1px 2px rgba(0,0,0,0.38)` : '';
      boxEl.style.boxShadow = `inset 0 -3px 0 rgba(0,0,0,${lipAlpha}), 0 0 ${glowR}px ${rgba(pal.outer, Number(glowA))}`;
    }

    // Rounded rectangle path helper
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

    // Sculpted billowing S-curve flame plume (wide organic belly tapering to a curling fiery tip)
    function traceBillowPlume(c, ax, ay, halfW, height, lean, curl) {
      const tipX = ax + lean;
      const tipY = ay - height;
      const belly = halfW * 1.24;
      c.beginPath();
      c.moveTo(ax - halfW, ay);
      c.bezierCurveTo(
        ax - belly + curl * 0.4, ay - height * 0.32,
        tipX - halfW * 0.42 - curl * 0.6, tipY + height * 0.36,
        tipX, tipY
      );
      c.bezierCurveTo(
        tipX + halfW * 0.36 - curl * 0.35, tipY + height * 0.34,
        ax + belly + curl * 0.3, ay - height * 0.30,
        ax + halfW, ay
      );
      c.closePath();
      c.fill();
    }

    // Sweeping Balatro side-corner horn hugging the pill edge and flaring upward
    function traceCornerHorn(c, side, edgeX, topY, baseY, reachX, height, sway) {
      const s = side; // -1 left, +1 right
      const tipX = edgeX + s * (reachX * 0.45) + sway;
      const tipY = topY - height;
      c.beginPath();
      c.moveTo(edgeX - s * 4, baseY);
      c.bezierCurveTo(
        edgeX + s * (reachX * 1.18), baseY - (baseY - topY) * 0.45,
        tipX + s * (reachX * 0.55), tipY + height * 0.46,
        tipX, tipY
      );
      c.bezierCurveTo(
        edgeX + s * 3 + sway * 0.25, tipY + height * 0.54,
        edgeX - s * 3, topY + 8,
        edgeX - s * 6, baseY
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

      const dv = document.getElementById('drillView');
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

      // Exact Streak 0..10 progression:
      // 0: none | 1: light shake | 2: weak heat glow + thin wisps | 3..10: linear escalation to roaring Balatro fire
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
      const halfSpan = bw * 0.5 - 3;

      // Exact linear flame height ladder above the pill top:
      // Streak 2: 8.5px | Streak 3: 13.3px | ... | Streak 10: 47px (roars over the top nav bar!)
      const maxH = smoothOn * (8.5 + smoothProg * 38.5);
      const baseHalfW = 7.2 + smoothProg * 6.0;
      const sideReach = smoothOn * (3.0 + smoothProg * 9.5);
      const speedMul = 0.85 + smoothProg * 0.55;

      // Spawn rising flame droplets / embers from the roaring upper crest
      const sparkChance = smoothOn * (0.04 + smoothProg * 0.42);
      if (Math.random() < sparkChance && sparks.length < 20) {
        const u = (Math.random() - 0.5) * 1.85;
        sparks.push({
          x: cx + u * halfSpan,
          y: topY - maxH * (0.42 + Math.random() * 0.50),
          vx: (Math.random() - 0.5) * 18 + u * 8,
          vy: -(22 + Math.random() * 28 + smoothProg * 16),
          size: 1.5 + Math.random() * (1.3 + smoothProg * 1.4),
          life: 0.28 + Math.random() * 0.34,
          wobble: Math.random() * 6.28
        });
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.vx += Math.sin(t * 14 + sp.wobble) * 20 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.life -= dt;
        if (sp.life <= 0 || sp.y < 3 || sp.x < 3 || sp.x > cssW - 3) sparks.splice(i, 1);
      }

      // Draw entire flame assembly on offscreen buffer so destination-out cleanly reveals the DOM text
      bufCtx.save();
      bufCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bufCtx.clearRect(0, 0, cssW, cssH);

      // Apply the EXACT same shake transform as boxEl around the pill center
      if (shake.active) {
        bufCtx.translate(cx + shake.x, cy + shake.y);
        bufCtx.rotate(shake.rotRad);
        bufCtx.scale(shake.scale, shake.scale);
        bufCtx.translate(-cx, -cy);
      }

      // 1. Soft radiating heat aura around the pill & rising flames
      const haloRX = bw * 0.60 + smoothProg * 14;
      const haloRY = bh * 0.55 + maxH * 0.56;
      const haloCY = topY + bh * 0.22 - maxH * 0.18;
      bufCtx.save();
      bufCtx.translate(cx, haloCY);
      bufCtx.scale(1, haloRY / Math.max(1, haloRX));
      const haloG = bufCtx.createRadialGradient(0, 0, bw * 0.14, 0, 0, haloRX);
      haloG.addColorStop(0, rgba(pal.mid, smoothOn * (0.28 + smoothProg * 0.26)));
      haloG.addColorStop(0.55, rgba(pal.outer, smoothOn * (0.14 + smoothProg * 0.18)));
      haloG.addColorStop(1, rgba(pal.outer, 0));
      bufCtx.fillStyle = haloG;
      bufCtx.beginPath();
      bufCtx.arc(0, 0, haloRX, 0, Math.PI * 2);
      bufCtx.fill();
      bufCtx.restore();

      // Vertical flame gradients matched seamlessly to the pill's top gradient (pal.outer -> pal.mid)
      const outerGrad = bufCtx.createLinearGradient(0, botY - 4, 0, topY - maxH * 1.18);
      outerGrad.addColorStop(0.00, rgba(pal.bot,   0.98 * smoothOn));
      outerGrad.addColorStop(0.28, rgba(pal.outer, 0.98 * smoothOn));
      outerGrad.addColorStop(0.62, rgba(pal.mid,   0.96 * smoothOn));
      outerGrad.addColorStop(1.00, rgba(pal.tip,   0.92 * smoothOn));

      const midGrad = bufCtx.createLinearGradient(0, topY + 10, 0, topY - maxH * 0.96);
      midGrad.addColorStop(0.00, rgba(pal.outer, 0.96 * smoothOn));
      midGrad.addColorStop(0.32, rgba(pal.mid,   0.96 * smoothOn));
      midGrad.addColorStop(0.74, rgba(pal.tip,   0.95 * smoothOn));
      midGrad.addColorStop(1.00, rgba(pal.core,  0.90 * smoothOn));

      const coreGrad = bufCtx.createLinearGradient(0, topY + 8, 0, topY - maxH * 0.62);
      coreGrad.addColorStop(0.00, rgba(pal.mid,  0.96 * smoothOn));
      coreGrad.addColorStop(0.38, rgba(pal.tip,  0.96 * smoothOn));
      coreGrad.addColorStop(0.82, rgba(pal.core, 0.92 * smoothOn));
      coreGrad.addColorStop(1.00, rgba(pal.core, 0));

      // 2. Molten base bridge spanning the pill top so flames fuse into ONE continuous burning body
      const bridgeY = topY + 9;
      bufCtx.fillStyle = outerGrad;
      bufCtx.beginPath();
      bufCtx.moveTo(leftX - sideReach * 0.25, bridgeY);
      const waveSteps = 12;
      for (let i = 0; i <= waveSteps; i++) {
        const u = i / waveSteps;
        const wx = lerp(leftX - sideReach * 0.25, rightX + sideReach * 0.25, u);
        const edgePinch = Math.sin(u * Math.PI);
        const wLift = (2.5 + maxH * 0.22) * (0.45 + 0.55 * edgePinch) + Math.sin(u * 10 + t * 8.5 * speedMul) * (1.2 + smoothProg * 2.4);
        bufCtx.lineTo(wx, topY - wLift);
      }
      bufCtx.lineTo(rightX + sideReach * 0.25, bridgeY);
      bufCtx.closePath();
      bufCtx.fill();

      // 3. Sweeping Balatro side-corner horns (wrapping left & right box edges seamlessly)
      const hornH = maxH * (0.64 + smoothProg * 0.36);
      const hornBaseY = topY + bh * (0.62 + smoothProg * 0.24);
      const lSway = Math.sin(t * 6.2 * speedMul + 0.6) * (2.2 + smoothProg * 2.8);
      const rSway = Math.sin(t * 6.5 * speedMul + 2.9) * (2.2 + smoothProg * 2.8);
      traceCornerHorn(bufCtx, -1, leftX,  topY, hornBaseY, sideReach, hornH * (0.90 + 0.15 * Math.sin(t * 7.8)), lSway);
      traceCornerHorn(bufCtx,  1, rightX, topY, hornBaseY, sideReach, hornH * (0.90 + 0.15 * Math.cos(t * 7.4)), rSway);

      // 4. Outer Billowing Plumes
      const anchorY = topY + 10;
      for (const pl of BACK_PLUMES) {
        const w1 = Math.sin(t * pl.f1 * speedMul + pl.p1);
        const w2 = Math.sin(t * pl.f2 * speedMul + pl.p2);
        const h = maxH * pl.hMul * (0.76 + 0.26 * w1 + 0.12 * w2);
        if (h < 2.2) continue;
        const w = baseHalfW * pl.wMul * (0.92 + 0.12 * w2);
        const lean = (w1 * 3.0 + w2 * 1.4) * (0.45 + smoothProg * 0.78) + pl.curl * h;
        const curl = (w2 * 3.2 - w1 * 1.8) * (0.45 + smoothProg * 0.70);
        traceBillowPlume(bufCtx, cx + pl.pos * halfSpan, anchorY, w, h, lean, curl);
      }

      // 5. Vibrant Mid-Body Plumes
      bufCtx.fillStyle = midGrad;
      for (const pl of MID_PLUMES) {
        const w1 = Math.sin(t * pl.f1 * speedMul + pl.p1);
        const w2 = Math.cos(t * pl.f2 * speedMul + pl.p2);
        const h = maxH * pl.hMul * (0.74 + 0.26 * w1 + 0.12 * w2);
        if (h < 2.0) continue;
        const w = baseHalfW * pl.wMul * (0.90 + 0.12 * w2);
        const lean = (w1 * 2.4 + w2 * 1.2) * (0.4 + smoothProg * 0.72) + pl.curl * h * 0.6;
        const curl = (w2 * 2.4 - w1 * 1.2) * (0.4 + smoothProg * 0.60);
        traceBillowPlume(bufCtx, cx + pl.pos * halfSpan, anchorY, w, h, lean, curl);
      }

      // 6. Luminous Inner Hot Core Plumes
      bufCtx.fillStyle = coreGrad;
      for (const pl of CORE_PLUMES) {
        const w1 = Math.sin(t * pl.f1 * speedMul + pl.p1);
        const w2 = Math.sin(t * pl.f2 * speedMul + pl.p2);
        const h = maxH * pl.hMul * (0.74 + 0.28 * w1);
        if (h < 1.8) continue;
        const w = baseHalfW * pl.wMul;
        const lean = (w2 * 1.8) * (0.35 + smoothProg * 0.60) + pl.curl * h * 0.5;
        traceBillowPlume(bufCtx, cx + pl.pos * halfSpan, anchorY - 1, w, h, lean, w1 * 1.4);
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

      // 8. SEAMLESS BOX-FIRE BLEND MASK (destination-out):
      // Keeps top 6px molten flame overlap melting across the pill top border while punching out the text area cleanly!
      bufCtx.globalCompositeOperation = 'destination-out';
      const cutGrad = bufCtx.createLinearGradient(0, topY + 1, 0, topY + 10);
      cutGrad.addColorStop(0, 'rgba(0,0,0,0)');
      cutGrad.addColorStop(1, 'rgba(0,0,0,1)');
      bufCtx.fillStyle = cutGrad;
      traceRoundRect(bufCtx, leftX + 1.5, topY + 1, bw - 3, bh - 1, 7);
      bufCtx.fill();

      bufCtx.restore();

      // Blit final blended fire onto the fixed portal canvas (above the nav bar!)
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
    measureLabelEl.textContent = topicLabel;
    measureSwatchEl.style.backgroundColor = subColors[slide.subject] || (dark ? '#E87452' : '#D45432');
  }

  function renderDiagram(slide) {
    const bridge = window.AppBridge;
    if (!bridge || !slide) return;
    updateMeasureBadge(slide);
    if (slide.category === '2d') {
      bridge.Engine3D.stop();
      if (canvasWrapEl) canvasWrapEl.classList.add('hidden');
      if (svgEl) {
        svgEl.classList.remove('hidden');
        svgEl.innerHTML = bridge.get2DSVG(slide.id);
      }
    } else {
      if (svgEl) svgEl.classList.add('hidden');
      if (canvasWrapEl) canvasWrapEl.classList.remove('hidden');
      bridge.Engine3D.start(slide.id, canvasEl);
    }
  }

  function renderQuestion() {
    clearTimeout(autoTimer);
    locked = false;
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
    if (window.AppBridge) window.AppBridge.Engine3D.stop();
    if (activeGridEl) activeGridEl.classList.add('hidden');
    if (doneCardEl) doneCardEl.classList.remove('hidden');

    const total = deck.length || 1;
    const acc = Math.round((correctCount / total) * 100);
    if (doneAccEl) doneAccEl.textContent = `${acc}%`;
    if (doneStreakEl) doneStreakEl.textContent = String(bestStreak);

    if (doneSolveBtnEl && window.AppBridge && window.AppBridge.getMatchingProblemsCount) {
      const pCnt = window.AppBridge.getMatchingProblemsCount();
      doneSolveBtnEl.textContent = pCnt > 0 ? `Solve Problems (${pCnt})` : 'Solve Problems';
    }
  }

  function start(slides, kind = null) {
    initDom();
    clearTimeout(autoTimer);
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
    activeQuestion = null;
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
    refreshTheme,
    fitAllDrillMath,
    handleKey
  };
})();
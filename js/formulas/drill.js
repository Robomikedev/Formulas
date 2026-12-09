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


  // ==================== BALATRO VECTOR FIRE & SHAKE ENGINE ====================
  const StreakFire = (() => {
    let wrap = null;
    let canvas = null;
    let ctx = null;
    let boxEl = null;
    let numEl = null;
    let rafId = 0;
    let lastTime = 0;

    const PAD_SIDE = 24;
    const PAD_TOP = 46;
    const PAD_BOT = 10;

    let cssW = 136, cssH = 88, dpr = 1;
    let bw = 88, bh = 32;
    let cx = 68, topY = 46, botY = 78;

    let lastStreak = 0;
    let targetLevel = 0;   // 0..10 (11+ caps at 10)
    let smoothOn = 0;      // 0 (off) -> 1 (lit at Streak >= 2)
    let smoothProg = 0;    // 0.0 (Streak 2) -> 1.0 (Streak 10), strictly linear per hit
    let smoothColorT = 0;  // Smooth continuous transition: Orange -> Red -> Blue
    let sparks = [];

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
    const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;

    // High-chroma 6-stop heat ramp (stays crisp & saturated on both Light cream and Dark themes)
    // Streak 2..4: Orange | Streak 5..6: Crimson Red | Streak 7..8: Electric Plasma Transition | Streak 9..10: Balatro Blue
    const STOPS = [
      { t: 0.00, box: [242, 122, 30], outer: [238, 96, 16],  mid: [255, 158, 28], tip: [255, 206, 56],  core: [255, 240, 148] },
      { t: 0.25, box: [236, 82, 22],  outer: [232, 66, 14],  mid: [255, 126, 22], tip: [255, 194, 46],  core: [255, 236, 134] },
      { t: 0.50, box: [218, 34, 36],  outer: [208, 22, 28],  mid: [252, 66, 36],  tip: [255, 146, 42],  core: [255, 220, 116] },
      { t: 0.72, box: [142, 42, 232], outer: [118, 32, 228], mid: [174, 64, 255], tip: [92, 178, 255],  core: [212, 244, 255] },
      { t: 0.88, box: [22, 106, 248], outer: [16, 90, 244],  mid: [26, 168, 255], tip: [86, 220, 255],  core: [216, 248, 255] },
      { t: 1.00, box: [14, 124, 255], outer: [8, 112, 255],  mid: [0, 194, 255],  tip: [84, 236, 255],  core: [228, 252, 255] }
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
        box:   lerpRGB(a.box,   b.box,   u),
        outer: lerpRGB(a.outer, b.outer, u),
        mid:   lerpRGB(a.mid,   b.mid,   u),
        tip:   lerpRGB(a.tip,   b.tip,   u),
        core:  lerpRGB(a.core,  b.core,  u)
      };
    }

    // Deterministic flame tongue definitions across the pill ridge (t in [-1, 1])
    // Gives organic Balatro crown peaks (taller lively tongues at edges & center, never a flat shelf)
    const OUTER_TONGUES = [
      { pos: -0.94, hMul: 0.86, wMul: 0.92, f1: 7.4, f2: 12.1, p1: 0.4, p2: 1.7, leanBias: -0.14 },
      { pos: -0.76, hMul: 1.06, wMul: 1.04, f1: 6.2, f2: 10.7, p1: 2.1, p2: 0.5, leanBias: -0.07 },
      { pos: -0.56, hMul: 0.88, wMul: 0.96, f1: 8.1, f2: 13.4, p1: 3.7, p2: 2.2, leanBias: -0.04 },
      { pos: -0.36, hMul: 1.14, wMul: 1.08, f1: 6.7, f2: 11.3, p1: 1.1, p2: 4.1, leanBias: -0.02 },
      { pos: -0.18, hMul: 0.92, wMul: 0.98, f1: 7.9, f2: 12.8, p1: 4.8, p2: 0.9, leanBias:  0.00 },
      { pos:  0.00, hMul: 1.18, wMul: 1.12, f1: 6.4, f2: 10.9, p1: 2.9, p2: 3.3, leanBias:  0.00 },
      { pos:  0.19, hMul: 0.94, wMul: 0.98, f1: 7.6, f2: 13.1, p1: 0.8, p2: 5.0, leanBias:  0.02 },
      { pos:  0.38, hMul: 1.12, wMul: 1.06, f1: 6.9, f2: 11.6, p1: 5.2, p2: 1.4, leanBias:  0.03 },
      { pos:  0.58, hMul: 0.90, wMul: 0.96, f1: 8.3, f2: 13.7, p1: 1.9, p2: 3.8, leanBias:  0.05 },
      { pos:  0.77, hMul: 1.08, wMul: 1.04, f1: 6.5, f2: 10.5, p1: 4.2, p2: 2.6, leanBias:  0.08 },
      { pos:  0.94, hMul: 0.86, wMul: 0.92, f1: 7.2, f2: 12.4, p1: 3.1, p2: 0.2, leanBias:  0.14 }
    ];

    const MID_TONGUES = [
      { pos: -0.82, hMul: 0.72, wMul: 0.72, f1: 8.2, f2: 13.5, p1: 1.2, p2: 3.1 },
      { pos: -0.58, hMul: 0.84, wMul: 0.78, f1: 7.5, f2: 12.2, p1: 4.4, p2: 0.8 },
      { pos: -0.34, hMul: 0.78, wMul: 0.76, f1: 8.8, f2: 14.1, p1: 2.6, p2: 5.1 },
      { pos: -0.10, hMul: 0.88, wMul: 0.82, f1: 7.2, f2: 11.9, p1: 5.6, p2: 2.0 },
      { pos:  0.14, hMul: 0.86, wMul: 0.80, f1: 7.9, f2: 13.0, p1: 0.5, p2: 4.3 },
      { pos:  0.38, hMul: 0.78, wMul: 0.76, f1: 8.5, f2: 13.8, p1: 3.5, p2: 1.5 },
      { pos:  0.62, hMul: 0.82, wMul: 0.76, f1: 7.3, f2: 12.5, p1: 1.8, p2: 5.4 },
      { pos:  0.84, hMul: 0.70, wMul: 0.70, f1: 8.1, f2: 13.2, p1: 4.9, p2: 2.9 }
    ];

    const CORE_TONGUES = [
      { pos: -0.68, hMul: 0.46, wMul: 0.54, f1: 9.2, f2: 15.1, p1: 0.7, p2: 2.4 },
      { pos: -0.36, hMul: 0.54, wMul: 0.60, f1: 8.6, f2: 14.3, p1: 3.3, p2: 0.9 },
      { pos:  0.00, hMul: 0.58, wMul: 0.64, f1: 8.1, f2: 13.9, p1: 5.1, p2: 3.7 },
      { pos:  0.36, hMul: 0.52, wMul: 0.58, f1: 8.9, f2: 14.7, p1: 1.9, p2: 4.8 },
      { pos:  0.68, hMul: 0.44, wMul: 0.52, f1: 9.5, f2: 15.4, p1: 4.2, p2: 1.6 }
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

    function syncCanvasSize() {
      if (!canvas || !boxEl) return;
      const rect = boxEl.getBoundingClientRect ? boxEl.getBoundingClientRect() : { width: 0, height: 0 };
      const nextBw = Math.max(78, Math.round(rect.width || boxEl.offsetWidth || 88));
      const nextBh = Math.max(28, Math.round(rect.height || boxEl.offsetHeight || 32));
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
      }

      cx = cssW * 0.5;
      botY = cssH - PAD_BOT;
      topY = botY - bh;
    }

    function ensureMounted(el) {
      if (!el) return false;
      numEl = el;
      const targetBox = resolveStreakBox(el);
      if (!targetBox) return false;

      if (boxEl === targetBox && wrap && canvas) {
        syncCanvasSize();
        return !!ctx;
      }

      boxEl = targetBox;
      boxEl.classList.add('streak-fire-box');

      if (numEl !== boxEl) {
        numEl.style.backgroundColor = '';
        numEl.style.borderColor = '';
        numEl.style.color = '';
      }

      if (boxEl.parentElement && boxEl.parentElement.classList.contains('streak-fire-wrap')) {
        wrap = boxEl.parentElement;
        canvas = wrap.querySelector('.streak-fire-canvas');
      } else if (boxEl.parentNode) {
        wrap = document.createElement('span');
        wrap.className = 'streak-fire-wrap';
        boxEl.parentNode.insertBefore(wrap, boxEl);
        canvas = document.createElement('canvas');
        canvas.className = 'streak-fire-canvas';
        wrap.appendChild(canvas);
        wrap.appendChild(boxEl);
      }

      // Ensure ancestors allow flames to rise cleanly with top headroom below the navbar border
      let anc = wrap ? wrap.parentElement : null;
      let hudMarked = false;
      for (let k = 0; k < 4 && anc; k++) {
        if (anc.style) anc.style.overflow = 'visible';
        if (!hudMarked && anc.classList && /justify-between/.test(anc.className || '')) {
          anc.classList.add('streak-fire-hud-row');
          hudMarked = true;
        }
        anc = anc.parentElement;
      }

      ctx = canvas ? canvas.getContext('2d') : null;
      syncCanvasSize();
      return !!ctx;
    }

    function triggerShake(level) {
      if (!wrap || level <= 0) return;
      const lvl = Math.min(level, 10);
      const frac = (lvl - 1) / 9;
      const sx = (1.1 + frac * 5.9).toFixed(2) + 'px';
      const sy = (0.6 + frac * 3.6).toFixed(2) + 'px';
      const sr = (0.7 + frac * 4.3).toFixed(2) + 'deg';
      const ss = (1.016 + frac * 0.094).toFixed(3);
      const sd = Math.round(230 + frac * 170) + 'ms';

      wrap.style.setProperty('--sx', sx);
      wrap.style.setProperty('--sy', sy);
      wrap.style.setProperty('--sr', sr);
      wrap.style.setProperty('--ss', ss);
      wrap.style.setProperty('--sd', sd);

      wrap.classList.remove('streak-hit-shake');
      void wrap.offsetWidth;
      wrap.classList.add('streak-hit-shake');
    }

    function updateBoxStyle(onAmt, prog, colorT) {
      if (!boxEl) return;
      if (numEl && numEl !== boxEl) {
        numEl.style.backgroundColor = '';
        numEl.style.borderColor = '';
        numEl.style.color = '';
      }
      if (onAmt < 0.025) {
        boxEl.style.backgroundColor = '';
        boxEl.style.borderColor = '';
        boxEl.style.color = '';
        boxEl.style.boxShadow = '';
        return;
      }
      const dark = document.documentElement.classList.contains('dark');
      const surf = dark ? [22, 22, 22] : [255, 255, 255];
      const pal = samplePalette(colorT);

      // Subtle warm tint at Streak 2 -> vibrant Balatro solid color from Streak 5+
      const fillMix = onAmt * (0.14 + smoothstep(0.0, 0.48, prog) * 0.86);
      const bg = lerpRGB(surf, pal.box, fillMix);
      const bdr = lerpRGB(dark ? [140, 140, 140] : [24, 24, 24], pal.outer, onAmt * (0.68 + prog * 0.32));

      const glowR = (5 + prog * 11).toFixed(1);
      const glowA = (onAmt * (0.20 + prog * 0.28)).toFixed(2);

      boxEl.style.backgroundColor = `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`;
      boxEl.style.borderColor = `rgb(${bdr[0]}, ${bdr[1]}, ${bdr[2]})`;
      boxEl.style.color = fillMix > 0.42 ? '#FFFFFF' : '';
      boxEl.style.boxShadow = `0 0 ${glowR}px ${rgba(pal.outer, Number(glowA))}`;
    }

    // Draw a single sculpted S-curve teardrop flame tongue ending in a crisp tapered point
    function traceFlameTongue(c, ax, ay, halfW, height, lean, sway) {
      const tipX = ax + lean;
      const tipY = ay - height;
      const bulge = halfW * 1.12;
      c.beginPath();
      c.moveTo(ax - halfW, ay);
      c.bezierCurveTo(
        ax - bulge + sway * 0.35, ay - height * 0.34,
        tipX - halfW * 0.28 - sway * 0.45, tipY + height * 0.34,
        tipX, tipY
      );
      c.bezierCurveTo(
        tipX + halfW * 0.28 - sway * 0.30, tipY + height * 0.34,
        ax + bulge + sway * 0.25, ay - height * 0.34,
        ax + halfW, ay
      );
      c.closePath();
      c.fill();
    }

    // Draw curved Balatro side-corner flame horn licking up from the left/right box edges
    function traceSideHorn(c, side, edgeX, baseY, reachX, height, sway) {
      const s = side; // -1 left, +1 right
      const tipX = edgeX + s * (reachX * 0.55) + sway;
      const tipY = topY - height;
      c.beginPath();
      c.moveTo(edgeX - s * 4, baseY);
      c.bezierCurveTo(
        edgeX + s * (reachX * 1.15), baseY - bh * 0.38,
        tipX + s * (reachX * 0.52), tipY + height * 0.45,
        tipX, tipY
      );
      c.bezierCurveTo(
        edgeX + s * 2 + sway * 0.3, tipY + height * 0.58,
        edgeX - s * 3, topY + 6,
        edgeX - s * 5, baseY
      );
      c.closePath();
      c.fill();
    }

    function step(now) {
      const dt = Math.min(0.05, Math.max(0.008, (now - (lastTime || now)) / 1000));
      lastTime = now;
      const t = now * 0.001;

      syncCanvasSize();

      // Exact step ladder: 0..1 off | 2 small fire (prog=0) | 3..10 strictly linear escalation to 1.0
      const targetOn = targetLevel >= 2 ? 1 : 0;
      const targetProg = targetLevel >= 2 ? (Math.min(targetLevel, 10) - 2) / 8 : 0;

      smoothOn += (targetOn - smoothOn) * Math.min(1, dt * 5.8);
      smoothProg += (targetProg - smoothProg) * Math.min(1, dt * 4.4);
      smoothColorT += (targetProg - smoothColorT) * Math.min(1, dt * 2.5);

      updateBoxStyle(smoothOn, smoothProg, smoothColorT);

      if (smoothOn < 0.015 && sparks.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafId = 0;
        return;
      }

      const pal = samplePalette(smoothColorT);
      const halfSpan = bw * 0.5 - 4;
      const leftX = cx - bw * 0.5;
      const rightX = cx + bw * 0.5;

      // Exact visible height ladder above pill top:
      // Streak 2: 7.5px | Streak 3: 11px | Streak 4: 14.5px | ... | Streak 10: 35.5px (never clips!)
      const maxH = smoothOn * (7.5 + smoothProg * 28.0);
      const baseHalfW = 5.4 + smoothProg * 4.6;
      const sideReach = smoothOn * (2.6 + smoothProg * 7.6);
      const speedMul = 0.85 + smoothProg * 0.55;

      // Spawn crisp teardrop sparks from active flame tips (very subtle at Streak 2, energetic at 6..10)
      const sparkChance = smoothOn * (0.04 + smoothProg * 0.34);
      if (Math.random() < sparkChance && sparks.length < 16) {
        const u = (Math.random() - 0.5) * 1.9;
        sparks.push({
          x: cx + u * halfSpan,
          y: topY - maxH * (0.35 + Math.random() * 0.55),
          vx: (Math.random() - 0.5) * 16 + u * 6,
          vy: -(18 + Math.random() * 24 + smoothProg * 14),
          size: 1.5 + Math.random() * (1.2 + smoothProg * 1.1),
          life: 0.28 + Math.random() * 0.32,
          maxLife: 0.60,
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

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // 1. Subtle radiating heat halo around pill (soft elliptical aura, zero blocky frame)
      const haloRX = bw * 0.56 + smoothProg * 10;
      const haloRY = bh * 0.55 + maxH * 0.52;
      const haloCY = topY + bh * 0.35 - maxH * 0.14;
      ctx.save();
      ctx.translate(cx, haloCY);
      ctx.scale(1, haloRY / Math.max(1, haloRX));
      const haloG = ctx.createRadialGradient(0, 0, bw * 0.16, 0, 0, haloRX);
      haloG.addColorStop(0, rgba(pal.mid, smoothOn * (0.24 + smoothProg * 0.22)));
      haloG.addColorStop(0.55, rgba(pal.outer, smoothOn * (0.14 + smoothProg * 0.16)));
      haloG.addColorStop(1, rgba(pal.outer, 0));
      ctx.fillStyle = haloG;
      ctx.beginPath();
      ctx.arc(0, 0, haloRX, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Shared vertical flame gradients
      const outerGrad = ctx.createLinearGradient(0, botY - 4, 0, topY - maxH * 1.2);
      outerGrad.addColorStop(0, rgba(pal.outer, 0.98 * smoothOn));
      outerGrad.addColorStop(0.55, rgba(pal.mid, 0.96 * smoothOn));
      outerGrad.addColorStop(1, rgba(pal.tip, 0.92 * smoothOn));

      const midGrad = ctx.createLinearGradient(0, topY + 6, 0, topY - maxH * 0.95);
      midGrad.addColorStop(0, rgba(pal.mid, 0.95 * smoothOn));
      midGrad.addColorStop(0.62, rgba(pal.tip, 0.95 * smoothOn));
      midGrad.addColorStop(1, rgba(pal.core, 0.90 * smoothOn));

      const coreGrad = ctx.createLinearGradient(0, topY + 5, 0, topY - maxH * 0.60);
      coreGrad.addColorStop(0, rgba(pal.core, 0.96 * smoothOn));
      coreGrad.addColorStop(0.75, rgba(pal.tip, 0.85 * smoothOn));
      coreGrad.addColorStop(1, rgba(pal.tip, 0));

      // 2. Signature Balatro side-corner horns (sweep cleanly up left & right edges)
      ctx.fillStyle = outerGrad;
      const hornH = maxH * (0.58 + smoothProg * 0.34);
      const hornBaseY = topY + bh * (0.52 + smoothProg * 0.30);
      const lSway = Math.sin(t * 6.6 * speedMul + 0.5) * (1.8 + smoothProg * 2.2);
      const rSway = Math.sin(t * 6.9 * speedMul + 2.7) * (1.8 + smoothProg * 2.2);
      traceSideHorn(ctx, -1, leftX,  hornBaseY, sideReach, hornH * (0.92 + 0.14 * Math.sin(t * 8.1)), lSway);
      traceSideHorn(ctx,  1, rightX, hornBaseY, sideReach, hornH * (0.92 + 0.14 * Math.cos(t * 7.7)), rSway);

      // 3. Outer Silhouette Flame Tongues (crisp tapered Bezier licks)
      const anchorY = topY + 6;
      for (const tg of OUTER_TONGUES) {
        const w1 = Math.sin(t * tg.f1 * speedMul + tg.p1);
        const w2 = Math.sin(t * tg.f2 * speedMul + tg.p2);
        const h = maxH * tg.hMul * (0.78 + 0.24 * w1 + 0.10 * w2);
        if (h < 2.2) continue;
        const w = baseHalfW * tg.wMul * (0.92 + 0.10 * w2);
        const lean = (w1 * 2.2 + w2 * 1.1) * (0.45 + smoothProg * 0.75) + tg.leanBias * h;
        const sway = (w2 * 2.4 - w1 * 1.4) * (0.4 + smoothProg * 0.6);
        traceFlameTongue(ctx, cx + tg.pos * halfSpan, anchorY, w, h, lean, sway);
      }

      // 4. Mid-Body Vibrant Tongues
      ctx.fillStyle = midGrad;
      for (const tg of MID_TONGUES) {
        const w1 = Math.sin(t * tg.f1 * speedMul + tg.p1);
        const w2 = Math.cos(t * tg.f2 * speedMul + tg.p2);
        const h = maxH * tg.hMul * (0.76 + 0.24 * w1 + 0.10 * w2);
        if (h < 2.0) continue;
        const w = baseHalfW * tg.wMul * (0.90 + 0.10 * w2);
        const lean = (w1 * 1.8 + w2 * 1.0) * (0.4 + smoothProg * 0.65);
        const sway = (w2 * 1.8) * (0.35 + smoothProg * 0.55);
        traceFlameTongue(ctx, cx + tg.pos * halfSpan, anchorY, w, h, lean, sway);
      }

      // 5. Hot Luminous Inner Core Tongues
      ctx.fillStyle = coreGrad;
      for (const tg of CORE_TONGUES) {
        const w1 = Math.sin(t * tg.f1 * speedMul + tg.p1);
        const w2 = Math.sin(t * tg.f2 * speedMul + tg.p2);
        const h = maxH * tg.hMul * (0.76 + 0.26 * w1);
        if (h < 1.8) continue;
        const w = baseHalfW * tg.wMul;
        const lean = w2 * 1.2 * (0.35 + smoothProg * 0.55);
        traceFlameTongue(ctx, cx + tg.pos * halfSpan, anchorY, w, h, lean, w1 * 1.0);
      }

      // 6. Crisp Teardrop Flying Sparks (oriented along rise direction)
      for (const sp of sparks) {
        const a = clamp01(sp.life / 0.24) * smoothOn;
        const sz = sp.size * (0.45 + 0.55 * a);
        const angle = Math.atan2(sp.vy, sp.vx) + Math.PI * 0.5;
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(angle);
        ctx.fillStyle = rgba(a > 0.55 ? pal.core : pal.tip, a);
        ctx.beginPath();
        ctx.moveTo(0, -sz * 1.8);
        ctx.quadraticCurveTo(sz * 0.95, 0, 0, sz * 1.0);
        ctx.quadraticCurveTo(-sz * 0.95, 0, 0, -sz * 1.8);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      if (targetLevel >= 2 || smoothOn > 0.015 || sparks.length > 0) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        updateBoxStyle(0, 0, 0);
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
        if ((targetLevel >= 2 || smoothOn > 0.015) && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(step);
        }
        if (s === 0 && !rafId) {
          updateBoxStyle(0, 0, 0);
        }
      },
      reset(el) {
        lastStreak = 0;
        targetLevel = 0;
        sparks = [];
        if (el) ensureMounted(el);
        if (smoothOn > 0.015 && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(step);
        } else if (!rafId) {
          updateBoxStyle(0, 0, 0);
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
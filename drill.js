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
  let missedIds = [];
  let locked = false;
  let activeQuestion = null;
  let autoTimer = null;
  let initialized = false;

  // DOM refs
  let progressEl, streakEl, scoreEl, modeBadgeEl, svgEl, canvasWrapEl, canvasEl, measurePillEl, measureSwatchEl, measureLabelEl;
  let titleEl, promptBoxEl, promptOutEl, choicesEl, nextBtnEl, doneCardEl, activeGridEl;
  let doneAccEl, doneStreakEl, doneMissedBtnEl, doneSolveBtnEl, doneAgainBtnEl, doneHomeBtnEl;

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
    doneMissedBtnEl = document.getElementById('drillDoneMissedBtn');
    doneAgainBtnEl = document.getElementById('drillDoneAgainBtn');
    doneSolveBtnEl = document.getElementById('drillDoneSolveBtn');
    doneHomeBtnEl = document.getElementById('drillDoneHomeBtn');

    document.querySelectorAll('[data-drill-kind]').forEach(btn => {
      btn.addEventListener('click', () => {
        drillKind = btn.dataset.drillKind;
        syncKindTabs();
        if (deck.length && activeGridEl && !activeGridEl.classList.contains('hidden')) {
          clearTimeout(autoTimer);
          renderQuestion();
        }
      });
    });

    if (nextBtnEl) nextBtnEl.addEventListener('click', advance);
    if (doneMissedBtnEl) {
      doneMissedBtnEl.addEventListener('click', () => {
        const bridge = window.AppBridge;
        if (!bridge || !missedIds.length) return;
        const missedSlides = bridge.getAllSlides().filter(s => missedIds.includes(s.id));
        start(missedSlides);
      });
    }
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
    const answered = correctCount + missedIds.length;
    const pct = answered > 0 ? Math.round((correctCount / answered) * 100) : 100;
    if (scoreEl) scoreEl.textContent = `${pct}%`;
  }

  function updateMeasureBadge(slide) {
    if (!measurePillEl || !measureLabelEl || !measureSwatchEl) return;
    const dark = document.documentElement.classList.contains('dark');
    const m = slide.measure || (slide.category === '3d' ? 'volume' : 'area');
    const labels = {
      'area': 'Area',
      'perimeter': 'Perimeter',
      'length': 'Length',
      'angle': 'Angle',
      'volume': 'Volume',
      'surface-area': 'Surface',
      'lateral-area': 'Lateral'
    };
    const colors = {
      'area': dark ? '#E87452' : '#D45432',
      'perimeter': dark ? '#EDEDED' : '#181818',
      'length': dark ? '#E87452' : '#D45432',
      'angle': dark ? '#E6B14A' : '#B87B14',
      'volume': dark ? '#E87452' : '#D45432',
      'surface-area': dark ? '#5AC18E' : '#2B7A57',
      'lateral-area': dark ? '#5AC18E' : '#2B7A57'
    };
    measureLabelEl.textContent = labels[m] || 'Region';
    measureSwatchEl.style.backgroundColor = colors[m] || (dark ? '#A3A3A3' : '#4338CA');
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
      if (!missedIds.includes(slide.id)) missedIds.push(slide.id);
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

    if (doneMissedBtnEl) {
      if (missedIds.length > 0) {
        doneMissedBtnEl.textContent = `Drill Missed (${missedIds.length})`;
        doneMissedBtnEl.classList.remove('hidden');
      } else {
        doneMissedBtnEl.classList.add('hidden');
      }
    }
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
    missedIds = [];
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

  return {
    start,
    stop,
    refreshTheme,
    fitAllDrillMath,
    handleKey
  };
})();
window.ProblemStage = (() => {
  let deck = [];
  let idx = 0;
  let mode = 'practice'; // 'practice' | 'quiz'
  let sessionLabel = '';
  let answers = new Map();       // probId -> { pickedIdx, isCorrect }
  let stepProgress = new Map();  // probId -> revealedStepCount
  let initialized = false;

  // DOM refs
  let stageEl, footerEl, stampEl, containerEl, diagramCardEl, measurePillEl, measureSwatchEl, measureLabelEl;
  let rotateBtnEl, svgEl, canvasWrapEl, canvasEl, rightPaneEl, tagRowEl, titleEl, statementEl, givenEl;
  let choicesEl, feedbackEl, stepsCardEl, stepsHeadEl, stepsCloseBtnEl, stepsBackdropEl, stepsBodyEl;
  let progressTrackEl, progressFillEl, counterEl, stepsToggleBtnEl, prevBtnEl, nextBtnEl, nextLabelEl;
  let doneModalEl, doneCloseBtnEl, doneCorrectEl, doneMissedEl, doneMissedBtnEl, doneRestartBtnEl, doneHomeBtnEl;

  function initDom() {
    if (initialized) return;
    stageEl = document.getElementById('problemStage');
    footerEl = document.getElementById('problemFooter');
    stampEl = document.getElementById('probSwipeStamp');
    containerEl = document.getElementById('probSlideContainer');
    diagramCardEl = document.getElementById('probDiagramCard');
    measurePillEl = document.getElementById('probMeasurePill');
    measureSwatchEl = document.getElementById('probMeasureSwatch');
    measureLabelEl = document.getElementById('probMeasureLabel');
    rotateBtnEl = document.getElementById('probRotateBtn');
    svgEl = document.getElementById('probSvgContainer');
    canvasWrapEl = document.getElementById('probCanvasWrap');
    canvasEl = document.getElementById('probCanvas');
    rightPaneEl = document.getElementById('probRightPane');
    tagRowEl = document.getElementById('probTagRow');
    titleEl = document.getElementById('probTitle');
    statementEl = document.getElementById('probStatement');
    givenEl = document.getElementById('probGiven');
    choicesEl = document.getElementById('probChoices');
    feedbackEl = document.getElementById('probFeedback');

    stepsCardEl = document.getElementById('probStepsCard');
    stepsHeadEl = document.getElementById('probStepsHead');
    stepsCloseBtnEl = document.getElementById('probStepsCloseBtn');
    stepsBackdropEl = document.getElementById('probStepBackdrop');
    stepsBodyEl = document.getElementById('probStepsBody');

    progressTrackEl = document.getElementById('probProgressTrack');
    progressFillEl = document.getElementById('probProgressFill');
    counterEl = document.getElementById('probCounter');
    stepsToggleBtnEl = document.getElementById('probStepsBtn');
    prevBtnEl = document.getElementById('probPrevBtn');
    nextBtnEl = document.getElementById('probNextBtn');
    nextLabelEl = document.getElementById('probNextLabel');

    doneModalEl = document.getElementById('problemDoneModal');
    doneCloseBtnEl = document.getElementById('closeProbDoneBtn');
    doneCorrectEl = document.getElementById('probDoneCorrect');
    doneMissedEl = document.getElementById('probDoneMissed');
    doneMissedBtnEl = document.getElementById('probDoneMissedBtn');
    doneRestartBtnEl = document.getElementById('probDoneRestartBtn');
    doneHomeBtnEl = document.getElementById('probDoneHomeBtn');

    if (prevBtnEl) prevBtnEl.addEventListener('click', goPrev);
    if (nextBtnEl) nextBtnEl.addEventListener('click', goNext);

    if (stepsToggleBtnEl) {
      stepsToggleBtnEl.addEventListener('click', () => {
        if (isDrawerOpen()) closeDrawer();
        else openDrawer();
      });
    }
    if (stepsCloseBtnEl) stepsCloseBtnEl.addEventListener('click', closeDrawer);
    if (stepsBackdropEl) stepsBackdropEl.addEventListener('click', closeDrawer);

    if (stepsHeadEl) {
      let dragY = 0;
      stepsHeadEl.addEventListener('touchstart', (e) => {
        dragY = e.changedTouches[0].clientY;
      }, { passive: true });
      stepsHeadEl.addEventListener('touchend', (e) => {
        if (e.changedTouches[0].clientY - dragY > 40) closeDrawer();
      }, { passive: true });
    }

    if (rotateBtnEl) {
      rotateBtnEl.addEventListener('click', (e) => {
        if (!window.AppBridge) return;
        const on = window.AppBridge.Engine3D.toggleAutoRotate();
        e.currentTarget.classList.toggle('is-active', on);
        e.currentTarget.setAttribute('aria-pressed', String(on));
      });
    }

    if (progressTrackEl) {
      progressTrackEl.addEventListener('click', (e) => {
        if (!deck.length) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const target = Math.min(deck.length - 1, Math.floor(ratio * deck.length));
        if (target !== idx) {
          const dir = target > idx ? 'next' : 'prev';
          idx = target;
          renderProblem(dir);
        }
      });
    }

    if (doneCloseBtnEl) doneCloseBtnEl.addEventListener('click', closeDoneModal);
    if (doneModalEl) {
      doneModalEl.addEventListener('click', (e) => {
        if (e.target === doneModalEl) closeDoneModal();
      });
    }
    if (doneMissedBtnEl) {
      doneMissedBtnEl.addEventListener('click', () => {
        const missedList = deck.filter(p => {
          const rec = answers.get(p.id);
          return rec && !rec.isCorrect;
        });
        closeDoneModal();
        if (missedList.length) {
          start(missedList, { mode, startIndex: 0, label: `Missed (${missedList.length})` });
        }
      });
    }
    if (doneRestartBtnEl) {
      doneRestartBtnEl.addEventListener('click', () => {
        closeDoneModal();
        start(deck, { mode, startIndex: 0, label: sessionLabel });
      });
    }
    if (doneHomeBtnEl) {
      doneHomeBtnEl.addEventListener('click', () => {
        closeDoneModal();
        if (window.AppBridge) window.AppBridge.showHomeView();
      });
    }

    bindHorizontalSwipe();
    initialized = true;
  }

  function bindHorizontalSwipe() {
    if (!stageEl || !containerEl) return;
    const THRESHOLD = 78;
    const FLICK_MIN_DIST = 34;
    const FLICK_VELOCITY = 0.52;

    let active = false;
    let busy = false;
    let axis = null;
    let startX = 0, startY = 0, startTime = 0, curDx = 0;
    let armedAction = null;

    function canStart(e) {
      if (busy || isDrawerOpen() || isDoneModalOpen()) return false;
      if (stageEl.classList.contains('hidden')) return false;
      if (e.touches && e.touches.length > 1) return false;
      const t = e.target;
      if (!t) return false;
      if (t.id === 'probCanvas' || t.closest('#probStepsCard') || t.closest('button') || t.closest('input')) {
        return false;
      }
      return true;
    }

    function hideStamp() {
      if (!stampEl) return;
      stampEl.style.opacity = '0';
      stampEl.style.transform = 'translate(-50%, -50%) scale(0.86)';
      stampEl.className = 'swipe-stamp';
    }

    function showStamp(label, kindClass, progress, isArmed) {
      if (!stampEl) return;
      const clamped = Math.max(0, Math.min(1, progress));
      const scale = 0.86 + clamped * 0.18;
      stampEl.textContent = label;
      stampEl.className = `swipe-stamp ${kindClass}${isArmed ? ' is-armed' : ''}`;
      stampEl.style.opacity = String(clamped.toFixed(2));
      stampEl.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    }

    function resolveAction(dx) {
      if (dx < 0) return idx < deck.length - 1 ? 'next' : 'finish';
      if (dx > 0 && idx > 0) return 'prev';
      return null;
    }

    function springBack() {
      hideStamp();
      containerEl.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
      containerEl.style.transform = 'translate3d(0, 0, 0)';
      containerEl.style.opacity = '1';
      setTimeout(() => {
        if (!active && !busy) {
          containerEl.style.transition = '';
          containerEl.style.transform = '';
          containerEl.style.opacity = '';
        }
      }, 230);
    }

    function commit(action) {
      busy = true;
      hideStamp();
      const isPrev = action === 'prev';
      const tx = (isPrev ? 1 : -1) * Math.min(window.innerWidth * 0.72, 340);
      const rot = isPrev ? 5 : -5;
      if (window.AppBridge) window.AppBridge.haptic(12);
      containerEl.style.transition = 'transform 0.16s cubic-bezier(0.32, 0, 0.67, 0), opacity 0.16s ease';
      containerEl.style.transform = `translate3d(${tx}px, 0, 0) rotate(${rot}deg)`;
      containerEl.style.opacity = '0.15';

      setTimeout(() => {
        containerEl.style.transition = '';
        containerEl.style.transform = '';
        containerEl.style.opacity = '';
        busy = false;
        if (action === 'next') goNext();
        else if (action === 'prev') goPrev();
        else if (action === 'finish') openDoneModal();
      }, 160);
    }

    stageEl.addEventListener('touchstart', (e) => {
      if (!canStart(e)) return;
      active = true;
      axis = null;
      armedAction = null;
      curDx = 0;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      containerEl.style.transition = 'none';
    }, { passive: true });

    stageEl.addEventListener('touchmove', (e) => {
      if (!active || busy) return;
      if (e.touches.length > 1) {
        active = false;
        springBack();
        return;
      }
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (!axis) {
        if (absX < 10 && absY < 10) return;
        axis = absX >= absY ? 'x' : 'y';
        if (axis === 'y') {
          active = false;
          containerEl.style.transition = '';
          return;
        }
      }

      curDx = dx;
      e.preventDefault();
      const candidate = resolveAction(dx);
      const progress = absX / THRESHOLD;
      const isArmed = !!(candidate && absX >= THRESHOLD);
      if (isArmed && armedAction !== candidate) {
        armedAction = candidate;
        if (window.AppBridge) window.AppBridge.haptic(8);
      } else if (!isArmed) {
        armedAction = null;
      }

      const resist = candidate ? 0.85 : 0.22;
      const moveX = dx * resist;
      const rot = candidate ? Math.max(-7, Math.min(7, dx * 0.032)) : 0;
      containerEl.style.transform = `translate3d(${moveX.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
      containerEl.style.opacity = candidate ? String(Math.max(0.58, 1 - progress * 0.25).toFixed(2)) : '1';

      if (candidate === 'next') showStamp('Next', 'is-nav', progress, isArmed);
      else if (candidate === 'prev') showStamp('Prev', 'is-nav', progress, isArmed);
      else if (candidate === 'finish') showStamp('Done', 'is-gotit', progress, isArmed);
      else hideStamp();
    }, { passive: false });

    function finishTouch() {
      if (!active) return;
      active = false;
      if (axis !== 'x') {
        containerEl.style.transition = '';
        hideStamp();
        return;
      }
      const elapsed = Math.max(1, Date.now() - startTime);
      const dist = Math.abs(curDx);
      const velocity = dist / elapsed;
      const candidate = resolveAction(curDx);
      if (candidate && (dist >= THRESHOLD || (dist >= FLICK_MIN_DIST && velocity >= FLICK_VELOCITY))) {
        commit(candidate);
      } else {
        springBack();
      }
    }

    stageEl.addEventListener('touchend', finishTouch, { passive: true });
    stageEl.addEventListener('touchcancel', () => {
      if (!active) return;
      active = false;
      springBack();
    }, { passive: true });
  }

  function isDrawerOpen() {
    return !!(stepsCardEl && stepsCardEl.classList.contains('is-sheet-open'));
  }

  function openDrawer() {
    if (!stepsCardEl) return;
    const prob = deck[idx];
    if (!prob) return;
    if (mode === 'quiz' && !answers.has(prob.id)) return;

    const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
    if (steps.length > 0 && !stepProgress.has(prob.id)) {
      stepProgress.set(prob.id, 1);
    }
    renderStepsDrawer(prob);

    stepsCardEl.classList.add('is-sheet-open');
    document.body.classList.add('prob-steps-open');
    if (stepsBackdropEl && window.innerWidth < 1024) {
      stepsBackdropEl.classList.remove('hidden');
    }
    if (stepsToggleBtnEl) {
      stepsToggleBtnEl.setAttribute('aria-expanded', 'true');
      stepsToggleBtnEl.classList.add('is-active');
    }
  }

  function closeDrawer() {
    if (!stepsCardEl) return;
    stepsCardEl.classList.remove('is-sheet-open');
    document.body.classList.remove('prob-steps-open');
    if (stepsBackdropEl) stepsBackdropEl.classList.add('hidden');
    if (stepsToggleBtnEl) {
      stepsToggleBtnEl.setAttribute('aria-expanded', 'false');
      stepsToggleBtnEl.classList.remove('is-active');
    }
  }

  function isDoneModalOpen() {
    return !!(doneModalEl && !doneModalEl.classList.contains('hidden'));
  }

  function openDoneModal() {
    if (!doneModalEl) return;
    closeDrawer();
    let correct = 0;
    let missed = 0;
    deck.forEach(p => {
      const rec = answers.get(p.id);
      if (rec) {
        if (rec.isCorrect) correct++;
        else missed++;
      }
    });
    if (doneCorrectEl) doneCorrectEl.textContent = String(correct);
    if (doneMissedEl) doneMissedEl.textContent = String(missed);
    if (doneMissedBtnEl) {
      if (missed > 0) {
        doneMissedBtnEl.textContent = `Review Missed (${missed})`;
        doneMissedBtnEl.classList.remove('hidden');
      } else {
        doneMissedBtnEl.classList.add('hidden');
      }
    }
    doneModalEl.classList.remove('hidden');
    doneModalEl.classList.add('flex');
  }

  function closeDoneModal() {
    if (!doneModalEl) return;
    doneModalEl.classList.add('hidden');
    doneModalEl.classList.remove('flex');
  }

  function renderDiagram(prob) {
    const bridge = window.AppBridge;
    if (!diagramCardEl || !rightPaneEl) return;

    if (bridge) bridge.Engine3D.stop();
    if (rotateBtnEl) rotateBtnEl.classList.add('hidden');

    // 1. Custom problem-specific diagram (Step 4 module)
    if (window.ProblemDiagrams && typeof window.ProblemDiagrams.render === 'function' && window.ProblemDiagrams.has(prob)) {
      diagramCardEl.classList.remove('hidden');
      rightPaneEl.classList.remove('lg:max-w-2xl', 'lg:mx-auto');
      rightPaneEl.classList.add('lg:w-[54%]');
      if (canvasWrapEl) canvasWrapEl.classList.add('hidden');
      if (svgEl) {
        svgEl.classList.remove('hidden');
        const meta = window.ProblemDiagrams.render(prob, svgEl);
        if (measurePillEl && measureLabelEl && measureSwatchEl) {
          const dark = document.documentElement.classList.contains('dark');
          measureLabelEl.textContent = (meta && meta.label) || 'Diagram';
          measureSwatchEl.style.backgroundColor = (meta && meta.color) || (dark ? '#E87452' : '#D45432');
          measurePillEl.classList.remove('hidden');
        }
      }
      return;
    }

    // 2. Linked formula 2D/3D diagram fallback (available immediately for tagged geometry problems)
    const formulaId = Array.isArray(prob.formulaIds) && prob.formulaIds.length > 0 ? prob.formulaIds[0] : null;
    const linked = (formulaId && window.FormulaRegistry) ? window.FormulaRegistry.getFormulaById(formulaId) : null;
    if (linked && bridge) {
      diagramCardEl.classList.remove('hidden');
      rightPaneEl.classList.remove('lg:max-w-2xl', 'lg:mx-auto');
      rightPaneEl.classList.add('lg:w-[54%]');

      if (measurePillEl && measureLabelEl && measureSwatchEl) {
        const dark = document.documentElement.classList.contains('dark');
        const isSurf = linked.measure === 'surface-area' || linked.measure === 'lateral-area';
        measureLabelEl.textContent = linked.category === '3d' ? '3D Visual' : '2D Visual';
        measureSwatchEl.style.backgroundColor = dark
          ? (isSurf ? '#5AC18E' : '#E87452')
          : (isSurf ? '#2B7A57' : '#D45432');
        measurePillEl.classList.remove('hidden');
      }

      if (linked.category === '2d') {
        if (canvasWrapEl) canvasWrapEl.classList.add('hidden');
        if (svgEl) {
          svgEl.classList.remove('hidden');
          svgEl.innerHTML = bridge.get2DSVG(linked.id);
        }
      } else {
        if (svgEl) svgEl.classList.add('hidden');
        if (canvasWrapEl) canvasWrapEl.classList.remove('hidden');
        if (rotateBtnEl) rotateBtnEl.classList.remove('hidden');
        bridge.Engine3D.start(linked.id, canvasEl);
      }
      return;
    }

    // 3. No diagram yet -> center problem pane cleanly
    diagramCardEl.classList.add('hidden');
    rightPaneEl.classList.remove('lg:w-[54%]');
    rightPaneEl.classList.add('lg:max-w-2xl', 'lg:mx-auto');
  }

  function renderStepsDrawer(prob) {
    if (!stepsBodyEl || !prob) return;
    const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
    const total = steps.length;
    const revealed = total > 0 ? Math.max(1, Math.min(total, stepProgress.get(prob.id) || 1)) : 0;
    const allShown = total === 0 || revealed >= total;

    const visibleSteps = steps.slice(0, revealed);
    const stepsHtml = visibleSteps.map((st, i) => `
      <div class="prob-step-card space-y-1.5 anim-fade">
        <div class="flex items-baseline gap-2">
          <span class="prob-step-num">Step ${i + 1}</span>
          <p class="text-xs sm:text-sm font-semibold leading-snug">${st.text || ''}</p>
        </div>
        ${st.latex ? `<div data-step-latex="${st.latex.replace(/"/g, '&quot;')}" class="prob-step-latex overflow-x-auto py-0.5"></div>` : ''}
      </div>
    `).join('');

    const controlsHtml = !allShown ? `
      <div class="flex items-center gap-2 pt-1">
        <button id="probNextStepBtn" type="button" class="nb-btn-primary h-9 flex-1 text-xs font-bold">
          Next Step (${revealed} / ${total})
        </button>
        <button id="probShowAllStepsBtn" type="button" class="nb-btn h-9 px-3 text-xs font-semibold">
          Show All
        </button>
      </div>
    ` : '';

    const answerHtml = allShown ? `
      <div class="prob-answer-box space-y-1 anim-fade">
        <p class="text-[10px] font-bold uppercase tracking-wider nb-muted">Answer</p>
        <p class="text-xs sm:text-sm font-bold">${prob.answer || '—'}</p>
      </div>
    ` : '';

    stepsBodyEl.innerHTML = `
      <div class="space-y-2.5">
        ${stepsHtml}
        ${controlsHtml}
        ${answerHtml}
      </div>
    `;

    stepsBodyEl.querySelectorAll('[data-step-latex]').forEach(el => {
      const tex = el.getAttribute('data-step-latex');
      if (tex && window.katex && typeof window.katex.render === 'function') {
        try {
          window.katex.render(tex, el, { displayMode: false, throwOnError: false });
        } catch (e) {
          el.textContent = tex;
        }
      } else if (tex) {
        el.textContent = tex;
      }
    });

    const nextStepBtn = document.getElementById('probNextStepBtn');
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', () => {
        stepProgress.set(prob.id, revealed + 1);
        renderStepsDrawer(prob);
        stepsBodyEl.scrollTop = stepsBodyEl.scrollHeight;
      });
    }

    const showAllBtn = document.getElementById('probShowAllStepsBtn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        stepProgress.set(prob.id, total);
        renderStepsDrawer(prob);
        stepsBodyEl.scrollTop = stepsBodyEl.scrollHeight;
      });
    }
  }

  function renderChoicesAndFeedback(prob) {
    if (!choicesEl) return;
    const rec = answers.get(prob.id) || null;
    const choices = Array.isArray(prob.choices) ? prob.choices : [];
    const correctIdx = Number.isInteger(prob.correctIndex) ? prob.correctIndex : -1;

    // Auto-select 2-col grid for compact answers, 1-col stack for long text definitions
    const maxLen = choices.reduce((m, c) => Math.max(m, String(c).length), 0);
    choicesEl.className = maxLen > 34
      ? 'grid grid-cols-1 gap-2'
      : 'grid grid-cols-1 sm:grid-cols-2 gap-2';

    choicesEl.innerHTML = choices.map((ch, i) => {
      let stateCls = '';
      if (rec) {
        if (i === correctIdx) stateCls = 'is-correct';
        else if (i === rec.pickedIdx) stateCls = 'is-wrong';
      }
      const disabledAttr = (mode === 'quiz' && rec) ? 'disabled' : '';
      return `
        <button type="button" data-prob-choice="${i}" class="prob-stage-choice ${stateCls}" ${disabledAttr}>
          <span class="prob-choice-key">${i + 1}</span>
          <span class="flex-1 text-left text-xs sm:text-sm leading-snug">${ch}</span>
        </button>
      `;
    }).join('');

    choicesEl.querySelectorAll('[data-prob-choice]').forEach(btn => {
      btn.addEventListener('click', () => pickChoice(Number(btn.dataset.probChoice)));
    });

    if (feedbackEl) {
      if (rec) {
        feedbackEl.className = `prob-feedback ${rec.isCorrect ? 'is-correct' : 'is-wrong'} flex items-center justify-between gap-2`;
        feedbackEl.innerHTML = `
          <span class="text-xs font-bold">${rec.isCorrect ? 'Correct' : 'Answer: ' + (prob.answer || '—')}</span>
          <button type="button" id="probInlineStepsBtn" class="alt-tab shrink-0">Steps</button>
        `;
        const inlineBtn = document.getElementById('probInlineStepsBtn');
        if (inlineBtn) inlineBtn.addEventListener('click', openDrawer);
      } else {
        feedbackEl.className = 'hidden';
        feedbackEl.innerHTML = '';
      }
    }

    if (stepsToggleBtnEl) {
      const locked = mode === 'quiz' && !rec;
      stepsToggleBtnEl.disabled = locked;
    }
  }

  function pickChoice(choiceIdx) {
    const prob = deck[idx];
    if (!prob) return;
    if (mode === 'quiz' && answers.has(prob.id)) return;

    const correctIdx = Number.isInteger(prob.correctIndex) ? prob.correctIndex : -1;
    const isCorrect = choiceIdx === correctIdx;
    answers.set(prob.id, { pickedIdx: choiceIdx, isCorrect });

    if (window.AppBridge) {
      window.AppBridge.haptic(isCorrect ? 10 : [18, 28, 18]);
      if (window.AppBridge.recordProblemResult) {
        window.AppBridge.recordProblemResult(prob.id, isCorrect);
      }
    }

    renderChoicesAndFeedback(prob);
  }

  function renderProblem(direction = 'fade') {
    closeDrawer();
    const prob = deck[idx];
    if (!prob) return;

    if (containerEl) {
      containerEl.style.transition = '';
      containerEl.style.transform = '';
      containerEl.style.opacity = '';
      containerEl.classList.remove('anim-next', 'anim-prev', 'anim-fade');
      void containerEl.offsetWidth;
      containerEl.classList.add(direction === 'next' ? 'anim-next' : direction === 'prev' ? 'anim-prev' : 'anim-fade');
    }

    if (stampEl) {
      stampEl.style.opacity = '0';
      stampEl.className = 'swipe-stamp';
    }

    renderDiagram(prob);

    if (tagRowEl) {
      const tags = (prob.topics || []).slice(0, 2).map(t => {
        const lbl = window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t;
        return `<span class="prob-tag">${lbl}</span>`;
      }).join('');
      const modePill = `<span class="prob-mode-pill">${mode === 'quiz' ? 'Quiz' : 'Practice'}</span>`;
      tagRowEl.innerHTML = modePill + tags;
    }

    if (titleEl) titleEl.textContent = prob.title || 'Problem';
    if (statementEl) statementEl.textContent = prob.statement || '';
    if (givenEl) {
      if (Array.isArray(prob.given) && prob.given.length) {
        givenEl.textContent = `Given: ${prob.given.join(' · ')}`;
        givenEl.classList.remove('hidden');
      } else {
        givenEl.classList.add('hidden');
        givenEl.textContent = '';
      }
    }

    renderChoicesAndFeedback(prob);

    const total = deck.length;
    const isLast = idx === total - 1;
    if (counterEl) counterEl.textContent = `${idx + 1} / ${total}`;
    if (progressFillEl) progressFillEl.style.width = `${((idx + 1) / total) * 100}%`;
    if (prevBtnEl) prevBtnEl.disabled = idx === 0;
    if (nextLabelEl) nextLabelEl.textContent = isLast ? 'Finish' : 'Next';
    if (stageEl) stageEl.scrollTop = 0;
  }

  function goNext() {
    if (idx < deck.length - 1) {
      idx++;
      renderProblem('next');
    } else {
      openDoneModal();
    }
  }

  function goPrev() {
    if (idx > 0) {
      idx--;
      renderProblem('prev');
    }
  }

  function start(list, opts = {}) {
    initDom();
    deck = Array.isArray(list) ? list.slice() : [];
    mode = opts.mode === 'quiz' ? 'quiz' : 'practice';
    sessionLabel = opts.label || '';
    answers.clear();
    stepProgress.clear();
    idx = Math.max(0, Math.min(deck.length - 1, Number(opts.startIndex) || 0));
    closeDoneModal();
    if (!deck.length) {
      if (window.AppBridge) window.AppBridge.showHomeView();
      return;
    }
    renderProblem('fade');
  }

  function stop() {
    closeDrawer();
    closeDoneModal();
    if (window.AppBridge) window.AppBridge.Engine3D.stop();
  }

  function refreshTheme() {
    const prob = deck[idx];
    if (prob) renderDiagram(prob);
  }

  function handleKey(e) {
    const key = e.key;
    if (key === 'Escape') {
      if (isDrawerOpen()) { closeDrawer(); return true; }
      if (isDoneModalOpen()) { closeDoneModal(); return true; }
      if (window.AppBridge) window.AppBridge.showHomeView();
      return true;
    }
    if (isDoneModalOpen()) return false;

    const prob = deck[idx];
    if (!prob) return false;

    if (key >= '1' && key <= '4') {
      pickChoice(Number(key) - 1);
      return true;
    }
    if (key === 'ArrowRight') {
      goNext();
      return true;
    }
    if (key === 'ArrowLeft') {
      goPrev();
      return true;
    }
    if (key === 'd' || key === 'D' || key === 's' || key === 'S') {
      if (isDrawerOpen()) closeDrawer();
      else openDrawer();
      return true;
    }
    if (key === ' ' || key === 'Enter') {
      if (isDrawerOpen()) {
        const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
        const cur = stepProgress.get(prob.id) || 1;
        if (cur < steps.length) {
          stepProgress.set(prob.id, cur + 1);
          renderStepsDrawer(prob);
          return true;
        }
      }
      if (mode === 'practice' || answers.has(prob.id)) {
        goNext();
        return true;
      }
    }
    return false;
  }

  return {
    start,
    stop,
    refreshTheme,
    handleKey,
    closeDrawer,
    isDrawerOpen,
    closeDoneModal,
    isDoneModalOpen
  };
})();

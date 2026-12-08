window.ProblemStage = (() => {
  let deck = [];
  let idx = 0;
  let mode = 'practice'; // 'practice' | 'quiz'
  let activeTab = 'problem'; // 'problem' | 'steps' | 'concept'
  let activeSetId = null;
  let sessionLabel = '';
  let answers = new Map();      // probId -> { pickedIdx, isCorrect }
  let stepProgress = new Map(); // probId -> revealedStepCount
  let initialized = false;

  // DOM refs
  let stageEl, stampEl, containerEl, diagramCardEl, measurePillEl, measureSwatchEl, measureLabelEl;
  let rotateBtnEl, svgEl, canvasWrapEl, canvasEl, rightPaneEl, tagRowEl, paneScrollEl;
  let tabProbBtn, tabStepsBtn, tabCaltechBtn, tabConceptBtn;
  let panelProbEl, panelStepsEl, panelCaltechEl, panelConceptEl;
  let titleEl, statementEl, givenEl, choicesEl, feedbackEl;
  let progressTrackEl, progressFillEl, counterEl, stepsFooterBtn, caltechFooterBtn, conceptFooterBtn, prevBtnEl, nextBtnEl, nextLabelEl;
  let doneModalEl, doneCloseBtnEl, doneSubEl, doneCorrectEl, doneScoreEl, doneDeleteBtnEl, doneRestartBtnEl, doneHomeBtnEl;

  function initDom() {
    if (initialized) return;
    stageEl = document.getElementById('problemStage');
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
    paneScrollEl = document.getElementById('probPaneScroll');

    tabProbBtn = document.getElementById('probTabProblem');
    tabStepsBtn = document.getElementById('probTabSteps');
    tabCaltechBtn = document.getElementById('probTabCaltech');
    tabConceptBtn = document.getElementById('probTabConcept');
    panelProbEl = document.getElementById('probPanelProblem');
    panelStepsEl = document.getElementById('probPanelSteps');
    panelCaltechEl = document.getElementById('probPanelCaltech');
    panelConceptEl = document.getElementById('probPanelConcept');

    titleEl = document.getElementById('probTitle');
    statementEl = document.getElementById('probStatement');
    givenEl = document.getElementById('probGiven');
    choicesEl = document.getElementById('probChoices');
    feedbackEl = document.getElementById('probFeedback');

    progressTrackEl = document.getElementById('probProgressTrack');
    progressFillEl = document.getElementById('probProgressFill');
    counterEl = document.getElementById('probCounter');
    stepsFooterBtn = document.getElementById('probStepsBtn');
    caltechFooterBtn = document.getElementById('probCaltechBtn');
    conceptFooterBtn = document.getElementById('probConceptBtn');
    prevBtnEl = document.getElementById('probPrevBtn');
    nextBtnEl = document.getElementById('probNextBtn');
    nextLabelEl = document.getElementById('probNextLabel');

    doneModalEl = document.getElementById('problemDoneModal');
    doneCloseBtnEl = document.getElementById('closeProbDoneBtn');
    doneSubEl = document.getElementById('probDoneSub');
    doneCorrectEl = document.getElementById('probDoneCorrect');
    doneScoreEl = document.getElementById('probDoneScore');
    doneDeleteBtnEl = document.getElementById('probDoneDeleteBtn');
    doneRestartBtnEl = document.getElementById('probDoneRestartBtn');
    doneHomeBtnEl = document.getElementById('probDoneHomeBtn');

    if (prevBtnEl) prevBtnEl.addEventListener('click', goPrev);
    if (nextBtnEl) nextBtnEl.addEventListener('click', goNext);

    [tabProbBtn, tabStepsBtn, tabCaltechBtn, tabConceptBtn].forEach(btn => {
      if (!btn) return;
      btn.addEventListener('click', () => setTab(btn.dataset.probTab));
    });

    if (stepsFooterBtn) {
      stepsFooterBtn.addEventListener('click', () => setTab(activeTab === 'steps' ? 'problem' : 'steps'));
    }
    if (caltechFooterBtn) {
      caltechFooterBtn.addEventListener('click', () => setTab(activeTab === 'caltech' ? 'problem' : 'caltech'));
    }
    if (conceptFooterBtn) {
      conceptFooterBtn.addEventListener('click', () => setTab(activeTab === 'concept' ? 'problem' : 'concept'));
    }

    if (rotateBtnEl) {
      rotateBtnEl.addEventListener('click', (e) => {
        let on = true;
        if (window.ProblemDiagrams && typeof window.ProblemDiagrams.is3DActive === 'function' && window.ProblemDiagrams.is3DActive()) {
          on = window.ProblemDiagrams.toggle3DRotate();
        } else if (window.AppBridge) {
          on = window.AppBridge.Engine3D.toggleAutoRotate();
        }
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
    if (doneDeleteBtnEl) {
      doneDeleteBtnEl.addEventListener('click', () => {
        const targetId = activeSetId;
        activeSetId = null;
        closeDoneModal();
        if (targetId && window.AppBridge && window.AppBridge.deleteProblemSet) {
          window.AppBridge.deleteProblemSet(targetId);
        }
        if (window.AppBridge) window.AppBridge.showHomeView();
      });
    }
    if (doneRestartBtnEl) {
      doneRestartBtnEl.addEventListener('click', () => {
        closeDoneModal();
        if (activeSetId && window.AppBridge && window.AppBridge.resetProblemSet) {
          window.AppBridge.resetProblemSet(activeSetId);
        }
        start(deck, { mode, startIndex: 0, label: sessionLabel, setId: activeSetId, initialAnswers: {} });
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

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function serializeAnswers() {
    const out = {};
    answers.forEach((rec, pid) => {
      out[pid] = { pickedIdx: rec.pickedIdx, isCorrect: !!rec.isCorrect };
    });
    return out;
  }

  function syncSetProgress() {
    if (!activeSetId || !window.AppBridge || !window.AppBridge.updateProblemSetProgress) return;
    window.AppBridge.updateProblemSetProgress(activeSetId, idx, serializeAnswers());
  }

  function hasCaltech(prob) {
    return !!(prob && window.ProblemCaltech && window.ProblemCaltech.has(prob.id));
  }

  function isStepsLocked(prob) {
    return !!(mode === 'quiz' && prob && !answers.has(prob.id));
  }

  function isCaltechLocked(prob) {
    return !hasCaltech(prob) || isStepsLocked(prob);
  }

  function isConceptLocked(prob) {
    if (!prob || mode !== 'quiz' || answers.has(prob.id)) return false;
    const concept = window.ProblemConcepts ? window.ProblemConcepts.get(prob.id) : null;
    return !!(concept && concept.spoilerTerm);
  }

  function isSolutionRevealed(prob) {
    if (!prob) return false;
    if (answers.has(prob.id)) return true;
    const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
    const cur = stepProgress.get(prob.id) || 0;
    return activeTab === 'steps' && steps.length > 0 && cur >= steps.length;
  }

  function bindHorizontalSwipe() {
    if (!stageEl || !containerEl) return;
    const THRESHOLD = 78;
    const FLICK_MIN_DIST = 34;
    const FLICK_VELOCITY = 0.52;

    let active = false, busy = false, axis = null;
    let startX = 0, startY = 0, startTime = 0, curDx = 0, armedAction = null;

    function canStart(e) {
      if (busy || isDoneModalOpen() || stageEl.classList.contains('hidden')) return false;
      if (e.touches && e.touches.length > 1) return false;
      const t = e.target;
      if (!t) return false;
      if (t.id === 'probCanvas' || t.closest('button') || t.closest('input') || t.closest('.prob-math-scroll')) {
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
      active = true; axis = null; armedAction = null; curDx = 0;
      startX = e.touches[0].clientX; startY = e.touches[0].clientY; startTime = Date.now();
      containerEl.style.transition = 'none';
    }, { passive: true });

    stageEl.addEventListener('touchmove', (e) => {
      if (!active || busy) return;
      if (e.touches.length > 1) { active = false; springBack(); return; }
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      const absX = Math.abs(dx), absY = Math.abs(dy);
      if (!axis) {
        if (absX < 10 && absY < 10) return;
        axis = absX >= absY ? 'x' : 'y';
        if (axis === 'y') { active = false; containerEl.style.transition = ''; return; }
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
      if (axis !== 'x') { containerEl.style.transition = ''; hideStamp(); return; }
      const elapsed = Math.max(1, Date.now() - startTime);
      const dist = Math.abs(curDx);
      const velocity = dist / elapsed;
      const candidate = resolveAction(curDx);
      if (candidate && (dist >= THRESHOLD || (dist >= FLICK_MIN_DIST && velocity >= FLICK_VELOCITY))) commit(candidate);
      else springBack();
    }

    stageEl.addEventListener('touchend', finishTouch, { passive: true });
    stageEl.addEventListener('touchcancel', () => { if (!active) return; active = false; springBack(); }, { passive: true });
  }

  function renderDisplayLatex(tex, el) {
    if (!el || !tex) return;
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(tex, el, { displayMode: true, throwOnError: false });
        return;
      } catch (e) {}
    }
    el.textContent = tex;
  }

  function renderStepsPanel(prob) {
    if (!panelStepsEl || !prob) return;
    const concept = window.ProblemConcepts ? window.ProblemConcepts.get(prob.id) : null;
    const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
    const total = steps.length;
    const revealedCount = total > 0 ? Math.max(1, Math.min(total, stepProgress.get(prob.id) || 1)) : 0;
    const allShown = total === 0 || revealedCount >= total;

    const formulaCardHtml = (concept && concept.formula) ? `
      <div class="nb-well prob-formula-card p-3.5 sm:p-4 space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-bold uppercase tracking-wider nb-muted">Original Formula</span>
          ${!concept.spoilerTerm ? `<span class="text-[11px] font-semibold nb-accent truncate">${concept.title}</span>` : ''}
        </div>
        <div data-big-latex="${concept.formula.replace(/"/g, '&quot;')}" class="prob-big-math prob-math-scroll overflow-x-auto"></div>
      </div>
    ` : '';

    const givenHtml = Array.isArray(prob.given) && prob.given.length ? `
      <div class="prob-given-strip">
        <span class="prob-step-num mr-1.5">Given</span>
        <span class="text-xs sm:text-sm font-mono">${prob.given.join(' · ')}</span>
      </div>
    ` : '';

    const visibleSteps = steps.slice(0, revealedCount);
    const stepsHtml = visibleSteps.map((st, i) => `
      <div class="prob-step-card space-y-2 anim-fade">
        <div class="flex items-baseline gap-2">
          <span class="prob-step-num">Step ${i + 1}</span>
          <p class="text-xs sm:text-sm font-semibold leading-snug">${st.text || ''}</p>
        </div>
        ${st.latex ? `<div data-big-latex="${st.latex.replace(/"/g, '&quot;')}" class="prob-step-math prob-math-scroll overflow-x-auto"></div>` : ''}
      </div>
    `).join('');

    const controlsHtml = !allShown ? `
      <div class="flex items-center gap-2 pt-1">
        <button id="probNextStepBtn" type="button" class="nb-btn-primary h-10 flex-1 text-xs sm:text-sm font-bold">
          Next Step (${revealedCount} / ${total})
        </button>
        <button id="probShowAllStepsBtn" type="button" class="nb-btn h-10 px-3.5 text-xs sm:text-sm font-semibold">
          Show All
        </button>
      </div>
    ` : '';

    const answerHtml = allShown ? `
      <div class="prob-answer-box space-y-1 anim-fade">
        <p class="text-[10px] font-bold uppercase tracking-wider nb-muted">Final Answer</p>
        <p class="text-sm sm:text-base font-bold">${prob.answer || '—'}</p>
      </div>
    ` : '';

    panelStepsEl.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm sm:text-lg font-bold truncate">${prob.title || 'Step-by-Step'}</h3>
        <button id="probBackToQBtn" type="button" class="alt-tab shrink-0">Back to Problem</button>
      </div>
      ${formulaCardHtml}
      ${givenHtml}
      <div class="space-y-2.5">${stepsHtml}</div>
      ${controlsHtml}
      ${answerHtml}
    `;

    panelStepsEl.querySelectorAll('[data-big-latex]').forEach(el => {
      renderDisplayLatex(el.getAttribute('data-big-latex'), el);
    });

    const backBtn = document.getElementById('probBackToQBtn');
    if (backBtn) backBtn.addEventListener('click', () => setTab('problem'));

    const nextStepBtn = document.getElementById('probNextStepBtn');
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', () => {
        stepProgress.set(prob.id, revealedCount + 1);
        renderStepsPanel(prob);
        if (isSolutionRevealed(prob)) { renderDiagram(prob); renderTagRow(prob); }
        if (paneScrollEl) paneScrollEl.scrollTop = paneScrollEl.scrollHeight;
      });
    }

    const showAllBtn = document.getElementById('probShowAllStepsBtn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        stepProgress.set(prob.id, total);
        renderStepsPanel(prob);
        renderDiagram(prob);
        renderTagRow(prob);
        if (paneScrollEl) paneScrollEl.scrollTop = paneScrollEl.scrollHeight;
      });
    }
  }

  function keycapClass(tok) {
    if (tok === 'Shift') return 'is-shift';
    if (tok === 'Alpha') return 'is-alpha';
    if (['MODE', 'Apps', 'CONVT', 'CALC', 'SET-UP', 'SOLVE', 'STO', 'RCL', 'F↔D'].includes(tok)) return 'is-mode';
    if (tok === '=' || tok === 'CA') return 'is-exec';
    return '';
  }

  function renderCaltechPanel(prob) {
    if (!panelCaltechEl || !prob) return;
    const ct = window.ProblemCaltech ? window.ProblemCaltech.get(prob.id) : null;
    if (!ct) {
      panelCaltechEl.innerHTML = `<div class="nb-well p-4 text-xs nb-muted">No Canon F-789SGA shortcut for this item.</div>`;
      return;
    }

    const setupHtml = ct.setup ? `
      <div class="nb-trap px-3 py-2 text-xs sm:text-sm font-medium leading-snug">
        <span class="font-bold uppercase tracking-wider text-[10px] mr-1.5">Setup:</span>${escHtml(ct.setup)}
      </div>
    ` : '';

    const stepsHtml = (ct.steps || []).map((st, i) => `
      <div class="prob-step-card space-y-2 anim-fade">
        <div class="flex items-baseline gap-2">
          <span class="prob-step-num">Step ${i + 1}</span>
          <p class="text-xs sm:text-sm font-semibold leading-snug">${escHtml(st.text)}</p>
        </div>
        ${Array.isArray(st.keys) && st.keys.length ? `
          <div class="calc-key-seq">
            ${st.keys.map(k => `<kbd class="calc-key ${keycapClass(k)}">${escHtml(k)}</kbd>`).join('')}
          </div>
        ` : ''}
      </div>
    `).join('');

    const displayHtml = ct.display ? `
      <div class="calc-lcd flex items-center justify-between gap-2">
        <span class="text-[10px] font-bold uppercase tracking-wider nb-muted">LCD Output</span>
        <span class="text-sm sm:text-base font-bold tabular-nums">${escHtml(ct.display)}</span>
      </div>
    ` : '';

    const tipHtml = ct.tip ? `
      <div class="nb-guide-block px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed">
        <span class="prob-step-num mr-1.5">Tip</span>${escHtml(ct.tip)}
      </div>
    ` : '';

    panelCaltechEl.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="prob-tag">Canon F-789SGA</span>
            <span class="prob-mode-pill">${escHtml(ct.mode)}</span>
          </div>
          <h3 class="text-sm sm:text-lg font-bold leading-tight truncate pt-0.5">${escHtml(ct.title)}</h3>
        </div>
        <button id="probCaltechBackBtn" type="button" class="alt-tab shrink-0">Problem</button>
      </div>
      ${setupHtml}
      <div class="space-y-2.5">${stepsHtml}</div>
      ${displayHtml}
      ${tipHtml}
    `;

    const backBtn = document.getElementById('probCaltechBackBtn');
    if (backBtn) backBtn.addEventListener('click', () => setTab('problem'));
  }

  function renderConceptPanel(prob) {
    if (!panelConceptEl || !prob) return;
    const concept = window.ProblemConcepts ? window.ProblemConcepts.get(prob.id) : null;
    if (!concept) {
      panelConceptEl.innerHTML = `<div class="nb-well p-4 text-xs nb-muted">No concept notes available for this item.</div>`;
      return;
    }

    const formulaHtml = concept.formula ? `
      <div class="nb-well prob-formula-card p-3.5 sm:p-5 space-y-1.5">
        <span class="text-[10px] font-bold uppercase tracking-wider nb-muted">Canonical Formula</span>
        <div data-concept-latex="${concept.formula.replace(/"/g, '&quot;')}" class="prob-big-math prob-math-scroll overflow-x-auto"></div>
      </div>
    ` : '';

    const notesHtml = Array.isArray(concept.notes) && concept.notes.length ? `
      <div class="prob-step-card space-y-1.5">
        <p class="prob-step-num">Key Takeaways</p>
        <ul class="space-y-1.5 text-xs sm:text-sm leading-relaxed list-disc pl-4">
          ${concept.notes.map(n => `<li>${n}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    panelConceptEl.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-base sm:text-xl font-bold leading-tight">${concept.title}</h3>
        <button id="probConceptBackBtn" type="button" class="alt-tab shrink-0">Problem</button>
      </div>
      ${formulaHtml}
      <div class="nb-card p-3.5 sm:p-4">
        <p class="text-xs sm:text-sm leading-relaxed">${concept.summary}</p>
      </div>
      ${notesHtml}
    `;

    panelConceptEl.querySelectorAll('[data-concept-latex]').forEach(el => {
      renderDisplayLatex(el.getAttribute('data-concept-latex'), el);
    });

    const backBtn = document.getElementById('probConceptBackBtn');
    if (backBtn) backBtn.addEventListener('click', () => setTab('problem'));
  }

  function syncTabUI() {
    const prob = deck[idx];
    const stepsLocked = isStepsLocked(prob);
    const showCaltech = hasCaltech(prob);
    const caltechLocked = isCaltechLocked(prob);
    const conceptLocked = isConceptLocked(prob);

    if (tabCaltechBtn) tabCaltechBtn.classList.toggle('hidden', !showCaltech);
    if (caltechFooterBtn) {
      caltechFooterBtn.classList.toggle('hidden', !showCaltech);
      caltechFooterBtn.classList.toggle('sm:inline-flex', showCaltech);
    }

    if (activeTab === 'steps' && stepsLocked) activeTab = 'problem';
    if (activeTab === 'caltech' && caltechLocked) activeTab = 'problem';
    if (activeTab === 'concept' && conceptLocked) activeTab = 'problem';

    const pairs = [
      [tabProbBtn, panelProbEl, 'problem', false],
      [tabStepsBtn, panelStepsEl, 'steps', stepsLocked],
      [tabCaltechBtn, panelCaltechEl, 'caltech', caltechLocked],
      [tabConceptBtn, panelConceptEl, 'concept', conceptLocked]
    ];
    pairs.forEach(([btn, panel, key, locked]) => {
      const on = activeTab === key;
      if (btn) {
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', String(on));
        btn.disabled = locked;
      }
      if (panel) panel.classList.toggle('hidden', !on);
    });

    if (stepsFooterBtn) {
      stepsFooterBtn.disabled = stepsLocked;
      stepsFooterBtn.classList.toggle('is-active', activeTab === 'steps');
      stepsFooterBtn.setAttribute('aria-pressed', String(activeTab === 'steps'));
    }
    if (caltechFooterBtn) {
      caltechFooterBtn.disabled = caltechLocked;
      caltechFooterBtn.classList.toggle('is-active', activeTab === 'caltech');
      caltechFooterBtn.setAttribute('aria-pressed', String(activeTab === 'caltech'));
    }
    if (conceptFooterBtn) {
      conceptFooterBtn.disabled = conceptLocked;
      conceptFooterBtn.classList.toggle('is-active', activeTab === 'concept');
      conceptFooterBtn.setAttribute('aria-pressed', String(activeTab === 'concept'));
    }
  }

  function setTab(tab) {
    const prob = deck[idx];
    if (!prob) return;
    if (tab === 'steps' && isStepsLocked(prob)) return;
    if (tab === 'caltech' && isCaltechLocked(prob)) return;
    if (tab === 'concept' && isConceptLocked(prob)) return;

    activeTab = tab;
    if (tab === 'steps') {
      const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
      if (steps.length > 0 && !stepProgress.has(prob.id)) stepProgress.set(prob.id, 1);
      renderStepsPanel(prob);
    } else if (tab === 'caltech') {
      renderCaltechPanel(prob);
    } else if (tab === 'concept') {
      renderConceptPanel(prob);
    }
    syncTabUI();
    if (paneScrollEl) paneScrollEl.scrollTop = 0;
  }

  function isDoneModalOpen() {
    return !!(doneModalEl && !doneModalEl.classList.contains('hidden'));
  }

  function openDoneModal() {
    if (!doneModalEl) return;
    syncSetProgress();
    let correct = 0;
    deck.forEach(p => {
      const rec = answers.get(p.id);
      if (rec && rec.isCorrect) correct++;
    });
    const total = deck.length || 1;
    const pct = Math.round((correct / total) * 100);
    if (doneSubEl) {
      if (activeSetId && sessionLabel) {
        doneSubEl.textContent = sessionLabel;
        doneSubEl.classList.remove('hidden');
      } else {
        doneSubEl.textContent = '';
        doneSubEl.classList.add('hidden');
      }
    }
    if (doneDeleteBtnEl) {
      doneDeleteBtnEl.classList.toggle('hidden', !activeSetId);
    }
    if (doneCorrectEl) doneCorrectEl.textContent = `${correct} / ${deck.length}`;
    if (doneScoreEl) doneScoreEl.textContent = `${pct}%`;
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
    if (window.ProblemDiagrams && typeof window.ProblemDiagrams.stop3D === 'function') {
      window.ProblemDiagrams.stop3D();
    }
    if (rotateBtnEl) rotateBtnEl.classList.add('hidden');

    const revealed = isSolutionRevealed(prob);

    // 1. Custom 3D interactive canvas diagram (Step 2/3 ProblemDiagrams 3D engine)
    if (window.ProblemDiagrams && typeof window.ProblemDiagrams.has3D === 'function' && window.ProblemDiagrams.has3D(prob)) {
      diagramCardEl.classList.remove('hidden');
      rightPaneEl.classList.remove('lg:max-w-2xl', 'lg:mx-auto');
      rightPaneEl.classList.add('lg:w-[52%]');
      if (svgEl) svgEl.classList.add('hidden');
      if (canvasWrapEl) canvasWrapEl.classList.remove('hidden');
      if (rotateBtnEl) {
        rotateBtnEl.classList.remove('hidden');
        rotateBtnEl.classList.add('is-active');
        rotateBtnEl.setAttribute('aria-pressed', 'true');
      }
      const meta = window.ProblemDiagrams.start3D(prob, canvasEl, { revealed });
      if (measurePillEl && measureLabelEl && measureSwatchEl) {
        const dark = document.documentElement.classList.contains('dark');
        measureLabelEl.textContent = (meta && meta.label) || '3D Visual';
        measureSwatchEl.style.backgroundColor = (meta && meta.color) || (dark ? '#E87452' : '#D45432');
        measurePillEl.classList.remove('hidden');
      }
      return;
    }

    // 2. Custom problem SVG diagram
    if (window.ProblemDiagrams && typeof window.ProblemDiagrams.render === 'function' && window.ProblemDiagrams.has(prob)) {
      diagramCardEl.classList.remove('hidden');
      rightPaneEl.classList.remove('lg:max-w-2xl', 'lg:mx-auto');
      rightPaneEl.classList.add('lg:w-[52%]');
      if (canvasWrapEl) canvasWrapEl.classList.add('hidden');
      if (svgEl) {
        svgEl.classList.remove('hidden');
        const meta = window.ProblemDiagrams.render(prob, svgEl, { revealed });
        if (measurePillEl && measureLabelEl && measureSwatchEl) {
          const dark = document.documentElement.classList.contains('dark');
          measureLabelEl.textContent = (meta && meta.label) || 'Diagram';
          measureSwatchEl.style.backgroundColor = (meta && meta.color) || (dark ? '#E87452' : '#D45432');
          measurePillEl.classList.remove('hidden');
        }
      }
      return;
    }

    // 3. Linked formula 2D/3D diagram fallback (e.g., #100 Torus live 3D Canvas)
    const formulaId = Array.isArray(prob.formulaIds) && prob.formulaIds.length > 0 ? prob.formulaIds[0] : null;
    const linked = (formulaId && window.FormulaRegistry) ? window.FormulaRegistry.getFormulaById(formulaId) : null;
    if (linked && bridge) {
      diagramCardEl.classList.remove('hidden');
      rightPaneEl.classList.remove('lg:max-w-2xl', 'lg:mx-auto');
      rightPaneEl.classList.add('lg:w-[52%]');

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

    diagramCardEl.classList.add('hidden');
    rightPaneEl.classList.remove('lg:w-[52%]');
    rightPaneEl.classList.add('lg:max-w-2xl', 'lg:mx-auto');
  }

  function renderChoicesAndFeedback(prob) {
    if (!choicesEl) return;
    const rec = answers.get(prob.id) || null;
    const choices = Array.isArray(prob.choices) ? prob.choices : [];
    const correctIdx = Number.isInteger(prob.correctIndex) ? prob.correctIndex : -1;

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
          <span class="text-xs sm:text-sm font-bold">${rec.isCorrect ? 'Correct' : 'Answer: ' + (prob.answer || '—')}</span>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="probInlineStepsBtn" class="alt-tab">Steps</button>
            ${hasCaltech(prob) ? '<button type="button" id="probInlineCaltechBtn" class="alt-tab">CalTech</button>' : ''}
            <button type="button" id="probInlineConceptBtn" class="alt-tab">Concept</button>
          </div>
        `;
        const sBtn = document.getElementById('probInlineStepsBtn');
        if (sBtn) sBtn.addEventListener('click', () => setTab('steps'));
        const tBtn = document.getElementById('probInlineCaltechBtn');
        if (tBtn) tBtn.addEventListener('click', () => setTab('caltech'));
        const cBtn = document.getElementById('probInlineConceptBtn');
        if (cBtn) cBtn.addEventListener('click', () => setTab('concept'));
      } else {
        feedbackEl.className = 'hidden';
        feedbackEl.innerHTML = '';
      }
    }

    syncTabUI();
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

    syncSetProgress();
    renderChoicesAndFeedback(prob);
    renderDiagram(prob);
    renderTagRow(prob);
  }

  function renderTagRow(prob) {
    if (!tagRowEl || !prob) return;
    const modePill = `<span class="prob-mode-pill">${mode === 'quiz' ? 'Quiz' : 'Practice'}</span>`;
    const setPill = (activeSetId && sessionLabel)
      ? `<span class="prob-mode-pill truncate max-w-[160px]">${escHtml(sessionLabel)}</span>`
      : '';
    if (!isSolutionRevealed(prob)) {
      tagRowEl.innerHTML = modePill + setPill;
      return;
    }
    const tags = (prob.topics || []).slice(0, 2).map(t => {
      const lbl = window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t;
      return `<span class="prob-tag">${escHtml(lbl)}</span>`;
    }).join('');
    tagRowEl.innerHTML = modePill + setPill + tags;
  }

  function renderProblem(direction = 'fade') {
    const prob = deck[idx];
    if (!prob) return;
    activeTab = 'problem';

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
    renderTagRow(prob);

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
    if (paneScrollEl) paneScrollEl.scrollTop = 0;
    syncSetProgress();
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
    activeSetId = opts.setId || null;
    sessionLabel = opts.label || '';
    answers.clear();
    if (opts.initialAnswers && typeof opts.initialAnswers === 'object') {
      Object.entries(opts.initialAnswers).forEach(([pid, rec]) => {
        if (rec && Number.isInteger(rec.pickedIdx)) {
          answers.set(pid, { pickedIdx: rec.pickedIdx, isCorrect: !!rec.isCorrect });
        }
      });
    }
    stepProgress.clear();
    activeTab = 'problem';
    idx = Math.max(0, Math.min(deck.length - 1, Number(opts.startIndex) || 0));
    closeDoneModal();
    if (!deck.length) {
      if (window.AppBridge) window.AppBridge.showHomeView();
      return;
    }
    renderProblem('fade');
  }

  function stop() {
    syncSetProgress();
    activeSetId = null;
    closeDoneModal();
    if (window.AppBridge) window.AppBridge.Engine3D.stop();
    if (window.ProblemDiagrams && typeof window.ProblemDiagrams.stop3D === 'function') {
      window.ProblemDiagrams.stop3D();
    }
  }

  function refreshTheme() {
    const prob = deck[idx];
    if (prob) renderDiagram(prob);
  }

  function handleKey(e) {
    const key = e.key;
    if (key === 'Escape') {
      if (isDoneModalOpen()) { closeDoneModal(); return true; }
      if (activeTab !== 'problem') { setTab('problem'); return true; }
      if (window.AppBridge) window.AppBridge.showHomeView();
      return true;
    }
    if (isDoneModalOpen()) return false;

    const prob = deck[idx];
    if (!prob) return false;

    if (key >= '1' && key <= '4' && activeTab === 'problem') {
      pickChoice(Number(key) - 1);
      return true;
    }
    if (key === 'ArrowRight') { goNext(); return true; }
    if (key === 'ArrowLeft') { goPrev(); return true; }
    if (key === 's' || key === 'S' || key === 'd' || key === 'D') {
      setTab(activeTab === 'steps' ? 'problem' : 'steps');
      return true;
    }
    if ((key === 't' || key === 'T') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (hasCaltech(prob)) setTab(activeTab === 'caltech' ? 'problem' : 'caltech');
      return true;
    }
    if ((key === 'c' || key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      setTab(activeTab === 'concept' ? 'problem' : 'concept');
      return true;
    }
    if (key === ' ' || key === 'Enter') {
      if (activeTab === 'steps') {
        const steps = Array.isArray(prob.solutionSteps) ? prob.solutionSteps : [];
        const cur = stepProgress.get(prob.id) || 1;
        if (cur < steps.length) {
          stepProgress.set(prob.id, cur + 1);
          renderStepsPanel(prob);
          if (isSolutionRevealed(prob)) renderDiagram(prob);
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
    setTab,
    closeDoneModal,
    isDoneModalOpen
  };
})();

window.ProblemStage = (() => {
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  let list = [];
  let idx = 0;
  let mode = 'practice'; // 'practice' | 'quiz'
  let setId = null;
  let sessionLabel = '';
  let answers = {};      // { [probId]: { pickedIndex, isCorrect } }
  let stepIdx = 0;       // 0 = bare visual-aid (setup), 1..N = step 1..N
  let active = false;
  let timerMin = 0;
  let remainingSec = 0;
  let timerInterval = null;
  let timerExpired = false;
  let initialized = false;

  // DOM refs
  let stageEl, slideContainerEl, swipeStampEl;
  let diagramCardEl, measureSwatchEl, measureLabelEl, stepBadgeEl;
  let svgContainerEl, tableContainerEl;
  let stepCaptionEl, stepperBarEl, stepPrevBtnEl, stepDotsEl, stepNextBtnEl;
  let rightPaneEl, paneScrollEl, tagRowEl, titleEl, statementEl, choicesEl, feedbackEl;
  let progressTrackEl, progressFillEl, counterEl, timerBadgeEl, prevBtnEl, nextBtnEl, nextLabelEl;
  let doneModalEl, doneSubEl, closeDoneBtnEl, doneCorrectEl, doneScoreEl, doneDeleteBtnEl, doneRestartBtnEl, doneHomeBtnEl;

  function esc(s) {
    if (window.ProblemWalkthroughs) return window.ProblemWalkthroughs.escapeHtml(s);
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function isElement(p) {
    if (!p) return false;
    const topics = Array.isArray(p.topics) ? p.topics : [];
    if (topics.some(t => /\belements?\b|\btheor(y|ies)\b/i.test(String(t || '')))) return true;
    const tags = Array.isArray(p.tags) ? p.tags : [];
    if (tags.some(t => /^elements?$|^theor(y|ies)$/i.test(String(t || '').trim()))) return true;
    return false;
  }

  function isElementPractice(p) {
    return mode === 'practice' && isElement(p);
  }

  function getWalkthrough(p) {
    return (p && window.ProblemWalkthroughs) ? window.ProblemWalkthroughs.get(p.id) : null;
  }

  function getStepsForProblem(p) {
    const wt = getWalkthrough(p);
    if (wt) {
      return Array.isArray(wt.steps)
        ? wt.steps.map((s, i) => ({
            title: s.title || `Step ${i + 1}`,
            explain: s.explain || s.text || '',
            latex: s.latex || '',
            visual: s.visual || null,
            table: s.table || null
          }))
        : [];
    }
    if (isElement(p)) return [];
    if (!p || !Array.isArray(p.steps) || !p.steps.length) return [];
    return p.steps.map((s, i) => {
      if (typeof s === 'string') {
        return { title: `Step ${i + 1}`, explain: s, latex: '', visual: null, table: null };
      }
      return {
        title: s.label || s.title || s.heading || `Step ${i + 1}`,
        explain: s.text || s.desc || s.note || '',
        latex: s.latex || s.math || s.eq || s.formula || '',
        visual: null,
        table: null
      };
    });
  }

  function hasExplicitVisual(p) {
    if (!p) return false;
    const wt = getWalkthrough(p);
    return !!(wt && (wt.bare || (Array.isArray(wt.steps) && wt.steps.some(s => s && (s.visual || s.table)))));
  }

  function hasVisualCard(p) {
    if (!p) return false;
    if (isElement(p)) return hasExplicitVisual(p);
    if (hasExplicitVisual(p)) return true;
    const steps = getStepsForProblem(p);
    return steps.length > 0;
  }

  function initDom() {
    if (initialized) return;
    stageEl = document.getElementById('problemStage');
    slideContainerEl = document.getElementById('probSlideContainer');
    swipeStampEl = document.getElementById('probSwipeStamp');

    diagramCardEl = document.getElementById('probDiagramCard');
    measureSwatchEl = document.getElementById('probMeasureSwatch');
    measureLabelEl = document.getElementById('probMeasureLabel');
    stepBadgeEl = document.getElementById('probStepBadge');

    svgContainerEl = document.getElementById('probSvgContainer');
    tableContainerEl = document.getElementById('probTableContainer');

    stepCaptionEl = document.getElementById('probStepCaption');
    stepperBarEl = document.getElementById('probStepperBar');
    stepPrevBtnEl = document.getElementById('probStepPrevBtn');
    stepDotsEl = document.getElementById('probStepDots');
    stepNextBtnEl = document.getElementById('probStepNextBtn');

    rightPaneEl = document.getElementById('probRightPane');
    paneScrollEl = document.getElementById('probPaneScroll');
    tagRowEl = document.getElementById('probTagRow');
    titleEl = document.getElementById('probTitle');
    statementEl = document.getElementById('probStatement');
    choicesEl = document.getElementById('probChoices');
    feedbackEl = document.getElementById('probFeedback');

    progressTrackEl = document.getElementById('probProgressTrack');
    progressFillEl = document.getElementById('probProgressFill');
    counterEl = document.getElementById('probCounter');
    timerBadgeEl = document.getElementById('probTimerBadge');
    prevBtnEl = document.getElementById('probPrevBtn');
    nextBtnEl = document.getElementById('probNextBtn');
    nextLabelEl = document.getElementById('probNextLabel');

    doneModalEl = document.getElementById('problemDoneModal');
    doneSubEl = document.getElementById('probDoneSub');
    closeDoneBtnEl = document.getElementById('closeProbDoneBtn');
    doneCorrectEl = document.getElementById('probDoneCorrect');
    doneScoreEl = document.getElementById('probDoneScore');
    doneDeleteBtnEl = document.getElementById('probDoneDeleteBtn');
    doneRestartBtnEl = document.getElementById('probDoneRestartBtn');
    doneHomeBtnEl = document.getElementById('probDoneHomeBtn');

    if (prevBtnEl) prevBtnEl.addEventListener('click', goPrev);
    if (nextBtnEl) nextBtnEl.addEventListener('click', goNext);

    if (stepPrevBtnEl) stepPrevBtnEl.addEventListener('click', stepPrev);
    if (stepNextBtnEl) stepNextBtnEl.addEventListener('click', stepNext);

    if (progressTrackEl) {
      progressTrackEl.addEventListener('click', (e) => {
        if (!list.length) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const target = Math.min(list.length - 1, Math.floor(ratio * list.length));
        if (target !== idx) {
          const dir = target > idx ? 'next' : 'prev';
          idx = target;
          stepIdx = 0;
          persistProgress();
          renderCurrent(dir);
        }
      });
    }

    if (closeDoneBtnEl) closeDoneBtnEl.addEventListener('click', closeDoneModal);
    if (doneModalEl) {
      doneModalEl.addEventListener('click', (e) => {
        if (e.target === doneModalEl) closeDoneModal();
      });
    }
    if (doneRestartBtnEl) {
      doneRestartBtnEl.addEventListener('click', () => {
        closeDoneModal();
        answers = {};
        idx = 0;
        stepIdx = 0;
        if (setId && window.AppBridge && window.AppBridge.resetProblemSet) {
          window.AppBridge.resetProblemSet(setId);
        }
        startTimer(timerMin);
        renderCurrent('fade');
      });
    }
    if (doneDeleteBtnEl) {
      doneDeleteBtnEl.addEventListener('click', () => {
        closeDoneModal();
        if (setId && window.AppBridge && window.AppBridge.deleteProblemSet) {
          window.AppBridge.deleteProblemSet(setId);
        }
        if (window.AppBridge && window.AppBridge.showHomeView) {
          window.AppBridge.showHomeView();
        }
      });
    }
    if (doneHomeBtnEl) {
      doneHomeBtnEl.addEventListener('click', () => {
        closeDoneModal();
        if (window.AppBridge && window.AppBridge.showHomeView) {
          window.AppBridge.showHomeView();
        }
      });
    }

    bindSwipe();
    initialized = true;
  }

  function areDiagramsVisible() {
    return !(document.body && document.body.classList.contains('hide-diagrams'));
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerUI() {
    if (!timerBadgeEl) return;
    if (!timerMin || timerMin <= 0) {
      timerBadgeEl.classList.add('hidden');
      return;
    }
    const mins = Math.floor(Math.max(0, remainingSec) / 60);
    const secs = Math.max(0, remainingSec) % 60;
    timerBadgeEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    timerBadgeEl.classList.remove('hidden');
    timerBadgeEl.classList.toggle('is-low', remainingSec > 0 && remainingSec <= 60);
  }

  function startTimer(minutes) {
    clearTimer();
    timerExpired = false;
    timerMin = Math.max(0, Number(minutes) || 0);
    remainingSec = timerMin * 60;
    updateTimerUI();
    if (timerMin <= 0) return;
    timerInterval = setInterval(() => {
      if (!active) { clearTimer(); return; }
      remainingSec = Math.max(0, remainingSec - 1);
      updateTimerUI();
      if (remainingSec <= 0) {
        timerExpired = true;
        clearTimer();
        if (list[idx]) renderQuestionPane(list[idx]);
        openDoneModal();
      }
    }, 1000);
  }

  function persistProgress() {
    if (setId && window.AppBridge && typeof window.AppBridge.updateProblemSetProgress === 'function') {
      window.AppBridge.updateProblemSetProgress(setId, idx, Object.assign({}, answers));
    }
  }

  function renderLatexInto(el, tex, displayMode = true) {
    if (!el) return;
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(tex, el, { displayMode, throwOnError: false });
        return;
      } catch (e) {}
    }
    el.textContent = tex;
  }

  function fitStepMath() {
    if (!window.AppBridge || typeof window.AppBridge.fitMathToBox !== 'function') return;
    requestAnimationFrame(() => {
      [stepCaptionEl, feedbackEl].forEach((root) => {
        if (!root || root.classList.contains('hidden')) return;
        root.querySelectorAll('[data-step-math-box]').forEach((box) => {
          const inner = box.querySelector('[data-step-math]');
          if (inner) window.AppBridge.fitMathToBox(box, inner);
        });
      });
    });
  }

  function buildBareFallbackSvg(p, dark) {
    const stroke = dark ? '#EDEDED' : '#181818';
    const accent = dark ? '#E87452' : '#D45432';
    const muted = dark ? '#9A9A9A' : '#5E5C56';
    const well = dark ? '#272727' : '#EDEAE2';
    const grid = dark ? '#343434' : '#D4CFC5';
    const topic = (Array.isArray(p.topics) && p.topics[0]) ? p.topics[0] : 'Problem';

    return `
      <svg viewBox="0 0 600 400" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${esc(topic)} visual">
        <rect x="90" y="95" width="420" height="210" rx="14" fill="${well}" stroke="${grid}" stroke-width="1.8" stroke-dasharray="8 6"/>
        <circle cx="300" cy="175" r="34" fill="none" stroke="${accent}" stroke-width="2.4"/>
        <line x1="286" y1="175" x2="314" y2="175" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="300" y1="161" x2="300" y2="189" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
        <text x="300" y="248" text-anchor="middle" fill="${stroke}" font-size="16" font-weight="700" font-family="Space Grotesk, sans-serif">${esc(topic)}</text>
      </svg>`;
  }

  function renderVisualStage(p) {
    const showCard = areDiagramsVisible() && hasVisualCard(p);
    if (diagramCardEl) {
      diagramCardEl.classList.toggle('hidden', !showCard);
      diagramCardEl.classList.toggle('flex', showCard);
      diagramCardEl.style.display = showCard ? '' : 'none';
    }
    if (rightPaneEl) {
      rightPaneEl.classList.toggle('lg:w-[52%]', showCard);
      rightPaneEl.classList.toggle('lg:w-full', !showCard);
      rightPaneEl.classList.toggle('max-w-3xl', !showCard);
      rightPaneEl.classList.toggle('mx-auto', !showCard);
    }
    if (!showCard) {
      if (svgContainerEl) svgContainerEl.innerHTML = '';
      if (tableContainerEl) { tableContainerEl.classList.add('hidden'); tableContainerEl.innerHTML = ''; }
      if (stepCaptionEl) { stepCaptionEl.classList.add('hidden'); stepCaptionEl.innerHTML = ''; }
      if (stepperBarEl) stepperBarEl.classList.add('hidden');
      return;
    }

    const dark = document.documentElement.classList.contains('dark');
    const topicLabel = (Array.isArray(p.topics) && p.topics[0]) ? p.topics[0] : 'Visual';
    if (measureLabelEl) measureLabelEl.textContent = topicLabel;
    if (measureSwatchEl) measureSwatchEl.style.backgroundColor = dark ? '#E87452' : '#D45432';

    const wt = getWalkthrough(p);
    const steps = getStepsForProblem(p);
    const totalSteps = steps.length;
    const isAnswered = !!answers[p.id] || isElementPractice(p);

    // Clamp stepIdx strictly: before answering, ALWAYS 0 (bare visual-aid, zero hints)
    if (!isAnswered) stepIdx = 0;
    else stepIdx = Math.max(0, Math.min(totalSteps, stepIdx));

    // Step indicator badge in top-right of diagram card
    if (stepBadgeEl) {
      if (!isAnswered || totalSteps === 0) {
        stepBadgeEl.textContent = 'Visual';
        stepBadgeEl.classList.remove('is-active');
      } else if (stepIdx === 0) {
        stepBadgeEl.textContent = `Setup · ${totalSteps} ${totalSteps === 1 ? 'Step' : 'Steps'}`;
        stepBadgeEl.classList.remove('is-active');
      } else {
        stepBadgeEl.textContent = `Step ${stepIdx} / ${totalSteps}`;
        stepBadgeEl.classList.add('is-active');
      }
    }

    // Resolve visual for current step (walkthrough step visual -> walkthrough bare -> fallback)
    let rendered = null;
    if (wt && window.ProblemWalkthroughs) {
      if (stepIdx > 0) {
        // Use this step's visual, or walk backward to the latest step visual, or bare
        for (let k = stepIdx - 1; k >= 0; k--) {
          if (steps[k] && (steps[k].visual || steps[k].table)) {
            rendered = steps[k].visual
              ? window.ProblemWalkthroughs.renderVisual(steps[k].visual, `${p.id}-s${k + 1}`, dark)
              : { svg: null, table: steps[k].table };
            if (steps[k].table && rendered && !rendered.table) rendered.table = steps[k].table;
            break;
          }
        }
      }
      if (!rendered && wt.bare) {
        rendered = window.ProblemWalkthroughs.renderVisual(wt.bare, `${p.id}-bare`, dark);
      }
    }

    // Render into SVG / Table viewport
    if (rendered && (rendered.svg || rendered.table)) {
      if (svgContainerEl) {
        svgContainerEl.classList.toggle('hidden', !rendered.svg);
        svgContainerEl.innerHTML = rendered.svg || '';
      }
      if (tableContainerEl) {
        const hasTbl = !!rendered.table;
        tableContainerEl.classList.toggle('hidden', !hasTbl);
        tableContainerEl.innerHTML = hasTbl ? window.ProblemWalkthroughs.renderTableHtml(rendered.table) : '';
      }
    } else {
      if (tableContainerEl) { tableContainerEl.classList.add('hidden'); tableContainerEl.innerHTML = ''; }
      if (svgContainerEl) {
        svgContainerEl.classList.remove('hidden');
        svgContainerEl.innerHTML = buildBareFallbackSvg(p, dark);
      }
    }

    if (stepBadgeEl) stepBadgeEl.classList.remove('hidden');

    // Active Step Caption Box (ONLY shown when answered AND stepIdx >= 1 — 1 step at a time!)
    if (stepCaptionEl) {
      if (isAnswered && stepIdx >= 1 && steps[stepIdx - 1]) {
        const st = steps[stepIdx - 1];
        const isLastStep = stepIdx === totalSteps;
        const explainHtml = window.ProblemWalkthroughs
          ? window.ProblemWalkthroughs.renderInlineMathText(st.explain)
          : esc(st.explain);
        stepCaptionEl.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="prob-step-pill">${isLastStep ? 'Final Step' : `Step ${stepIdx}`} · ${esc(st.title)}</span>
            ${isLastStep && p.answer ? `<span class="text-[11px] font-bold font-mono nb-accent truncate">Ans: ${esc(p.answer)}</span>` : ''}
          </div>
          ${st.explain ? `<p class="text-xs sm:text-sm leading-snug mt-1">${explainHtml}</p>` : ''}
          ${st.latex ? `<div data-step-math-box class="prob-step-eq-box mt-1.5"><div data-step-math class="breakdown-display"></div></div>` : ''}
        `;
        stepCaptionEl.classList.remove('hidden');
        if (st.latex) {
          const mEl = stepCaptionEl.querySelector('[data-step-math]');
          renderLatexInto(mEl, st.latex, true);
          fitStepMath();
        }
      } else {
        stepCaptionEl.classList.add('hidden');
        stepCaptionEl.innerHTML = '';
      }
    }

    // Diagram Stepper Bar (ONLY unlocked after answering AND when steps exist)
    if (stepperBarEl) {
      const showStepper = isAnswered && totalSteps > 0;
      stepperBarEl.classList.toggle('hidden', !showStepper);
      if (showStepper) {
        if (stepPrevBtnEl) {
          stepPrevBtnEl.disabled = stepIdx === 0;
          stepPrevBtnEl.textContent = stepIdx <= 1 ? '← Setup' : '← Prev';
        }
        if (stepNextBtnEl) {
          const atEnd = stepIdx >= totalSteps;
          stepNextBtnEl.disabled = atEnd;
          if (stepIdx === 0) stepNextBtnEl.textContent = 'Step 1 →';
          else if (atEnd) stepNextBtnEl.textContent = 'Done';
          else stepNextBtnEl.textContent = `Step ${stepIdx + 1} →`;
        }
        if (stepDotsEl) {
          const dots = [];
          for (let d = 0; d <= totalSteps; d++) {
            const label = d === 0 ? 'Setup visual' : `Step ${d}`;
            dots.push(`<button type="button" data-step-dot="${d}" class="prob-step-dot ${d === stepIdx ? 'is-active' : (d < stepIdx ? 'is-done' : '')}" title="${label}" aria-label="${label}"></button>`);
          }
          stepDotsEl.innerHTML = dots.join('');
          stepDotsEl.querySelectorAll('[data-step-dot]').forEach(btn => {
            btn.addEventListener('click', () => {
              stepIdx = Number(btn.dataset.stepDot) || 0;
              if (window.AppBridge) window.AppBridge.haptic(6);
              renderVisualStage(list[idx]);
            });
          });
        }
      }
    }
  }

  function renderQuestionPane(p) {
    // Tags row: Mode pill + Topic tag (never leaks source/set prefix on title)
    if (tagRowEl) {
      const tags = [`<span class="prob-mode-pill">${mode}</span>`];
      if (Array.isArray(p.topics)) {
        p.topics.slice(0, 2).forEach(t => {
          tags.push(`<span class="prob-tag">${esc(t)}</span>`);
        });
      }
      tagRowEl.innerHTML = tags.join('');
    }

    if (titleEl) titleEl.textContent = `#${idx + 1}`;
    if (statementEl) {
      statementEl.innerHTML = esc(p.statement || '').replace(/\n/g, '<br>');
    }

    const ans = answers[p.id] || null;
    const autoReveal = isElementPractice(p);
    const isAnswered = !!ans || autoReveal;
    const choicesLocked = isAnswered || timerExpired;

    if (choicesEl) {
      const choices = Array.isArray(p.choices) ? p.choices : [];
      choicesEl.innerHTML = choices.map((text, ci) => {
        let cls = 'prob-stage-choice';
        if (isAnswered) {
          if (ci === p.correctIndex) cls += ' is-correct';
          else if (ans && ci === ans.pickedIndex && !ans.isCorrect) cls += ' is-wrong';
        }
        const renderedText = window.ProblemWalkthroughs
          ? window.ProblemWalkthroughs.renderInlineMathText(text)
          : esc(text);
        return `
          <button type="button" data-prob-choice="${ci}" class="${cls}" ${choicesLocked ? 'disabled' : ''}>
            <span class="prob-choice-key">${LETTERS[ci] || (ci + 1)}</span>
            <span class="text-xs sm:text-sm text-left leading-snug">${renderedText}</span>
          </button>
        `;
      }).join('');

      if (!choicesLocked) {
        choicesEl.querySelectorAll('[data-prob-choice]').forEach(btn => {
          btn.addEventListener('click', () => handlePick(Number(btn.dataset.probChoice)));
        });
      }
    }

    if (feedbackEl) {
      if (!isAnswered) {
        feedbackEl.className = 'hidden';
        feedbackEl.innerHTML = '';
      } else {
        const steps = getStepsForProblem(p);
        const correctLetter = LETTERS[p.correctIndex] || '';
        const correctText = (Array.isArray(p.choices) && p.choices[p.correctIndex] !== undefined)
          ? p.choices[p.correctIndex]
          : (p.answer || '');
        const renderedCorrect = window.ProblemWalkthroughs
          ? window.ProblemWalkthroughs.renderInlineMathText(correctText)
          : esc(correctText);
        const head = (ans && ans.isCorrect)
          ? `Correct — ${correctLetter}. ${renderedCorrect}`
          : `Answer: ${correctLetter}. ${renderedCorrect}`;

        let extraHtml = '';
        if (isElement(p)) {
          const rawStep0 = Array.isArray(p.steps) && p.steps[0]
            ? (typeof p.steps[0] === 'string' ? p.steps[0] : (p.steps[0].text || p.steps[0].desc || p.steps[0].explain || ''))
            : '';
          const note = p.explanation || (steps[0] && steps[0].explain) || rawStep0 || p.concept || '';
          if (note) {
            const noteHtml = window.ProblemWalkthroughs
              ? window.ProblemWalkthroughs.renderInlineMathText(note)
              : esc(note);
            extraHtml = `<p class="text-xs sm:text-sm leading-relaxed mt-1.5 opacity-90">${noteHtml}</p>`;
          }
        }

        let inlineStepperHtml = '';
        if (!areDiagramsVisible() && !isElement(p) && steps.length > 0) {
          const totalSteps = steps.length;
          stepIdx = Math.max(0, Math.min(totalSteps, stepIdx));
          const activeStep = stepIdx >= 1 ? steps[stepIdx - 1] : null;
          const stepExplainHtml = activeStep && activeStep.explain
            ? (window.ProblemWalkthroughs ? window.ProblemWalkthroughs.renderInlineMathText(activeStep.explain) : esc(activeStep.explain))
            : '';
          const stepBodyHtml = activeStep ? `
            <div class="mt-2 space-y-1.5">
              <span class="prob-step-pill">${stepIdx === totalSteps ? 'Final Step' : `Step ${stepIdx}`} · ${esc(activeStep.title)}</span>
              ${stepExplainHtml ? `<p class="text-xs sm:text-sm leading-snug">${stepExplainHtml}</p>` : ''}
              ${activeStep.latex ? `<div data-step-math-box class="prob-step-eq-box"><div data-step-math class="breakdown-display"></div></div>` : ''}
            </div>
          ` : '';
          const nextLbl = stepIdx === 0 ? 'Steps →' : (stepIdx >= totalSteps ? 'Done' : `Step ${stepIdx + 1} →`);
          const prevLbl = stepIdx <= 1 ? '← Hide' : '← Prev';
          inlineStepperHtml = `
            <div class="prob-inline-stepper">
              <div class="flex items-center justify-between gap-2">
                <button type="button" data-inline-step="prev" class="nb-btn h-7 px-2.5 text-[11px] font-bold" ${stepIdx === 0 ? 'disabled' : ''}>${prevLbl}</button>
                <span class="text-[11px] font-bold font-mono nb-muted tabular-nums">${stepIdx === 0 ? `${totalSteps} ${totalSteps === 1 ? 'Step' : 'Steps'}` : `Step ${stepIdx} / ${totalSteps}`}</span>
                <button type="button" data-inline-step="next" class="nb-btn-primary h-7 px-2.5 text-[11px] font-bold" ${stepIdx >= totalSteps ? 'disabled' : ''}>${nextLbl}</button>
              </div>
              ${stepBodyHtml}
            </div>
          `;
        }

        const toneClass = (autoReveal && !ans) || (ans && ans.isCorrect) ? 'is-correct' : 'is-wrong';
        feedbackEl.className = `prob-feedback ${toneClass}`;
        feedbackEl.innerHTML = `<p class="text-xs sm:text-sm font-bold">${head}</p>${extraHtml}${inlineStepperHtml}`;

        if (inlineStepperHtml) {
          const pBtn = feedbackEl.querySelector('[data-inline-step="prev"]');
          const nBtn = feedbackEl.querySelector('[data-inline-step="next"]');
          if (pBtn) pBtn.addEventListener('click', stepPrev);
          if (nBtn) nBtn.addEventListener('click', stepNext);
          const activeStep = stepIdx >= 1 ? steps[stepIdx - 1] : null;
          if (activeStep && activeStep.latex) {
            const mEl = feedbackEl.querySelector('[data-step-math]');
            renderLatexInto(mEl, activeStep.latex, true);
            fitStepMath();
          }
        }
      }
    }
  }

  function renderCurrent(direction = 'fade') {
    const p = list[idx];
    if (!p) return;

    if (slideContainerEl) {
      slideContainerEl.style.transition = '';
      slideContainerEl.style.transform = '';
      slideContainerEl.style.opacity = '';
      slideContainerEl.classList.remove('anim-next', 'anim-prev', 'anim-fade');
      void slideContainerEl.offsetWidth;
      slideContainerEl.classList.add(direction === 'next' ? 'anim-next' : direction === 'prev' ? 'anim-prev' : 'anim-fade');
    }
    if (swipeStampEl) {
      swipeStampEl.style.opacity = '0';
      swipeStampEl.className = 'swipe-stamp';
    }
    if (paneScrollEl) paneScrollEl.scrollTop = 0;

    renderVisualStage(p);
    renderQuestionPane(p);

    const total = list.length;
    if (counterEl) counterEl.textContent = `${idx + 1} / ${total}`;
    if (progressFillEl) progressFillEl.style.width = `${((idx + 1) / total) * 100}%`;
    if (prevBtnEl) prevBtnEl.disabled = idx === 0;
    if (nextLabelEl) nextLabelEl.textContent = idx === total - 1 ? 'Finish' : 'Next';
  }

  function handlePick(choiceIdx) {
    const p = list[idx];
    if (!p || timerExpired || answers[p.id] || isElementPractice(p)) return;
    const isCorrect = choiceIdx === p.correctIndex;
    answers[p.id] = { pickedIndex: choiceIdx, isCorrect };
    stepIdx = 0; // Stays on bare visual until user clicks Step 1 ->
    persistProgress();

    if (window.AppBridge) {
      window.AppBridge.haptic(isCorrect ? 12 : [18, 28, 18]);
    }
    renderVisualStage(p);
    renderQuestionPane(p);
  }

  function stepNext() {
    const p = list[idx];
    if (!p || (!answers[p.id] && !isElementPractice(p))) return;
    const totalSteps = getStepsForProblem(p).length;
    if (stepIdx < totalSteps) {
      stepIdx++;
      if (window.AppBridge) window.AppBridge.haptic(6);
      renderVisualStage(p);
      renderQuestionPane(p);
    }
  }

  function stepPrev() {
    const p = list[idx];
    if (!p || (!answers[p.id] && !isElementPractice(p))) return;
    if (stepIdx > 0) {
      stepIdx--;
      if (window.AppBridge) window.AppBridge.haptic(6);
      renderVisualStage(p);
      renderQuestionPane(p);
    }
  }

  function goNext() {
    if (idx < list.length - 1) {
      idx++;
      stepIdx = 0;
      persistProgress();
      renderCurrent('next');
    } else {
      openDoneModal();
    }
  }

  function goPrev() {
    if (idx > 0) {
      idx--;
      stepIdx = 0;
      persistProgress();
      renderCurrent('prev');
    }
  }

  function openDoneModal() {
    clearTimer();
    if (!doneModalEl) return;
    const total = list.length || 1;
    const entries = Object.values(answers);
    const allAutoReveal = entries.length === 0 && list.length > 0 && list.every(isElementPractice);
    const correct = allAutoReveal ? list.length : entries.filter(a => a && a.isCorrect).length;
    const pct = Math.round((correct / total) * 100);

    if (doneCorrectEl) doneCorrectEl.textContent = `${correct} / ${total}`;
    if (doneScoreEl) doneScoreEl.textContent = allAutoReveal ? 'Done' : `${pct}%`;
    if (doneSubEl) {
      const subText = timerExpired
        ? (sessionLabel ? `${sessionLabel} · Time Up` : 'Time Up')
        : (sessionLabel || '');
      doneSubEl.textContent = subText;
      doneSubEl.classList.toggle('hidden', !subText);
    }
    if (doneDeleteBtnEl) doneDeleteBtnEl.classList.toggle('hidden', !setId);

    doneModalEl.classList.remove('hidden');
    doneModalEl.classList.add('flex');
  }

  function closeDoneModal() {
    if (!doneModalEl) return;
    doneModalEl.classList.add('hidden');
    doneModalEl.classList.remove('flex');
  }

  function bindSwipe() {
    if (!stageEl || !slideContainerEl) return;
    const THRESHOLD = 78;
    let down = false, axis = null, sx = 0, sy = 0, dx = 0;

    stageEl.addEventListener('touchstart', (e) => {
      if (!active || (e.touches && e.touches.length > 1)) return;
      const t = e.target;
      if (!t || t.closest('button') || t.closest('.wt-table-wrap')) return;
      down = true; axis = null; dx = 0;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });

    stageEl.addEventListener('touchmove', (e) => {
      if (!down) return;
      const curDx = e.touches[0].clientX - sx;
      const curDy = e.touches[0].clientY - sy;
      if (!axis) {
        if (Math.abs(curDx) < 12 && Math.abs(curDy) < 12) return;
        axis = Math.abs(curDx) >= Math.abs(curDy) ? 'x' : 'y';
        if (axis === 'y') { down = false; return; }
      }
      dx = curDx;
    }, { passive: true });

    stageEl.addEventListener('touchend', () => {
      if (!down || axis !== 'x') { down = false; return; }
      down = false;
      if (dx <= -THRESHOLD) goNext();
      else if (dx >= THRESHOLD) goPrev();
    }, { passive: true });
  }

  function start(problemsList, opts = {}) {
    initDom();
    closeDoneModal();
    list = Array.isArray(problemsList) ? problemsList.slice() : [];
    mode = opts.mode === 'quiz' ? 'quiz' : 'practice';
    setId = opts.setId || null;
    sessionLabel = opts.label || '';
    answers = (opts.initialAnswers && typeof opts.initialAnswers === 'object')
      ? Object.assign({}, opts.initialAnswers)
      : {};
    idx = Math.max(0, Math.min(Math.max(0, list.length - 1), Number(opts.startIndex) || 0));
    stepIdx = 0;
    active = true;
    startTimer(opts.timerMin || 0);
    renderCurrent('fade');
  }

  function stop() {
    active = false;
    timerExpired = false;
    clearTimer();
    closeDoneModal();
  }

  function refreshDiagrams() {
    if (!active || !list[idx]) return;
    renderVisualStage(list[idx]);
    renderQuestionPane(list[idx]);
  }

  function refreshTheme() {
    if (!active || !list[idx]) return;
    renderVisualStage(list[idx]);
    renderQuestionPane(list[idx]);
  }

  function handleKey(e) {
    if (!active || !list[idx]) return false;
    if (e && (e.ctrlKey || e.metaKey || e.altKey)) return false;

    const doneOpen = doneModalEl && !doneModalEl.classList.contains('hidden');
    if (e.key === 'Escape') {
      if (doneOpen) { closeDoneModal(); return true; }
      if (window.AppBridge && window.AppBridge.showHomeView) {
        window.AppBridge.showHomeView();
        return true;
      }
    }
    if (doneOpen) return false;

    const p = list[idx];
    const isAnswered = !!answers[p.id] || isElementPractice(p);
    const key = e.key;

    if (!isAnswered && !timerExpired) {
      if (key >= '1' && key <= '4') {
        handlePick(Number(key) - 1);
        return true;
      }
      const li = LETTERS.indexOf(String(key).toUpperCase());
      if (li >= 0 && Array.isArray(p.choices) && li < p.choices.length) {
        handlePick(li);
        return true;
      }
    } else {
      const totalSteps = getStepsForProblem(p).length;
      if (key === ' ' || key === 'Enter' || key === ']') {
        if (stepIdx < totalSteps) { stepNext(); return true; }
        goNext();
        return true;
      }
      if (key === '[') {
        stepPrev();
        return true;
      }
      if (key === '0') {
        stepIdx = 0;
        renderVisualStage(p);
        renderQuestionPane(p);
        return true;
      }
    }

    if (key === 'ArrowRight') { goNext(); return true; }
    if (key === 'ArrowLeft') { goPrev(); return true; }
    return false;
  }

  return {
    start,
    stop,
    refreshDiagrams,
    refreshTheme,
    handleKey
  };
})();
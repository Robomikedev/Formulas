window.LessonStage = (() => {
  let lesson = null;
  let cardIdx = 0;
  let active = false;
  let initialized = false;
  let resizeObserver = null;

  let stageEl, containerEl;
  let visualCardEl, topicSwatchEl, topicLabelEl, stepBadgeEl, svgEl, tableEl;
  let rightPaneEl, scrollEl, tagEl, lessonTitleEl, cardTitleEl, bodyEl;
  let formulaWrapEl, formulaOutEl, exampleWrapEl, takeawayWrapEl, finishActionsEl;
  let progressTrackEl, progressFillEl, counterEl, dotsEl, prevBtnEl, nextBtnEl, nextLabelEl;

  function esc(s) {
    if (window.ProblemWalkthroughs) return window.ProblemWalkthroughs.escapeHtml(s);
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtInline(s) {
    if (window.ProblemWalkthroughs) return window.ProblemWalkthroughs.renderInlineMathText(s);
    return esc(s);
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

  function renderMathLines(container, value, lineClass = 'lesson-math-line') {
    if (!container) return false;
    const lines = Array.isArray(value)
      ? value.filter(Boolean)
      : (value ? [value] : []);
    container.innerHTML = '';
    if (!lines.length) return false;
    lines.forEach((tex) => {
      const row = document.createElement('div');
      row.className = lineClass;
      renderLatexInto(row, tex, true);
      container.appendChild(row);
    });
    return true;
  }

  function fitMathContainer(boxEl, baseRem = 1.18, minRem = 0.72) {
    if (!boxEl || boxEl.classList.contains('hidden')) return;
    const avail = boxEl.clientWidth - 26;
    if (avail <= 40) return;

    boxEl.querySelectorAll('.lesson-math-line').forEach((line) => {
      const katexEl = line.querySelector('.katex') || line;
      katexEl.style.fontSize = `${baseRem}rem`;
      const measured = katexEl.getBoundingClientRect().width || line.scrollWidth;
      if (measured > avail) {
        const scaled = Math.max(minRem, baseRem * (avail / measured) * 0.96);
        katexEl.style.fontSize = `${scaled.toFixed(3)}rem`;
      }
    });
  }

  function fitMath() {
    const run = () => {
      fitMathContainer(formulaWrapEl, 1.18, 0.72);
      if (exampleWrapEl) {
        exampleWrapEl.querySelectorAll('[data-les-ex-box]').forEach((box) => {
          fitMathContainer(box, 1.02, 0.70);
        });
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(run));
  }

  function initDom() {
    if (initialized) return;
    stageEl = document.getElementById('lessonStage');
    containerEl = document.getElementById('lessonSlideContainer');

    visualCardEl = document.getElementById('lessonVisualCard');
    topicSwatchEl = document.getElementById('lessonTopicSwatch');
    topicLabelEl = document.getElementById('lessonTopicLabel');
    stepBadgeEl = document.getElementById('lessonStepBadge');
    svgEl = document.getElementById('lessonSvgContainer');
    tableEl = document.getElementById('lessonTableContainer');

    rightPaneEl = document.getElementById('lessonRightPane');
    scrollEl = document.getElementById('lessonPaneScroll');
    tagEl = document.getElementById('lessonCardTag');
    lessonTitleEl = document.getElementById('lessonHeaderTitle');
    cardTitleEl = document.getElementById('lessonCardTitle');
    bodyEl = document.getElementById('lessonCardBody');

    formulaWrapEl = document.getElementById('lessonFormulaBox');
    formulaOutEl = document.getElementById('lessonFormulaOut');
    exampleWrapEl = document.getElementById('lessonExampleBox');
    takeawayWrapEl = document.getElementById('lessonTakeawayBox');
    finishActionsEl = document.getElementById('lessonFinishActions');

    progressTrackEl = document.getElementById('lessonProgressTrack');
    progressFillEl = document.getElementById('lessonProgressFill');
    counterEl = document.getElementById('lessonCounter');
    dotsEl = document.getElementById('lessonStepDots');
    prevBtnEl = document.getElementById('lessonPrevBtn');
    nextBtnEl = document.getElementById('lessonNextBtn');
    nextLabelEl = document.getElementById('lessonNextLabel');

    if (prevBtnEl) prevBtnEl.addEventListener('click', goPrev);
    if (nextBtnEl) nextBtnEl.addEventListener('click', goNext);

    if (progressTrackEl) {
      progressTrackEl.addEventListener('click', (e) => {
        if (!lesson || !lesson.cards.length) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const target = Math.min(lesson.cards.length - 1, Math.floor(ratio * lesson.cards.length));
        if (target !== cardIdx) {
          const dir = target > cardIdx ? 'next' : 'prev';
          cardIdx = target;
          renderCard(dir);
        }
      });
    }

    if (typeof ResizeObserver === 'function' && rightPaneEl) {
      resizeObserver = new ResizeObserver(() => {
        if (active) fitMath();
      });
      resizeObserver.observe(rightPaneEl);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) fitMath();
      });
    }

    bindSwipe();
    initialized = true;
  }

  function renderVisual(card) {
    const dark = document.documentElement.classList.contains('dark');
    if (topicLabelEl) topicLabelEl.textContent = lesson.title;
    if (topicSwatchEl) topicSwatchEl.style.backgroundColor = dark ? '#5AC18E' : '#2B7A57';
    if (stepBadgeEl) stepBadgeEl.textContent = `${cardIdx + 1} / ${lesson.cards.length}`;

    const hasVis = !!(card.visual && window.ProblemWalkthroughs);
    const hasTbl = !!(card.table && window.ProblemWalkthroughs);
    const showCard = hasVis || hasTbl;

    if (visualCardEl) visualCardEl.classList.toggle('hidden', !showCard);
    if (rightPaneEl) {
      rightPaneEl.classList.toggle('lg:w-[50%]', showCard);
      rightPaneEl.classList.toggle('lg:w-full', !showCard);
      rightPaneEl.classList.toggle('max-w-3xl', !showCard);
      rightPaneEl.classList.toggle('mx-auto', !showCard);
    }

    if (!showCard) return;

    const rendered = hasVis
      ? window.ProblemWalkthroughs.renderVisual(card.visual, `${lesson.id}-c${cardIdx + 1}`, dark)
      : null;

    if (svgEl) {
      const hasSvg = !!(rendered && rendered.svg);
      svgEl.classList.toggle('hidden', !hasSvg);
      svgEl.innerHTML = hasSvg ? rendered.svg : '';
    }
    if (tableEl) {
      const tbl = card.table || (rendered && rendered.table) || null;
      tableEl.classList.toggle('hidden', !tbl);
      tableEl.innerHTML = tbl ? window.ProblemWalkthroughs.renderTableHtml(tbl) : '';
    }
  }

  function renderCard(direction = 'fade') {
    if (!lesson || !lesson.cards.length) return;
    const card = lesson.cards[cardIdx];
    if (!card) return;

    if (containerEl) {
      containerEl.classList.remove('anim-next', 'anim-prev', 'anim-fade');
      void containerEl.offsetWidth;
      containerEl.classList.add(direction === 'next' ? 'anim-next' : direction === 'prev' ? 'anim-prev' : 'anim-fade');
    }
    if (scrollEl) scrollEl.scrollTop = 0;

    renderVisual(card);

    if (tagEl) tagEl.textContent = card.tag || `Part ${cardIdx + 1}`;
    if (lessonTitleEl) lessonTitleEl.textContent = lesson.title;
    if (cardTitleEl) cardTitleEl.textContent = card.title || '';

    if (bodyEl) {
      if (Array.isArray(card.points) && card.points.length) {
        bodyEl.innerHTML = `<ul class="lesson-points">${card.points.map(pt => `<li>${fmtInline(pt)}</li>`).join('')}</ul>`;
      } else if (card.body) {
        bodyEl.innerHTML = `<p class="text-sm leading-relaxed">${fmtInline(card.body)}</p>`;
      } else {
        bodyEl.innerHTML = '';
      }
    }

    if (formulaWrapEl && formulaOutEl) {
      const hasFormula = renderMathLines(formulaOutEl, card.formula);
      formulaWrapEl.classList.toggle('hidden', !hasFormula);
    }

    if (exampleWrapEl) {
      if (card.example) {
        const ex = card.example;
        exampleWrapEl.classList.remove('hidden');
        exampleWrapEl.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="lesson-ex-pill">Example</span>
            ${ex.answer ? `<span class="text-[11px] font-bold font-mono nb-accent truncate">${esc(ex.answer)}</span>` : ''}
          </div>
          ${ex.prompt ? `<p class="text-xs sm:text-sm font-medium leading-snug mt-1">${fmtInline(ex.prompt)}</p>` : ''}
          ${ex.work ? `<div data-les-ex-box class="lesson-ex-math-box mt-2"><div data-les-ex-math class="lesson-ex-math"></div></div>` : ''}
        `;
        if (ex.work) {
          renderMathLines(exampleWrapEl.querySelector('[data-les-ex-math]'), ex.work);
        }
      } else {
        exampleWrapEl.classList.add('hidden');
        exampleWrapEl.innerHTML = '';
      }
    }

    if (takeawayWrapEl) {
      if (card.takeaway) {
        takeawayWrapEl.classList.remove('hidden');
        takeawayWrapEl.innerHTML = `<span class="font-bold uppercase tracking-wider text-[10px] mr-1.5">Watch Out:</span><span>${fmtInline(card.takeaway)}</span>`;
      } else {
        takeawayWrapEl.classList.add('hidden');
        takeawayWrapEl.innerHTML = '';
      }
    }

    const total = lesson.cards.length;
    const isLast = cardIdx === total - 1;

    if (finishActionsEl) {
      if (isLast) {
        const nextLesson = window.LessonPlans ? window.LessonPlans.getAdjacentLesson(lesson.id, 1) : null;
        const hasF = Array.isArray(lesson.formulaTopics) && lesson.formulaTopics.length > 0;
        const hasP = Array.isArray(lesson.problemTopics) && lesson.problemTopics.length > 0;
        finishActionsEl.classList.remove('hidden');
        finishActionsEl.innerHTML = `
          <div class="flex flex-wrap gap-2">
            ${hasF ? `<button type="button" data-les-act="formulas" class="nb-btn h-9 px-3 text-xs font-bold">Formulas</button>` : ''}
            ${hasF ? `<button type="button" data-les-act="drill" class="nb-btn h-9 px-3 text-xs font-bold">Drill</button>` : ''}
            ${hasP ? `<button type="button" data-les-act="problems" class="nb-btn-primary h-9 px-3.5 text-xs font-bold">Practice Problems</button>` : ''}
            ${nextLesson ? `<button type="button" data-les-act="next-lesson" class="nb-btn h-9 px-3 text-xs font-bold">Next Lesson →</button>` : ''}
          </div>
        `;
        finishActionsEl.querySelectorAll('[data-les-act]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (window.LessonPlans) window.LessonPlans.markCompleted(lesson.id, true);
            const act = btn.dataset.lesAct;
            if (act === 'formulas' && window.AppBridge) {
              window.AppBridge.launchLessonFormulas(lesson.formulaTopics, 'view');
            } else if (act === 'drill' && window.AppBridge) {
              window.AppBridge.launchLessonFormulas(lesson.formulaTopics, 'drill');
            } else if (act === 'problems' && window.AppBridge) {
              window.AppBridge.launchLessonProblems(lesson.problemTopics, lesson.title);
            } else if (act === 'next-lesson' && nextLesson) {
              start(nextLesson.id);
            }
          });
        });
      } else {
        finishActionsEl.classList.add('hidden');
        finishActionsEl.innerHTML = '';
      }
    }

    if (counterEl) counterEl.textContent = `${cardIdx + 1} / ${total}`;
    if (progressFillEl) progressFillEl.style.width = `${((cardIdx + 1) / total) * 100}%`;
    if (prevBtnEl) prevBtnEl.disabled = cardIdx === 0;
    if (nextLabelEl) nextLabelEl.textContent = isLast ? 'Complete' : 'Next';

    if (dotsEl) {
      dotsEl.innerHTML = lesson.cards.map((c, i) =>
        `<button type="button" data-les-dot="${i}" class="prob-step-dot ${i === cardIdx ? 'is-active' : (i < cardIdx ? 'is-done' : '')}" title="${esc(c.title || `Part ${i + 1}`)}" aria-label="Part ${i + 1}"></button>`
      ).join('');
      dotsEl.querySelectorAll('[data-les-dot]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = Number(btn.dataset.lesDot) || 0;
          if (target !== cardIdx) {
            const dir = target > cardIdx ? 'next' : 'prev';
            cardIdx = target;
            if (window.AppBridge) window.AppBridge.haptic(6);
            renderCard(dir);
          }
        });
      });
    }

    fitMath();
  }

  function goNext() {
    if (!lesson) return;
    if (cardIdx < lesson.cards.length - 1) {
      cardIdx++;
      if (window.AppBridge) window.AppBridge.haptic(6);
      renderCard('next');
    } else {
      if (window.LessonPlans) window.LessonPlans.markCompleted(lesson.id, true);
      if (window.AppBridge) {
        window.AppBridge.haptic(12);
        window.AppBridge.showHomeView();
      }
    }
  }

  function goPrev() {
    if (!lesson || cardIdx === 0) return;
    cardIdx--;
    if (window.AppBridge) window.AppBridge.haptic(6);
    renderCard('prev');
  }

  function bindSwipe() {
    if (!stageEl) return;
    const THRESHOLD = 78;
    let down = false, axis = null, sx = 0, sy = 0, dx = 0;

    stageEl.addEventListener('touchstart', (e) => {
      if (!active || (e.touches && e.touches.length > 1)) return;
      const t = e.target;
      if (!t || t.closest('button') || t.closest('.wt-table-wrap') || t.closest('.lesson-formula-box')) return;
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

  function start(lessonId) {
    initDom();
    const found = window.LessonPlans ? window.LessonPlans.getLessonById(lessonId) : null;
    if (!found || !found.cards.length) return;
    lesson = found;
    cardIdx = 0;
    active = true;
    renderCard('fade');
  }

  function stop() {
    active = false;
  }

  function refreshTheme() {
    if (!active || !lesson) return;
    renderVisual(lesson.cards[cardIdx]);
  }

  function handleKey(e) {
    if (!active || !lesson) return false;
    if (e && (e.ctrlKey || e.metaKey || e.altKey)) return false;
    if (e.key === 'Escape') {
      if (window.AppBridge) window.AppBridge.showHomeView();
      return true;
    }
    if (e.key === 'ArrowRight' || e.key === ' ') { goNext(); return true; }
    if (e.key === 'ArrowLeft') { goPrev(); return true; }
    return false;
  }

  return { start, stop, refreshTheme, fitMath, handleKey };
})();
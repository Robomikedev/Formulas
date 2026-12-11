window.SlideSwipe = (() => {
  let bound = false;

  function init({ stage, container, stamp, canSwipe, resolveAction, onCommit, haptic }) {
    if (bound || !stage || !container) return;
    bound = true;

    const THRESHOLD = 78;
    const FLICK_MIN_DIST = 34;
    const FLICK_VELOCITY = 0.52;

    let active = false;
    let busy = false;
    let axis = null;
    let startX = 0, startY = 0, startTime = 0;
    let curDx = 0;
    let armedAction = null;

    function canStart(e) {
      if (busy || (typeof canSwipe === 'function' && !canSwipe())) return false;
      if (e.touches && e.touches.length > 1) return false;
      const t = e.target;
      if (!t) return false;
      if (t.id === 'canvas3d' || t.closest('#detailCard') || t.closest('button') || t.closest('input')) {
        return false;
      }
      return true;
    }

    function hideStamp() {
      if (!stamp) return;
      stamp.style.opacity = '0';
      stamp.style.transform = 'translate(-50%, -50%) scale(0.86)';
      stamp.className = 'swipe-stamp';
    }

    function showStamp(label, kindClass, progress, isArmed) {
      if (!stamp) return;
      const clamped = Math.max(0, Math.min(1, progress));
      const scale = 0.86 + clamped * 0.18;
      stamp.textContent = label;
      stamp.className = `swipe-stamp ${kindClass}${isArmed ? ' is-armed' : ''}`;
      stamp.style.opacity = String(clamped.toFixed(2));
      stamp.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    }

    function springBack() {
      hideStamp();
      container.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
      container.style.transform = 'translate3d(0, 0, 0)';
      container.style.opacity = '1';
      setTimeout(() => {
        if (!active && !busy) {
          container.style.transition = '';
          container.style.transform = '';
          container.style.opacity = '';
        }
      }, 230);
    }

    function commitSwipe(action) {
      busy = true;
      hideStamp();

      const isPrev = action === 'prev';
      const tx = (isPrev ? 1 : -1) * Math.min(window.innerWidth * 0.72, 340);
      const rot = isPrev ? 5 : -5;

      if (typeof haptic === 'function') haptic(12);
      container.style.transition = 'transform 0.16s cubic-bezier(0.32, 0, 0.67, 0), opacity 0.16s ease';
      container.style.transform = `translate3d(${tx}px, 0, 0) rotate(${rot}deg)`;
      container.style.opacity = '0.15';

      setTimeout(() => {
        container.style.transition = '';
        container.style.transform = '';
        container.style.opacity = '';
        busy = false;
        if (typeof onCommit === 'function') onCommit(action);
      }, 160);
    }

    stage.addEventListener('touchstart', (e) => {
      if (!canStart(e)) return;
      active = true;
      axis = null;
      armedAction = null;
      curDx = 0;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      container.style.transition = 'none';
    }, { passive: true });

    stage.addEventListener('touchmove', (e) => {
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
          container.style.transition = '';
          return;
        }
      }

      curDx = dx;
      e.preventDefault();

      const candidate = typeof resolveAction === 'function' ? resolveAction(dx) : null;
      const progress = absX / THRESHOLD;
      const isArmed = !!(candidate && absX >= THRESHOLD);

      if (isArmed && armedAction !== candidate) {
        armedAction = candidate;
        if (typeof haptic === 'function') haptic(8);
      } else if (!isArmed) {
        armedAction = null;
      }

      const resist = candidate ? 0.85 : 0.22;
      const moveX = dx * resist;
      const rot = candidate ? Math.max(-7, Math.min(7, dx * 0.032)) : 0;
      container.style.transform = `translate3d(${moveX.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
      container.style.opacity = candidate ? String(Math.max(0.58, 1 - progress * 0.25).toFixed(2)) : '1';

      if (candidate === 'next') showStamp('Next', 'is-nav', progress, isArmed);
      else if (candidate === 'prev') showStamp('Prev', 'is-nav', progress, isArmed);
      else if (candidate === 'finish-view' || candidate === 'finish-recall') showStamp('Done', 'is-gotit', progress, isArmed);
      else hideStamp();
    }, { passive: false });

    function finishTouch() {
      if (!active) return;
      active = false;

      if (axis !== 'x') {
        container.style.transition = '';
        hideStamp();
        return;
      }

      const elapsed = Math.max(1, Date.now() - startTime);
      const dist = Math.abs(curDx);
      const velocity = dist / elapsed;
      const candidate = typeof resolveAction === 'function' ? resolveAction(curDx) : null;

      if (candidate && (dist >= THRESHOLD || (dist >= FLICK_MIN_DIST && velocity >= FLICK_VELOCITY))) {
        commitSwipe(candidate);
      } else {
        springBack();
      }
    }

    stage.addEventListener('touchend', finishTouch, { passive: true });
    stage.addEventListener('touchcancel', () => {
      if (!active) return;
      active = false;
      springBack();
    }, { passive: true });
  }

  return { init };
})();
window.MeslData = (() => {
  const slides = [];
  const slideMap = new Map();

  function addSlides(list) {
    if (!Array.isArray(list)) return;
    list.forEach((s) => {
      if (!s || !s.id) return;
      if (!slideMap.has(s.id)) {
        slides.push(s);
      } else {
        const idx = slides.findIndex(x => x.id === s.id);
        if (idx >= 0) slides[idx] = s;
      }
      slideMap.set(s.id, s);
    });
    if (window.FormulaRegistry) {
      window.FormulaRegistry.registerFormulas(list);
    }
  }

  return {
    addSlides,
    getSlides: () => slides.slice(),
    getById: (id) => slideMap.get(id) || null
  };
})();

// All 2D formula diagrams are now standalone SVGs under diagrams/formulas/.
// MeslDiagrams retains topic-card icon visuals and no-op compatibility shims.
window.MeslDiagrams = (() => {
  const TOPIC_VISUALS = {
    'worded': {
      tint: 'tint-amber',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="13"/><polyline points="20,12 20,20 26,24"/></svg>'
    },
    'matrices': {
      tint: 'tint-sky',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="12,8 7,8 7,32 12,32"/><polyline points="28,8 33,8 33,32 28,32"/><circle cx="15" cy="15" r="1.6"/><circle cx="25" cy="15" r="1.6"/><circle cx="15" cy="25" r="1.6"/><circle cx="25" cy="25" r="1.6"/></svg>'
    },
    'complex-vectors': {
      tint: 'tint-indigo',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="32" x2="34" y2="32"/><line x1="8" y1="32" x2="8" y2="6"/><line x1="8" y1="32" x2="28" y2="13"/><polyline points="21,13 28,13 28,20"/></svg>'
    },
    'conics': {
      tint: 'tint-emerald',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="20" cy="20" rx="14" ry="9"/><circle cx="12" cy="20" r="1.4"/><circle cx="28" cy="20" r="1.4"/></svg>'
    },
    'de-laplace': {
      tint: 'tint-rose',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20C10 4 15 4 18 20S26 34 29 20S33 14 35 18"/><line x1="6" y1="20" x2="35" y2="20" stroke-dasharray="3 3"/></svg>'
    },
    'sci-strength': {
      tint: 'tint-violet',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="16" x2="33" y2="16"/><path d="M7 22Q20 32 33 22"/><line x1="20" y1="5" x2="20" y2="13"/><polyline points="17,10 20,13 23,10"/></svg>'
    },
    'sci-shop': {
      tint: 'tint-mint',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="8"/><circle cx="20" cy="20" r="2.5"/><path d="M20 6V12M20 28V34M6 20H12M28 20H34M10 10L14.4 14.4M25.6 25.6L30 30M30 10L25.6 14.4M14.4 25.6L10 30"/></svg>'
    },
    'algebra': {
      tint: 'tint-rose',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full"><text x="20" y="27" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="18" fill="currentColor">x²</text></svg>'
    },
    'prob-stat': {
      tint: 'tint-emerald',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="7" y="22" width="6" height="11" rx="1"/><rect x="17" y="10" width="6" height="23" rx="1"/><rect x="27" y="16" width="6" height="17" rx="1"/></svg>'
    },
    'progressions': {
      tint: 'tint-amber',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,30 15,24 24,18 34,9"/><circle cx="15" cy="24" r="2" fill="currentColor"/><circle cx="24" cy="18" r="2" fill="currentColor"/><circle cx="34" cy="9" r="2" fill="currentColor"/></svg>'
    },
    'trigonometry': {
      tint: 'tint-indigo',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><polygon points="8,31 33,31 33,10"/><path d="M 16,31 A 8,8 0 0 0 14,26"/></svg>'
    },
    'analytic-geom': {
      tint: 'tint-emerald',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="20" x2="34" y2="20"/><line x1="20" y1="6" x2="20" y2="34"/><ellipse cx="20" cy="20" rx="12" ry="7"/></svg>'
    },
    'diff-calc': {
      tint: 'tint-rose',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M 7,30 Q 20,26 33,8"/><line x1="16" y1="28" x2="33" y2="15" stroke-dasharray="3 3"/></svg>'
    },
    'int-calc-de': {
      tint: 'tint-amber',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M 24,8 C 19,8 20,32 15,32"/><line x1="16" y1="20" x2="24" y2="20"/></svg>'
    }
  };

  function getTopicVisual(topicId) {
    return TOPIC_VISUALS[topicId] || null;
  }

  function registerTopicVisuals(map) {
    if (!map) return;
    Object.assign(TOPIC_VISUALS, map);
  }

  return {
    register: () => {},
    registerAliases: () => {},
    get2DSVG: () => null,
    getTopicVisual,
    registerTopicVisuals,
    has: () => false
  };
})();

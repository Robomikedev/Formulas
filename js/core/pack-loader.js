window.PackLoader = (() => {
  const GROUPS = {
    'machine-design': [
      'js/subjects/mdsp-b1.js',
      'js/subjects/mdsp-b2.js',
      'js/subjects/mdsp-b3.js',
      'js/subjects/mdsp-b4.js',
      'js/subjects/mdsp-b5.js',
      'js/subjects/mdsp-b6.js'
    ],
    'power-plant': [
      'js/subjects/pipe-thermo.js',
      'js/subjects/pipe-b1.js',
      'js/subjects/pipe-b2.js',
      'js/subjects/pipe-b3.js',
      'js/subjects/pipe-b4.js',
      'js/subjects/pipe-b5.js',
      'js/subjects/pipe-b6.js'
    ],
    'problems-math': [
      'js/problems/problems.js',
      'js/problems/problems-rs2.js',
      'js/problems/problems-rs3.js',
      'js/problems/problems-rs4.js',
      'js/problems/problem-stage.js'
    ],
    'walkthroughs-math': [
      'js/problems/walkthrough-engine.js',
      'js/problems/walkthroughs-b1.js',
      'js/problems/walkthroughs-b2.js',
      'js/problems/walkthroughs-b3.js',
      'js/problems/walkthroughs-b4.js',
      'js/problems/walkthroughs-b5.js',
      'js/problems/walkthroughs-b6.js',
      'js/problems/walkthroughs-b7.js'
    ]
  };

  const loaded = new Set();
  const inflight = new Map();

  function injectScript(relPath) {
    return new Promise((resolve, reject) => {
      if (typeof document === 'undefined' || !document.head) {
        resolve();
        return;
      }
      const existing = document.querySelector(`script[data-lazy-pack="${relPath}"]`);
      if (existing) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = `./${relPath}`;
      s.async = false;
      s.dataset.lazyPack = relPath;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${relPath}`));
      document.head.appendChild(s);
    });
  }

  function afterGroupLoaded(groupName) {
    if (window.FormulaRegistry && typeof window.FormulaRegistry.flushPacks === 'function') {
      window.FormulaRegistry.flushPacks();
    }
    if (window.FormulaEditor && typeof window.FormulaEditor.applySavedOverrides === 'function') {
      window.FormulaEditor.applySavedOverrides();
    }
    if (groupName === 'problems-math' && window.ExamSets && typeof window.ExamSets.pruneAgainstLoaded === 'function') {
      window.ExamSets.pruneAgainstLoaded();
    }
  }

  function ensure(groupName) {
    if (!groupName || !GROUPS[groupName]) return Promise.resolve(true);
    if (loaded.has(groupName)) return Promise.resolve(true);
    if (inflight.has(groupName)) return inflight.get(groupName);

    const files = GROUPS[groupName];
    const p = (async () => {
      for (const rel of files) {
        await injectScript(rel);
      }
      loaded.add(groupName);
      afterGroupLoaded(groupName);
      return true;
    })()
      .catch((err) => {
        console.error(`[PackLoader] ${groupName}:`, err);
        return false;
      })
      .finally(() => {
        inflight.delete(groupName);
      });

    inflight.set(groupName, p);
    return p;
  }

  function ensureAll(groupNames) {
    const list = Array.isArray(groupNames) ? groupNames : [groupNames];
    return Promise.all(list.map(ensure)).then(results => results.every(Boolean));
  }

  function markLoaded(groupName) {
    if (groupName && GROUPS[groupName]) loaded.add(groupName);
  }

  return {
    GROUPS,
    ensure,
    ensureAll,
    isLoaded: (g) => loaded.has(g),
    areAllFormulasLoaded: () => loaded.has('power-plant') && loaded.has('machine-design'),
    markLoaded,
    getGroupScripts: (g) => (GROUPS[g] ? GROUPS[g].slice() : []),
    getAllScripts: () => Object.values(GROUPS).flat()
  };
})();
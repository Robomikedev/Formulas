window.PackLoader = (() => {
  const GROUPS = {
    'machine-design': [
      'js/subjects/mdsp-b1.js','js/subjects/mdsp-b2.js','js/subjects/mdsp-b3.js',
      'js/subjects/mdsp-b4.js','js/subjects/mdsp-b5.js','js/subjects/mdsp-b6.js',
      'js/subjects/cs-mdsp.js','js/subjects/details-mdsp.js'
    ],
    'power-plant': [
      'js/subjects/pipe-thermo.js','js/subjects/pipe-b1.js','js/subjects/pipe-b2.js',
      'js/subjects/pipe-b3.js','js/subjects/pipe-b4.js','js/subjects/pipe-b5.js','js/subjects/pipe-b6.js',
      'js/subjects/cs-pipe.js','js/subjects/details-pipe.js'
    ]
  };
  const loaded = new Set(), inflight = new Map();

  function injectScript(relPath) {
    return new Promise((resolve, reject) => {
      if (typeof document === 'undefined' || !document.head) return resolve();
      if (document.querySelector(`script[data-lazy-pack="${relPath}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = `./${relPath}`; s.async = false; s.dataset.lazyPack = relPath;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${relPath}`));
      document.head.appendChild(s);
    });
  }

  function ensure(groupName) {
    if (!groupName || !GROUPS[groupName] || loaded.has(groupName)) return Promise.resolve(true);
    if (inflight.has(groupName)) return inflight.get(groupName);
    const p = (async () => {
      for (const rel of GROUPS[groupName]) await injectScript(rel);
      loaded.add(groupName);
      window.FormulaRegistry?.flushPacks?.();
      window.FormulaEditor?.applySavedOverrides?.();
      return true;
    })().catch(err => { console.error(`[PackLoader] ${groupName}:`, err); return false; })
      .finally(() => inflight.delete(groupName));
    inflight.set(groupName, p);
    return p;
  }

  return {
    GROUPS,
    ensure,
    ensureAll: (g) => Promise.all((Array.isArray(g) ? g : [g]).map(ensure)).then(r => r.every(Boolean)),
    isLoaded: (g) => loaded.has(g),
    areAllFormulasLoaded: () => loaded.has('power-plant') && loaded.has('machine-design'),
    markLoaded: (g) => { if (g && GROUPS[g]) loaded.add(g); },
    getGroupScripts: (g) => (GROUPS[g] ? GROUPS[g].slice() : []),
    getAllScripts: () => Object.values(GROUPS).flat()
  };
})();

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

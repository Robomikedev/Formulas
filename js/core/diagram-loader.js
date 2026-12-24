window.DiagramLoader = (() => {
  const rawCache = new Map();
  const inflight = new Map();
  let reqSeq = 0;

  const LOC = (typeof window !== 'undefined' && window.location) ? window.location : null;
  const IS_FILE = !!(LOC && LOC.protocol === 'file:');
  const IS_LOCALHOST = !!(LOC && (LOC.hostname === 'localhost' || LOC.hostname === '127.0.0.1' || LOC.hostname === '[::1]'));

  // Map standard Light-mode editorial colors (plus Inkscape/Figma black/white) -> live CSS variables
  const HEX_TO_VAR = {
    '#181818': 'var(--svg-stroke)',
    '#141414': 'var(--svg-label)',
    '#000000': 'var(--svg-stroke)',
    '#000':    'var(--svg-stroke)',
    'black':   'var(--svg-stroke)',
    '#ffffff': 'var(--svg-surface)',
    '#fff':    'var(--svg-surface)',
    'white':   'var(--svg-surface)',
    '#d45432': 'var(--svg-accent)',
    '#bd4424': 'var(--svg-accent)',
    '#fbeae4': 'var(--svg-accent-soft)',
    '#2b7a57': 'var(--svg-sage)',
    '#e3f1ea': 'var(--svg-sage-soft)',
    '#b87b14': 'var(--svg-ochre)',
    '#fbf1d6': 'var(--svg-ochre-soft)',
    '#5e5c56': 'var(--svg-muted)',
    '#7d7a72': 'var(--svg-aux)',
    '#cfcac0': 'var(--svg-grid)',
    '#d4cfc5': 'var(--svg-grid)',
    '#edeae2': 'var(--svg-well)',
    '#f6f4ef': 'var(--svg-well)',
    // Extra palette used by the diagram set: keep fills theme-aware in dark mode
    '#eceae2': 'var(--svg-well)',
    '#e2ded5': 'var(--svg-grid)',
    '#d8d5ca': 'var(--svg-grid)',
    '#fffdf8': 'var(--svg-surface)',
    '#dcebe3': 'var(--svg-sage-soft)',
    '#8a867c': 'var(--svg-steel)',
    '#ada89e': 'var(--svg-steel)',
    '#e3eef2': 'var(--svg-water)',
    '#4c8fb0': 'var(--svg-water-line)',
    '#f4c7a8': 'var(--svg-accent-soft)',
    '#f6dfa0': 'var(--svg-ochre-soft)',
    '#f6e6c4': 'var(--svg-ochre-soft)'
  };

  function mapColorToken(rawVal) {
    if (!rawVal) return rawVal;
    const trimmed = String(rawVal).trim();
    if (!trimmed || trimmed === 'none' || trimmed === 'transparent' || trimmed.startsWith('url(') || trimmed.startsWith('var(')) {
      return trimmed;
    }
    const low = trimmed.toLowerCase();
    if (HEX_TO_VAR[low]) return HEX_TO_VAR[low];

    const rgba = low.match(/^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9.]+)\s*\)$/);
    if (rgba) {
      const rgb = `${rgba[1]},${rgba[2]},${rgba[3]}`;
      const a = parseFloat(rgba[4]);
      if (rgb === '212,84,50') {
        if (a <= 0.10) return 'var(--svg-hatch-bg)';
        if (a <= 0.13) return 'var(--svg-accent-soft)';
        if (a <= 0.18) return 'var(--svg-hatch-strong-bg)';
        if (a <= 0.27) return 'var(--svg-hatch-line)';
        return 'var(--svg-hatch-strong-line)';
      }
      if (rgb === '43,122,87') return 'var(--svg-sage-soft)';
      if (rgb === '184,123,20') return 'var(--svg-ochre-soft)';
      if (rgb === '28,28,28') return 'var(--svg-neutral-soft)';
      if (rgb === '76,143,176') return 'var(--svg-water)';
    }

    const rgbOnly = low.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);
    if (rgbOnly) {
      const hex = '#' + [rgbOnly[1], rgbOnly[2], rgbOnly[3]]
        .map(n => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, '0'))
        .join('');
      if (HEX_TO_VAR[hex]) return HEX_TO_VAR[hex];
    }
    return trimmed;
  }

  // Thick bars, belts and ropes are a dark line under a soft one: the soft colors are see-through, so mix them solid here
  function strokeToken(val) {
    const v = mapColorToken(val), m = /^var\(--svg-(accent|sage|ochre)-soft\)$/.exec(v);
    return m ? `color-mix(in srgb, var(--svg-${m[1]}) 24%, var(--svg-surface))` : v;
  }

  function scopeSvgIds(svg, scope) {
    const ids = new Set();
    for (const m of svg.matchAll(/\bid="([^"]+)"/g)) {
      if (m[1]) ids.add(m[1]);
    }
    if (!ids.size) return svg;
    let out = svg;
    ids.forEach((oldId) => {
      const esc = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const nextId = `${oldId}--${scope}`;
      out = out
        .replace(new RegExp(`\\bid="${esc}"`, 'g'), `id="${nextId}"`)
        .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${nextId})`)
        .replace(new RegExp(`((?:xlink:)?href)="#${esc}"`, 'g'), `$1="#${nextId}"`);
    });
    return out;
  }

  function themeifySvg(rawSvg, scopeTag = '') {
    if (!rawSvg || typeof rawSvg !== 'string') return '';
    // Strip XML prolog, DOCTYPE, and editor comments/scripts
    let out = rawSvg
      .replace(/<\?xml[\s\S]*?\?>/gi, '')
      .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
      .replace(/<script\b[\s\S]*?<\/script>/gi, '')
      .trim();
    // The caption is shown in Details > Guide; as a <title> it would pop up as a tooltip over the drawing
    const cap = out.match(/<title>([\s\S]*?)<\/title>/i);
    if (cap) out = out.replace(cap[0], '').replace(/<svg\b/i, () => `<svg role="img" aria-label="${cap[1].replace(/"/g, '&quot;').trim()}"`);

    // Ensure responsive sizing class on root <svg>
    out = out.replace(/<svg\b([^>]*)>/i, (full, attrs) => {
      let a = attrs;
      if (/\bclass="([^"]*)"/i.test(a)) {
        a = a.replace(/\bclass="([^"]*)"/i, (_, cls) =>
          cls.includes('diagram-svg') ? `class="${cls}"` : `class="${cls} diagram-svg w-full h-full max-w-full max-h-full"`
        );
      } else {
        a += ' class="diagram-svg w-full h-full max-w-full max-h-full"';
      }
      // Remove hardcoded width/height on root <svg> when viewBox exists so it scales cleanly
      if (/\bviewBox=/i.test(a)) {
        a = a.replace(/\s+\bwidth="[^"]*"/gi, '').replace(/\s+\bheight="[^"]*"/gi, '');
      }
      return `<svg${a}>`;
    });

    // Convert Light-mode palette colors on presentation attributes (unless element sets data-fixed="1")
    out = out.replace(/<([A-Za-z][A-Za-z0-9:_-]*)(\b[^>]*?)(\/?)>/g, (tag, name, attrs, selfClose) => {
      if (/\bdata-fixed="1"/.test(attrs)) return tag;
      let nextAttrs = attrs.replace(
        /\b(fill|stroke|stop-color|color)="([^"]+)"/gi,
        (m, prop, val) => `${prop}="${/^stroke$/i.test(prop) ? strokeToken(val) : mapColorToken(val)}"`
      );
      nextAttrs = nextAttrs.replace(
        /\bstyle="([^"]+)"/gi,
        (m, styleBody) => {
          const mapped = styleBody.replace(
            /(^|;)\s*(fill|stroke|stop-color|color)\s*:\s*([^;]+)/gi,
            (sm, sep, prop, val) => `${sep}${prop}:${mapColorToken(val)}`
          );
          return `style="${mapped}"`;
        }
      );
      return `<${name}${nextAttrs}${selfClose}>`;
    });

    if (scopeTag) {
      out = scopeSvgIds(out, scopeTag);
    }
    return out;
  }

  function getPath(id) {
    const map = (window.DiagramManifest && window.DiagramManifest.files) ? window.DiagramManifest.files : null;
    return (map && id && map[id]) ? map[id] : null;
  }

  function getDefaultPath(slide) {
    if (!slide || !slide.id) return '';
    const existing = getPath(slide.id);
    if (existing) return existing;
    const sub = slide.subject || 'math';
    const topic = (Array.isArray(slide.topics) && slide.topics[0]) ? slide.topics[0] : 'general';
    return `diagrams/formulas/${sub}/${topic}/${slide.id}.svg`;
  }

  function hasExternal(id) {
    return !!getPath(id);
  }

  function invalidate(id) {
    if (!id) {
      rawCache.clear();
      inflight.clear();
      return;
    }
    rawCache.delete(id);
    inflight.delete(id);
  }

  function setCachedRaw(id, svgText, relPath = null) {
    if (!id || typeof svgText !== 'string') return;
    rawCache.set(id, svgText);
    if (relPath && window.DiagramManifest && window.DiagramManifest.files) {
      window.DiagramManifest.files[id] = relPath;
    }
  }

  // Opened from disk: load the topic's diagrams as a script (diagrams/packs/<subject>--<topic>.js)
  const packLoads = new Map();
  function addPack(set) {
    Object.keys(set).forEach((id) => { if (!rawCache.has(id)) rawCache.set(id, set[id]); });
  }
  function loadPack(rel) {
    const parts = rel.split('/');
    const name = `${parts[2]}--${parts[3]}`;
    if (!packLoads.has(name)) {
      packLoads.set(name, new Promise((resolve) => {
        const el = document.createElement('script');
        el.src = `./diagrams/packs/${name}.js`;
        el.onload = resolve;
        el.onerror = resolve;
        document.head.appendChild(el);
      }));
    }
    return packLoads.get(name);
  }

  async function fetchRaw(id, forceReload = false) {
    const rel = getPath(id);
    if (rel && IS_FILE) {
      if (!rawCache.has(id)) await loadPack(rel);
      return rawCache.get(id) || null;
    }
    if (!rel || typeof fetch !== 'function') return null;
    if (!forceReload && rawCache.has(id)) return rawCache.get(id);
    if (!forceReload && inflight.has(id)) return inflight.get(id);

    const url = (IS_LOCALHOST || forceReload)
      ? `./${rel}?v=${Date.now()}`
      : `./${rel}`;

    const promise = fetch(url, { cache: (IS_LOCALHOST || forceReload) ? 'no-store' : 'default' })
      .then((res) => (res.ok ? res.text() : null))
      .then((txt) => {
        inflight.delete(id);
        if (txt && txt.includes('<svg')) {
          rawCache.set(id, txt);
          return txt;
        }
        return null;
      })
      .catch(() => {
        inflight.delete(id);
        return null;
      });

    inflight.set(id, promise);
    return promise;
  }

  function prefetch(id) {
    if (!id || rawCache.has(id) || !hasExternal(id)) return;
    fetchRaw(id, false);
  }

  // ---- Condition variants (formulas with ± / ∓ cases) ----
  // DiagramManifest.variants maps a formula id to [{ key, label }]; the files for each case
  // are registered as "<id>--<key>". The first case is the default (and is also saved as <id>.svg).
  const selectedVariant = new Map();

  function getVariants(id) {
    const v = window.DiagramManifest && window.DiagramManifest.variants;
    const list = v && id ? v[id] : null;
    return Array.isArray(list) && list.length > 1 ? list : null;
  }

  function attachVariantBar(containerEl, id, vars, activeKey, opts) {
    containerEl.classList.add('has-variants');
    const bar = document.createElement('div');
    bar.className = 'diagram-variants';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Show the diagram for each case');
    const stop = (ev) => ev.stopPropagation();
    ['pointerdown', 'mousedown', 'touchstart', 'dblclick'].forEach((t) => bar.addEventListener(t, stop, { passive: true }));
    vars.forEach((v) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'diagram-variant-btn' + (v.key === activeKey ? ' is-active' : '');
      b.textContent = v.label;
      b.setAttribute('aria-pressed', v.key === activeKey ? 'true' : 'false');
      b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (v.key === activeKey) return;
        selectedVariant.set(id, v.key);
        renderInto(containerEl, id, opts);
      });
      bar.appendChild(b);
    });
    containerEl.appendChild(bar);
  }

  function renderInto(containerEl, id, opts = {}) {
    if (!containerEl || !id) return;
    if (!opts._variantOf) {
      containerEl.classList.remove('has-variants');
      const vars = getVariants(id);
      if (vars) {
        const key = vars.some(v => v.key === selectedVariant.get(id)) ? selectedVariant.get(id) : vars[0].key;
        const vid = `${id}--${key}`;
        if (hasExternal(vid)) {
          const showBar = opts.variantBar !== undefined ? !!opts.variantBar : opts.scope !== 'qs';
          const userOnRendered = typeof opts.onRendered === 'function' ? opts.onRendered : null;
          const userFallback = typeof opts.fallbackFn === 'function' ? opts.fallbackFn : null;
          return renderInto(containerEl, vid, Object.assign({}, opts, {
            _variantOf: id,
            fallbackFn: userFallback ? () => userFallback(id) : null,
            onRendered: (el, kind) => {
              if (showBar) attachVariantBar(el, id, vars, key, opts);
              if (userOnRendered) userOnRendered(el, kind);
            }
          }));
        }
      }
    }
    const token = String(++reqSeq);
    containerEl.dataset.diagramReq = token;
    const scope = `${opts.scope || 'main'}-${token}`;
    const fallbackFn = typeof opts.fallbackFn === 'function' ? opts.fallbackFn : null;
    const onRendered = typeof opts.onRendered === 'function' ? opts.onRendered : null;

    // 1. Synchronous memory hit for external SVG
    if (rawCache.has(id) && !opts.forceReload) {
      containerEl.innerHTML = themeifySvg(rawCache.get(id), scope);
      if (onRendered) onRendered(containerEl, 'external');
      return;
    }

    // 2. Async load from external .svg file when registered and not on file://
    if (hasExternal(id) && !IS_FILE && typeof fetch === 'function') {
      fetchRaw(id, !!opts.forceReload).then((raw) => {
        if (containerEl.dataset.diagramReq !== token) return;
        if (raw) {
          containerEl.innerHTML = themeifySvg(raw, scope);
          if (onRendered) onRendered(containerEl, 'external');
        } else if (fallbackFn) {
          containerEl.innerHTML = fallbackFn(id) || '';
          if (onRendered) onRendered(containerEl, 'fallback');
        }
      });
      return;
    }

    // 3. On file://, .svg files cannot be fetched: use the topic's script pack, or <img> if that is missing
    const relPath = getPath(id);
    if (IS_FILE && relPath) {
      fetchRaw(id).then((raw) => {
        if (containerEl.dataset.diagramReq !== token) return;
        containerEl.innerHTML = raw
          ? themeifySvg(raw, scope)
          : `<img src="./${relPath}" alt="${id} diagram" class="diagram-svg-img w-full h-full max-w-full max-h-full object-contain" />`;
        if (onRendered) onRendered(containerEl, raw ? 'external' : 'img');
      });
      return;
    }

    // 4. Fallback to legacy inline JS renderer (unmigrated batches)
    if (fallbackFn) {
      containerEl.innerHTML = fallbackFn(id) || '';
      if (onRendered) onRendered(containerEl, 'fallback');
    }
  }

  return {
    getPath,
    getDefaultPath,
    hasExternal,
    getCachedRaw: (id) => rawCache.get(id) || null,
    setCachedRaw,
    invalidate,
    addPack,
    fetchRaw,
    prefetch,
    themeifySvg,
    renderInto,
    getVariants,
    isLocalhost: () => IS_LOCALHOST,
    isFileProtocol: () => IS_FILE
  };
})();
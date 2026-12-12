window.Studio2D = (() => {
  const W = 560, H = 420;
  const LIGHT_PAL = {
    stroke: '#181818',
    accent: '#D45432',
    sage:   '#2B7A57',
    ochre:  '#B87B14',
    muted:  '#5E5C56',
    surface:'#FFFFFF',
    well:   '#EDEAE2'
  };
  const SOFT_FILLS = {
    stroke: 'rgba(28, 28, 28, 0.025)',
    accent: 'rgba(212, 84, 50, 0.12)',
    sage:   'rgba(43, 122, 87, 0.12)',
    ochre:  'rgba(184, 123, 20, 0.13)',
    muted:  '#EDEAE2'
  };
  const QUICK_SYMS = ['θ', 'φ', 'π', '°', '²', '³', '₁', '₂', '±', '√'];

  let initialized = false;
  let slideId = 'diagram';
  let items = [];
  let selectedId = null;
  let tool = 'select'; // select | line | arrow | dim | rect | tri | circle | rangle | label
  let snapGrid = true;
  let showAxes = true;
  let showTrace = true;
  let previewDark = false;
  let traceSvgRaw = '';
  let undoStack = [];
  let redoStack = [];
  let onSvgChange = null;
  let dragState = null;

  let canvasWrapEl, propEl, gridBtn, axesBtn, traceBtn, themeBtn, undoBtn, redoBtn, clearBtn;

  const snap = (v) => snapGrid ? Math.round(v / 10) * 10 : Math.round(v);
  const clampX = (v) => Math.max(10, Math.min(W - 10, v));
  const clampY = (v) => Math.max(10, Math.min(H - 10, v));
  const escXml = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function b64Encode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function b64Decode(b64) {
    const bin = atob(b64.trim());
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function pushUndo() {
    undoStack.push(JSON.stringify(items));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
  }

  function formatLabelXml(raw, size) {
    const subSize = Math.round(size * 0.62);
    const str = String(raw || '');
    let out = '';
    const re = /([_^])(?:\{([^}]+)\}|([A-Za-z0-9+\-−]+))|([^_^]+)/g;
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m[4]) out += escXml(m[4]);
      else if (m[1] === '_') out += `<tspan baseline-shift="sub" font-size="${subSize}" class="svg-label-upright">${escXml(m[2] || m[3])}</tspan>`;
      else out += `<tspan baseline-shift="super" font-size="${subSize}" class="svg-label-upright">${escXml(m[2] || m[3])}</tspan>`;
    }
    return out;
  }

  function resolveFillAttr(it, hid, hidS) {
    const f = it.fill || 'none';
    if (f === 'none') return 'none';
    if (f === 'hatch') return `url(#${hid})`;
    if (f === 'hatch-strong') return `url(#${hidS})`;
    if (f === 'surface') return LIGHT_PAL.surface;
    return SOFT_FILLS[it.color || 'accent'] || SOFT_FILLS.accent;
  }

  function serializeSvg(includeMeta = true) {
    const hid = `areaHatch-${slideId}`;
    const hidS = `areaHatchStrong-${slideId}`;
    const mk = (tok) => `stArr-${slideId}-${tok}`;
    const usedMarkers = new Set();

    const body = items.map((it) => {
      const col = LIGHT_PAL[it.color || 'stroke'] || LIGHT_PAL.stroke;
      const sw = Number(it.strokeWidth) || 2.2;
      const dash = it.dashed ? ' stroke-dasharray="6 5"' : '';

      if (it.type === 'line' || it.type === 'arrow' || it.type === 'dim') {
        const tok = it.color || 'stroke';
        let mAttrs = '';
        if (it.type === 'arrow') { usedMarkers.add(tok); mAttrs = ` marker-end="url(#${mk(tok)})"`; }
        if (it.type === 'dim')   { usedMarkers.add(tok); mAttrs = ` marker-start="url(#${mk(tok)})" marker-end="url(#${mk(tok)})"`; }
        return `  <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash}${mAttrs}/>`;
      }
      if (it.type === 'rect') {
        const x = Math.min(it.x1, it.x2), y = Math.min(it.y1, it.y2);
        const w = Math.max(4, Math.abs(it.x2 - it.x1)), h = Math.max(4, Math.abs(it.y2 - it.y1));
        const fill = resolveFillAttr(it, hid, hidS);
        return `  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Number(it.rx) || 0}" fill="${fill}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
      }
      if (it.type === 'tri') {
        const fill = resolveFillAttr(it, hid, hidS);
        return `  <polygon points="${it.x1},${it.y1} ${it.x2},${it.y2} ${it.x3},${it.y3}" fill="${fill}" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"${dash}/>`;
      }
      if (it.type === 'circle') {
        const fill = resolveFillAttr(it, hid, hidS);
        return `  <circle cx="${it.cx}" cy="${it.cy}" r="${Math.max(4, it.r)}" fill="${fill}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
      }
      if (it.type === 'rangle') {
        const s = Number(it.size) || 18;
        const rot = Number(it.rot) || 0;
        const dx1 = Math.round(Math.cos(rot) * s), dy1 = Math.round(Math.sin(rot) * s);
        const dx2 = Math.round(-Math.sin(rot) * s), dy2 = Math.round(Math.cos(rot) * s);
        const p1 = `${it.x + dx1},${it.y + dy1}`;
        const p2 = `${it.x + dx1 + dx2},${it.y + dy1 + dy2}`;
        const p3 = `${it.x + dx2},${it.y + dy2}`;
        return `  <polyline points="${p1} ${p2} ${p3}" fill="none" stroke="${col}" stroke-width="1.8"/>`;
      }
      if (it.type === 'label') {
        const sz = Number(it.size) || 26;
        return `  <text x="${it.x}" y="${it.y}" fill="${col}" font-size="${sz}" text-anchor="middle" class="svg-label">${formatLabelXml(it.text || 'x', sz)}</text>`;
      }
      return '';
    }).filter(Boolean).join('\n');

    const markerDefs = [...usedMarkers].map(tok => {
      const col = LIGHT_PAL[tok] || LIGHT_PAL.stroke;
      return `    <marker id="${mk(tok)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="${col}"/></marker>`;
    }).join('\n');

    const metaBlock = includeMeta
      ? `\n  <metadata id="studio2d-meta" data-studio-2d="1">${b64Encode(JSON.stringify({ v: 1, items }))}</metadata>`
      : '';

    return `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escXml(slideId)} diagram">\n` +
      `  <defs>\n` +
      `    <style>\n` +
      `      .svg-label { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: italic; font-weight: 600; }\n` +
      `      .svg-label-upright { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: normal; font-weight: 600; }\n` +
      `    </style>\n` +
      `    <pattern id="${hid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\n` +
      `      <rect width="10" height="10" fill="rgba(212, 84, 50, 0.08)"/>\n` +
      `      <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(212, 84, 50, 0.22)" stroke-width="1.6"/>\n` +
      `    </pattern>\n` +
      `    <pattern id="${hidS}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\n` +
      `      <rect width="9" height="9" fill="rgba(212, 84, 50, 0.14)"/>\n` +
      `      <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(212, 84, 50, 0.32)" stroke-width="2"/>\n` +
      `    </pattern>` +
      (markerDefs ? `\n${markerDefs}` : '') +
      `\n  </defs>${metaBlock}\n` +
      `${body}\n` +
      `</svg>\n`;
  }

  function emitChange() {
    if (typeof onSvgChange === 'function' && items.length > 0) {
      onSvgChange(serializeSvg(true));
    }
  }

  function getHandles(it) {
    if (!it) return [];
    if (it.type === 'line' || it.type === 'arrow' || it.type === 'dim' || it.type === 'rect') {
      return [{ id: 'p1', x: it.x1, y: it.y1 }, { id: 'p2', x: it.x2, y: it.y2 }];
    }
    if (it.type === 'tri') {
      return [{ id: 'p1', x: it.x1, y: it.y1 }, { id: 'p2', x: it.x2, y: it.y2 }, { id: 'p3', x: it.x3, y: it.y3 }];
    }
    if (it.type === 'circle') {
      return [{ id: 'c', x: it.cx, y: it.cy }, { id: 'r', x: it.cx + it.r, y: it.cy }];
    }
    return [{ id: 'p', x: it.x, y: it.y }];
  }

  function renderCanvas() {
    if (!canvasWrapEl) return;
    canvasWrapEl.classList.toggle('is-dark', previewDark);
    canvasWrapEl.classList.toggle('is-light', !previewDark);

    const gridSvg = snapGrid
      ? `<g opacity="0.32" pointer-events="none">
          <defs><pattern id="st2dGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--svg-grid)" stroke-width="0.9"/></pattern></defs>
          <rect width="${W}" height="${H}" fill="url(#st2dGrid)"/>
        </g>`
      : '';

    const axesSvg = showAxes
      ? `<g opacity="0.52" pointer-events="none">
          <line x1="20" y1="${H / 2}" x2="${W - 20}" y2="${H / 2}" stroke="var(--svg-accent)" stroke-width="1.1" stroke-dasharray="4 4"/>
          <line x1="${W / 2}" y1="20" x2="${W / 2}" y2="${H - 20}" stroke="var(--svg-sage)" stroke-width="1.1" stroke-dasharray="4 4"/>
          <text x="${W - 22}" y="${H / 2 - 7}" fill="var(--svg-accent)" font-size="11" font-family="JetBrains Mono, monospace" text-anchor="end">X</text>
          <text x="${W / 2 + 8}" y="30" fill="var(--svg-sage)" font-size="11" font-family="JetBrains Mono, monospace">Y</text>
        </g>`
      : '';

    let traceInner = '';
    if (showTrace && traceSvgRaw && window.DiagramLoader) {
      const themed = window.DiagramLoader.themeifySvg(traceSvgRaw, 'tr2d');
      const m = themed.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/i);
      if (m) traceInner = `<g opacity="0.24" pointer-events="none">${m[1]}</g>`;
    }

    const themedItemsSvg = window.DiagramLoader
      ? window.DiagramLoader.themeifySvg(serializeSvg(false), 'st2d')
      : serializeSvg(false);
    const innerMatch = themedItemsSvg.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/i);
    const shapesMarkup = innerMatch ? innerMatch[1] : '';

    // Interactive invisible hit layers + selection handles
    const hits = items.map((it) => {
      if (it.type === 'line' || it.type === 'arrow' || it.type === 'dim') {
        return `<line data-hit-id="${it.id}" x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="transparent" stroke-width="16" style="cursor:move"/>`;
      }
      if (it.type === 'rect') {
        const x = Math.min(it.x1, it.x2), y = Math.min(it.y1, it.y2);
        return `<rect data-hit-id="${it.id}" x="${x}" y="${y}" width="${Math.max(12, Math.abs(it.x2 - it.x1))}" height="${Math.max(12, Math.abs(it.y2 - it.y1))}" fill="transparent" stroke="transparent" stroke-width="12" style="cursor:move"/>`;
      }
      if (it.type === 'tri') {
        return `<polygon data-hit-id="${it.id}" points="${it.x1},${it.y1} ${it.x2},${it.y2} ${it.x3},${it.y3}" fill="transparent" stroke="transparent" stroke-width="12" style="cursor:move"/>`;
      }
      if (it.type === 'circle') {
        return `<circle data-hit-id="${it.id}" cx="${it.cx}" cy="${it.cy}" r="${Math.max(10, it.r)}" fill="transparent" stroke="transparent" stroke-width="12" style="cursor:move"/>`;
      }
      if (it.type === 'rangle') {
        return `<circle data-hit-id="${it.id}" cx="${it.x}" cy="${it.y}" r="18" fill="transparent" style="cursor:move"/>`;
      }
      if (it.type === 'label') {
        return `<rect data-hit-id="${it.id}" x="${it.x - 28}" y="${it.y - 22}" width="56" height="32" fill="transparent" style="cursor:move"/>`;
      }
      return '';
    }).join('');

    const sel = items.find(i => i.id === selectedId);
    const handlesMarkup = sel
      ? getHandles(sel).map(hd =>
          `<rect data-handle="${hd.id}" x="${hd.x - 5.5}" y="${hd.y - 5.5}" width="11" height="11" rx="2" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2" style="cursor:grab"/>`
        ).join('')
      : '';

    canvasWrapEl.innerHTML = `
      <svg id="studio2dSvg" viewBox="0 0 ${W} ${H}" class="w-full h-full block select-none touch-none" style="cursor:${tool === 'select' ? 'default' : 'crosshair'}">
        ${gridSvg}
        ${axesSvg}
        ${traceInner}
        ${shapesMarkup}
        ${hits}
        ${handlesMarkup}
      </svg>
    `;

    bindSvgPointerEvents();
  }

  function svgCoords(svg, e) {
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / Math.max(1, r.width)) * W;
    const y = ((e.clientY - r.top) / Math.max(1, r.height)) * H;
    return [clampX(snap(x)), clampY(snap(y))];
  }

  function bindSvgPointerEvents() {
    const svg = canvasWrapEl ? canvasWrapEl.querySelector('#studio2dSvg') : null;
    if (!svg) return;

    svg.addEventListener('pointerdown', (e) => {
      const [x, y] = svgCoords(svg, e);
      const handleEl = e.target.closest('[data-handle]');
      if (handleEl && selectedId) {
        const it = items.find(i => i.id === selectedId);
        if (!it) return;
        pushUndo();
        dragState = { mode: 'handle', item: it, handle: handleEl.dataset.handle };
        svg.setPointerCapture?.(e.pointerId);
        return;
      }

      if (tool === 'select') {
        const hit = e.target.closest('[data-hit-id]');
        if (!hit) {
          selectedId = null;
          renderCanvas();
          renderInspector();
          return;
        }
        const it = items.find(i => i.id === hit.dataset.hitId);
        selectedId = it ? it.id : null;
        if (it) {
          pushUndo();
          dragState = { mode: 'move', item: it, sx: x, sy: y, orig: JSON.parse(JSON.stringify(it)) };
          svg.setPointerCapture?.(e.pointerId);
        }
        renderCanvas();
        renderInspector();
        return;
      }

      // Draw new shape
      pushUndo();
      const id = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
      let item = null;
      if (tool === 'line' || tool === 'arrow' || tool === 'dim') {
        item = { id, type: tool, x1: x, y1: y, x2: x, y2: y, color: tool === 'line' ? 'stroke' : 'accent', strokeWidth: 2.2, dashed: false };
      } else if (tool === 'rect') {
        item = { id, type: 'rect', x1: x, y1: y, x2: x, y2: y, color: 'stroke', fill: 'hatch', strokeWidth: 2.2, dashed: false, rx: 0 };
      } else if (tool === 'tri') {
        item = { id, type: 'tri', x1: x, y1: y, x2: x, y2: y, x3: x, y3: y, color: 'stroke', fill: 'hatch', strokeWidth: 2.2, dashed: false };
      } else if (tool === 'circle') {
        item = { id, type: 'circle', cx: x, cy: y, r: 10, color: 'stroke', fill: 'hatch', strokeWidth: 2.2, dashed: false };
      } else if (tool === 'rangle') {
        item = { id, type: 'rangle', x, y, size: 18, rot: 0, color: 'stroke' };
      } else if (tool === 'label') {
        item = { id, type: 'label', x, y, text: 'x', size: 26, color: 'accent' };
      }

      if (!item) return;
      items.push(item);
      selectedId = id;
      if (tool === 'rangle' || tool === 'label') {
        tool = 'select';
        syncToolButtons();
        renderCanvas();
        renderInspector();
        emitChange();
        return;
      }
      dragState = { mode: 'create', item };
      svg.setPointerCapture?.(e.pointerId);
      renderCanvas();
      renderInspector();
    });

    svg.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const [x, y] = svgCoords(svg, e);
      const it = dragState.item;

      if (dragState.mode === 'create') {
        if (it.type === 'line' || it.type === 'arrow' || it.type === 'dim' || it.type === 'rect') {
          it.x2 = x; it.y2 = y;
        } else if (it.type === 'tri') {
          it.x2 = x; it.y2 = y;
          it.x3 = clampX(snap(it.x1 - (x - it.x1)));
          it.y3 = y;
        } else if (it.type === 'circle') {
          it.r = Math.max(8, Math.round(Math.hypot(x - it.cx, y - it.cy)));
        }
      } else if (dragState.mode === 'handle') {
        const h = dragState.handle;
        if (h === 'p1') { it.x1 = x; it.y1 = y; }
        else if (h === 'p2') { it.x2 = x; it.y2 = y; }
        else if (h === 'p3') { it.x3 = x; it.y3 = y; }
        else if (h === 'c') { it.cx = x; it.cy = y; }
        else if (h === 'r') { it.r = Math.max(8, Math.round(Math.hypot(x - it.cx, y - it.cy))); }
        else if (h === 'p') { it.x = x; it.y = y; }
      } else if (dragState.mode === 'move') {
        const dx = x - dragState.sx, dy = y - dragState.sy;
        const o = dragState.orig;
        if (it.x1 !== undefined) { it.x1 = clampX(o.x1 + dx); it.y1 = clampY(o.y1 + dy); }
        if (it.x2 !== undefined) { it.x2 = clampX(o.x2 + dx); it.y2 = clampY(o.y2 + dy); }
        if (it.x3 !== undefined) { it.x3 = clampX(o.x3 + dx); it.y3 = clampY(o.y3 + dy); }
        if (it.cx !== undefined) { it.cx = clampX(o.cx + dx); it.cy = clampY(o.cy + dy); }
        if (it.x !== undefined)  { it.x = clampX(o.x + dx); it.y = clampY(o.y + dy); }
      }
      renderCanvas();
    });

    const finishDrag = () => {
      if (!dragState) return;
      const wasCreate = dragState.mode === 'create';
      dragState = null;
      if (wasCreate) {
        tool = 'select';
        syncToolButtons();
      }
      renderCanvas();
      renderInspector();
      emitChange();
    };
    svg.addEventListener('pointerup', finishDrag);
    svg.addEventListener('pointercancel', finishDrag);
  }

  function renderInspector() {
    if (!propEl) return;
    const it = items.find(i => i.id === selectedId);
    if (!it) {
      propEl.innerHTML = `<p class="text-xs nb-muted">Pick a tool above to draw on the 560×420 canvas, or click an existing shape to edit.</p>`;
      return;
    }

    const colorKeys = ['stroke', 'accent', 'sage', 'ochre', 'muted'];
    const swatches = colorKeys.map(k =>
      `<button type="button" data-2d-col="${k}" class="studio-swatch swatch-${k} ${(it.color || 'stroke') === k ? 'is-active' : ''}" title="${k}"></button>`
    ).join('');

    const isClosed = it.type === 'rect' || it.type === 'tri' || it.type === 'circle';
    const fills = isClosed
      ? `<div class="flex items-center gap-1 flex-wrap">
          ${[['none','None'],['soft','Soft'],['hatch','Hatch'],['hatch-strong','Strong'],['surface','Bg']].map(([k, lbl]) =>
            `<button type="button" data-2d-fill="${k}" class="alt-tab h-7 px-2 text-[11px] ${(it.fill || 'none') === k ? 'is-active' : ''}">${lbl}</button>`
          ).join('')}
        </div>`
      : '';

    const labelControls = it.type === 'label'
      ? `<div class="flex items-center gap-1.5 flex-wrap">
          <input id="st2dLblInput" type="text" value="${escXml(it.text || '')}" placeholder="x_1, θ, r^2" class="nb-input h-8 w-28 px-2 font-mono text-xs" />
          <input id="st2dLblSize" type="number" min="12" max="44" step="2" value="${Number(it.size) || 26}" class="nb-input h-8 w-16 px-2 font-mono text-xs tabular-nums" title="Font size" />
          ${QUICK_SYMS.map(s => `<button type="button" data-2d-sym="${s}" class="alt-tab h-7 px-1.5 font-mono text-[11px]">${s}</button>`).join('')}
        </div>`
      : '';

    const angleRotate = it.type === 'rangle'
      ? `<button type="button" id="st2dRotBtn" class="nb-btn h-7 px-2 text-[11px] font-bold">Rotate 90°</button>`
      : '';

    const strokeControls = (it.type !== 'label' && it.type !== 'rangle')
      ? `<div class="flex items-center gap-1.5">
          ${[1.6, 2.2, 3.0].map(w =>
            `<button type="button" data-2d-sw="${w}" class="alt-tab h-7 px-2 font-mono text-[11px] ${Number(it.strokeWidth || 2.2) === w ? 'is-active' : ''}">${w}px</button>`
          ).join('')}
          <label class="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer pl-1">
            <input type="checkbox" id="st2dDashedChk" ${it.dashed ? 'checked' : ''} />
            <span>Dashed</span>
          </label>
        </div>`
      : '';

    propEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <div class="flex items-center gap-1">${swatches}</div>
          ${fills}
          ${strokeControls}
          ${labelControls}
          ${angleRotate}
        </div>
        <div class="flex items-center gap-1">
          <button type="button" id="st2dDupBtn" class="nb-btn h-7 px-2 text-[11px] font-bold">Dup</button>
          <button type="button" id="st2dDelBtn" class="nb-btn prob-btn-danger h-7 px-2 text-[11px] font-bold">Delete</button>
        </div>
      </div>
    `;

    propEl.querySelectorAll('[data-2d-col]').forEach(btn => {
      btn.addEventListener('click', () => { pushUndo(); it.color = btn.dataset['2dCol']; renderCanvas(); renderInspector(); emitChange(); });
    });
    propEl.querySelectorAll('[data-2d-fill]').forEach(btn => {
      btn.addEventListener('click', () => { pushUndo(); it.fill = btn.dataset['2dFill']; renderCanvas(); renderInspector(); emitChange(); });
    });
    propEl.querySelectorAll('[data-2d-sw]').forEach(btn => {
      btn.addEventListener('click', () => { pushUndo(); it.strokeWidth = parseFloat(btn.dataset['2dSw']); renderCanvas(); renderInspector(); emitChange(); });
    });
    const dChk = propEl.querySelector('#st2dDashedChk');
    if (dChk) dChk.addEventListener('change', () => { pushUndo(); it.dashed = !!dChk.checked; renderCanvas(); emitChange(); });
    const lInp = propEl.querySelector('#st2dLblInput');
    if (lInp) lInp.addEventListener('input', () => { it.text = lInp.value; renderCanvas(); emitChange(); });
    const lSz = propEl.querySelector('#st2dLblSize');
    if (lSz) lSz.addEventListener('input', () => { it.size = parseInt(lSz.value, 10) || 26; renderCanvas(); emitChange(); });
    propEl.querySelectorAll('[data-2d-sym]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!lInp) return;
        it.text = (it.text || '') + btn.dataset['2dSym'];
        lInp.value = it.text;
        renderCanvas(); emitChange();
      });
    });
    const rotBtn = propEl.querySelector('#st2dRotBtn');
    if (rotBtn) rotBtn.addEventListener('click', () => { pushUndo(); it.rot = ((Number(it.rot) || 0) + Math.PI / 2) % (Math.PI * 2); renderCanvas(); emitChange(); });
    const dupBtn = propEl.querySelector('#st2dDupBtn');
    if (dupBtn) dupBtn.addEventListener('click', () => {
      pushUndo();
      const copy = JSON.parse(JSON.stringify(it));
      copy.id = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
      if (copy.x1 !== undefined) { copy.x1 = clampX(copy.x1 + 20); copy.y1 = clampY(copy.y1 + 20); }
      if (copy.x2 !== undefined) { copy.x2 = clampX(copy.x2 + 20); copy.y2 = clampY(copy.y2 + 20); }
      if (copy.x3 !== undefined) { copy.x3 = clampX(copy.x3 + 20); copy.y3 = clampY(copy.y3 + 20); }
      if (copy.cx !== undefined) { copy.cx = clampX(copy.cx + 20); copy.cy = clampY(copy.cy + 20); }
      if (copy.x !== undefined)  { copy.x = clampX(copy.x + 20); copy.y = clampY(copy.y + 20); }
      items.push(copy);
      selectedId = copy.id;
      renderCanvas(); renderInspector(); emitChange();
    });
    const delBtn = propEl.querySelector('#st2dDelBtn');
    if (delBtn) delBtn.addEventListener('click', () => {
      pushUndo();
      items = items.filter(x => x.id !== it.id);
      selectedId = null;
      renderCanvas(); renderInspector(); emitChange();
    });
  }

  function syncToolButtons() {
    document.querySelectorAll('[data-2d-tool]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset['2dTool'] === tool);
    });
    if (gridBtn) gridBtn.classList.toggle('is-active', snapGrid);
    if (axesBtn) axesBtn.classList.toggle('is-active', showAxes);
    if (traceBtn) traceBtn.classList.toggle('is-active', showTrace);
    if (themeBtn) themeBtn.textContent = previewDark ? 'Dark' : 'Light';
  }

  function loadFromSvg(id, rawSvg, changeCb) {
    init();
    slideId = id || 'diagram';
    onSvgChange = changeCb;
    traceSvgRaw = rawSvg || '';
    undoStack = [];
    redoStack = [];
    selectedId = null;
    tool = 'select';
    previewDark = document.documentElement.classList.contains('dark');

    // Restore Studio 2D shapes if SVG was created with Studio 2D
    const metaMatch = String(rawSvg || '').match(/<metadata[^>]*data-studio-2d="1"[^>]*>([\s\S]*?)<\/metadata>/i);
    if (metaMatch && metaMatch[1]) {
      try {
        const parsed = JSON.parse(b64Decode(metaMatch[1]));
        if (parsed && Array.isArray(parsed.items)) {
          items = parsed.items;
          showTrace = false;
        } else {
          items = [];
          showTrace = true;
        }
      } catch (e) {
        items = [];
        showTrace = true;
      }
    } else {
      items = [];
      showTrace = true;
    }

    syncToolButtons();
    renderCanvas();
    renderInspector();
  }

  function init() {
    if (initialized) return;
    canvasWrapEl = document.getElementById('studio2dCanvasWrap');
    propEl = document.getElementById('studio2dInspector');
    gridBtn = document.getElementById('studio2dGridBtn');
    axesBtn = document.getElementById('studio2dAxesBtn');
    traceBtn = document.getElementById('studio2dTraceBtn');
    themeBtn = document.getElementById('studio2dThemeBtn');
    undoBtn = document.getElementById('studio2dUndoBtn');
    redoBtn = document.getElementById('studio2dRedoBtn');
    clearBtn = document.getElementById('studio2dClearBtn');

    document.querySelectorAll('[data-2d-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        tool = btn.dataset['2dTool'];
        syncToolButtons();
        renderCanvas();
      });
    });

    if (gridBtn) gridBtn.addEventListener('click', () => { snapGrid = !snapGrid; syncToolButtons(); renderCanvas(); });
    if (axesBtn) axesBtn.addEventListener('click', () => { showAxes = !showAxes; syncToolButtons(); renderCanvas(); });
    if (traceBtn) traceBtn.addEventListener('click', () => { showTrace = !showTrace; syncToolButtons(); renderCanvas(); });
    if (themeBtn) themeBtn.addEventListener('click', () => { previewDark = !previewDark; syncToolButtons(); renderCanvas(); });
    if (undoBtn) undoBtn.addEventListener('click', () => {
      if (!undoStack.length) return;
      redoStack.push(JSON.stringify(items));
      items = JSON.parse(undoStack.pop());
      selectedId = null;
      renderCanvas(); renderInspector(); emitChange();
    });
    if (redoBtn) redoBtn.addEventListener('click', () => {
      if (!redoStack.length) return;
      undoStack.push(JSON.stringify(items));
      items = JSON.parse(redoStack.pop());
      selectedId = null;
      renderCanvas(); renderInspector(); emitChange();
    });
    if (clearBtn) clearBtn.addEventListener('click', () => {
      if (!items.length) return;
      pushUndo();
      items = [];
      selectedId = null;
      renderCanvas(); renderInspector();
    });

    initialized = true;
  }

  return {
    init,
    loadFromSvg,
    hasItems: () => items.length > 0,
    serializeSvg
  };
})();
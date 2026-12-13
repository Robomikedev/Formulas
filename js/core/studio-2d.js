window.Studio2D = (() => {
  const PAL = {
    stroke:  '#181818',
    accent:  '#D45432',
    sage:    '#2B7A57',
    ochre:   '#B87B14',
    muted:   '#5E5C56',
    grid:    '#D4CFC5',
    well:    '#EDEAE2',
    surface: '#FFFFFF'
  };

  const SOFT_FILLS = {
    stroke:  'rgba(24, 24, 24, 0.06)',
    accent:  'rgba(212, 84, 50, 0.12)',
    sage:    'rgba(43, 122, 87, 0.12)',
    ochre:   'rgba(184, 123, 20, 0.13)',
    muted:   'rgba(94, 92, 86, 0.10)',
    well:    '#EDEAE2',
    surface: '#FFFFFF'
  };

  const QUICK_SYMS = ['θ', 'φ', 'π', '°', '²', '³', '₁', '₂', '±', '√', 'Δ', '×'];
  const SWATCH_KEYS = [
    { k: 'stroke',  title: 'Ink' },
    { k: 'accent',  title: 'Terracotta' },
    { k: 'sage',    title: 'Sage' },
    { k: 'ochre',   title: 'Ochre' },
    { k: 'muted',   title: 'Muted' },
    { k: 'surface', title: 'Background' }
  ];

  const DRAG_THRESHOLD = 4;
  const GUIDE_SNAP = 4.5;

  let initialized = false;
  let slideId = 'diagram';
  let vbX = 0, vbY = 0, vbW = 560, vbH = 420;
  let items = [];
  let selectedIds = new Set();
  let hoveredId = null;
  let tool = 'select';
  let snapGrid = true;
  let showAxes = false;
  let previewDark = false;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let spaceHeld = false;
  let clipboard = [];
  let undoStack = [];
  let redoStack = [];
  let activeGuides = [];
  let polyDraft = null;
  let onSvgChange = null;
  let onSaveRequest = null;
  let dragState = null;
  let idSeq = 1;

  let viewportEl, canvasWrapEl, svgEl, defsEl, gridLayerEl, axesLayerEl, contentLayerEl, overlayLayerEl;
  let inspectorEl, layersEl, layersCountEl, coordEl, zoomBtn;
  let gridBtn, axesBtn, themeBtn, undoBtn, redoBtn;
  let inlineEditor = null;

  function nextId() {
    let cand;
    do { cand = `el-${idSeq++}`; } while (items.some(i => i.id === cand));
    return cand;
  }
  const r2 = (v) => Math.round((Number(v) || 0) * 100) / 100;
  const num = (v, fb = 0) => (Number.isFinite(Number(v)) ? r2(v) : fb);
  const snap = (v, bypass = false) => (snapGrid && !bypass ? Math.round(v / 5) * 5 : Math.round(v));
  const escXml = (s) => String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const getSelectedItems = () => items.filter(i => selectedIds.has(i.id));

  // ==================== COLOR & FILL NORMALIZATION ====================
  function hexNorm(raw) {
    if (!raw) return '';
    const s = String(raw).trim().toLowerCase();
    if (s === 'none' || s === 'transparent') return 'none';
    if (s === '#181818' || s === '#111' || s === '#111111' || s === '#1a1a1a' || s === '#222' || s === '#222222' || s === '#000' || s === '#000000' || s === 'black' || s === 'currentcolor' || s.includes('--svg-stroke') || s.includes('--text)')) return 'stroke';
    if (s === '#d45432' || s === '#e87452' || s === '#c84b2a' || s.includes('--svg-accent') || s.includes('--accent)')) return 'accent';
    if (s === '#2b7a57' || s === '#5ac18e' || s === '#2e7d5b' || s.includes('--svg-sage') || s.includes('--sage)')) return 'sage';
    if (s === '#b87b14' || s === '#e6b14a' || s === '#c4831a' || s.includes('--svg-ochre') || s.includes('--ochre)')) return 'ochre';
    if (s === '#5e5c56' || s === '#6b6860' || s === '#9a9a9a' || s === '#888' || s === '#777' || s.includes('--svg-muted') || s.includes('--text-muted')) return 'muted';
    if (s === '#edeae2' || s === '#f2efe8' || s === '#2a2a2a' || s === '#f5f2eb' || s.includes('--svg-well') || s.includes('--well')) return 'well';
    if (s === '#ffffff' || s === '#fff' || s === 'white' || s === '#1f1f1f' || s.includes('--svg-surface') || s.includes('--surface)')) return 'surface';
    if (s === '#d4cfc5' || s === '#d8d3c8' || s.includes('--svg-grid') || s.includes('--border-muted')) return 'grid';
    return raw.trim();
  }

  function classifyFill(rawFill) {
    if (!rawFill) return { fill: 'none', fillRaw: '' };
    const s = String(rawFill).trim();
    const low = s.toLowerCase();
    if (low === 'none' || low === 'transparent') return { fill: 'none', fillRaw: '' };
    if (low.startsWith('url(')) return { fill: low.includes('strong') ? 'hatch-strong' : 'hatch', fillRaw: '' };
    const tok = hexNorm(s);
    if (tok === 'well') return { fill: 'well', fillRaw: '' };
    if (tok === 'surface') return { fill: 'surface', fillRaw: '' };
    if (tok === 'stroke' || tok === 'accent' || tok === 'sage' || tok === 'ochre' || tok === 'muted') {
      return { fill: 'solid', fillRaw: tok };
    }
    if (low.startsWith('rgba(')) {
      if (low.includes('212, 84, 50') || low.includes('212,84,50') || low.includes('232, 116, 82')) return { fill: 'soft', fillRaw: 'accent' };
      if (low.includes('43, 122, 87') || low.includes('43,122,87') || low.includes('90, 193, 142')) return { fill: 'soft', fillRaw: 'sage' };
      if (low.includes('184, 123, 20') || low.includes('184,123,20') || low.includes('230, 177, 74')) return { fill: 'soft', fillRaw: 'ochre' };
      return { fill: 'custom', fillRaw: s };
    }
    return { fill: 'custom', fillRaw: s };
  }

  function resolveColor(tok) { return PAL[tok] || tok || PAL.stroke; }

  function resolveFillAttr(it, hid, hidS) {
    const f = it.fill || 'none';
    if (f === 'none') return 'none';
    if (f === 'hatch') return `url(#${hid})`;
    if (f === 'hatch-strong') return `url(#${hidS})`;
    if (f === 'well') return PAL.well;
    if (f === 'surface') return PAL.surface;
    if (f === 'solid') return resolveColor(it.fillRaw || it.color || 'accent');
    if (f === 'soft') {
      const k = (it.fillRaw && SOFT_FILLS[it.fillRaw]) ? it.fillRaw : (it.color || 'accent');
      return SOFT_FILLS[k] || SOFT_FILLS.accent;
    }
    if (f === 'custom' && it.fillRaw) return it.fillRaw;
    return 'none';
  }

  // ==================== SVG PARSER ====================
  function parseTransform(tf) {
    const out = { tx: 0, ty: 0, rot: 0 };
    if (!tf) return out;
    const tM = tf.match(/translate\(\s*([-\d.]+)(?:[\s,]+([-\d.]+))?\s*\)/i);
    if (tM) { out.tx = parseFloat(tM[1]) || 0; out.ty = parseFloat(tM[2]) || 0; }
    const rM = tf.match(/rotate\(\s*([-\d.]+)/i);
    if (rM) out.rot = parseFloat(rM[1]) || 0;
    return out;
  }

  function parsePoints(str) {
    const nums = (String(str || '').match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || []).map(Number);
    const pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push([r2(nums[i]), r2(nums[i + 1])]);
    return pts;
  }

  function extractTextWithScripts(el) {
    let out = '';
    for (const node of el.childNodes) {
      if (node.nodeType === 3) {
        out += node.nodeValue || '';
      } else if (node.nodeType === 1 && node.tagName.toLowerCase() === 'tspan') {
        const bs = (node.getAttribute('baseline-shift') || '').toLowerCase();
        const dy = parseFloat(node.getAttribute('dy') || '0');
        const txt = node.textContent || '';
        if (!txt) continue;
        if (bs === 'sub' || dy > 2) out += txt.length > 1 ? `_{${txt}}` : `_${txt}`;
        else if (bs === 'super' || dy < -2) out += txt.length > 1 ? `^{${txt}}` : `^${txt}`;
        else out += txt;
      }
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  function parseSvgDocument(rawSvg) {
    vbX = 0; vbY = 0; vbW = 560; vbH = 420;
    const parsed = [];
    if (!rawSvg || !String(rawSvg).includes('<svg') || typeof DOMParser === 'undefined') return parsed;

    const doc = new DOMParser().parseFromString(rawSvg, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) return parsed;

    const vbAttr = svg.getAttribute('viewBox');
    if (vbAttr) {
      const p = vbAttr.trim().split(/[\s,]+/).map(Number);
      if (p.length === 4 && p.every(Number.isFinite)) [vbX, vbY, vbW, vbH] = p;
    }

    function walk(parent, ox, oy, inheritedOpacity) {
      for (const node of parent.children) {
        const tag = node.tagName.toLowerCase();
        if (tag === 'defs' || tag === 'style' || tag === 'metadata' || tag === 'title' || tag === 'desc') continue;
        const tf = parseTransform(node.getAttribute('transform'));
        const curOx = ox + tf.tx;
        const curOy = oy + tf.ty;
        const nodeOp = node.getAttribute('opacity') !== null ? parseFloat(node.getAttribute('opacity')) : 1;
        const op = Math.max(0.05, Math.min(1, (Number.isFinite(nodeOp) ? nodeOp : 1) * inheritedOpacity));

        if (tag === 'g') { walk(node, curOx, curOy, op); continue; }

        const rawStroke = node.getAttribute('stroke');
        const rawFill = node.getAttribute('fill');
        const strokeTok = hexNorm(rawStroke);
        const sw = parseFloat(node.getAttribute('stroke-width') || '2');
        const dashed = !!(node.getAttribute('stroke-dasharray') && node.getAttribute('stroke-dasharray') !== 'none');
        const hasStart = !!node.getAttribute('marker-start');
        const hasEnd = !!node.getAttribute('marker-end');
        const arrow = (hasStart && hasEnd) ? 'both' : hasEnd ? 'end' : hasStart ? 'start' : 'none';

        if (tag === 'rect') {
          const x = num(node.getAttribute('x')) + curOx;
          const y = num(node.getAttribute('y')) + curOy;
          const w = num(node.getAttribute('width'));
          const h = num(node.getAttribute('height'));
          if (w <= 0 || h <= 0) continue;
          const fl = classifyFill(rawFill);
          parsed.push({
            id: nextId(), type: 'rect', x, y, w, h, rx: num(node.getAttribute('rx')),
            color: (strokeTok && strokeTok !== 'none') ? strokeTok : 'stroke',
            noStroke: strokeTok === 'none',
            fill: fl.fill, fillRaw: fl.fillRaw,
            strokeWidth: Number.isFinite(sw) ? r2(sw) : 2,
            dashed, rot: tf.rot || 0, opacity: op
          });
        } else if (tag === 'circle') {
          const cx = num(node.getAttribute('cx')) + curOx;
          const cy = num(node.getAttribute('cy')) + curOy;
          const r = num(node.getAttribute('r'));
          if (r <= 0) continue;
          const fl = classifyFill(rawFill);
          parsed.push({
            id: nextId(), type: 'circle', cx, cy, r,
            color: (strokeTok && strokeTok !== 'none') ? strokeTok : (fl.fill === 'solid' && fl.fillRaw ? fl.fillRaw : 'stroke'),
            noStroke: strokeTok === 'none' || !rawStroke,
            fill: fl.fill, fillRaw: fl.fillRaw,
            strokeWidth: Number.isFinite(sw) ? r2(sw) : 2.2,
            dashed, opacity: op
          });
        } else if (tag === 'ellipse') {
          const cx = num(node.getAttribute('cx')) + curOx;
          const cy = num(node.getAttribute('cy')) + curOy;
          const rx = num(node.getAttribute('rx'));
          const ry = num(node.getAttribute('ry'));
          if (rx <= 0 || ry <= 0) continue;
          const fl = classifyFill(rawFill);
          parsed.push({
            id: nextId(), type: 'ellipse', cx, cy, rx, ry,
            color: (strokeTok && strokeTok !== 'none') ? strokeTok : 'stroke',
            noStroke: strokeTok === 'none',
            fill: fl.fill, fillRaw: fl.fillRaw,
            strokeWidth: Number.isFinite(sw) ? r2(sw) : 2.2,
            dashed, rot: tf.rot || 0, opacity: op
          });
        } else if (tag === 'line') {
          parsed.push({
            id: nextId(), type: 'line',
            x1: num(node.getAttribute('x1')) + curOx, y1: num(node.getAttribute('y1')) + curOy,
            x2: num(node.getAttribute('x2')) + curOx, y2: num(node.getAttribute('y2')) + curOy,
            color: (strokeTok && strokeTok !== 'none') ? strokeTok : 'stroke',
            strokeWidth: Number.isFinite(sw) ? r2(sw) : 2.2,
            dashed, arrow, opacity: op
          });
        } else if (tag === 'polygon' || tag === 'polyline') {
          const pts = parsePoints(node.getAttribute('points')).map(([px, py]) => [r2(px + curOx), r2(py + curOy)]);
          if (pts.length < 2) continue;
          const fl = classifyFill(rawFill);
          parsed.push({
            id: nextId(), type: tag, pts,
            color: (strokeTok && strokeTok !== 'none') ? strokeTok : 'stroke',
            noStroke: strokeTok === 'none',
            fill: tag === 'polygon' ? fl.fill : 'none', fillRaw: fl.fillRaw,
            strokeWidth: Number.isFinite(sw) ? r2(sw) : 2.2,
            dashed, arrow: tag === 'polyline' ? arrow : 'none', opacity: op
          });
        } else if (tag === 'path') {
          const d = (node.getAttribute('d') || '').trim();
          if (!d) continue;
          const fl = classifyFill(rawFill);
          parsed.push({
            id: nextId(), type: 'path', d, tx: r2(curOx), ty: r2(curOy),
            color: (strokeTok && strokeTok !== 'none') ? strokeTok : (fl.fillRaw || 'stroke'),
            noStroke: strokeTok === 'none' || !rawStroke,
            fill: fl.fill, fillRaw: fl.fillRaw,
            strokeWidth: Number.isFinite(sw) ? r2(sw) : 2.2,
            dashed, arrow, rot: tf.rot || 0, opacity: op
          });
        } else if (tag === 'text') {
          const text = extractTextWithScripts(node);
          if (!text) continue;
          const cls = (node.getAttribute('class') || '').toLowerCase();
          const ff = (node.getAttribute('font-family') || '').toLowerCase();
          const fs = (node.getAttribute('font-style') || '').toLowerCase();
          let fontStyle = 'math';
          if (cls.includes('mono') || ff.includes('mono') || ff.includes('jetbrains')) fontStyle = 'mono';
          else if (cls.includes('upright') || fs === 'normal') fontStyle = 'upright';
          const fillTok = hexNorm(rawFill);
          parsed.push({
            id: nextId(), type: 'text',
            x: num(node.getAttribute('x')) + curOx,
            y: num(node.getAttribute('y')) + curOy,
            text,
            size: Math.max(9, Math.min(64, num(node.getAttribute('font-size'), 18))),
            anchor: node.getAttribute('text-anchor') || 'middle',
            fontStyle,
            color: (fillTok && fillTok !== 'none') ? fillTok : 'stroke',
            rot: tf.rot || 0,
            opacity: op
          });
        }
      }
    }

    walk(svg, 0, 0, 1);
    return parsed;
  }

  // ==================== SVG SERIALIZER ====================
  function formatLabelXml(raw, size) {
    const subSize = Math.max(8, Math.round(size * 0.64));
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

  function itemToSvgMarkup(it, hid, hidS, usedMarkers, interactive = false) {
    const col = resolveColor(it.color || 'stroke');
    const sw = num(it.strokeWidth, 2.2);
    const strokeAttr = it.noStroke ? 'stroke="none"' : `stroke="${col}" stroke-width="${sw}"`;
    const dash = it.dashed ? ' stroke-dasharray="6 5"' : '';
    const op = (it.opacity !== undefined && it.opacity < 0.99) ? ` opacity="${r2(it.opacity)}"` : '';
    const dataEl = interactive ? ` data-el="${it.id}"` : '';

    const markerTok = (it.color && PAL[it.color]) ? it.color : 'stroke';
    const mkId = `stArr-${slideId}-${markerTok}`;
    let mkAttrs = '';
    if (it.arrow && it.arrow !== 'none') {
      usedMarkers.add(markerTok);
      if (it.arrow === 'end' || it.arrow === 'both') mkAttrs += ` marker-end="url(#${mkId})"`;
      if (it.arrow === 'start' || it.arrow === 'both') mkAttrs += ` marker-start="url(#${mkId})"`;
    }

    if (it.type === 'rect') {
      const fill = resolveFillAttr(it, hid, hidS);
      const isHollow = fill === 'none';
      const pe = interactive ? (isHollow ? ' pointer-events="stroke"' : ' pointer-events="all"') : '';
      const rx = num(it.rx) > 0 ? ` rx="${num(it.rx)}"` : '';
      const rot = num(it.rot) ? ` transform="rotate(${num(it.rot)} ${r2(it.x + it.w / 2)} ${r2(it.y + it.h / 2)})"` : '';
      const main = `  <rect${dataEl} x="${r2(it.x)}" y="${r2(it.y)}" width="${Math.max(2, r2(it.w))}" height="${Math.max(2, r2(it.h))}"${rx} fill="${fill}" ${strokeAttr}${dash}${op}${rot}${pe}/>`;
      if (interactive && isHollow) {
        return main + `\n  <rect data-hit="${it.id}" x="${r2(it.x)}" y="${r2(it.y)}" width="${Math.max(2, r2(it.w))}" height="${Math.max(2, r2(it.h))}"${rx} fill="none" stroke="transparent" stroke-width="14"${rot} pointer-events="stroke"/>`;
      }
      return main;
    }
    if (it.type === 'circle') {
      const fill = resolveFillAttr(it, hid, hidS);
      const isHollow = fill === 'none';
      const pe = interactive ? (isHollow ? ' pointer-events="stroke"' : ' pointer-events="all"') : '';
      const main = `  <circle${dataEl} cx="${r2(it.cx)}" cy="${r2(it.cy)}" r="${Math.max(2, r2(it.r))}" fill="${fill}" ${strokeAttr}${dash}${op}${pe}/>`;
      if (interactive && isHollow) {
        return main + `\n  <circle data-hit="${it.id}" cx="${r2(it.cx)}" cy="${r2(it.cy)}" r="${Math.max(2, r2(it.r))}" fill="none" stroke="transparent" stroke-width="14" pointer-events="stroke"/>`;
      }
      return main;
    }
    if (it.type === 'ellipse') {
      const fill = resolveFillAttr(it, hid, hidS);
      const isHollow = fill === 'none';
      const pe = interactive ? (isHollow ? ' pointer-events="stroke"' : ' pointer-events="all"') : '';
      const rot = num(it.rot) ? ` transform="rotate(${num(it.rot)} ${r2(it.cx)} ${r2(it.cy)})"` : '';
      const main = `  <ellipse${dataEl} cx="${r2(it.cx)}" cy="${r2(it.cy)}" rx="${Math.max(2, r2(it.rx))}" ry="${Math.max(2, r2(it.ry))}" fill="${fill}" ${strokeAttr}${dash}${op}${rot}${pe}/>`;
      if (interactive && isHollow) {
        return main + `\n  <ellipse data-hit="${it.id}" cx="${r2(it.cx)}" cy="${r2(it.cy)}" rx="${Math.max(2, r2(it.rx))}" ry="${Math.max(2, r2(it.ry))}" fill="none" stroke="transparent" stroke-width="14"${rot} pointer-events="stroke"/>`;
      }
      return main;
    }
    if (it.type === 'line') {
      const lineSvg = `  <line${dataEl} x1="${r2(it.x1)}" y1="${r2(it.y1)}" x2="${r2(it.x2)}" y2="${r2(it.y2)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash}${mkAttrs}${op}/>`;
      if (interactive) {
        return lineSvg + `\n  <line data-hit="${it.id}" x1="${r2(it.x1)}" y1="${r2(it.y1)}" x2="${r2(it.x2)}" y2="${r2(it.y2)}" stroke="transparent" stroke-width="16" pointer-events="stroke"/>`;
      }
      return lineSvg;
    }
    if (it.type === 'polygon' || it.type === 'polyline') {
      const ptsStr = (it.pts || []).map(([px, py]) => `${r2(px)},${r2(py)}`).join(' ');
      const fill = it.type === 'polygon' ? resolveFillAttr(it, hid, hidS) : 'none';
      const isHollow = fill === 'none';
      const pe = interactive ? (isHollow ? ' pointer-events="stroke"' : ' pointer-events="all"') : '';
      const main = `  <${it.type}${dataEl} points="${ptsStr}" fill="${fill}" ${strokeAttr} stroke-linejoin="round" stroke-linecap="round"${dash}${mkAttrs}${op}${pe}/>`;
      if (interactive && isHollow) {
        return main + `\n  <${it.type} data-hit="${it.id}" points="${ptsStr}" fill="none" stroke="transparent" stroke-width="16" pointer-events="stroke"/>`;
      }
      return main;
    }
    if (it.type === 'path') {
      const fill = resolveFillAttr(it, hid, hidS);
      const isHollow = fill === 'none';
      const pe = interactive ? (isHollow ? ' pointer-events="stroke"' : ' pointer-events="all"') : '';
      const tfs = [];
      if (num(it.tx) || num(it.ty)) tfs.push(`translate(${r2(it.tx)} ${r2(it.ty)})`);
      if (num(it.rot)) tfs.push(`rotate(${num(it.rot)})`);
      const tfAttr = tfs.length ? ` transform="${tfs.join(' ')}"` : '';
      const main = `  <path${dataEl} d="${escXml(it.d)}" fill="${fill}" ${strokeAttr} stroke-linecap="round" stroke-linejoin="round"${dash}${mkAttrs}${op}${tfAttr}${pe}/>`;
      if (interactive && isHollow) {
        return main + `\n  <path data-hit="${it.id}" d="${escXml(it.d)}" fill="none" stroke="transparent" stroke-width="16"${tfAttr} pointer-events="stroke"/>`;
      }
      return main;
    }
    if (it.type === 'text') {
      const sz = num(it.size, 18);
      const cls = it.fontStyle === 'mono' ? 'svg-mono' : it.fontStyle === 'upright' ? 'svg-label-upright' : 'svg-label';
      const rot = num(it.rot) ? ` transform="rotate(${num(it.rot)} ${r2(it.x)} ${r2(it.y)})"` : '';
      const hiddenWhileEdit = (interactive && inlineEditor && inlineEditor.item.id === it.id) ? ' opacity="0.12"' : op;
      const peTxt = interactive ? ' pointer-events="bounding-box"' : '';
      return `  <text${dataEl} x="${r2(it.x)}" y="${r2(it.y)}" fill="${col}" font-size="${sz}" text-anchor="${it.anchor || 'middle'}" class="${cls}"${hiddenWhileEdit}${rot}${peTxt}>${formatLabelXml(it.text || '', sz)}</text>`;
    }
    return '';
  }

  function buildDefsAndBody(interactive = false) {
    const hid = `areaHatch-${slideId}`;
    const hidS = `areaHatchStrong-${slideId}`;
    const usedMarkers = new Set();
    const body = items.map(it => itemToSvgMarkup(it, hid, hidS, usedMarkers, interactive)).filter(Boolean).join('\n');

    const markerDefs = [...usedMarkers].map(tok => {
      const col = resolveColor(tok);
      return `    <marker id="stArr-${slideId}-${tok}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="${col}"/></marker>`;
    }).join('\n');

    const defs =
      `    <style>\n` +
      `      .svg-label { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: italic; font-weight: 600; }\n` +
      `      .svg-label-upright { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: normal; font-weight: 600; }\n` +
      `      .svg-mono { font-family: "JetBrains Mono", ui-monospace, monospace; font-weight: 700; }\n` +
      `    </style>\n` +
      `    <pattern id="${hid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\n` +
      `      <rect width="10" height="10" fill="rgba(212, 84, 50, 0.08)"/>\n` +
      `      <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(212, 84, 50, 0.22)" stroke-width="1.6"/>\n` +
      `    </pattern>\n` +
      `    <pattern id="${hidS}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\n` +
      `      <rect width="9" height="9" fill="rgba(212, 84, 50, 0.14)"/>\n` +
      `      <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(212, 84, 50, 0.32)" stroke-width="2"/>\n` +
      `    </pattern>` +
      (markerDefs ? `\n${markerDefs}` : '');

    return { defs, body };
  }

  function serializeSvg(interactive = false) {
    const { defs, body } = buildDefsAndBody(interactive);
    return `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" role="img" aria-label="${escXml(slideId)} diagram">\n` +
      `  <defs>\n${defs}\n  </defs>\n${body}\n</svg>\n`;
  }

  // ==================== HISTORY ====================
  function pushUndo() {
    undoStack.push(JSON.stringify(items));
    if (undoStack.length > 80) undoStack.shift();
    redoStack = [];
    syncToolbarState();
  }

  function undo() {
    closeInlineTextEdit(false);
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(items));
    items = JSON.parse(undoStack.pop());
    for (const id of [...selectedIds]) {
      if (!items.some(i => i.id === id)) selectedIds.delete(id);
    }
    renderAll();
    emitChange();
  }

  function redo() {
    closeInlineTextEdit(false);
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(items));
    items = JSON.parse(redoStack.pop());
    for (const id of [...selectedIds]) {
      if (!items.some(i => i.id === id)) selectedIds.delete(id);
    }
    renderAll();
    emitChange();
  }

  function emitChange() {
    if (typeof onSvgChange === 'function') onSvgChange(serializeSvg(false));
  }

  function commitPolyDraft() {
    if (!polyDraft || polyDraft.pts.length < 3) {
      polyDraft = null;
      drawOverlayBoxes();
      return false;
    }
    pushUndo();
    const it = {
      id: nextId(),
      type: 'polygon',
      pts: polyDraft.pts.map(([px, py]) => [r2(px), r2(py)]),
      color: 'stroke',
      noStroke: false,
      fill: 'hatch',
      fillRaw: '',
      strokeWidth: 2.2,
      dashed: false,
      opacity: 1
    };
    items.push(it);
    selectedIds = new Set([it.id]);
    polyDraft = null;
    tool = 'select';
    renderAll();
    emitChange();
    return true;
  }

  // ==================== ZOOM & PAN ====================
  function applyViewTransform() {
    if (canvasWrapEl) {
      canvasWrapEl.style.transform = `translate(${r2(panX)}px, ${r2(panY)}px) scale(${r2(zoom)})`;
    }
    if (zoomBtn) zoomBtn.textContent = `${Math.round(zoom * 100)}%`;
  }

  function setZoom(nextZoom) {
    zoom = Math.max(0.5, Math.min(3.0, r2(nextZoom)));
    if (zoom === 1 && Math.abs(panX) < 1 && Math.abs(panY) < 1) { panX = 0; panY = 0; }
    applyViewTransform();
  }

  function resetView() {
    zoom = 1; panX = 0; panY = 0;
    applyViewTransform();
  }

  // ==================== PERSISTENT SVG SHELL ====================
  function ensureSvgShell() {
    if (!canvasWrapEl) return false;
    if (svgEl && svgEl.isConnected) return true;

    canvasWrapEl.innerHTML =
      `<svg id="studio2dSvg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" class="w-full h-full block select-none touch-none">` +
      `<defs id="st2dDefs"></defs>` +
      `<g id="st2dGridLayer" pointer-events="none"></g>` +
      `<g id="st2dAxesLayer" pointer-events="none"></g>` +
      `<g id="st2dContent"></g>` +
      `<g id="st2dOverlay"></g>` +
      `</svg>`;

    svgEl = canvasWrapEl.querySelector('#studio2dSvg');
    defsEl = canvasWrapEl.querySelector('#st2dDefs');
    gridLayerEl = canvasWrapEl.querySelector('#st2dGridLayer');
    axesLayerEl = canvasWrapEl.querySelector('#st2dAxesLayer');
    contentLayerEl = canvasWrapEl.querySelector('#st2dContent');
    overlayLayerEl = canvasWrapEl.querySelector('#st2dOverlay');

    bindSvgEventsOnce(svgEl);
    return true;
  }

  function renderHelpers() {
    if (!ensureSvgShell()) return;
    canvasWrapEl.classList.toggle('is-dark', previewDark);
    canvasWrapEl.classList.toggle('is-light', !previewDark);
    canvasWrapEl.style.aspectRatio = `${vbW} / ${vbH}`;
    svgEl.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
    svgEl.style.cursor = spaceHeld ? 'grab' : (tool === 'select' ? 'default' : 'crosshair');
    applyViewTransform();

    if (gridLayerEl) {
      gridLayerEl.innerHTML = snapGrid
        ? `<defs><pattern id="st2dGridPat" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--svg-grid)" stroke-width="0.9"/></pattern></defs><rect x="${vbX}" y="${vbY}" width="${vbW}" height="${vbH}" fill="url(#st2dGridPat)" opacity="0.32"/>`
        : '';
    }
    if (axesLayerEl) {
      axesLayerEl.innerHTML = showAxes
        ? `<g opacity="0.52">` +
          `<line x1="${vbX + 14}" y1="${vbY + vbH / 2}" x2="${vbX + vbW - 14}" y2="${vbY + vbH / 2}" stroke="var(--svg-accent)" stroke-width="1.1" stroke-dasharray="4 4"/>` +
          `<line x1="${vbX + vbW / 2}" y1="${vbY + 14}" x2="${vbX + vbW / 2}" y2="${vbY + vbH - 14}" stroke="var(--svg-sage)" stroke-width="1.1" stroke-dasharray="4 4"/>` +
          `<text x="${vbX + vbW - 18}" y="${vbY + vbH / 2 - 6}" fill="var(--svg-accent)" font-size="11" font-family="JetBrains Mono, monospace" text-anchor="end">X</text>` +
          `<text x="${vbX + vbW / 2 + 7}" y="${vbY + 26}" fill="var(--svg-sage)" font-size="11" font-family="JetBrains Mono, monospace">Y</text>` +
          `</g>`
        : '';
    }
  }

  function renderContent() {
    if (!ensureSvgShell()) return;
    const raw = serializeSvg(true);
    const themed = window.DiagramLoader ? window.DiagramLoader.themeifySvg(raw, 'st2d') : raw;
    const defsM = themed.match(/<defs\b[^>]*>([\s\S]*?)<\/defs>/i);
    const afterDefs = themed.replace(/^[\s\S]*?<\/defs>/i, '').replace(/<\/svg>\s*$/i, '');
    if (defsEl) defsEl.innerHTML = defsM ? defsM[1] : '';
    if (contentLayerEl) contentLayerEl.innerHTML = afterDefs;
    drawOverlayBoxes();
  }

  // ==================== BBOX, HANDLES & SMART GUIDES ====================
  function computeItemBBoxFallback(it) {
    if (!it) return null;
    if (it.type === 'rect') return { x: it.x, y: it.y, w: it.w, h: it.h };
    if (it.type === 'circle') return { x: it.cx - it.r, y: it.cy - it.r, w: it.r * 2, h: it.r * 2 };
    if (it.type === 'ellipse') return { x: it.cx - it.rx, y: it.cy - it.ry, w: it.rx * 2, h: it.ry * 2 };
    if (it.type === 'line') {
      return {
        x: Math.min(it.x1, it.x2), y: Math.min(it.y1, it.y2),
        w: Math.max(2, Math.abs(it.x2 - it.x1)), h: Math.max(2, Math.abs(it.y2 - it.y1))
      };
    }
    if ((it.type === 'polygon' || it.type === 'polyline') && it.pts?.length) {
      const xs = it.pts.map(p => p[0]), ys = it.pts.map(p => p[1]);
      const minX = Math.min(...xs), minY = Math.min(...ys);
      return { x: minX, y: minY, w: Math.max(2, Math.max(...xs) - minX), h: Math.max(2, Math.max(...ys) - minY) };
    }
    if (it.type === 'text') {
      const sz = num(it.size, 18);
      const estW = Math.max(sz * 0.7, String(it.text || '').length * sz * 0.56);
      const x = it.anchor === 'start' ? it.x : it.anchor === 'end' ? it.x - estW : it.x - estW / 2;
      return { x, y: it.y - sz * 0.85, w: estW, h: sz * 1.1 };
    }
    return { x: num(it.tx), y: num(it.ty), w: 20, h: 20 };
  }

  function getElBox(elId) {
    const it = items.find(x => x.id === elId);
    if (!it) return null;
    if (contentLayerEl) {
      const node = contentLayerEl.querySelector(`[data-el="${elId}"]`);
      if (node && typeof node.getBBox === 'function') {
        try {
          const b = node.getBBox();
          const ox = it.type === 'path' ? (Number(it.tx) || 0) : 0;
          const oy = it.type === 'path' ? (Number(it.ty) || 0) : 0;
          if (b.width > 0 || b.height > 0) return { x: b.x + ox, y: b.y + oy, w: b.width, h: b.height };
        } catch (e) {}
      }
    }
    return computeItemBBoxFallback(it);
  }

  function getUnionBox(list) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const it of list) {
      const b = getElBox(it.id);
      if (!b) continue;
      if (b.x < minX) minX = b.x;
      if (b.y < minY) minY = b.y;
      if (b.x + b.w > maxX) maxX = b.x + b.w;
      if (b.y + b.h > maxY) maxY = b.y + b.h;
    }
    if (!Number.isFinite(minX)) return null;
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  function getHandles(it) {
    if (!it) return [];
    if (it.type === 'line') {
      return [
        { id: 'p1', x: it.x1, y: it.y1, cursor: 'grab' },
        { id: 'p2', x: it.x2, y: it.y2, cursor: 'grab' }
      ];
    }
    if (it.type === 'rect') {
      const mx = it.x + it.w / 2, my = it.y + it.h / 2;
      return [
        { id: 'nw', x: it.x, y: it.y, cursor: 'nwse-resize' },
        { id: 'n',  x: mx, y: it.y, cursor: 'ns-resize' },
        { id: 'ne', x: it.x + it.w, y: it.y, cursor: 'nesw-resize' },
        { id: 'e',  x: it.x + it.w, y: my, cursor: 'ew-resize' },
        { id: 'se', x: it.x + it.w, y: it.y + it.h, cursor: 'nwse-resize' },
        { id: 's',  x: mx, y: it.y + it.h, cursor: 'ns-resize' },
        { id: 'sw', x: it.x, y: it.y + it.h, cursor: 'nesw-resize' },
        { id: 'w',  x: it.x, y: my, cursor: 'ew-resize' },
        { id: 'rot', x: mx, y: it.y - 22, stemY: it.y, cursor: 'grab', isRot: true }
      ];
    }
    if (it.type === 'circle') {
      return [
        { id: 'n', x: it.cx, y: it.cy - it.r, cursor: 'ns-resize' },
        { id: 'e', x: it.cx + it.r, y: it.cy, cursor: 'ew-resize' },
        { id: 's', x: it.cx, y: it.cy + it.r, cursor: 'ns-resize' },
        { id: 'w', x: it.cx - it.r, y: it.cy, cursor: 'ew-resize' }
      ];
    }
    if (it.type === 'ellipse') {
      return [
        { id: 'n', x: it.cx, y: it.cy - it.ry, cursor: 'ns-resize' },
        { id: 'e', x: it.cx + it.rx, y: it.cy, cursor: 'ew-resize' },
        { id: 's', x: it.cx, y: it.cy + it.ry, cursor: 'ns-resize' },
        { id: 'w', x: it.cx - it.rx, y: it.cy, cursor: 'ew-resize' },
        { id: 'rot', x: it.cx, y: it.cy - it.ry - 22, stemY: it.cy - it.ry, cursor: 'grab', isRot: true }
      ];
    }
    if (it.type === 'polygon' || it.type === 'polyline') {
      return (it.pts || []).map(([px, py], idx) => ({ id: `pt-${idx}`, x: px, y: py, cursor: 'grab' }));
    }
    if (it.type === 'text') {
      const b = getElBox(it.id);
      if (b) return [{ id: 'rot', x: b.x + b.w / 2, y: b.y - 20, stemY: b.y, cursor: 'grab', isRot: true }];
    }
    return [];
  }

  function drawOverlayBoxes() {
    if (!overlayLayerEl) return;
    let markup = '';

    // Smart alignment guides while moving
    for (const g of activeGuides) {
      if (g.axis === 'x') {
        markup += `<line x1="${r2(g.pos)}" y1="${vbY}" x2="${r2(g.pos)}" y2="${vbY + vbH}" stroke="var(--svg-accent)" stroke-width="1" stroke-dasharray="4 3" opacity="0.85" pointer-events="none"/>`;
      } else {
        markup += `<line x1="${vbX}" y1="${r2(g.pos)}" x2="${vbX + vbW}" y2="${r2(g.pos)}" stroke="var(--svg-accent)" stroke-width="1" stroke-dasharray="4 3" opacity="0.85" pointer-events="none"/>`;
      }
    }

    // Hover outline
    if (hoveredId && !selectedIds.has(hoveredId) && tool === 'select' && !dragState) {
      const hb = getElBox(hoveredId);
      if (hb) {
        markup += `<rect x="${r2(hb.x - 3)}" y="${r2(hb.y - 3)}" width="${r2(Math.max(10, hb.w + 6))}" height="${r2(Math.max(10, hb.h + 6))}" rx="3" fill="none" stroke="var(--svg-accent)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" pointer-events="none"/>`;
      }
    }

    // Selected outlines & handles
    const selList = getSelectedItems();
    if (selList.length === 1) {
      const sel = selList[0];
      if (!inlineEditor || inlineEditor.item.id !== sel.id) {
        const sb = getElBox(sel.id);
        if (sb) {
          markup += `<rect x="${r2(sb.x - 4)}" y="${r2(sb.y - 4)}" width="${r2(Math.max(12, sb.w + 8))}" height="${r2(Math.max(12, sb.h + 8))}" rx="3" fill="none" stroke="var(--svg-accent)" stroke-width="1.6" pointer-events="none"/>`;
        }
        if ((sel.type === 'polygon' || sel.type === 'polyline') && sel.pts && sel.pts.length >= 2) {
          const edgeCount = sel.type === 'polygon' ? sel.pts.length : sel.pts.length - 1;
          for (let ei = 0; ei < edgeCount; ei++) {
            const pA = sel.pts[ei];
            const pB = sel.pts[(ei + 1) % sel.pts.length];
            const mx = (pA[0] + pB[0]) / 2;
            const my = (pA[1] + pB[1]) / 2;
            markup +=
              `<circle data-add-pt="${ei + 1}" cx="${r2(mx)}" cy="${r2(my)}" r="8" fill="transparent" style="cursor:copy"/>` +
              `<circle data-add-pt="${ei + 1}" cx="${r2(mx)}" cy="${r2(my)}" r="3.5" fill="var(--svg-surface)" stroke="var(--svg-sage)" stroke-width="1.6" style="cursor:copy"/>`;
          }
        }
        for (const hd of getHandles(sel)) {
          if (hd.isRot) {
            markup +=
              `<line x1="${r2(hd.x)}" y1="${r2(hd.stemY - 4)}" x2="${r2(hd.x)}" y2="${r2(hd.y + 5)}" stroke="var(--svg-accent)" stroke-width="1.4" pointer-events="none"/>` +
              `<circle data-handle="rot" cx="${r2(hd.x)}" cy="${r2(hd.y)}" r="10" fill="transparent" style="cursor:${hd.cursor}"/>` +
              `<circle data-handle="rot" cx="${r2(hd.x)}" cy="${r2(hd.y)}" r="5" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2" style="cursor:${hd.cursor}"/>`;
          } else {
            markup +=
              `<rect data-handle="${hd.id}" x="${r2(hd.x - 9)}" y="${r2(hd.y - 9)}" width="18" height="18" fill="transparent" style="cursor:${hd.cursor}"/>` +
              `<rect data-handle="${hd.id}" x="${r2(hd.x - 4.5)}" y="${r2(hd.y - 4.5)}" width="9" height="9" rx="2" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2" style="cursor:${hd.cursor}"/>`;
          }
        }
      }
    } else if (selList.length > 1) {
      for (const it of selList) {
        const b = getElBox(it.id);
        if (b) {
          markup += `<rect x="${r2(b.x - 2)}" y="${r2(b.y - 2)}" width="${r2(Math.max(8, b.w + 4))}" height="${r2(Math.max(8, b.h + 4))}" rx="2" fill="none" stroke="var(--svg-accent)" stroke-width="1.1" opacity="0.65" pointer-events="none"/>`;
        }
      }
      const ub = getUnionBox(selList);
      if (ub) {
        markup += `<rect x="${r2(ub.x - 5)}" y="${r2(ub.y - 5)}" width="${r2(ub.w + 10)}" height="${r2(ub.h + 10)}" rx="3" fill="none" stroke="var(--svg-accent)" stroke-width="1.6" stroke-dasharray="5 3" pointer-events="none"/>`;
      }
    }

    // Live multi-vertex polygon draft preview
    if (polyDraft && polyDraft.pts.length) {
      const pts = polyDraft.pts;
      const cur = polyDraft.cursor || pts[pts.length - 1];
      const closedHint = pts.length >= 3 && Math.hypot(cur[0] - pts[0][0], cur[1] - pts[0][1]) <= 12;
      const previewPts = [...pts, closedHint ? pts[0] : cur].map(([px, py]) => `${r2(px)},${r2(py)}`).join(' ');
      if (pts.length >= 2) {
        const solidPts = pts.map(([px, py]) => `${r2(px)},${r2(py)}`).join(' ');
        markup += `<polyline points="${solidPts}" fill="none" stroke="var(--svg-accent)" stroke-width="2" pointer-events="none"/>`;
      }
      const last = pts[pts.length - 1];
      markup += `<line x1="${r2(last[0])}" y1="${r2(last[1])}" x2="${r2(closedHint ? pts[0][0] : cur[0])}" y2="${r2(closedHint ? pts[0][1] : cur[1])}" stroke="var(--svg-accent)" stroke-width="1.6" stroke-dasharray="5 4" pointer-events="none"/>`;
      if (pts.length >= 3) {
        markup += `<polygon points="${previewPts}" fill="rgba(212, 84, 50, 0.08)" stroke="none" pointer-events="none"/>`;
      }
      pts.forEach(([px, py], idx) => {
        const isFirstClose = idx === 0 && closedHint;
        markup += `<circle cx="${r2(px)}" cy="${r2(py)}" r="${isFirstClose ? 7 : 4}" fill="${isFirstClose ? 'var(--svg-sage)' : 'var(--svg-surface)'}" stroke="${isFirstClose ? 'var(--svg-sage)' : 'var(--svg-accent)'}" stroke-width="2" pointer-events="none"/>`;
      });
    }

    // Marquee rubber-band box
    if (dragState && dragState.mode === 'marquee') {
      const mx = Math.min(dragState.sx, dragState.cx);
      const my = Math.min(dragState.sy, dragState.cy);
      const mw = Math.abs(dragState.cx - dragState.sx);
      const mh = Math.abs(dragState.cy - dragState.sy);
      markup += `<rect x="${r2(mx)}" y="${r2(my)}" width="${r2(mw)}" height="${r2(mh)}" fill="rgba(212, 84, 50, 0.09)" stroke="var(--svg-accent)" stroke-width="1.3" stroke-dasharray="4 3" pointer-events="none"/>`;
    }

    overlayLayerEl.innerHTML = markup;
  }

  // ==================== COORDINATES & HIT-TESTING ====================
  function svgCoords(e, bypassSnap = false) {
    if (!svgEl) return [0, 0];
    const ctm = typeof svgEl.getScreenCTM === 'function' ? svgEl.getScreenCTM() : null;
    let rx, ry;
    if (ctm && typeof svgEl.createSVGPoint === 'function') {
      const pt = svgEl.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const loc = pt.matrixTransform(ctm.inverse());
      rx = loc.x; ry = loc.y;
    } else {
      const r = svgEl.getBoundingClientRect();
      rx = ((e.clientX - r.left) / Math.max(1, r.width)) * vbW + vbX;
      ry = ((e.clientY - r.top) / Math.max(1, r.height)) * vbH + vbY;
    }
    return [
      Math.max(vbX - 40, Math.min(vbX + vbW + 40, snap(rx, bypassSnap))),
      Math.max(vbY - 40, Math.min(vbY + vbH + 40, snap(ry, bypassSnap)))
    ];
  }

  function pickElementAt(e) {
    if (typeof document === 'undefined' || !contentLayerEl) return null;

    const [sx, sy] = svgCoords(e, true);
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (it.type !== 'text') continue;
      const b = getElBox(it.id);
      if (b && sx >= b.x - 5 && sx <= b.x + b.w + 5 && sy >= b.y - 5 && sy <= b.y + b.h + 5) return it;
    }

    const hitIds = [];
    const seen = new Set();
    if (typeof document.elementsFromPoint === 'function') {
      for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
        if (!contentLayerEl.contains(el)) continue;
        const h = el.closest ? el.closest('[data-hit],[data-el]') : null;
        if (!h) continue;
        const id = h.getAttribute('data-hit') || h.getAttribute('data-el');
        if (id && !seen.has(id)) { seen.add(id); hitIds.push(id); }
      }
    }
    if (!hitIds.length && e.target && e.target.closest) {
      const h = e.target.closest('[data-hit],[data-el]');
      const id = h ? (h.getAttribute('data-hit') || h.getAttribute('data-el')) : null;
      if (id) hitIds.push(id);
    }
    if (!hitIds.length) return null;

    const candidates = hitIds.map(id => items.find(i => i.id === id)).filter(Boolean);
    if (!candidates.length) return null;
    if (candidates.length === 1) return candidates[0];

    let best = candidates[0], bestArea = Infinity;
    for (const c of candidates) {
      const b = getElBox(c.id);
      const area = b ? Math.max(1, b.w * b.h) : Infinity;
      if (area < bestArea) { bestArea = area; best = c; }
    }
    return best;
  }

  // ==================== ON-CANVAS INLINE TEXT EDITOR ====================
  function onDocPointerDownDuringEdit(e) {
    if (!inlineEditor) return;
    if (inlineEditor.wrap.contains(e.target)) return;
    closeInlineTextEdit(true);
  }

  function closeInlineTextEdit(save) {
    if (!inlineEditor) return;
    const cur = inlineEditor;
    inlineEditor = null;
    document.removeEventListener('pointerdown', onDocPointerDownDuringEdit, true);
    const nextText = cur.inp.value.trim();
    cur.wrap.remove();

    if (save) {
      if (!nextText) {
        pushUndo();
        items = items.filter(i => i.id !== cur.item.id);
        selectedIds.delete(cur.item.id);
        renderAll();
        emitChange();
        return;
      }
      if (nextText !== cur.origText) {
        pushUndo();
        cur.item.text = nextText;
        renderAll();
        emitChange();
        return;
      }
    }
    renderContent();
    renderInspector();
    renderLayers();
  }

  function openInlineTextEdit(it) {
    const host = viewportEl || canvasWrapEl;
    if (!it || it.type !== 'text' || !host || !contentLayerEl) return;
    closeInlineTextEdit(true);

    const hr = host.getBoundingClientRect();
    const node = contentLayerEl.querySelector(`[data-el="${it.id}"]`);
    let cx = hr.width * 0.5, cy = hr.height * 0.5, bw = 176;

    if (node) {
      const nr = node.getBoundingClientRect();
      if (nr.width > 0 || nr.height > 0) {
        cx = (nr.left - hr.left) + nr.width * 0.5;
        cy = (nr.top - hr.top) + nr.height * 0.5;
        bw = Math.max(176, Math.min(360, nr.width + 52));
      }
    } else if (svgEl) {
      const sr = svgEl.getBoundingClientRect();
      cx = (sr.left - hr.left) + ((it.x - vbX) / vbW) * sr.width;
      cy = (sr.top - hr.top) + ((it.y - vbY) / vbH) * sr.height;
    }

    const wrap = document.createElement('div');
    wrap.className = 'studio2d-inline-wrap';
    wrap.style.left = `${Math.max(8, Math.min(hr.width - bw - 8, cx - bw / 2))}px`;
    wrap.style.top = `${Math.max(8, Math.min(hr.height - 76, cy - 18))}px`;
    wrap.style.width = `${Math.round(bw)}px`;

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.value = it.text || '';
    inp.className = 'studio2d-inline-input';

    const symBar = document.createElement('div');
    symBar.className = 'studio2d-inline-syms';
    symBar.innerHTML = QUICK_SYMS.map(s => `<button type="button" data-isym="${s}" tabindex="-1">${s}</button>`).join('');

    wrap.appendChild(inp);
    wrap.appendChild(symBar);
    wrap.addEventListener('pointerdown', (e) => e.stopPropagation());
    wrap.addEventListener('mousedown', (e) => e.stopPropagation());
    wrap.addEventListener('click', (e) => e.stopPropagation());

    symBar.querySelectorAll('[data-isym]').forEach(btn => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const s = inp.selectionStart ?? inp.value.length;
        const en = inp.selectionEnd ?? inp.value.length;
        const sym = btn.dataset.isym;
        inp.value = inp.value.slice(0, s) + sym + inp.value.slice(en);
        inp.focus();
        inp.setSelectionRange(s + sym.length, s + sym.length);
      });
    });

    inp.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); closeInlineTextEdit(true); }
      else if (e.key === 'Escape') { e.preventDefault(); closeInlineTextEdit(false); }
    });

    inlineEditor = { wrap, inp, item: it, origText: it.text || '' };
    host.appendChild(wrap);
    renderContent();

    setTimeout(() => {
      if (!inlineEditor || inlineEditor.inp !== inp) return;
      document.addEventListener('pointerdown', onDocPointerDownDuringEdit, true);
      inp.focus();
      inp.select();
    }, 0);
  }

  // ==================== MOVE / TRANSFORM / ALIGN HELPERS ====================
  function moveItemFromOrigin(it, orig, dx, dy) {
    if (it.type === 'rect' || it.type === 'text') {
      it.x = r2(orig.x + dx); it.y = r2(orig.y + dy);
    } else if (it.type === 'circle' || it.type === 'ellipse') {
      it.cx = r2(orig.cx + dx); it.cy = r2(orig.cy + dy);
    } else if (it.type === 'line') {
      it.x1 = r2(orig.x1 + dx); it.y1 = r2(orig.y1 + dy);
      it.x2 = r2(orig.x2 + dx); it.y2 = r2(orig.y2 + dy);
    } else if (it.type === 'polygon' || it.type === 'polyline') {
      it.pts = orig.pts.map(([px, py]) => [r2(px + dx), r2(py + dy)]);
    } else if (it.type === 'path') {
      it.tx = r2((orig.tx || 0) + dx); it.ty = r2((orig.ty || 0) + dy);
    }
  }

  function applySmartGuides(origUnion, dx, dy) {
    activeGuides = [];
    if (!origUnion) return [dx, dy];
    const movingIds = selectedIds;
    const xTargets = [vbX + vbW / 2];
    const yTargets = [vbY + vbH / 2];
    for (const other of items) {
      if (movingIds.has(other.id)) continue;
      const b = getElBox(other.id);
      if (!b) continue;
      xTargets.push(b.x, b.x + b.w / 2, b.x + b.w);
      yTargets.push(b.y, b.y + b.h / 2, b.y + b.h);
    }

    const candX = [origUnion.x + dx, origUnion.x + origUnion.w / 2 + dx, origUnion.x + origUnion.w + dx];
    let bestDx = null, bestGx = null, minDistX = GUIDE_SNAP;
    for (const cx of candX) {
      for (const tx of xTargets) {
        const d = Math.abs(tx - cx);
        if (d < minDistX) { minDistX = d; bestDx = tx - cx; bestGx = tx; }
      }
    }
    if (bestDx !== null) { dx = r2(dx + bestDx); activeGuides.push({ axis: 'x', pos: bestGx }); }

    const candY = [origUnion.y + dy, origUnion.y + origUnion.h / 2 + dy, origUnion.y + origUnion.h + dy];
    let bestDy = null, bestGy = null, minDistY = GUIDE_SNAP;
    for (const cy of candY) {
      for (const ty of yTargets) {
        const d = Math.abs(ty - cy);
        if (d < minDistY) { minDistY = d; bestDy = ty - cy; bestGy = ty; }
      }
    }
    if (bestDy !== null) { dy = r2(dy + bestDy); activeGuides.push({ axis: 'y', pos: bestGy }); }

    return [dx, dy];
  }

  function alignSelected(mode) {
    const sel = getSelectedItems();
    if (!sel.length) return;
    const ref = sel.length > 1 ? getUnionBox(sel) : { x: vbX, y: vbY, w: vbW, h: vbH };
    if (!ref) return;
    pushUndo();
    for (const it of sel) {
      const b = getElBox(it.id);
      if (!b) continue;
      let dx = 0, dy = 0;
      if (mode === 'left')    dx = ref.x - b.x;
      if (mode === 'centerH') dx = (ref.x + ref.w / 2) - (b.x + b.w / 2);
      if (mode === 'right')   dx = (ref.x + ref.w) - (b.x + b.w);
      if (mode === 'top')     dy = ref.y - b.y;
      if (mode === 'centerV') dy = (ref.y + ref.h / 2) - (b.y + b.h / 2);
      if (mode === 'bottom')  dy = (ref.y + ref.h) - (b.y + b.h);
      if (dx || dy) moveItemFromOrigin(it, JSON.parse(JSON.stringify(it)), dx, dy);
    }
    renderAll();
    emitChange();
  }

  function nudgeSelected(dx, dy) {
    const sel = getSelectedItems();
    if (!sel.length) return;
    pushUndo();
    for (const it of sel) moveItemFromOrigin(it, JSON.parse(JSON.stringify(it)), dx, dy);
    renderAll();
    emitChange();
  }

  function duplicateSelected(offset = 15) {
    const sel = getSelectedItems();
    if (!sel.length) return;
    pushUndo();
    const newIds = new Set();
    for (const it of sel) {
      const copy = JSON.parse(JSON.stringify(it));
      copy.id = nextId();
      moveItemFromOrigin(copy, JSON.parse(JSON.stringify(copy)), offset, offset);
      items.push(copy);
      newIds.add(copy.id);
    }
    selectedIds = newIds;
    renderAll();
    emitChange();
  }

  function copySelected() {
    const sel = getSelectedItems();
    if (!sel.length) return;
    clipboard = sel.map(i => JSON.parse(JSON.stringify(i)));
  }

  function pasteClipboard() {
    if (!clipboard.length) return;
    pushUndo();
    const newIds = new Set();
    for (const src of clipboard) {
      const copy = JSON.parse(JSON.stringify(src));
      copy.id = nextId();
      moveItemFromOrigin(copy, JSON.parse(JSON.stringify(copy)), 15, 15);
      items.push(copy);
      newIds.add(copy.id);
    }
    clipboard = items.filter(i => newIds.has(i.id)).map(i => JSON.parse(JSON.stringify(i)));
    selectedIds = newIds;
    renderAll();
    emitChange();
  }

  function deleteSelected() {
    if (!selectedIds.size) return;
    closeInlineTextEdit(false);
    pushUndo();
    items = items.filter(i => !selectedIds.has(i.id));
    selectedIds.clear();
    renderAll();
    emitChange();
  }

  function reorderSelected(dir) {
    if (!selectedIds.size) return;
    pushUndo();
    if (dir === 'front') {
      const keep = items.filter(i => !selectedIds.has(i.id));
      const move = items.filter(i => selectedIds.has(i.id));
      items = [...keep, ...move];
    } else if (dir === 'back') {
      const keep = items.filter(i => !selectedIds.has(i.id));
      const move = items.filter(i => selectedIds.has(i.id));
      items = [...move, ...keep];
    } else if (dir === 1) {
      for (let i = items.length - 2; i >= 0; i--) {
        if (selectedIds.has(items[i].id) && !selectedIds.has(items[i + 1].id)) {
          [items[i], items[i + 1]] = [items[i + 1], items[i]];
        }
      }
    } else if (dir === -1) {
      for (let i = 1; i < items.length; i++) {
        if (selectedIds.has(items[i].id) && !selectedIds.has(items[i - 1].id)) {
          [items[i], items[i - 1]] = [items[i - 1], items[i]];
        }
      }
    }
    renderAll();
    emitChange();
  }

  // ==================== POINTER EVENTS (FIGMA / ILLUSTRATOR MODIFIERS) ====================
  function bindSvgEventsOnce(svg) {
    if (!svg) return;

    svg.addEventListener('dblclick', (e) => {
      if (tool === 'poly' && polyDraft) {
        e.preventDefault();
        e.stopPropagation();
        if (polyDraft.pts.length >= 4) {
          const a = polyDraft.pts[polyDraft.pts.length - 1];
          const b = polyDraft.pts[polyDraft.pts.length - 2];
          if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 4) polyDraft.pts.pop();
        }
        commitPolyDraft();
        return;
      }
      if (tool !== 'select') return;
      const it = pickElementAt(e);
      if (it && it.type === 'text') {
        e.preventDefault();
        e.stopPropagation();
        selectedIds = new Set([it.id]);
        renderInspector();
        renderLayers();
        openInlineTextEdit(it);
      }
    });

    svg.addEventListener('pointerdown', (e) => {
      if (inlineEditor) closeInlineTextEdit(true);

      // Middle-click or Space+Drag -> Pan Canvas
      if (e.button === 1 || (e.button === 0 && spaceHeld)) {
        e.preventDefault();
        dragState = { mode: 'pan', startClientX: e.clientX, startClientY: e.clientY, origPanX: panX, origPanY: panY };
        svg.setPointerCapture?.(e.pointerId);
        svg.style.cursor = 'grabbing';
        return;
      }
      if (e.button !== 0) return;

      const bypass = e.ctrlKey || e.metaKey;
      const [x, y] = svgCoords(e, bypass);

      // 0. Midpoint "+" Handle: insert new vertex on polygon/polyline edge
      const addPtEl = e.target.closest ? e.target.closest('[data-add-pt]') : null;
      if (addPtEl && selectedIds.size === 1) {
        const it = getSelectedItems()[0];
        if (it && Array.isArray(it.pts)) {
          e.preventDefault();
          const insertIdx = Number(addPtEl.getAttribute('data-add-pt'));
          pushUndo();
          it.pts.splice(insertIdx, 0, [x, y]);
          dragState = {
            mode: 'handle',
            item: it,
            handle: `pt-${insertIdx}`,
            startClientX: e.clientX,
            startClientY: e.clientY,
            moved: true,
            pushedUndo: true,
            orig: JSON.parse(JSON.stringify(it)),
            origCenter: [x, y]
          };
          svg.setPointerCapture?.(e.pointerId);
          renderContent();
          emitChange();
          return;
        }
      }

      // 1. Resize / Rotate / Vertex Handles (Single Selection)
      const handleEl = e.target.closest ? e.target.closest('[data-handle]') : null;
      if (handleEl && selectedIds.size === 1) {
        const it = getSelectedItems()[0];
        if (!it) return;
        e.preventDefault();
        const hName = handleEl.getAttribute('data-handle');
        // Alt+Click on polygon/polyline vertex deletes that vertex
        if (e.altKey && hName && hName.startsWith('pt-') && Array.isArray(it.pts)) {
          const minPts = it.type === 'polygon' ? 3 : 2;
          if (it.pts.length > minPts) {
            pushUndo();
            it.pts.splice(Number(hName.slice(3)), 1);
            renderAll();
            emitChange();
            return;
          }
        }
        const b = getElBox(it.id);
        dragState = {
          mode: 'handle',
          item: it,
          handle: handleEl.getAttribute('data-handle'),
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: false,
          pushedUndo: false,
          orig: JSON.parse(JSON.stringify(it)),
          origCenter: b ? [b.x + b.w / 2, b.y + b.h / 2] : [x, y]
        };
        svg.setPointerCapture?.(e.pointerId);
        return;
      }

      // 2. Select / Multi-Select / Move / Marquee
      if (tool === 'select') {
        const it = pickElementAt(e);
        if (!it) {
          e.preventDefault();
          const prevSelected = new Set(selectedIds);
          if (!e.shiftKey) selectedIds.clear();
          const [rx, ry] = svgCoords(e, true);
          dragState = {
            mode: 'marquee',
            sx: rx, sy: ry, cx: rx, cy: ry,
            additive: e.shiftKey,
            prevSelected
          };
          svg.setPointerCapture?.(e.pointerId);
          drawOverlayBoxes();
          renderInspector();
          renderLayers();
          return;
        }

        e.preventDefault();
        const wasSingleSelected = selectedIds.size === 1 && selectedIds.has(it.id);
        if (e.shiftKey) {
          if (selectedIds.has(it.id)) {
            selectedIds.delete(it.id);
            drawOverlayBoxes();
            renderInspector();
            renderLayers();
            return;
          }
          selectedIds.add(it.id);
        } else if (!selectedIds.has(it.id)) {
          selectedIds = new Set([it.id]);
        }

        const movingList = getSelectedItems();
        dragState = {
          mode: 'move',
          primaryItem: it,
          sx: x, sy: y,
          rawSx: svgCoords(e, true)[0],
          rawSy: svgCoords(e, true)[1],
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: false,
          cloned: false,
          pushedUndo: false,
          wasSingleSelected,
          origMap: new Map(movingList.map(m => [m.id, JSON.parse(JSON.stringify(m))])),
          origUnion: getUnionBox(movingList)
        };
        svg.setPointerCapture?.(e.pointerId);
        drawOverlayBoxes();
        renderInspector();
        renderLayers();
        return;
      }

      // 2.5 Interactive Multi-Vertex Polygon Tool (click points; click start / dblclick / Enter to close)
      if (tool === 'poly') {
        e.preventDefault();
        let px = x, py = y;
        if (polyDraft && polyDraft.pts.length && e.shiftKey) {
          const prev = polyDraft.pts[polyDraft.pts.length - 1];
          const dx = px - prev[0], dy = py - prev[1];
          const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 12)) * (Math.PI / 12);
          const len = Math.hypot(dx, dy);
          px = r2(prev[0] + Math.cos(ang) * len);
          py = r2(prev[1] + Math.sin(ang) * len);
        }
        if (!polyDraft) {
          polyDraft = { pts: [[px, py]], cursor: [px, py] };
        } else {
          const first = polyDraft.pts[0];
          const last = polyDraft.pts[polyDraft.pts.length - 1];
          if (polyDraft.pts.length >= 3 && Math.hypot(px - first[0], py - first[1]) <= 12) {
            commitPolyDraft();
            return;
          }
          if (Math.hypot(px - last[0], py - last[1]) >= 2) {
            polyDraft.pts.push([px, py]);
          }
          polyDraft.cursor = [px, py];
        }
        drawOverlayBoxes();
        return;
      }

      // 3. Draw New Primitive
      e.preventDefault();
      pushUndo();
      const id = nextId();
      let item = null;
      if (tool === 'line' || tool === 'arrow' || tool === 'dim') {
        item = {
          id, type: 'line', x1: x, y1: y, x2: x, y2: y,
          color: tool === 'line' ? 'stroke' : 'accent',
          strokeWidth: 2.2, dashed: false,
          arrow: tool === 'arrow' ? 'end' : tool === 'dim' ? 'both' : 'none', opacity: 1
        };
      } else if (tool === 'rect') {
        item = {
          id, type: 'rect', x, y, w: 10, h: 10, rx: 6,
          color: 'stroke', noStroke: false, fill: 'soft', fillRaw: 'accent',
          strokeWidth: 2.2, dashed: false, rot: 0, opacity: 1
        };
      } else if (tool === 'circle') {
        item = {
          id, type: 'circle', cx: x, cy: y, r: 8,
          color: 'stroke', noStroke: false, fill: 'hatch', fillRaw: '',
          strokeWidth: 2.2, dashed: false, opacity: 1
        };
      } else if (tool === 'tri') {
        item = {
          id, type: 'polygon', pts: [[x, y], [x, y], [x, y]],
          color: 'stroke', noStroke: false, fill: 'hatch', fillRaw: '',
          strokeWidth: 2.2, dashed: false, opacity: 1
        };
      } else if (tool === 'rangle') {
        const s = 18;
        item = {
          id, type: 'polyline', pts: [[x + s, y], [x + s, y - s], [x, y - s]],
          color: 'stroke', noStroke: false, fill: 'none', fillRaw: '',
          strokeWidth: 1.8, dashed: false, arrow: 'none', opacity: 1
        };
      } else if (tool === 'text') {
        item = {
          id, type: 'text', x, y, text: 'x', size: 22,
          anchor: 'middle', fontStyle: 'math', color: 'accent', rot: 0, opacity: 1
        };
      }

      if (!item) return;
      items.push(item);
      selectedIds = new Set([id]);
      if (tool === 'rangle' || tool === 'text') {
        const isTxt = tool === 'text';
        tool = 'select';
        renderAll();
        emitChange();
        if (isTxt) openInlineTextEdit(item);
        return;
      }
      dragState = { mode: 'create', item, sx: x, sy: y, startClientX: e.clientX, startClientY: e.clientY };
      svg.setPointerCapture?.(e.pointerId);
      renderContent();
    });

    svg.addEventListener('pointermove', (e) => {
      const bypass = e.ctrlKey || e.metaKey;
      const [x, y] = svgCoords(e, bypass);
      const [rawX, rawY] = svgCoords(e, true);
      if (coordEl) coordEl.textContent = `${Math.round(rawX)}, ${Math.round(rawY)}`;

      if (!dragState) {
        if (tool === 'poly' && polyDraft && polyDraft.pts.length) {
          let tx = x, ty = y;
          if (e.shiftKey) {
            const prev = polyDraft.pts[polyDraft.pts.length - 1];
            const dx = tx - prev[0], dy = ty - prev[1];
            const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 12)) * (Math.PI / 12);
            const len = Math.hypot(dx, dy);
            tx = r2(prev[0] + Math.cos(ang) * len);
            ty = r2(prev[1] + Math.sin(ang) * len);
          }
          polyDraft.cursor = [tx, ty];
          drawOverlayBoxes();
          return;
        }
        if (tool === 'select' && !spaceHeld) {
          const hit = pickElementAt(e);
          const hid = hit ? hit.id : null;
          if (hid !== hoveredId) { hoveredId = hid; drawOverlayBoxes(); }
        }
        return;
      }

      if (dragState.mode === 'pan') {
        panX = dragState.origPanX + (e.clientX - dragState.startClientX);
        panY = dragState.origPanY + (e.clientY - dragState.startClientY);
        applyViewTransform();
        return;
      }

      if (dragState.mode === 'marquee') {
        dragState.cx = rawX;
        dragState.cy = rawY;
        const x1 = Math.min(dragState.sx, rawX), y1 = Math.min(dragState.sy, rawY);
        const x2 = Math.max(dragState.sx, rawX), y2 = Math.max(dragState.sy, rawY);
        const nextSel = dragState.additive ? new Set(dragState.prevSelected) : new Set();
        for (const it of items) {
          const b = getElBox(it.id);
          if (!b) continue;
          if (b.x <= x2 && b.x + b.w >= x1 && b.y <= y2 && b.y + b.h >= y1) nextSel.add(it.id);
        }
        selectedIds = nextSel;
        drawOverlayBoxes();
        return;
      }

      const distPx = Math.hypot(e.clientX - dragState.startClientX, e.clientY - dragState.startClientY);
      if ((dragState.mode === 'move' || dragState.mode === 'handle') && !dragState.moved) {
        if (distPx < DRAG_THRESHOLD) return;
        dragState.moved = true;
        if (!dragState.pushedUndo) {
          pushUndo();
          dragState.pushedUndo = true;
        }
        // Alt + Drag on move -> Clone-drag (Figma / Illustrator standard)
        if (dragState.mode === 'move' && e.altKey && !dragState.cloned) {
          dragState.cloned = true;
          const newIds = new Set();
          const newOrigMap = new Map();
          for (const [oldId, origObj] of dragState.origMap.entries()) {
            const clone = JSON.parse(JSON.stringify(origObj));
            clone.id = nextId();
            items.push(clone);
            newIds.add(clone.id);
            newOrigMap.set(clone.id, JSON.parse(JSON.stringify(clone)));
          }
          selectedIds = newIds;
          dragState.origMap = newOrigMap;
        }
      }

      if (dragState.mode === 'create') {
        const it = dragState.item;
        const sx = dragState.sx, sy = dragState.sy;
        if (it.type === 'line') {
          let tx = x, ty = y;
          if (e.shiftKey) {
            const dx = tx - sx, dy = ty - sy;
            const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 12)) * (Math.PI / 12); // 15° snap
            const len = Math.hypot(dx, dy);
            tx = r2(sx + Math.cos(ang) * len);
            ty = r2(sy + Math.sin(ang) * len);
          }
          if (e.altKey) {
            it.x1 = r2(2 * sx - tx); it.y1 = r2(2 * sy - ty);
            it.x2 = tx; it.y2 = ty;
          } else {
            it.x1 = sx; it.y1 = sy; it.x2 = tx; it.y2 = ty;
          }
        } else if (it.type === 'rect') {
          let dx = x - sx, dy = y - sy;
          if (e.shiftKey) {
            const s = Math.max(Math.abs(dx), Math.abs(dy));
            dx = (dx < 0 ? -1 : 1) * s;
            dy = (dy < 0 ? -1 : 1) * s;
          }
          if (e.altKey) {
            it.x = r2(sx - Math.abs(dx)); it.y = r2(sy - Math.abs(dy));
            it.w = Math.max(8, r2(Math.abs(dx) * 2)); it.h = Math.max(8, r2(Math.abs(dy) * 2));
          } else {
            it.x = Math.min(sx, sx + dx); it.y = Math.min(sy, sy + dy);
            it.w = Math.max(8, Math.abs(dx)); it.h = Math.max(8, Math.abs(dy));
          }
        } else if (it.type === 'circle') {
          it.r = Math.max(6, Math.round(Math.hypot(x - it.cx, y - it.cy)));
        } else if (it.type === 'polygon') {
          let dx = x - sx, dy = y - sy;
          if (e.shiftKey) {
            const halfBase = Math.abs(dx);
            dy = (dy < 0 ? -1 : 1) * r2(halfBase * Math.sqrt(3));
          }
          it.pts = [[sx, sy], [r2(sx + dx), r2(sy + dy)], [r2(sx - dx), r2(sy + dy)]];
        }
      } else if (dragState.mode === 'handle') {
        const it = dragState.item;
        const h = dragState.handle;
        const o = dragState.orig;
        if (h === 'rot') {
          const [cx, cy] = dragState.origCenter;
          let deg = Math.atan2(rawY - cy, rawX - cx) * (180 / Math.PI) + 90;
          if (e.shiftKey) deg = Math.round(deg / 15) * 15;
          it.rot = Math.round(((deg % 360) + 360) % 360);
        } else if (it.type === 'line') {
          let tx = x, ty = y;
          const fixedX = h === 'p1' ? o.x2 : o.x1;
          const fixedY = h === 'p1' ? o.y2 : o.y1;
          if (e.shiftKey) {
            const dx = tx - fixedX, dy = ty - fixedY;
            const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 12)) * (Math.PI / 12);
            const len = Math.hypot(dx, dy);
            tx = r2(fixedX + Math.cos(ang) * len);
            ty = r2(fixedY + Math.sin(ang) * len);
          }
          if (e.altKey) {
            const mx = (o.x1 + o.x2) / 2, my = (o.y1 + o.y2) / 2;
            const dx = tx - mx, dy = ty - my;
            if (h === 'p1') { it.x1 = tx; it.y1 = ty; it.x2 = r2(mx - dx); it.y2 = r2(my - dy); }
            else            { it.x2 = tx; it.y2 = ty; it.x1 = r2(mx - dx); it.y1 = r2(my - dy); }
          } else {
            if (h === 'p1') { it.x1 = tx; it.y1 = ty; }
            if (h === 'p2') { it.x2 = tx; it.y2 = ty; }
          }
        } else if (it.type === 'rect') {
          const ox2 = o.x + o.w, oy2 = o.y + o.h;
          const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
          let nx1 = o.x, ny1 = o.y, nx2 = ox2, ny2 = oy2;
          if (e.altKey) {
            if (h.includes('w') || h.includes('e')) { const hw = Math.max(4, Math.abs(x - cx)); nx1 = cx - hw; nx2 = cx + hw; }
            if (h.includes('n') || h.includes('s')) { const hh = Math.max(4, Math.abs(y - cy)); ny1 = cy - hh; ny2 = cy + hh; }
            if (e.shiftKey && h.length === 2) {
              const aspect = o.w / Math.max(1, o.h);
              const w = nx2 - nx1, hh = w / aspect;
              ny1 = cy - hh / 2; ny2 = cy + hh / 2;
            }
          } else {
            if (h.includes('w')) nx1 = x;
            if (h.includes('e')) nx2 = x;
            if (h.includes('n')) ny1 = y;
            if (h.includes('s')) ny2 = y;
            if (e.shiftKey && h.length === 2) {
              const aspect = o.w / Math.max(1, o.h);
              const ax = h.includes('w') ? ox2 : o.x;
              const ay = h.includes('n') ? oy2 : o.y;
              const dw = Math.abs(x - ax), dh = Math.abs(y - ay);
              const targetH = dw / aspect;
              const useW = dw >= dh * aspect;
              const fw = useW ? dw : dh * aspect;
              const fh = useW ? targetH : dh;
              nx1 = h.includes('w') ? ax - fw : ax; nx2 = h.includes('w') ? ax : ax + fw;
              ny1 = h.includes('n') ? ay - fh : ay; ny2 = h.includes('n') ? ay : ay + fh;
            }
          }
          it.x = r2(Math.min(nx1, nx2)); it.y = r2(Math.min(ny1, ny2));
          it.w = Math.max(6, r2(Math.abs(nx2 - nx1))); it.h = Math.max(6, r2(Math.abs(ny2 - ny1)));
        } else if (it.type === 'circle') {
          it.r = Math.max(5, Math.round(Math.hypot(x - it.cx, y - it.cy)));
        } else if (it.type === 'ellipse') {
          let nrx = o.rx, nry = o.ry;
          if (h === 'e' || h === 'w') nrx = Math.max(5, Math.abs(x - it.cx));
          if (h === 'n' || h === 's') nry = Math.max(5, Math.abs(y - it.cy));
          if (e.shiftKey) { const m = (h === 'e' || h === 'w') ? nrx : nry; nrx = m; nry = m; }
          it.rx = r2(nrx); it.ry = r2(nry);
        } else if (h.startsWith('pt-') && Array.isArray(it.pts)) {
          const idx = Number(h.slice(3));
          if (it.pts[idx]) it.pts[idx] = [x, y];
        }
      } else if (dragState.mode === 'move') {
        let dx = bypass ? (rawX - dragState.rawSx) : (x - dragState.sx);
        let dy = bypass ? (rawY - dragState.rawSy) : (y - dragState.sy);
        if (e.shiftKey) {
          if (Math.abs(dx) >= Math.abs(dy)) dy = 0; else dx = 0;
        }
        if (!bypass) {
          [dx, dy] = applySmartGuides(dragState.origUnion, dx, dy);
        } else {
          activeGuides = [];
        }
        for (const [id, orig] of dragState.origMap.entries()) {
          const target = items.find(i => i.id === id);
          if (target) moveItemFromOrigin(target, orig, dx, dy);
        }
      }

      renderContent();
    });

    const finishDrag = (e) => {
      if (!dragState) return;
      const st = dragState;
      dragState = null;
      activeGuides = [];
      try { svg.releasePointerCapture?.(e.pointerId); } catch (err) {}

      if (st.mode === 'pan') {
        svg.style.cursor = spaceHeld ? 'grab' : (tool === 'select' ? 'default' : 'crosshair');
        return;
      }

      if (st.mode === 'marquee') {
        drawOverlayBoxes();
        renderInspector();
        renderLayers();
        return;
      }

      if (st.mode === 'move') {
        drawOverlayBoxes();
        if (!st.moved) {
          if (st.wasSingleSelected && st.primaryItem.type === 'text') {
            openInlineTextEdit(st.primaryItem);
          }
          return;
        }
        renderInspector();
        renderLayers();
        emitChange();
        return;
      }

      if (st.mode === 'handle') {
        if (st.moved) { renderInspector(); emitChange(); }
        return;
      }

      if (st.mode === 'create') {
        const it = st.item;
        const tooTiny =
          (it.type === 'line' && Math.hypot(it.x2 - it.x1, it.y2 - it.y1) < 5) ||
          (it.type === 'rect' && it.w < 6 && it.h < 6);
        if (tooTiny) {
          items = items.filter(i => i.id !== it.id);
          selectedIds.clear();
          undoStack.pop();
        }
        tool = 'select';
        renderAll();
        if (!tooTiny) emitChange();
      }
    };

    svg.addEventListener('pointerup', finishDrag);
    svg.addEventListener('pointercancel', finishDrag);
    svg.addEventListener('pointerleave', () => {
      if (hoveredId) { hoveredId = null; drawOverlayBoxes(); }
    });
  }

  // ==================== COMPACT ZERO-WORDINESS INSPECTOR & LAYERS ====================
  function itemDisplayName(it) {
    if (it.type === 'text') return `"${(it.text || '').slice(0, 20)}"`;
    if (it.type === 'rect') return 'Box';
    if (it.type === 'circle') return 'Circle';
    if (it.type === 'ellipse') return 'Ellipse';
    if (it.type === 'line') return it.arrow === 'both' ? 'Dim' : it.arrow === 'end' ? 'Arrow' : 'Line';
    if (it.type === 'polygon') return `Poly (${(it.pts || []).length})`;
    if (it.type === 'polyline') return 'Path';
    if (it.type === 'path') return 'Curve';
    return it.type;
  }

  function renderLayers() {
    if (layersCountEl) layersCountEl.textContent = String(items.length);
    if (!layersEl) return;
    if (!items.length) {
      layersEl.innerHTML = '';
      return;
    }
    layersEl.innerHTML = items.slice().reverse().map((it) => {
      const active = selectedIds.has(it.id);
      return `
        <button type="button" data-layer-id="${it.id}" class="studio-layer-row ${active ? 'is-active' : ''}">
          <span class="truncate">${escXml(itemDisplayName(it))}</span>
          <span class="text-[10px] font-mono opacity-55 shrink-0">${it.type}</span>
        </button>
      `;
    }).join('');

    layersEl.querySelectorAll('[data-layer-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        closeInlineTextEdit(true);
        const id = btn.dataset.layerId;
        if (e.shiftKey) {
          if (selectedIds.has(id)) selectedIds.delete(id); else selectedIds.add(id);
        } else {
          selectedIds = new Set([id]);
        }
        tool = 'select';
        renderAll();
      });
      btn.addEventListener('dblclick', () => {
        const it = items.find(i => i.id === btn.dataset.layerId);
        if (it && it.type === 'text') openInlineTextEdit(it);
      });
    });
  }

  function renderInspector() {
    if (!inspectorEl) return;
    const selList = getSelectedItems();
    if (!selList.length) {
      inspectorEl.innerHTML = '';
      inspectorEl.classList.add('hidden');
      return;
    }
    inspectorEl.classList.remove('hidden');

    const single = selList.length === 1 ? selList[0] : null;
    const refColor = single ? (single.color || 'stroke') : '';

    const swatches = SWATCH_KEYS.map(s =>
      `<button type="button" data-2d-col="${s.k}" class="studio-swatch swatch-${s.k} ${refColor === s.k ? 'is-active' : ''}" title="${s.title}"></button>`
    ).join('');

    const alignRow = `
      <div class="grid grid-cols-6 gap-1">
        <button type="button" data-2d-align="left" class="studio-icon-sm" title="Align Left"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="4" x2="4" y2="20"/><rect x="8" y="6" width="12" height="4" rx="1"/><rect x="8" y="14" width="7" height="4" rx="1"/></svg></button>
        <button type="button" data-2d-align="centerH" class="studio-icon-sm" title="Align Center X"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="3" x2="12" y2="21"/><rect x="5" y="6" width="14" height="4" rx="1"/><rect x="8" y="14" width="8" height="4" rx="1"/></svg></button>
        <button type="button" data-2d-align="right" class="studio-icon-sm" title="Align Right"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="20" y1="4" x2="20" y2="20"/><rect x="4" y="6" width="12" height="4" rx="1"/><rect x="9" y="14" width="7" height="4" rx="1"/></svg></button>
        <button type="button" data-2d-align="top" class="studio-icon-sm" title="Align Top"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="4" x2="20" y2="4"/><rect x="6" y="8" width="4" height="12" rx="1"/><rect x="14" y="8" width="4" height="7" rx="1"/></svg></button>
        <button type="button" data-2d-align="centerV" class="studio-icon-sm" title="Align Center Y"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="8" width="4" height="8" rx="1"/></svg></button>
        <button type="button" data-2d-align="bottom" class="studio-icon-sm" title="Align Bottom"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="4" width="4" height="12" rx="1"/><rect x="14" y="9" width="4" height="7" rx="1"/></svg></button>
      </div>
    `;

    const hasClosed = selList.some(it => ['rect', 'circle', 'ellipse', 'polygon', 'path'].includes(it.type));
    const fillSection = hasClosed ? `
      <div class="grid grid-cols-6 gap-1">
        ${[['none','∅'],['soft','Soft'],['hatch','///'],['well','Well'],['surface','Bg'],['solid','Fill']].map(([k, lbl]) =>
          `<button type="button" data-2d-fill="${k}" class="alt-tab h-6 px-0 text-[10px] ${(single && (single.fill || 'none') === k) ? 'is-active' : ''}">${lbl}</button>`
        ).join('')}
      </div>
    ` : '';

    const hasNonText = selList.some(it => it.type !== 'text');
    const hasArrowable = selList.some(it => ['line', 'polyline', 'path'].includes(it.type));
    const strokeSection = hasNonText ? `
      <div class="flex items-center gap-1">
        ${[1.5, 2.2, 3.0, 4.0].map(w =>
          `<button type="button" data-2d-sw="${w}" class="alt-tab h-6 flex-1 font-mono text-[10px] ${(single && Math.abs(num(single.strokeWidth, 2.2) - w) < 0.25) ? 'is-active' : ''}">${w}</button>`
        ).join('')}
        <button type="button" id="st2dDashBtn" class="alt-tab h-6 px-2 font-mono text-[10px] ${(single && single.dashed) ? 'is-active' : ''}" title="Dashed">- -</button>
      </div>
      ${hasArrowable ? `
        <div class="grid grid-cols-3 gap-1">
          ${[['none','—'],['end','→'],['both','↔']].map(([k, lbl]) =>
            `<button type="button" data-2d-arr="${k}" class="alt-tab h-6 font-mono text-[11px] ${(single && (single.arrow || 'none') === k) ? 'is-active' : ''}">${lbl}</button>`
          ).join('')}
        </div>
      ` : ''}
    ` : '';

    const textSection = (single && single.type === 'text') ? `
      <div class="flex items-center gap-1">
        <div class="studio-num-field w-16 shrink-0"><span>Px</span><input id="st2dTextSz" type="number" min="9" max="64" value="${num(single.size, 18)}" /></div>
        <select id="st2dFontStyle" class="nb-input h-7 flex-1 min-w-0 px-1 text-[11px]">
          <option value="math" ${single.fontStyle === 'math' ? 'selected' : ''}>Italic</option>
          <option value="upright" ${single.fontStyle === 'upright' ? 'selected' : ''}>Regular</option>
          <option value="mono" ${single.fontStyle === 'mono' ? 'selected' : ''}>Mono</option>
        </select>
        <div class="flex items-center gap-0.5 shrink-0">
          ${[['start','L'],['middle','C'],['end','R']].map(([k, lbl]) =>
            `<button type="button" data-2d-anc="${k}" class="alt-tab h-7 w-6 text-[10px] ${(single.anchor || 'middle') === k ? 'is-active' : ''}">${lbl}</button>`
          ).join('')}
        </div>
      </div>
    ` : '';

    const nf = (k, lbl, val) => `
      <div class="studio-num-field">
        <span>${lbl}</span>
        <input type="number" step="1" data-2d-num="${k}" value="${Math.round(Number(val) || 0)}" />
      </div>
    `;
    let geomFields = '';
    if (single) {
      if (single.type === 'rect') {
        geomFields = `<div class="grid grid-cols-2 gap-1">${nf('x','X',single.x)}${nf('y','Y',single.y)}${nf('w','W',single.w)}${nf('h','H',single.h)}${nf('rx','R',single.rx)}${nf('rot','°',single.rot)}</div>`;
      } else if (single.type === 'circle') {
        geomFields = `<div class="grid grid-cols-3 gap-1">${nf('cx','X',single.cx)}${nf('cy','Y',single.cy)}${nf('r','R',single.r)}</div>`;
      } else if (single.type === 'ellipse') {
        geomFields = `<div class="grid grid-cols-2 gap-1">${nf('cx','X',single.cx)}${nf('cy','Y',single.cy)}${nf('rx','Rx',single.rx)}${nf('ry','Ry',single.ry)}</div>`;
      } else if (single.type === 'line') {
        geomFields = `<div class="grid grid-cols-2 gap-1">${nf('x1','X1',single.x1)}${nf('y1','Y1',single.y1)}${nf('x2','X2',single.x2)}${nf('y2','Y2',single.y2)}</div>`;
      } else if (single.type === 'text') {
        geomFields = `<div class="grid grid-cols-3 gap-1">${nf('x','X',single.x)}${nf('y','Y',single.y)}${nf('rot','°',single.rot)}</div>`;
      } else if (single.type === 'path') {
        geomFields = `<div class="grid grid-cols-2 gap-1">${nf('tx','X',single.tx)}${nf('ty','Y',single.ty)}</div>`;
      }
    }

    const headLabel = single ? itemDisplayName(single) : `${selList.length} selected`;
    inspectorEl.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-bold truncate">${escXml(headLabel)}</span>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="st2dBackBtn" class="studio-icon-sm" title="Send Back ([)"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg></button>
            <button type="button" id="st2dFrontBtn" class="studio-icon-sm" title="Bring Front (])"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="18 15 12 9 6 15"/></svg></button>
            <button type="button" id="st2dDupBtn" class="studio-icon-sm" title="Duplicate (Ctrl+D)"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
            <button type="button" id="st2dDelBtn" class="studio-icon-sm is-danger" title="Delete (Del)"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>
          </div>
        </div>
        ${alignRow}
        <div class="flex items-center gap-1.5">${swatches}</div>
        ${textSection}
        ${fillSection}
        ${strokeSection}
        ${geomFields}
      </div>
    `;

    inspectorEl.querySelector('#st2dBackBtn')?.addEventListener('click', () => reorderSelected(-1));
    inspectorEl.querySelector('#st2dFrontBtn')?.addEventListener('click', () => reorderSelected(1));
    inspectorEl.querySelector('#st2dDupBtn')?.addEventListener('click', () => duplicateSelected(15));
    inspectorEl.querySelector('#st2dDelBtn')?.addEventListener('click', deleteSelected);

    inspectorEl.querySelectorAll('[data-2d-align]').forEach(btn => {
      btn.addEventListener('click', () => alignSelected(btn.getAttribute('data-2d-align')));
    });
    inspectorEl.querySelectorAll('[data-2d-col]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        const col = btn.getAttribute('data-2d-col');
        for (const it of getSelectedItems()) {
          it.color = col;
          if (it.fill === 'soft' || it.fill === 'solid') it.fillRaw = col;
          it.noStroke = false;
        }
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelectorAll('[data-2d-fill]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        const f = btn.getAttribute('data-2d-fill');
        for (const it of getSelectedItems()) {
          it.fill = f;
          if (f === 'soft' || f === 'solid') it.fillRaw = it.color || 'accent';
        }
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelectorAll('[data-2d-sw]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        const sw = parseFloat(btn.getAttribute('data-2d-sw'));
        for (const it of getSelectedItems()) { it.strokeWidth = sw; it.noStroke = false; }
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelector('#st2dDashBtn')?.addEventListener('click', () => {
      pushUndo();
      const targetVal = !(single && single.dashed);
      for (const it of getSelectedItems()) it.dashed = targetVal;
      renderAll(); emitChange();
    });
    inspectorEl.querySelectorAll('[data-2d-arr]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        const a = btn.getAttribute('data-2d-arr');
        for (const it of getSelectedItems()) { if (['line', 'polyline', 'path'].includes(it.type)) it.arrow = a; }
        renderAll(); emitChange();
      });
    });
    if (single) {
      inspectorEl.querySelector('#st2dTextSz')?.addEventListener('input', (e) => {
        single.size = Math.max(9, Math.min(64, parseInt(e.target.value, 10) || 18));
        renderContent(); emitChange();
      });
      inspectorEl.querySelector('#st2dFontStyle')?.addEventListener('change', (e) => {
        pushUndo(); single.fontStyle = e.target.value; renderContent(); emitChange();
      });
      inspectorEl.querySelectorAll('[data-2d-anc]').forEach(btn => {
        btn.addEventListener('click', () => {
          pushUndo(); single.anchor = btn.getAttribute('data-2d-anc'); renderAll(); emitChange();
        });
      });
      inspectorEl.querySelectorAll('[data-2d-num]').forEach(inp => {
        inp.addEventListener('input', () => {
          const k = inp.getAttribute('data-2d-num');
          const v = parseFloat(inp.value);
          if (!Number.isFinite(v)) return;
          single[k] = (k === 'w' || k === 'h' || k === 'r' || k === 'rx' || k === 'ry') ? Math.max(2, v) : v;
          renderContent(); emitChange();
        });
      });
    }
  }

  function setTool(nextTool) {
    closeInlineTextEdit(true);
    polyDraft = null;
    tool = nextTool || 'select';
    if (tool !== 'select') selectedIds.clear();
    renderAll();
  }

  function syncToolbarState() {
    document.querySelectorAll('[data-2d-tool]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-2d-tool') === tool);
    });
    if (gridBtn) gridBtn.classList.toggle('is-active', snapGrid);
    if (axesBtn) axesBtn.classList.toggle('is-active', showAxes);
    if (themeBtn) themeBtn.classList.toggle('is-active', previewDark);
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
  }

  function renderAll() {
    syncToolbarState();
    renderHelpers();
    renderContent();
    renderInspector();
    renderLayers();
  }

  function loadFromSvg(id, rawSvg, changeCb, saveCb) {
    init();
    closeInlineTextEdit(false);
    slideId = id || 'diagram';
    onSvgChange = changeCb || null;
    onSaveRequest = saveCb || null;
    undoStack = [];
    redoStack = [];
    selectedIds = new Set();
    hoveredId = null;
    dragState = null;
    activeGuides = [];
    polyDraft = null;
    tool = 'select';
    zoom = 1; panX = 0; panY = 0;
    previewDark = document.documentElement.classList.contains('dark');
    items = parseSvgDocument(rawSvg);
    renderAll();
  }

  function clearCanvas() {
    closeInlineTextEdit(false);
    if (!items.length) return;
    pushUndo();
    items = [];
    selectedIds.clear();
    renderAll();
    emitChange();
  }

  // ==================== KEYBOARD SHORTCUTS (CAPTURE PHASE FOR CLEAN ESC HANDLING) ====================
  function handleKeyDown(e) {
    const modal = document.getElementById('diagramEditModal');
    if (!modal || modal.classList.contains('hidden')) return;

    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();

    if (mod && k === 's') {
      e.preventDefault(); e.stopImmediatePropagation();
      if (inlineEditor) closeInlineTextEdit(true);
      if (typeof onSaveRequest === 'function') onSaveRequest();
      return;
    }

    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Escape') {
      if (inlineEditor) {
        e.preventDefault(); e.stopImmediatePropagation();
        closeInlineTextEdit(false);
        return;
      }
      if (polyDraft) {
        e.preventDefault(); e.stopImmediatePropagation();
        polyDraft = null;
        drawOverlayBoxes();
        return;
      }
      if (tool !== 'select') {
        e.preventDefault(); e.stopImmediatePropagation();
        setTool('select');
        return;
      }
      if (selectedIds.size > 0) {
        e.preventDefault(); e.stopImmediatePropagation();
        selectedIds.clear();
        renderAll();
        return;
      }
      return; // Nothing active -> let app.js close modal
    }

    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      spaceHeld = true;
      if (svgEl) svgEl.style.cursor = 'grab';
      return;
    }

    if (e.key === 'Enter' && polyDraft) {
      e.preventDefault();
      commitPolyDraft();
      return;
    }
    if (e.key === 'Backspace' && polyDraft) {
      e.preventDefault();
      polyDraft.pts.pop();
      if (!polyDraft.pts.length) polyDraft = null;
      drawOverlayBoxes();
      return;
    }
    if (e.key === 'Enter' && selectedIds.size === 1) {
      const it = getSelectedItems()[0];
      if (it && it.type === 'text') {
        e.preventDefault();
        openInlineTextEdit(it);
        return;
      }
    }

    if (mod && k === 'a') { e.preventDefault(); selectedIds = new Set(items.map(i => i.id)); renderAll(); return; }
    if (mod && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
    if (mod && k === 'y') { e.preventDefault(); redo(); return; }
    if (mod && k === 'd') { e.preventDefault(); duplicateSelected(15); return; }
    if (mod && k === 'c') { e.preventDefault(); copySelected(); return; }
    if (mod && k === 'x') { e.preventDefault(); copySelected(); deleteSelected(); return; }
    if (mod && k === 'v') { e.preventDefault(); pasteClipboard(); return; }
    if (mod && (e.key === '=' || e.key === '+')) { e.preventDefault(); setZoom(zoom + 0.15); return; }
    if (mod && e.key === '-') { e.preventDefault(); setZoom(zoom - 0.15); return; }
    if (mod && e.key === '0') { e.preventDefault(); resetView(); return; }

    if (e.key === '[') { e.preventDefault(); reorderSelected(mod || e.shiftKey ? 'back' : -1); return; }
    if (e.key === ']') { e.preventDefault(); reorderSelected(mod || e.shiftKey ? 'front' : 1); return; }

    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (selectedIds.size) { e.preventDefault(); deleteSelected(); }
      return;
    }

    const step = e.shiftKey ? 10 : 1;
    if (e.key === 'ArrowLeft' && selectedIds.size)  { e.preventDefault(); nudgeSelected(-step, 0); return; }
    if (e.key === 'ArrowRight' && selectedIds.size) { e.preventDefault(); nudgeSelected(step, 0); return; }
    if (e.key === 'ArrowUp' && selectedIds.size)    { e.preventDefault(); nudgeSelected(0, -step); return; }
    if (e.key === 'ArrowDown' && selectedIds.size)  { e.preventDefault(); nudgeSelected(0, step); return; }

    const TOOL_MAP = { v: 'select', t: 'text', l: 'line', a: 'arrow', d: 'dim', r: 'rect', c: 'circle', y: 'tri', p: 'poly', g: 'rangle' };
    if (!mod && !e.altKey && TOOL_MAP[k]) {
      e.preventDefault();
      setTool(TOOL_MAP[k]);
    }
  }

  function handleKeyUp(e) {
    if (e.code === 'Space' && spaceHeld) {
      spaceHeld = false;
      if (svgEl) svgEl.style.cursor = tool === 'select' ? 'default' : 'crosshair';
    }
  }

  function init() {
    if (initialized) return;
    viewportEl = document.getElementById('studio2dViewport');
    canvasWrapEl = document.getElementById('studio2dCanvasWrap');
    inspectorEl = document.getElementById('studio2dInspector');
    layersEl = document.getElementById('studio2dLayers');
    layersCountEl = document.getElementById('studio2dLayersCount');
    coordEl = document.getElementById('studio2dCoords');
    zoomBtn = document.getElementById('studio2dZoomBtn');
    gridBtn = document.getElementById('studio2dGridBtn');
    axesBtn = document.getElementById('studio2dAxesBtn');
    themeBtn = document.getElementById('studio2dThemeBtn');
    undoBtn = document.getElementById('studio2dUndoBtn');
    redoBtn = document.getElementById('studio2dRedoBtn');

    document.querySelectorAll('[data-2d-tool]').forEach(btn => {
      btn.addEventListener('click', () => setTool(btn.getAttribute('data-2d-tool')));
    });
    if (gridBtn) gridBtn.addEventListener('click', () => { snapGrid = !snapGrid; syncToolbarState(); renderHelpers(); });
    if (axesBtn) axesBtn.addEventListener('click', () => { showAxes = !showAxes; syncToolbarState(); renderHelpers(); });
    if (themeBtn) themeBtn.addEventListener('click', () => { previewDark = !previewDark; syncToolbarState(); renderHelpers(); });
    if (undoBtn) undoBtn.addEventListener('click', undo);
    if (redoBtn) redoBtn.addEventListener('click', redo);
    if (zoomBtn) zoomBtn.addEventListener('click', resetView);

    if (viewportEl) {
      viewportEl.addEventListener('wheel', (e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.12 : -0.12;
          setZoom(zoom + delta);
        }
      }, { passive: false });
    }

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    initialized = true;
  }

  return {
    init,
    loadFromSvg,
    clearCanvas,
    commitInlineEdit: () => closeInlineTextEdit(true),
    hasItems: () => items.length > 0,
    serializeSvg: () => serializeSvg(false),
    parseSvgDocument,
    // Exposed for automated verification tests
    _test: {
      getItems: () => items,
      getSelectedIds: () => [...selectedIds],
      setSelectedIds: (arr) => { selectedIds = new Set(arr); renderAll(); },
      setTool,
      alignSelected,
      duplicateSelected,
      copySelected,
      pasteClipboard,
      deleteSelected,
      nudgeSelected,
      reorderSelected,
      undo,
      redo,
      setZoom,
      resetView,
      getZoom: () => zoom,
      addPolyVertex: (x, y) => { if (!polyDraft) polyDraft = { pts: [[x, y]], cursor: [x, y] }; else polyDraft.pts.push([x, y]); },
      commitPolyDraft
    }
  };
})();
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

  let initialized = false;
  let slideId = 'diagram';
  let vbX = 0, vbY = 0, vbW = 560, vbH = 420;
  let items = [];
  let selectedId = null;
  let hoveredId = null;
  let tool = 'select';
  let snapGrid = true;
  let showAxes = false;
  let previewDark = false;
  let undoStack = [];
  let redoStack = [];
  let onSvgChange = null;
  let onSaveRequest = null;
  let dragState = null;
  let idSeq = 1;

  let canvasWrapEl, svgEl, defsEl, gridLayerEl, axesLayerEl, contentLayerEl, overlayLayerEl;
  let inspectorEl, layersEl, coordEl;
  let gridBtn, axesBtn, themeBtn, undoBtn, redoBtn;
  let inlineEditor = null;

  const nextId = () => `el-${idSeq++}`;
  const r2 = (v) => Math.round((Number(v) || 0) * 100) / 100;
  const num = (v, fb = 0) => (Number.isFinite(Number(v)) ? r2(v) : fb);
  const snap = (v, bypass = false) => (snapGrid && !bypass ? Math.round(v / 5) * 5 : Math.round(v));
  const escXml = (s) => String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // ==================== COLOR & FILL TOKEN NORMALIZATION ====================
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
    if (low.startsWith('url(')) {
      return { fill: low.includes('strong') ? 'hatch-strong' : 'hatch', fillRaw: '' };
    }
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

  function resolveColor(tok) {
    return PAL[tok] || tok || PAL.stroke;
  }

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

  // ==================== SVG SERIALIZER (USES data-el / data-hit — IMMUNE TO themeifySvg \bid= REGEX) ====================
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
    if (undoStack.length > 60) undoStack.shift();
    redoStack = [];
    syncToolbarState();
  }

  function undo() {
    closeInlineTextEdit(false);
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(items));
    items = JSON.parse(undoStack.pop());
    if (selectedId && !items.some(i => i.id === selectedId)) selectedId = null;
    renderAll();
    emitChange();
  }

  function redo() {
    closeInlineTextEdit(false);
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(items));
    items = JSON.parse(redoStack.pop());
    if (selectedId && !items.some(i => i.id === selectedId)) selectedId = null;
    renderAll();
    emitChange();
  }

  function emitChange() {
    if (typeof onSvgChange === 'function') onSvgChange(serializeSvg(false));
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
    svgEl.style.cursor = tool === 'select' ? 'default' : 'crosshair';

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

  function getHandles(it) {
    if (!it) return [];
    if (it.type === 'line') {
      return [
        { id: 'p1', x: it.x1, y: it.y1, cursor: 'grab' },
        { id: 'p2', x: it.x2, y: it.y2, cursor: 'grab' }
      ];
    }
    if (it.type === 'rect') {
      return [
        { id: 'nw', x: it.x, y: it.y, cursor: 'nwse-resize' },
        { id: 'ne', x: it.x + it.w, y: it.y, cursor: 'nesw-resize' },
        { id: 'se', x: it.x + it.w, y: it.y + it.h, cursor: 'nwse-resize' },
        { id: 'sw', x: it.x, y: it.y + it.h, cursor: 'nesw-resize' }
      ];
    }
    if (it.type === 'circle') {
      return [
        { id: 'e', x: it.cx + it.r, y: it.cy, cursor: 'ew-resize' },
        { id: 's', x: it.cx, y: it.cy + it.r, cursor: 'ns-resize' }
      ];
    }
    if (it.type === 'ellipse') {
      return [
        { id: 'e', x: it.cx + it.rx, y: it.cy, cursor: 'ew-resize' },
        { id: 's', x: it.cx, y: it.cy + it.ry, cursor: 'ns-resize' }
      ];
    }
    if (it.type === 'polygon' || it.type === 'polyline') {
      return (it.pts || []).map(([px, py], idx) => ({ id: `pt-${idx}`, x: px, y: py, cursor: 'grab' }));
    }
    return [];
  }

  function getElBox(elId) {
    if (!contentLayerEl || !elId) return null;
    const node = contentLayerEl.querySelector(`[data-el="${elId}"]`);
    if (!node || typeof node.getBBox !== 'function') return null;
    try {
      const b = node.getBBox();
      const it = items.find(x => x.id === elId);
      const ox = (it && it.type === 'path') ? (Number(it.tx) || 0) : 0;
      const oy = (it && it.type === 'path') ? (Number(it.ty) || 0) : 0;
      return { x: b.x + ox, y: b.y + oy, w: b.width, h: b.height };
    } catch (e) {
      return null;
    }
  }

  function drawOverlayBoxes() {
    if (!overlayLayerEl) return;
    let markup = '';

    if (hoveredId && hoveredId !== selectedId && tool === 'select' && !dragState) {
      const hb = getElBox(hoveredId);
      if (hb) {
        markup += `<rect x="${r2(hb.x - 3)}" y="${r2(hb.y - 3)}" width="${r2(Math.max(10, hb.w + 6))}" height="${r2(Math.max(10, hb.h + 6))}" rx="3" fill="none" stroke="var(--svg-accent)" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.65" pointer-events="none"/>`;
      }
    }

    const sel = items.find(i => i.id === selectedId);
    if (sel && (!inlineEditor || inlineEditor.item.id !== sel.id)) {
      const sb = getElBox(sel.id);
      if (sb) {
        markup += `<rect x="${r2(sb.x - 4)}" y="${r2(sb.y - 4)}" width="${r2(Math.max(12, sb.w + 8))}" height="${r2(Math.max(12, sb.h + 8))}" rx="3" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" pointer-events="none"/>`;
      }
      for (const hd of getHandles(sel)) {
        markup +=
          `<rect data-handle="${hd.id}" x="${r2(hd.x - 9)}" y="${r2(hd.y - 9)}" width="18" height="18" fill="transparent" style="cursor:${hd.cursor}"/>` +
          `<rect data-handle="${hd.id}" x="${r2(hd.x - 5)}" y="${r2(hd.y - 5)}" width="10" height="10" rx="2.5" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="2" style="cursor:${hd.cursor}"/>`;
      }
    }
    overlayLayerEl.innerHTML = markup;
  }

  // ==================== ACCURATE COORDINATES & SMART HIT-TESTING ====================
  function svgCoords(e, bypassSnap = false) {
    if (!svgEl) return [0, 0];
    const ctm = typeof svgEl.getScreenCTM === 'function' ? svgEl.getScreenCTM() : null;
    let rx, ry;
    if (ctm && typeof svgEl.createSVGPoint === 'function') {
      const pt = svgEl.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const loc = pt.matrixTransform(ctm.inverse());
      rx = loc.x;
      ry = loc.y;
    } else {
      const r = svgEl.getBoundingClientRect();
      rx = ((e.clientX - r.left) / Math.max(1, r.width)) * vbW + vbX;
      ry = ((e.clientY - r.top) / Math.max(1, r.height)) * vbH + vbY;
    }
    return [
      Math.max(vbX, Math.min(vbX + vbW, snap(rx, bypassSnap))),
      Math.max(vbY, Math.min(vbY + vbH, snap(ry, bypassSnap)))
    ];
  }

  function pickElementAt(e) {
    if (typeof document === 'undefined' || !contentLayerEl) return null;

    // 1. Padded text bounding-box test first so thin letters ('a', 'x', '1') are effortless to grab
    const [sx, sy] = svgCoords(e, true);
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (it.type !== 'text') continue;
      const b = getElBox(it.id);
      if (b && sx >= b.x - 5 && sx <= b.x + b.w + 5 && sy >= b.y - 5 && sy <= b.y + b.h + 5) {
        return it;
      }
    }

    // 2. DOM hit-test across all layers at cursor point
    const hitIds = [];
    const seen = new Set();
    if (typeof document.elementsFromPoint === 'function') {
      for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
        if (!contentLayerEl.contains(el)) continue;
        const h = el.closest ? el.closest('[data-hit],[data-el]') : null;
        if (!h) continue;
        const id = h.getAttribute('data-hit') || h.getAttribute('data-el');
        if (id && !seen.has(id)) {
          seen.add(id);
          hitIds.push(id);
        }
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

    // Prefer smallest bounding-box element so inner shapes always beat outer containers
    let best = candidates[0];
    let bestArea = Infinity;
    for (const c of candidates) {
      const b = getElBox(c.id);
      const area = b ? Math.max(1, b.w * b.h) : Infinity;
      if (area < bestArea) {
        bestArea = area;
        best = c;
      }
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
        if (selectedId === cur.item.id) selectedId = null;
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
    if (!it || it.type !== 'text' || !canvasWrapEl || !contentLayerEl) return;
    closeInlineTextEdit(true);

    const wr = canvasWrapEl.getBoundingClientRect();
    const node = contentLayerEl.querySelector(`[data-el="${it.id}"]`);
    let cx = wr.width * 0.5;
    let cy = wr.height * 0.5;
    let bw = 170;

    if (node) {
      const nr = node.getBoundingClientRect();
      if (nr.width > 0 || nr.height > 0) {
        cx = (nr.left - wr.left) + nr.width * 0.5;
        cy = (nr.top - wr.top) + nr.height * 0.5;
        bw = Math.max(170, Math.min(360, nr.width + 52));
      }
    } else if (svgEl) {
      const sr = svgEl.getBoundingClientRect();
      cx = (sr.left - wr.left) + ((it.x - vbX) / vbW) * sr.width;
      cy = (sr.top - wr.top) + ((it.y - vbY) / vbH) * sr.height;
    }

    const wrap = document.createElement('div');
    wrap.className = 'studio2d-inline-wrap';
    wrap.style.left = `${Math.max(8, Math.min(wr.width - bw - 8, cx - bw / 2))}px`;
    wrap.style.top = `${Math.max(8, Math.min(wr.height - 76, cy - 18))}px`;
    wrap.style.width = `${Math.round(bw)}px`;

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.value = it.text || '';
    inp.placeholder = 'Type text (_sub, ^sup)';
    inp.className = 'studio2d-inline-input';

    const symBar = document.createElement('div');
    symBar.className = 'studio2d-inline-syms';
    symBar.innerHTML = QUICK_SYMS.map(s =>
      `<button type="button" data-isym="${s}" tabindex="-1">${s}</button>`
    ).join('');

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
      if (e.key === 'Enter') {
        e.preventDefault();
        closeInlineTextEdit(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeInlineTextEdit(false);
      }
    });

    inlineEditor = { wrap, inp, item: it, origText: it.text || '' };
    canvasWrapEl.appendChild(wrap);
    renderContent();

    // Defer focus & outside-click listener past current pointer event tick so browser click never blurs input
    setTimeout(() => {
      if (!inlineEditor || inlineEditor.inp !== inp) return;
      document.addEventListener('pointerdown', onDocPointerDownDuringEdit, true);
      inp.focus();
      inp.select();
    }, 0);
  }

  // ==================== PERSISTENT SVG POINTER EVENTS ====================
  function bindSvgEventsOnce(svg) {
    if (!svg) return;

    svg.addEventListener('dblclick', (e) => {
      if (tool !== 'select') return;
      const it = pickElementAt(e);
      if (it && it.type === 'text') {
        e.preventDefault();
        e.stopPropagation();
        selectedId = it.id;
        renderInspector();
        renderLayers();
        openInlineTextEdit(it);
      }
    });

    svg.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (inlineEditor) closeInlineTextEdit(true);

      const [x, y] = svgCoords(e, e.altKey);

      // 1. Resize / Vertex Handles
      const handleEl = e.target.closest ? e.target.closest('[data-handle]') : null;
      if (handleEl && selectedId) {
        const it = items.find(i => i.id === selectedId);
        if (!it) return;
        e.preventDefault();
        dragState = {
          mode: 'handle',
          item: it,
          handle: handleEl.getAttribute('data-handle'),
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: false,
          pushedUndo: false,
          orig: JSON.parse(JSON.stringify(it))
        };
        svg.setPointerCapture?.(e.pointerId);
        return;
      }

      // 2. Select / Move Mode
      if (tool === 'select') {
        const it = pickElementAt(e);
        if (!it) {
          selectedId = null;
          drawOverlayBoxes();
          renderInspector();
          renderLayers();
          return;
        }
        e.preventDefault();
        const wasAlreadySelected = selectedId === it.id;
        selectedId = it.id;
        dragState = {
          mode: 'move',
          item: it,
          sx: x,
          sy: y,
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: false,
          pushedUndo: false,
          wasAlreadySelected,
          orig: JSON.parse(JSON.stringify(it))
        };
        svg.setPointerCapture?.(e.pointerId);
        drawOverlayBoxes();
        renderInspector();
        renderLayers();
        return;
      }

      // 3. Create New Shape / Text Mode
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
      selectedId = id;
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
      const [x, y] = svgCoords(e, e.altKey);
      if (coordEl) coordEl.textContent = `${Math.round(x)}, ${Math.round(y)}`;

      if (!dragState) {
        if (tool === 'select') {
          const hit = pickElementAt(e);
          const hid = hit ? hit.id : null;
          if (hid !== hoveredId) {
            hoveredId = hid;
            drawOverlayBoxes();
          }
        }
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
      }

      const it = dragState.item;
      if (dragState.mode === 'create') {
        if (it.type === 'line') {
          let tx = x, ty = y;
          if (e.shiftKey) {
            const dx = tx - it.x1, dy = ty - it.y1;
            const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
            const len = Math.hypot(dx, dy);
            tx = r2(it.x1 + Math.cos(ang) * len);
            ty = r2(it.y1 + Math.sin(ang) * len);
          }
          it.x2 = tx; it.y2 = ty;
        } else if (it.type === 'rect') {
          it.x = Math.min(dragState.sx, x);
          it.y = Math.min(dragState.sy, y);
          it.w = Math.max(8, Math.abs(x - dragState.sx));
          it.h = Math.max(8, Math.abs(y - dragState.sy));
        } else if (it.type === 'circle') {
          it.r = Math.max(6, Math.round(Math.hypot(x - it.cx, y - it.cy)));
        } else if (it.type === 'polygon') {
          it.pts = [[dragState.sx, dragState.sy], [x, y], [r2(dragState.sx - (x - dragState.sx)), y]];
        }
      } else if (dragState.mode === 'handle') {
        const h = dragState.handle;
        const o = dragState.orig;
        if (it.type === 'line') {
          if (h === 'p1') { it.x1 = x; it.y1 = y; }
          if (h === 'p2') { it.x2 = x; it.y2 = y; }
        } else if (it.type === 'rect') {
          const x2 = o.x + o.w, y2 = o.y + o.h;
          let nx1 = o.x, ny1 = o.y, nx2 = x2, ny2 = y2;
          if (h.includes('w')) nx1 = x;
          if (h.includes('e')) nx2 = x;
          if (h.includes('n')) ny1 = y;
          if (h.includes('s')) ny2 = y;
          it.x = Math.min(nx1, nx2); it.y = Math.min(ny1, ny2);
          it.w = Math.max(6, Math.abs(nx2 - nx1)); it.h = Math.max(6, Math.abs(ny2 - ny1));
        } else if (it.type === 'circle') {
          it.r = Math.max(5, Math.round(Math.hypot(x - it.cx, y - it.cy)));
        } else if (it.type === 'ellipse') {
          if (h === 'e') it.rx = Math.max(5, Math.abs(x - it.cx));
          if (h === 's') it.ry = Math.max(5, Math.abs(y - it.cy));
        } else if (h.startsWith('pt-') && Array.isArray(it.pts)) {
          const idx = Number(h.slice(3));
          if (it.pts[idx]) it.pts[idx] = [x, y];
        }
      } else if (dragState.mode === 'move') {
        moveItemFromOrigin(it, dragState.orig, x - dragState.sx, y - dragState.sy);
      }

      renderContent();
    });

    const finishDrag = (e) => {
      if (!dragState) return;
      const st = dragState;
      dragState = null;
      try { svg.releasePointerCapture?.(e.pointerId); } catch (err) {}

      if (st.mode === 'move') {
        if (!st.moved) {
          if (st.wasAlreadySelected && st.item.type === 'text') {
            openInlineTextEdit(st.item);
          }
          return;
        }
        renderInspector();
        emitChange();
        return;
      }

      if (st.mode === 'handle') {
        if (st.moved) {
          renderInspector();
          emitChange();
        }
        return;
      }

      if (st.mode === 'create') {
        const it = st.item;
        const tooTiny =
          (it.type === 'line' && Math.hypot(it.x2 - it.x1, it.y2 - it.y1) < 5) ||
          (it.type === 'rect' && it.w < 6 && it.h < 6);
        if (tooTiny) {
          items = items.filter(i => i.id !== it.id);
          selectedId = null;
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
      it.tx = r2((orig.tx || 0) + dx);
      it.ty = r2((orig.ty || 0) + dy);
    }
  }

  function nudgeSelected(dx, dy) {
    const it = items.find(i => i.id === selectedId);
    if (!it) return;
    pushUndo();
    moveItemFromOrigin(it, JSON.parse(JSON.stringify(it)), dx, dy);
    renderAll();
    emitChange();
  }

  function duplicateSelected() {
    const it = items.find(i => i.id === selectedId);
    if (!it) return;
    pushUndo();
    const copy = JSON.parse(JSON.stringify(it));
    copy.id = nextId();
    moveItemFromOrigin(copy, JSON.parse(JSON.stringify(copy)), 15, 15);
    items.push(copy);
    selectedId = copy.id;
    renderAll();
    emitChange();
  }

  function deleteSelected() {
    if (!selectedId) return;
    closeInlineTextEdit(false);
    pushUndo();
    items = items.filter(i => i.id !== selectedId);
    selectedId = null;
    renderAll();
    emitChange();
  }

  function reorderSelected(dir) {
    const idx = items.findIndex(i => i.id === selectedId);
    if (idx < 0) return;
    const target = dir === 'front' ? items.length - 1 : dir === 'back' ? 0 : idx + dir;
    if (target < 0 || target >= items.length || target === idx) return;
    pushUndo();
    const [el] = items.splice(idx, 1);
    items.splice(target, 0, el);
    renderAll();
    emitChange();
  }

  // ==================== INSPECTOR & ELEMENTS PANEL ====================
  function itemDisplayName(it) {
    if (it.type === 'text') return `Text "${(it.text || '').slice(0, 18)}"`;
    if (it.type === 'rect') return 'Box';
    if (it.type === 'circle') return 'Circle';
    if (it.type === 'ellipse') return 'Ellipse';
    if (it.type === 'line') return it.arrow === 'both' ? 'Dimension' : it.arrow === 'end' ? 'Arrow' : 'Line';
    if (it.type === 'polygon') return `Polygon (${(it.pts || []).length})`;
    if (it.type === 'polyline') return 'Polyline';
    if (it.type === 'path') return 'Curve / Path';
    return it.type;
  }

  function renderLayers() {
    if (!layersEl) return;
    if (!items.length) {
      layersEl.innerHTML = '<p class="text-[11px] nb-muted text-center py-3">Canvas is empty — pick a tool on the left to draw.</p>';
      return;
    }
    layersEl.innerHTML = items.slice().reverse().map((it) => {
      const active = it.id === selectedId;
      return `
        <button type="button" data-layer-id="${it.id}" class="studio-layer-row ${active ? 'is-active' : ''}">
          <span class="truncate">${escXml(itemDisplayName(it))}</span>
          <span class="text-[10px] font-mono opacity-60 shrink-0">${it.type}</span>
        </button>
      `;
    }).join('');

    layersEl.querySelectorAll('[data-layer-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeInlineTextEdit(true);
        selectedId = btn.dataset.layerId;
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
    const it = items.find(i => i.id === selectedId);
    if (!it) {
      inspectorEl.innerHTML = `
        <div class="space-y-2.5">
          <div class="text-xs font-bold">Nothing Selected</div>
          <p class="text-[11px] nb-muted leading-relaxed">Click any shape or text to move or resize. Double-click (or click selected text) to edit text directly on the canvas.</p>
          <div class="pt-1 border-t space-y-1 text-[10px] font-mono nb-muted" style="border-color: var(--border-muted);">
            <div class="flex justify-between"><span>Edit Text</span><span>Double-click / Enter</span></div>
            <div class="flex justify-between"><span>Nudge</span><span>Arrows / Shift</span></div>
            <div class="flex justify-between"><span>Duplicate</span><span>Ctrl + D</span></div>
            <div class="flex justify-between"><span>Delete</span><span>Del / Backspace</span></div>
            <div class="flex justify-between"><span>Save</span><span>Ctrl + S</span></div>
          </div>
        </div>
      `;
      return;
    }

    const swatches = SWATCH_KEYS.map(s =>
      `<button type="button" data-2d-col="${s.k}" class="studio-swatch swatch-${s.k} ${(it.color || 'stroke') === s.k ? 'is-active' : ''}" title="${s.title}"></button>`
    ).join('');

    const isClosed = it.type === 'rect' || it.type === 'circle' || it.type === 'ellipse' || it.type === 'polygon' || it.type === 'path';
    const fillSection = isClosed ? `
      <div class="space-y-1">
        <span class="block text-[10px] font-bold uppercase tracking-wider nb-muted">Fill</span>
        <div class="grid grid-cols-3 gap-1">
          ${[['none','None'],['soft','Soft'],['hatch','Hatch'],['well','Well'],['surface','Bg'],['solid','Solid']].map(([k, lbl]) =>
            `<button type="button" data-2d-fill="${k}" class="alt-tab h-7 px-1 text-[11px] ${(it.fill || 'none') === k ? 'is-active' : ''}">${lbl}</button>`
          ).join('')}
        </div>
      </div>
    ` : '';

    const textStyleSection = it.type === 'text' ? `
      <div class="space-y-2">
        <button type="button" id="st2dEditCanvasTextBtn" class="nb-btn w-full h-8 text-xs font-bold">Edit Text on Canvas (Enter)</button>
        <div class="grid grid-cols-2 gap-1.5">
          <label class="space-y-0.5">
            <span class="block text-[10px] font-mono nb-muted uppercase">Size</span>
            <input id="st2dTextSz" type="number" min="9" max="64" step="1" value="${num(it.size, 18)}" class="nb-input h-7 w-full px-1.5 font-mono text-xs tabular-nums" />
          </label>
          <label class="space-y-0.5">
            <span class="block text-[10px] font-mono nb-muted uppercase">Font</span>
            <select id="st2dFontStyle" class="nb-input h-7 w-full px-1 text-xs">
              <option value="math" ${it.fontStyle === 'math' ? 'selected' : ''}>Math Italic</option>
              <option value="upright" ${it.fontStyle === 'upright' ? 'selected' : ''}>Regular</option>
              <option value="mono" ${it.fontStyle === 'mono' ? 'selected' : ''}>Mono Bold</option>
            </select>
          </label>
        </div>
        <div class="grid grid-cols-3 gap-1">
          ${[['start','Left'],['middle','Center'],['end','Right']].map(([k, lbl]) =>
            `<button type="button" data-2d-anc="${k}" class="alt-tab h-7 text-[11px] ${(it.anchor || 'middle') === k ? 'is-active' : ''}">${lbl}</button>`
          ).join('')}
        </div>
      </div>
    ` : '';

    const strokeSection = it.type !== 'text' ? `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-bold uppercase tracking-wider nb-muted">Stroke</span>
          <label class="inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer">
            <input type="checkbox" id="st2dDashChk" ${it.dashed ? 'checked' : ''} />
            <span>Dashed</span>
          </label>
        </div>
        <div class="grid grid-cols-4 gap-1">
          ${[1.5, 2.2, 3.0, 4.0].map(w =>
            `<button type="button" data-2d-sw="${w}" class="alt-tab h-7 font-mono text-[11px] ${Math.abs(num(it.strokeWidth, 2.2) - w) < 0.25 ? 'is-active' : ''}">${w}</button>`
          ).join('')}
        </div>
        ${(it.type === 'line' || it.type === 'polyline' || it.type === 'path') ? `
          <div class="grid grid-cols-3 gap-1 pt-0.5">
            ${[['none','Line'],['end','Arrow →'],['both','Dim ↔']].map(([k, lbl]) =>
              `<button type="button" data-2d-arr="${k}" class="alt-tab h-7 text-[11px] ${(it.arrow || 'none') === k ? 'is-active' : ''}">${lbl}</button>`
            ).join('')}
          </div>
        ` : ''}
      </div>
    ` : '';

    const nf = (k, lbl, val) => `
      <label class="space-y-0.5">
        <span class="block text-[10px] font-mono nb-muted uppercase">${lbl}</span>
        <input type="number" step="1" data-2d-num="${k}" value="${Math.round(Number(val) || 0)}" class="nb-input h-7 w-full px-1.5 font-mono text-xs tabular-nums" />
      </label>
    `;
    let geomFields = '';
    if (it.type === 'rect') {
      geomFields = `<div class="grid grid-cols-2 gap-1.5">${nf('x','X',it.x)}${nf('y','Y',it.y)}${nf('w','W',it.w)}${nf('h','H',it.h)}${nf('rx','Radius',it.rx)}${nf('rot','Rot°',it.rot)}</div>`;
    } else if (it.type === 'circle') {
      geomFields = `<div class="grid grid-cols-3 gap-1.5">${nf('cx','X',it.cx)}${nf('cy','Y',it.cy)}${nf('r','R',it.r)}</div>`;
    } else if (it.type === 'ellipse') {
      geomFields = `<div class="grid grid-cols-2 gap-1.5">${nf('cx','X',it.cx)}${nf('cy','Y',it.cy)}${nf('rx','Rx',it.rx)}${nf('ry','Ry',it.ry)}</div>`;
    } else if (it.type === 'line') {
      geomFields = `<div class="grid grid-cols-2 gap-1.5">${nf('x1','X1',it.x1)}${nf('y1','Y1',it.y1)}${nf('x2','X2',it.x2)}${nf('y2','Y2',it.y2)}</div>`;
    } else if (it.type === 'text') {
      geomFields = `<div class="grid grid-cols-3 gap-1.5">${nf('x','X',it.x)}${nf('y','Y',it.y)}${nf('rot','Rot°',it.rot)}</div>`;
    } else if (it.type === 'path') {
      geomFields = `<div class="grid grid-cols-2 gap-1.5">${nf('tx','Offset X',it.tx)}${nf('ty','Offset Y',it.ty)}</div>`;
    }

    inspectorEl.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-1 pb-2 border-b" style="border-color: var(--border-muted);">
          <span class="text-xs font-bold truncate">${escXml(itemDisplayName(it))}</span>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="st2dBackBtn" class="nb-btn h-6 px-1.5 text-[10px] font-bold" title="Send to Back">Back</button>
            <button type="button" id="st2dFrontBtn" class="nb-btn h-6 px-1.5 text-[10px] font-bold" title="Bring to Front">Front</button>
            <button type="button" id="st2dDupBtn" class="nb-btn h-6 px-1.5 text-[10px] font-bold" title="Duplicate (Ctrl+D)">Dup</button>
            <button type="button" id="st2dDelBtn" class="nb-btn prob-btn-danger h-6 px-1.5 text-[10px] font-bold" title="Delete (Del)">Del</button>
          </div>
        </div>

        ${textStyleSection}

        <div class="space-y-1">
          <span class="block text-[10px] font-bold uppercase tracking-wider nb-muted">${it.type === 'text' ? 'Text Color' : 'Color'}</span>
          <div class="flex items-center gap-1.5 flex-wrap">${swatches}</div>
        </div>

        ${fillSection}
        ${strokeSection}

        ${geomFields ? `
          <div class="space-y-1 pt-1 border-t" style="border-color: var(--border-muted);">
            <span class="block text-[10px] font-bold uppercase tracking-wider nb-muted">Position & Size</span>
            ${geomFields}
          </div>
        ` : ''}
      </div>
    `;

    inspectorEl.querySelector('#st2dBackBtn')?.addEventListener('click', () => reorderSelected('back'));
    inspectorEl.querySelector('#st2dFrontBtn')?.addEventListener('click', () => reorderSelected('front'));
    inspectorEl.querySelector('#st2dDupBtn')?.addEventListener('click', duplicateSelected);
    inspectorEl.querySelector('#st2dDelBtn')?.addEventListener('click', deleteSelected);
    inspectorEl.querySelector('#st2dEditCanvasTextBtn')?.addEventListener('click', () => openInlineTextEdit(it));

    inspectorEl.querySelectorAll('[data-2d-col]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        it.color = btn.dataset['2dCol'];
        if (it.fill === 'soft' || it.fill === 'solid') it.fillRaw = it.color;
        it.noStroke = false;
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelectorAll('[data-2d-fill]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        it.fill = btn.dataset['2dFill'];
        if (it.fill === 'soft' || it.fill === 'solid') it.fillRaw = it.color || 'accent';
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelectorAll('[data-2d-sw]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        it.strokeWidth = parseFloat(btn.dataset['2dSw']);
        it.noStroke = false;
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelectorAll('[data-2d-arr]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo();
        it.arrow = btn.dataset['2dArr'];
        renderAll(); emitChange();
      });
    });
    inspectorEl.querySelector('#st2dDashChk')?.addEventListener('change', (e) => {
      pushUndo(); it.dashed = !!e.target.checked; renderContent(); emitChange();
    });
    inspectorEl.querySelector('#st2dTextSz')?.addEventListener('input', (e) => {
      it.size = Math.max(9, Math.min(64, parseInt(e.target.value, 10) || 18));
      renderContent(); emitChange();
    });
    inspectorEl.querySelector('#st2dFontStyle')?.addEventListener('change', (e) => {
      pushUndo(); it.fontStyle = e.target.value; renderContent(); emitChange();
    });
    inspectorEl.querySelectorAll('[data-2d-anc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndo(); it.anchor = btn.dataset['2dAnc']; renderAll(); emitChange();
      });
    });
    inspectorEl.querySelectorAll('[data-2d-num]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = inp.dataset['2dNum'];
        const v = parseFloat(inp.value);
        if (!Number.isFinite(v)) return;
        it[k] = (k === 'w' || k === 'h' || k === 'r' || k === 'rx' || k === 'ry') ? Math.max(2, v) : v;
        renderContent(); emitChange();
      });
    });
  }

  function setTool(nextTool) {
    closeInlineTextEdit(true);
    tool = nextTool || 'select';
    if (tool !== 'select') selectedId = null;
    renderAll();
  }

  function syncToolbarState() {
    document.querySelectorAll('[data-2d-tool]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset['2dTool'] === tool);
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
    selectedId = null;
    hoveredId = null;
    dragState = null;
    tool = 'select';
    previewDark = document.documentElement.classList.contains('dark');
    items = parseSvgDocument(rawSvg);
    renderAll();
  }

  function clearCanvas() {
    closeInlineTextEdit(false);
    if (!items.length) return;
    pushUndo();
    items = [];
    selectedId = null;
    renderAll();
    emitChange();
  }

  function handleKeyDown(e) {
    const modal = document.getElementById('diagramEditModal');
    if (!modal || modal.classList.contains('hidden')) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (inlineEditor) closeInlineTextEdit(true);
      if (typeof onSaveRequest === 'function') onSaveRequest();
      return;
    }

    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Enter' && selectedId) {
      const it = items.find(i => i.id === selectedId);
      if (it && it.type === 'text') {
        e.preventDefault();
        openInlineTextEdit(it);
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
      e.preventDefault(); redo(); return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
      e.preventDefault(); duplicateSelected(); return;
    }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (selectedId) { e.preventDefault(); deleteSelected(); }
      return;
    }
    const step = e.shiftKey ? 10 : 1;
    if (e.key === 'ArrowLeft' && selectedId)  { e.preventDefault(); nudgeSelected(-step, 0); return; }
    if (e.key === 'ArrowRight' && selectedId) { e.preventDefault(); nudgeSelected(step, 0); return; }
    if (e.key === 'ArrowUp' && selectedId)    { e.preventDefault(); nudgeSelected(0, -step); return; }
    if (e.key === 'ArrowDown' && selectedId)  { e.preventDefault(); nudgeSelected(0, step); return; }

    const k = e.key.toLowerCase();
    const MAP = { v: 'select', t: 'text', l: 'line', a: 'arrow', d: 'dim', r: 'rect', c: 'circle', p: 'tri', g: 'rangle' };
    if (!e.ctrlKey && !e.metaKey && !e.altKey && MAP[k]) {
      e.preventDefault();
      setTool(MAP[k]);
    }
  }

  function init() {
    if (initialized) return;
    canvasWrapEl = document.getElementById('studio2dCanvasWrap');
    inspectorEl = document.getElementById('studio2dInspector');
    layersEl = document.getElementById('studio2dLayers');
    coordEl = document.getElementById('studio2dCoords');
    gridBtn = document.getElementById('studio2dGridBtn');
    axesBtn = document.getElementById('studio2dAxesBtn');
    themeBtn = document.getElementById('studio2dThemeBtn');
    undoBtn = document.getElementById('studio2dUndoBtn');
    redoBtn = document.getElementById('studio2dRedoBtn');

    document.querySelectorAll('[data-2d-tool]').forEach(btn => {
      btn.addEventListener('click', () => setTool(btn.dataset['2dTool']));
    });
    if (gridBtn) gridBtn.addEventListener('click', () => { snapGrid = !snapGrid; syncToolbarState(); renderHelpers(); });
    if (axesBtn) axesBtn.addEventListener('click', () => { showAxes = !showAxes; syncToolbarState(); renderHelpers(); });
    if (themeBtn) themeBtn.addEventListener('click', () => { previewDark = !previewDark; syncToolbarState(); renderHelpers(); });
    if (undoBtn) undoBtn.addEventListener('click', undo);
    if (redoBtn) redoBtn.addEventListener('click', redo);

    window.addEventListener('keydown', handleKeyDown);
    initialized = true;
  }

  return {
    init,
    loadFromSvg,
    clearCanvas,
    commitInlineEdit: () => closeInlineTextEdit(true),
    hasItems: () => items.length > 0,
    serializeSvg: () => serializeSvg(false),
    parseSvgDocument
  };
})();
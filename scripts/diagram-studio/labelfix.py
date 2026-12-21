# Strict label QA + automatic nudging.
#   python3 labelfix.py check  <root|files...>   -> report
#   python3 labelfix.py fix    <root|files...>   -> move colliding labels to the nearest clear spot (<= 36 px)
import sys, os, re, glob, subprocess, tempfile, copy, math
import xml.etree.ElementTree as ET
import numpy as np
from PIL import Image, ImageFont
NS = 'http://www.w3.org/2000/svg'; ET.register_namespace('', NS); Q = lambda t: f'{{{NS}}}{t}'
FD = os.path.expanduser('~/.fonts'); _F = {}
def font(fam, size):
    k = ('G' if 'Grotesk' in fam else 'J', max(6, round(size)))
    if k not in _F:
        _F[k] = ImageFont.truetype(os.path.join(FD, 'space-grotesk-latin-600-normal.ttf' if k[0] == 'G' else 'jetbrains-mono-latin-600-normal.ttf'), k[1])
    return _F[k]
TR = re.compile(r'^\s*translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)\s*$')

def parents(root): return {c: p for p in root.iter() for c in p}

def offset(el, par):
    dx = dy = 0; e = el
    while e in par:
        e = par[e]
        tr = e.get('transform')
        if tr:
            m = TR.match(tr)
            if not m: return None
            dx += float(m[1]); dy += float(m[2])
    if el.get('transform'): return None
    return dx, dy

def width(e, fam, size):
    w = 0; f0 = font(fam, size)
    if e.text: w += f0.getlength(e.text)
    for c in e:
        fs = size*0.7 if c.get('font-size') == '70%' else size
        if c.text: w += font(fam, fs).getlength(c.text)
        if c.tail: w += f0.getlength(c.tail)
    return w

def boxes(root):
    par = parents(root); out = []
    for e in root.iter(Q('text')):
        off = offset(e, par)
        if off is None: continue
        fam = e.get('font-family') or ''; size = float(e.get('font-size') or 16)
        x = float(e.get('x') or 0) + off[0]; y = float(e.get('y') or 0) + off[1]
        w = width(e, fam, size); a = e.get('text-anchor') or 'start'
        x0 = x - w/2 if a == 'middle' else x - w if a == 'end' else x
        role = 'chip' if (e.get('y') == '32' and 'Mono' in fam) else 'cap' if (e.get('y') in ('403', '405') and 'Mono' in fam) else 'label'
        out.append(dict(el=e, txt=''.join(e.itertext()), x0=x0, x1=x0+w, y0=y-size*0.74, y1=y+size*0.2, role=role, off=off))
    return out

def line_mask(src):
    g = re.sub(r'<text\b[^>]*/>|<text\b.*?</text>', '', src, flags=re.S)
    g = re.sub(r'fill="url\(#H[^"]*\)"', 'fill="none"', g)
    tmp = tempfile.NamedTemporaryFile(suffix='.svg', delete=False); tmp.write(g.encode()); tmp.close()
    png = tmp.name + '.png'
    subprocess.run(['rsvg-convert', '-w', '560', '-h', '420', '-b', 'white', tmp.name, '-o', png], capture_output=True)
    a = np.asarray(Image.open(png).convert('L')).astype(np.int32)
    os.unlink(tmp.name); os.unlink(png)
    ink = (a < 175).astype(np.int32)
    return np.pad(ink.cumsum(0).cumsum(1), ((1, 0), (1, 0)))

def ink_ratio(I, b, pad=1):
    x0, x1 = int(max(0, b['x0']+pad)), int(min(560, b['x1']-pad)); y0, y1 = int(max(0, b['y0']+pad)), int(min(420, b['y1']-pad))
    if x1 <= x0 or y1 <= y0: return 0
    s = I[y1, x1] - I[y0, x1] - I[y1, x0] + I[y0, x0]
    return s / ((x1-x0)*(y1-y0))

def ov(a, b):
    w = min(a['x1'], b['x1']) - max(a['x0'], b['x0']); h = min(a['y1'], b['y1']) - max(a['y0'], b['y0'])
    return max(0, w)*max(0, h)

CHIP = dict(x0=0, x1=0, y0=12, y1=42)
def problems(B, I, chipbox):
    res = []
    labels = [b for b in B if b['role'] == 'label']
    for i, a in enumerate(labels):
        area = (a['x1']-a['x0'])*(a['y1']-a['y0'])
        iss = []
        r = ink_ratio(I, a)
        if r > 0.02 and a['el'].get('paint-order') != 'stroke': iss.append(f'over-lines {r:.0%}')
        if a['x0'] < 3 or a['x1'] > 557 or a['y0'] < 1 or a['y1'] > 419: iss.append('clipped')
        if chipbox and ov(a, chipbox) > 2: iss.append('chip')
        if a['y1'] > 389 and any(b['role'] == 'cap' for b in B): iss.append('caption')
        for b in B:
            if b is a or b['role'] == 'chip': continue
            o = ov(a, b)
            if o > 0.03*min(area, (b['x1']-b['x0'])*(b['y1']-b['y0'])) and (b['role'] != 'label' or id(b) > id(a) or True):
                if b['role'] == 'label' and labels.index(b) < i: continue
                iss.append(f'text:{b["txt"][:20]}')
        if iss: res.append((a, iss))
    return res

def chip_box(root):
    for r in root.iter(Q('rect')):
        if r.get('y') == '12' and r.get('height') == '30':
            x = float(r.get('x')); return dict(x0=x, x1=x+float(r.get('width')), y0=12, y1=42)
    return None

def score(a, B, I, chipbox, has_cap):
    s = ink_ratio(I, a)*10
    if a['x0'] < 3 or a['x1'] > 557 or a['y0'] < 1 or a['y1'] > 419: s += 50
    if chipbox and ov(a, chipbox) > 0: s += 50
    if has_cap and a['y1'] > 389: s += 50
    for b in B:
        if b is a or b['role'] == 'chip': continue
        o = ov(a, b)
        if o > 0: s += 20 + o/50
    return s

OFFS = sorted({(dx, dy) for r in range(4, 40, 4) for dx in range(-r, r+1, 4) for dy in range(-r, r+1, 4) if max(abs(dx), abs(dy)) == r}, key=lambda d: math.hypot(*d))

def fix_file(path, apply=True):
    src = open(path, encoding='utf8').read()
    root = ET.fromstring(src)
    B = boxes(root); I = line_mask(src); cb = chip_box(root); has_cap = any(b['role'] == 'cap' for b in B)
    probs = problems(B, I, cb)
    if not apply: return probs, []
    moved = []
    for a, iss in probs:
        base = score(a, B, I, cb, has_cap)
        best = None
        for dx, dy in OFFS:
            c = dict(a); c['x0'] += dx; c['x1'] += dx; c['y0'] += dy; c['y1'] += dy
            sc = score(c, B, I, cb, has_cap)
            if sc < 0.25 and sc < base:
                best = (dx, dy); break
        if best:
            dx, dy = best; e = a['el']
            e.set('x', f"{float(e.get('x') or 0)+dx:g}"); e.set('y', f"{float(e.get('y') or 0)+dy:g}")
            a['x0'] += dx; a['x1'] += dx; a['y0'] += dy; a['y1'] += dy
            moved.append((a['txt'], dx, dy))
    # anything still touching a line gets a paper-coloured halo so the line breaks around the text
    probs2 = problems(boxes(root), I, cb)
    for a, iss in probs2:
        if all(i.startswith('over-lines') for i in iss):
            e = a['el']
            if e.get('paint-order') != 'stroke':
                e.set('paint-order', 'stroke'); e.set('stroke', '#FFFDF8'); e.set('stroke-width', '4'); e.set('stroke-linejoin', 'round')
                moved.append((a['txt'], 0, 0))
    if moved:
        open(path, 'w', encoding='utf8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding='unicode') + '\n')
    return probs, moved

def files_of(args):
    if len(args) == 1 and os.path.isdir(args[0]):
        return sorted(glob.glob(os.path.join(args[0], 'diagrams', '**', '*.svg'), recursive=True))
    if args[0] == '-f': return open(args[1]).read().split()
    return args

if __name__ == '__main__':
    mode = sys.argv[1]; files = files_of(sys.argv[2:])
    nfiles = nmoved = 0; left = []
    for f in files:
        probs, moved = fix_file(f, apply=(mode == 'fix'))
        nmoved += len(moved)
        if mode == 'fix' and moved:
            probs, _ = fix_file(f, apply=False)
        if probs:
            nfiles += 1
            left.append(f"{os.path.basename(f)[:-4]} :: " + '; '.join(f"{a['txt'][:22]} [{', '.join(i)}]" for a, i in probs))
    if mode == 'fix': print('labels moved:', nmoved)
    print('\n'.join(left)); print(f'{nfiles}/{len(files)} files with label problems')

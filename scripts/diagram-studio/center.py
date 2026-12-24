# Centre the DRAWING of each diagram under the formula chip.
#   1. Labels, arrows, dimension lines, leaders and word tags are ignored while measuring.
#   2. The drawing itself is put on the centre line (x = 280) and in the middle of the free height.
#   3. Labels keep their place beside the drawing; if they would leave the picture, the whole
#      drawing is made slightly smaller around the centre line, never pushed off it.
# Gas dots are also spread evenly inside their container. Safe to run repeatedly.
#   python3 center.py [files...]      default: every formula diagram
import sys, os, re, glob, subprocess, copy, io, math
import concurrent.futures as cf
import xml.etree.ElementTree as ET
from PIL import Image
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
Q = lambda t: f'{{{NS}}}{t}'
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
CX, TOP, BOT, SIDE = 280, 56, 404, 10
INK, MUTED = '#181818', ('#5e5c56', '#7d7a72', '#cfcac0', '#d4cfc5')
tag = lambda e: e.tag.split('}')[-1]
num = lambda e, k, d=0.: float(re.match(r'-?[\d.]+', e.get(k) or str(d))[0])

def classify(root):
    keep, body, bg = [], [], []
    for e in list(root):
        t = tag(e)
        mono = 'Mono' in (e.get('font-family') or '')
        if t in ('defs', 'style', 'title', 'desc') or e.get('data-chip') or (t == 'rect' and e.get('y') in ('12', '15') and e.get('height') == '30') \
           or (t == 'text' and mono and e.get('y') in ('32', '403', '405')): keep.append(e)
        elif t == 'rect' and e.get('width') in ('560', '100%') and e.get('height') in ('420', '100%'): bg.append(e)
        else: body.append(e)
    return keep, body, bg

def flat(els):
    """Drop earlier centring groups."""
    out = []
    for e in els: out += flat(list(e)) if tag(e) == 'g' and e.get('class') == 'body' else [e]
    return out

def render(defs, els, S=1, ox=0):
    svg = ET.Element(Q('svg'), {'viewBox': '-560 -210 1680 840'})
    for e in defs: svg.append(copy.deepcopy(e))
    for e in els: svg.append(copy.deepcopy(e))
    png = subprocess.run(['rsvg-convert', '-w', '1680', '-h', '840'], input=ET.tostring(svg), capture_output=True).stdout
    bb = Image.open(io.BytesIO(png)).convert('RGBA').split()[3].point(lambda v: 255 if v > 24 else 0).getbbox()
    return bb and (bb[0]-560, bb[1]-210, bb[2]-560, bb[3]-210)

def axes_of(els):
    """The two axis arrows of a graph (same start, one level, one upright) belong to the drawing."""
    L = []
    for e in els:
        m = re.fullmatch(r'M(-?[\d.]+) (-?[\d.]+)L(-?[\d.]+) (-?[\d.]+)', (e.get('d') or '').strip())
        if m and e.get('marker-end') and (e.get('stroke') or '').lower() == INK:
            x1, y1, x2, y2 = map(float, m.groups()); L.append((e, x1, y1, x2, y2))
    H = [q for q in L if abs(q[2]-q[4]) < 1 and abs(q[3]-q[1]) > 150]; V = [q for q in L if abs(q[1]-q[3]) < 1 and abs(q[4]-q[2]) > 120]
    return {id(q[0]) for a in H for b in V if min(a[1], a[3])-20 <= b[1] <= max(a[1], a[3])+20 for q in (a, b)}

def is_label(e, ok):
    t = tag(e)
    if t in ('text', 'title', 'desc'): return True
    if id(e) in ok: return False
    if e.get('marker-end') or e.get('marker-start'): return True
    if e.get('data-tag'): return True
    if t == 'rect' and e.get('rx') in ('8', '10') and num(e, 'height') <= 36 and (e.get('fill') or '').upper() == '#FFFDF8': return True     # word tag / result box
    st, w = (e.get('stroke') or '').lower(), num(e, 'stroke-width', 1)
    if t in ('path', 'line', 'polyline') and (e.get('fill') or 'none') == 'none':
        if w <= 1 or st in MUTED or e.get('stroke-dasharray'): return True                                            # extension, leader and guide lines
    if t == 'circle' and num(e, 'r') <= 2.5: return True
    return False

def drawing(els):
    ok = axes_of(els)
    def strip(e):
        if tag(e) == 'g':
            c = ET.Element(e.tag, e.attrib); [c.append(k) for k in map(strip, list(e)) if k is not None]
            return c if len(c) else None
        return None if is_label(e, ok) else e
    return list(k for k in map(strip, els) if k is not None)

def even_dots(els):
    """Spread the gas dots of each container in centred, evenly spaced rows."""
    dot = lambda e: tag(e) == 'circle' and (e.get('fill'), e.get('stroke')) == ('#DCEBE3', '#2B7A57') and 5 <= num(e, 'r') <= 7
    box = [(num(e, 'x'), num(e, 'y'), num(e, 'width'), num(e, 'height')) for e in els if tag(e) == 'rect']
    runs = {}
    for e in filter(dot, els):
        x, y = num(e, 'cx'), num(e, 'cy'); C = [b for b in box if b[0] <= x <= b[0]+b[2] and b[1] <= y <= b[1]+b[3] and b[2] > 40 and b[3] > 40]
        if C: runs.setdefault(min(C, key=lambda b: b[2]*b[3]), []).append(e)
    for (x, y, w, h), D in runs.items():
        n = len(D)
        if n < 3: continue
        k = max(1, min(n, round(math.sqrt(n*h/w)))); cnt = [n//k]*k
        for i in sorted(range(k), key=lambda i: (i % 2, abs(i-(k-1)/2)))[:n % k]: cnt[i] += 1
        it = iter(D)
        for r, c in enumerate(cnt):
            for j in range(c): e = next(it); e.set('cx', f'{x+w*(j+.5)/c:.1f}'); e.set('cy', f'{y+h*(r+.5)/k:.1f}')

def shift(e, d): e.set('x', f"{num(e, 'x')+d:.1f}")
def centre_notes(els, mx, bottom):
    """Rows of word tags and lone grey notes under the drawing line up with its centre."""
    P = [e for e in els if tag(e) == 'rect' and is_label(e, ()) and num(e, 'y') > bottom-12]
    for y in {num(e, 'y') for e in P}:
        R = [e for e in P if num(e, 'y') == y]; a, b = min(num(e, 'x') for e in R), max(num(e, 'x')+num(e, 'width') for e in R); d = mx-(a+b)/2
        T = [e for e in els if tag(e) == 'text' and y < num(e, 'y') < y+num(R[0], 'height')+4 and a <= num(e, 'x') <= b]
        if .5 < abs(d) < 120: [shift(e, d) for e in R+T]
    for e in els:
        if tag(e) == 'text' and num(e, 'y') > bottom+8 and (e.get('fill') or '').lower() == MUTED[0] and e.get('text-anchor') == 'middle' and .5 < abs(num(e, 'x')-mx) <= 45 \
           and not any(o is not e and tag(o) == 'text' and abs(num(o, 'y')-num(e, 'y')) < 12 for o in els): shift(e, mx-num(e, 'x'))   # a row of tick numbers stays put

def process(path):
    root = ET.fromstring(open(path, encoding='utf8').read())
    keep, body, bg = classify(root); body = flat(body)
    if not body: return None
    even_dots(body)
    defs = [e for e in keep if tag(e) in ('defs', 'style')]
    full = render(defs, [e for e in body if not (tag(e) == 'circle' and num(e, 'r') > 250)])      # big pitch circles may run off the picture
    if not full: return None
    main = drawing(body); mb = render(defs, main) if main else None
    only_box = main and all(tag(e) == 'rect' or (tag(e) == 'circle' and num(e, 'r') <= 6) for e in main) and mb and mb[2]-mb[0] < .35*(full[2]-full[0])
    if only_box and sum(tag(e) == 'text' for e in body) >= 6 and path.split('/')[-3] == 'math': mb = None      # a result box in a line of text
    if mb and (mb[2]-mb[0])*(mb[3]-mb[1]) < .06*(full[2]-full[0])*(full[3]-full[1]): mb = None      # only dots: the arrows are the drawing
    if not mb:
        nt = copy.deepcopy(body); nt = [e for e in nt if tag(e) != 'text']
        mb = render(defs, nt) if nt and not any(tag(e) == 'text' and num(e, 'font-size') >= 21 for e in body) else None
        mb = mb or full
    mx, my = (mb[0]+mb[2])/2, (mb[1]+mb[3])/2; cy = (TOP+BOT)/2
    centre_notes(body, mx, mb[3]); full = render(defs, [e for e in body if not (tag(e) == 'circle' and num(e, 'r') > 250)])
    s = min(1, (CX-SIDE)/max(1, mx-full[0], full[2]-mx), (BOT-TOP)/(full[3]-full[1]))
    s = max(s, .7)
    dx = CX-s*mx
    dx = max(SIDE-s*full[0], dx) if s*full[0]+dx < SIDE and s*full[2]+dx < 560-SIDE else min(560-SIDE-s*full[2], dx) if s*full[2]+dx > 560-SIDE and s*full[0]+dx > SIDE else dx
    dy = cy-s*my; dy = max(TOP-s*full[1], min(BOT-s*full[3], dy)) if s*(full[3]-full[1]) <= BOT-TOP+1 else cy-s*(full[1]+full[3])/2
    for e in list(root): root.remove(e)
    head = [e for e in keep if tag(e) in ('defs', 'style', 'title', 'desc')]
    cap = [e for e in keep if tag(e) == 'text' and e.get('y') in ('403', '405')]
    for e in head+bg+[e for e in keep if e not in head and e not in cap]: root.append(e)
    g = ET.SubElement(root, Q('g'), {'class': 'body', 'transform': f'translate({dx:.1f} {dy:.1f})' + (f' scale({s:.3f})' if s < .995 else '')})
    for e in body: g.append(e)
    for e in cap: root.append(e)
    open(path, 'w', encoding='utf8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding='unicode') + '\n')
    return s, abs(CX-(s*mx+dx)), (mb[2]-mb[0])/(full[2]-full[0])

if __name__ == '__main__':
    files = sys.argv[1:] or sorted(glob.glob(f'{ROOT}/diagrams/formulas/**/*.svg', recursive=True))
    with cf.ProcessPoolExecutor() as ex: R = list(ex.map(process, files, chunksize=16))
    R2 = [(f, r) for f, r in zip(files, R) if r]
    print(len(R2), 'centred,', sum(r[0] < .995 for _, r in R2), 'made smaller,', sum(r[1] > 3 for _, r in R2), 'off the centre line')
    for f, r in R2:
        if r[1] > 3 or r[0] < .8 or r[2] < .4: print(f'  {os.path.basename(f)[:-4]}: scale {r[0]:.2f}, off by {r[1]:.0f}, drawing is {r[2]:.0%} of the width')

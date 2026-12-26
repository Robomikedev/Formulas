"""Angle marks: lists every arc and how many degrees each end is off the line it should touch.
python3 angles.py check [id ...]"""
import re, sys, math, glob, os
from lxml import etree
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
NUM = re.compile(r'[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?')
I = (1, 0, 0, 1, 0, 0)
def mul(m, n): a, b, c, d, e, f = m; A, B, C, D, E, F = n; return (a*A+c*B, b*A+d*B, a*C+c*D, b*C+d*D, a*E+c*F+e, b*E+d*F+f)
def ap(m, x, y): return (m[0]*x+m[2]*y+m[4], m[1]*x+m[3]*y+m[5])
def inv(m): a, b, c, d, e, f = m; k = a*d-b*c; return (d/k, -b/k, -c/k, a/k, (c*f-d*e)/k, (b*e-a*f)/k)
def tf(s):
    m = I
    for n, v in re.findall(r'(\w+)\(([^)]*)\)', s or ''):
        v = [float(x) for x in NUM.findall(v)]
        if n == 'translate': t = (1, 0, 0, 1, v[0], v[1] if len(v) > 1 else 0)
        elif n == 'scale': t = (v[0], 0, 0, v[-1], 0, 0)
        elif n == 'matrix': t = tuple(v)
        elif n == 'rotate':
            a = math.radians(v[0]); t = (math.cos(a), math.sin(a), -math.sin(a), math.cos(a), 0, 0)
            if len(v) > 2: t = mul(mul((1, 0, 0, 1, v[1], v[2]), t), (1, 0, 0, 1, -v[1], -v[2]))
        else: t = I
        m = mul(m, t)
    return m
def walk(e, m=I):
    if not isinstance(e.tag, str): return
    tag = etree.QName(e).localname
    if tag in ('defs', 'title'): return
    m = mul(m, tf(e.get('transform')))
    yield tag, e, m
    for c in e: yield from walk(c, m)
GRID = {'#E2DED5'}
def segs(tag, e, m):
    if e.get('stroke') in GRID or e.get('data-rad') or e.get('data-chip'): return []
    P = []
    if tag == 'line': P = [[(float(e.get('x1', 0)), float(e.get('y1', 0))), (float(e.get('x2', 0)), float(e.get('y2', 0)))]]
    elif tag in ('polygon', 'polyline'):
        v = [float(x) for x in NUM.findall(e.get('points', ''))]; p = list(zip(v[::2], v[1::2])); P = [p + (p[:1] if tag == 'polygon' else [])]
    elif tag == 'rect':
        x, y, w, h = [float(e.get(k, 0)) for k in ('x', 'y', 'width', 'height')]; P = [[(x, y), (x+w, y), (x+w, y+h), (x, y+h), (x, y)]]
    elif tag == 'path':
        cur = []; x = y = 0
        for c, a in re.findall(r'([A-Za-z])([^A-Za-z]*)', e.get('d', '')):
            v = [float(k) for k in NUM.findall(a)]; rel = c.islower(); C = c.upper()
            if C == 'Z':
                if cur: cur.append(cur[0]); P.append(cur); cur = []
                continue
            n = {'M': 2, 'L': 2, 'H': 1, 'V': 1, 'A': 7, 'Q': 4, 'C': 6, 'S': 4, 'T': 2}[C]
            for i in range(0, len(v), n):
                w = v[i:i+n]
                if len(w) < n: break
                if C == 'H': nx, ny = (x if rel else 0) + w[0], y
                elif C == 'V': nx, ny = x, (y if rel else 0) + w[0]
                else: nx, ny = (x if rel else 0) + w[-2], (y if rel else 0) + w[-1]
                if C == 'M' and i == 0:
                    if len(cur) > 1: P.append(cur)
                    cur = [(nx, ny)]
                elif C in 'LHVM': cur.append((nx, ny))
                else:
                    if len(cur) > 1: P.append(cur)
                    cur = [(nx, ny)]
                x, y = nx, ny
        if len(cur) > 1: P.append(cur)
    out = []
    for p in P:
        q = [ap(m, *k) for k in p]
        out += [(a, b) for a, b in zip(q, q[1:]) if math.dist(a, b) > 6]
    return out
ARC = re.compile(r'^\s*M\s*([-\d.]+)[ ,]+([-\d.]+)\s*A\s*([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)[ ,]+([01])[ ,]+([01])[ ,]+([-\d.]+)[ ,]+([-\d.]+)\s*$')
def arc(e):
    k = ARC.match(e.get('d', ''))
    if not k: return None
    x1, y1, rx, ry, _, la, sw, x2, y2 = [float(v) for v in k.groups()]
    if abs(rx-ry) > .01: return ('ellipse', (x1, y1), (x2, y2), rx, ry, int(la), int(sw))
    d = math.dist((x1, y1), (x2, y2)); r = max(rx, d/2)
    if d < .5: return None
    h = math.sqrt(max(0, r*r-d*d/4)); s = 1 if la != sw else -1
    cx, cy = (x1+x2)/2 - s*h*(y2-y1)/d, (y1+y2)/2 + s*h*(x2-x1)/d
    return ('arc', (x1, y1), (x2, y2), r, (cx, cy), int(la), int(sw))
def off(p, a, b):
    """distance of p from the line a-b, and how far past its ends"""
    L = math.dist(a, b); t = ((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/L
    n = abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/L
    return n, max(0, -t, t-L)
def look(root):
    items = list(walk(root)); S = [s for t, e, m in items for s in segs(t, e, m)]; res = []
    for t, e, m in items:
        if t != 'path': continue
        a = arc(e)
        if not a or a[0] != 'arc' or a[3] > 95: continue
        P, Q, C = ap(m, *a[1]), ap(m, *a[2]), ap(m, *a[4]); r = math.dist(P, C)
        # lines that run through the corner of the angle
        T = [s for s in S if off(C, *s)[0] < 2.5 and off(C, *s)[1] < 4]
        def ray(p):
            best = None
            for s in S:
                n, o = off(C, *s)
                if n > 2.5 or o > r + 3: continue
                for u, v in (s, s[::-1]):
                    L = math.dist(C, v)
                    if L < r*.6: continue
                    ang = math.degrees(math.atan2(v[1]-C[1], v[0]-C[0])); mine = math.degrees(math.atan2(p[1]-C[1], p[0]-C[0]))
                    d = (ang-mine+180) % 360-180
                    if best is None or abs(d) < abs(best[0]): best = (d, ang, L)
            return best
        res.append((e, m, a, C, r, len(T), ray(P), ray(Q)))
    return res
if __name__ == '__main__':
    mode, ids = sys.argv[1], set(sys.argv[2:]); n = 0
    for f in sorted(glob.glob(ROOT + '/diagrams/formulas/**/*.svg', recursive=True)):
        i = os.path.basename(f)[:-4]
        if ids and i not in ids: continue
        tree = etree.parse(f)
        for e, m, a, C, r, T, p, q in look(tree.getroot()):
            print(i, 'r%.0f' % r, 'lines', T, 'ends', '%+.1f' % p[0] if p else '-', '%+.1f' % q[0] if q else '-', e.get('data-v'), 'mk' if e.get('marker-end') else '')

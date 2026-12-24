# Labelled scenes: every variable in the formula sits on the part it measures.
# Text on a drawing is a symbol or a one/two-word part name only.
from lib import *
import os
C4 = [R, G, O, K, '#4C8FB0', M]
WL = '#4C8FB0'

def tag(x, y, sym, word='', c=K, w=None):
    """Small pill for a quantity that has no geometry (strength, factor, efficiency)."""
    L = len(re.sub(r'[_^{}]', '', sym))*10.5 + (len(word)*7 + 8 if word else 0) + 20
    w = w or L
    s = rc(x-w/2, y-15, w, 30, W, c, 8, 1.3)
    if word:
        a = len(re.sub(r'[_^{}]', '', sym))*10.5
        return s + t(x-L/2+10, y+6, sym, c, 16, a='start') + sm(x-L/2+16+a, y+5, word, M, 'start', 13)
    return s + t(x, y+6, sym, c, 16)
def tags(items, y=350, cx=280, gap=10):
    """items: [(sym, word)] laid out in one centred row."""
    W_ = [len(re.sub(r'[_^{}]', '', a))*10.5 + (len(b)*7+8 if b else 0) + 20 for a, b in items]
    x = cx - (sum(W_) + gap*(len(items)-1))/2; s = ''
    for (a, b), w in zip(items, W_):
        s += tag(x+w/2, y, a, b, K, w); x += w + gap
    return s

# ------------------------------------------------ device box
def glyph(kind, x=280, y=210, name='', hl=True):
    f = H if hl else WELL
    if kind == 'turb': s = poly([(x-55, y-32), (x+55, y-72), (x+55, y+72), (x-55, y+32)], f)
    elif kind == 'comp': s = poly([(x-55, y-72), (x+55, y-32), (x+55, y+32), (x-55, y+72)], f)
    elif kind == 'pump': s = ci(x, y, 55, f) + poly([(x-26, y-36), (x+44, y), (x-26, y+36)], WELL, K, 1.3)
    elif kind == 'fan': s = ci(x, y, 58, f) + ''.join(p(f'M{x} {y}Q{fmt(x+34*math.cos(a-.6))} {fmt(y+34*math.sin(a-.6))} {fmt(x+50*math.cos(a))} {fmt(y+50*math.sin(a))}', K, w=2.5) for a in [i*math.pi/3 for i in range(6)]) + ci(x, y, 8, WELL)
    elif kind == 'boiler': s = rc(x-60, y-75, 120, 150, f, K, 8) + flame(x, y+66, 0.8)
    elif kind == 'burn': s = rc(x-70, y-45, 140, 90, f, K, 14) + flame(x, y+36, 0.8)
    elif kind in ('cond', 'hx', 'coil'):
        s = rc(x-70, y-55, 140, 110, BLUE if kind == 'cond' else f, K, 8)
        s += p(f'M{x-50} {y-30}h90a10 10 0 0 1 0 20h-80a10 10 0 0 0 0 20h80a10 10 0 0 1 0 20h-90', WL if kind != 'hx' else G, w=2.5)
    elif kind == 'valve': s = poly([(x-45, y-30), (x+45, y+30), (x+45, y-30), (x-45, y+30)], f)
    elif kind == 'nozzle': s = poly([(x-75, y-55), (x+75, y-20), (x+75, y+20), (x-75, y+55)], f)
    elif kind in ('G', 'M'): s = ci(x, y, 52, f) + lb(x, y+11, kind, K, z=32)
    elif kind == 'engine':
        s = p(f'M{x-45} {y-70}V{y+30}M{x+45} {y-70}V{y+30}M{x-45} {y-70}H{x+45}', K, w=3) + rc(x-43, y-25, 86, 26, STEEL) + ln(x, y+1, x+22, y+58, K, 4) + ci(x, y+66, 24, W) + dot(x+22, y+58, K, 4) + flame(x, y-28, 0.45)
    elif kind == 'tank': s = tank(x-60, y-60, 120, 120, 0.65)
    elif kind == 'room': s = rc(x-75, y-60, 150, 120, BLUE, K, 4)
    elif kind == 'tower': s = p(f'M{x-60} {y+75}L{x-38} {y-70}H{x+38}L{x+60} {y+75}Z', K, f) + rc(x-22, y-84, 44, 14, WELL)
    elif kind == 'dryer': s = rc(x-80, y-45, 160, 90, f, K, 10) + ''.join(ci(x-54+i*27, y+30, 7, SAND, O, 1) for i in range(5))
    elif kind == 'evap': s = p(f'M{x-55} {y-75}H{x+55}V{y+35}L{x+20} {y+75}H{x-20}L{x-55} {y+35}Z', K, f) + ''.join(ln(x-36+i*18, y-25, x-36+i*18, y+30, K, 2) for i in range(5))
    elif kind == 'drum': s = rc(x-85, y-40, 170, 80, BLUE, K, 38)
    else: s = rc(x-75, y-48, 150, 96, f, K, 10)
    if name:
        off = {'turb': 6, 'comp': 6, 'box': 6, 'room': 6, 'drum': 6}.get(kind)
        s += lb(x, y+off, name, K, z=16) if off else sm(x, y+{'pump': 76, 'fan': 80, 'boiler': 96, 'burn': 66, 'cond': 76, 'hx': 76, 'coil': 76, 'valve': 52, 'nozzle': 78, 'G': 74, 'M': 74, 'engine': 112, 'tank': 82, 'tower': 96, 'dryer': 66, 'evap': 96}.get(kind, 70), name, M)
    return s
HALF = {'turb': 55, 'comp': 55, 'pump': 55, 'fan': 58, 'boiler': 60, 'burn': 70, 'cond': 70, 'hx': 70, 'coil': 70, 'valve': 45, 'nozzle': 75, 'G': 52, 'M': 52, 'engine': 45, 'tank': 60, 'room': 75, 'tower': 50, 'dryer': 80, 'evap': 55, 'drum': 85}
def dev(kind, name='', ins=(), outs=(), up=None, dn=None, upin=False, dnin=False, tg=None, y=205):
    """Device with labelled streams. ins/outs: labels left/right; up/dn: heat or work arrow (upin/dnin: into the device)."""
    x = 280; h = HALF.get(kind, 75); inside = kind in ('turb', 'comp', 'box', 'room', 'drum') or not dn; s = glyph(kind, x, y, name if inside else '')
    def rows(L): n_ = len(L); return [y + (i-(n_-1)/2)*(44 if n_ > 2 else 52) for i in range(n_)]
    for yy, l in zip(rows(ins), ins): s += ar(x-h-110, yy, x-h-4, yy, G, w=2.6) + lb(x-h-58, yy-10, l, G)
    for yy, l in zip(rows(outs), outs): s += ar(x+h+4, yy, x+h+110, yy, R, w=2.6) + lb(x+h+58, yy-10, l, R)
    top = y - {'turb': 54, 'comp': 54, 'pump': 57, 'fan': 60, 'boiler': 77, 'burn': 47, 'cond': 57, 'hx': 57, 'coil': 57, 'valve': 6, 'nozzle': 40, 'engine': 72, 'tank': 62, 'room': 62, 'tower': 86, 'dryer': 47, 'evap': 77, 'drum': 42, 'G': 54, 'M': 54}.get(kind, 50)
    bot = y + {'turb': 54, 'comp': 54, 'pump': 57, 'fan': 60, 'boiler': 77, 'burn': 47, 'cond': 57, 'hx': 57, 'coil': 57, 'valve': 6, 'nozzle': 40, 'engine': 92, 'tank': 62, 'room': 62, 'tower': 77, 'dryer': 47, 'evap': 77, 'drum': 42, 'G': 54, 'M': 54}.get(kind, 50)
    if up: s += (ar(x, top-54, x, top-3, O, w=3) if upin else ar(x, top-3, x, top-54, O, w=3)) + lb(x+14, top-32, up, O, 'start')
    if dn: s += (ar(x, bot+56, x, bot+3, O, w=3) if dnin else ar(x, bot+3, x, bot+56, O, w=3)) + lb(x+14, bot+44, dn, O, 'start')
    if name and not inside: s += sm(x-h-6, bot+16, name, M, 'end') if up else sm(x, top-10, name, M)
    if tg: s += tags(tg, 356)
    return s

# ------------------------------------------------ energy split / sums
def flow(inp, out, loss=None, name='', tg=None, y=190):
    """Efficiency picture: band in -> useful band out, the rest lost."""
    s = p(f'M60 {y-45}H270V{y+45}H60L82 {y}Z', K, WELL) + lb(168, y+7, inp, K)
    s += p(f'M270 {y-45}H440V{y-58}L500 {y-12}L440 {y+34}V{y+21}H270Z', K, SAGE) + lb(368, y-6, out, G)
    s += p(f'M270 {y+21}H330Q352 {y+21} 352 {y+46}V{y+88}H366L340 {y+118}L314 {y+88}H328V{y+58}Q328 {y+45} 314 {y+45}H270Z', K, PEACH)
    if loss: s += lb(378, y+92, loss, R, 'start')
    if name: s += sm(168, y+70, name, M)
    if tg: s += tags(tg, 356)
    return s
def total(tot, parts, tg=None, y=175, h=80, w=420):
    """Bar: total length on top, parts inside. parts: [(label, weight)] """
    x = 280-w/2; S = sum(b for _, b in parts); s = dim(x, x+w, y-28, tot, K, off=-14)
    fills = [H, SAGE, SAND, BLUE, WELL, PEACH]; cols = [R, G, O, WL, K, R]
    for i, (l, b) in enumerate(parts):
        ww = w*b/S; s += rc(x, y, ww, h, fills[i % 6]); 
        z = 18 if len(re.sub(r'[_^{}]', '', l))*10 < ww-6 else 14
        s += lb(x+ww/2, y+h/2+7, l, cols[i % 6], z=z); x += ww
    if tg: s += tags(tg, y+h+70)
    return s
def ratio(top, bot, wt=0.6, tg=None, tn='', bn='', y=130):
    """Two bars compared: numerator over denominator."""
    s = rc(90, y, 380*wt, 66, H) + lb(90+190*wt, y+40, top, R) + rc(90, y+110, 380, 66, SAGE) + lb(280, y+150, bot, G)
    s += ln(80, y+88, 480, y+88, K, 2)
    if tn: s += sm(96+380*wt, y+40, tn, M, 'start')
    if bn: s += sm(280, y+198, bn, M)
    if tg: s += tags(tg, y+226)
    return s
def chain(items, y=200, tg=None):
    """Boxes in series. items: [(box, arrow label after it)]; first may be (None, label)."""
    n_ = sum(1 for b, _ in items if b); s = ''; L = 560-40; gap = 62 if n_ < 4 else 46
    bw = min(120, (L - gap*(n_+1))/n_); x = 280 - (n_*bw + (n_+1)*gap)/2
    lab = [l for _, l in items]; boxes = [b for b, _ in items if b]
    if items[0][0] is not None: lab = [''] + lab
    for i in range(n_+1):
        s += ar(x+3, y, x+gap-3, y, [G, O, O, O, R][min(i, 4)] if i < n_ else R, w=2.6)
        if i < len(lab) and lab[i]: s += lb(x+gap/2, y-(12 if i % 2 == 0 or n_ < 3 else -26), lab[i], K, z=16)
        x += gap
        if i < n_: s += rc(x, y-36, bw, 72, [H, SAGE, SAND, BLUE][i % 4], K, 8) + sm(x+bw/2, y+5, boxes[i], K); x += bw
    if tg: s += tags(tg, 350)
    return s
def two(kind, a, b, ka=0.8, kb=1.15, tg=None):
    """Same machine at two conditions: labels a on the left, b on the right."""
    s = ''
    for x, k, L, c in ((150, ka, a, G), (410, kb, b, R)):
        s += g(glyph(kind, 0, 0), f'translate({x} 185) scale({k})')
        for i, l in enumerate(L): s += lb(x, 300+i*24, l, c)
    s += ar(248, 185, 300, 185, K)
    if tg: s += tags(tg, 372)
    return s

# ------------------------------------------------ charts
class PL:
    def __init__(s, xa, xb, ya, yb, l=95, r=480, t_=75, b=335): s.xa, s.xb, s.ya, s.yb, s.l, s.r, s.t, s.b = xa, xb, ya, yb, l, r, t_, b
    def X(s, x): return s.l + (x-s.xa)/(s.xb-s.xa)*(s.r-s.l)
    def Y(s, y): return s.b - (y-s.ya)/(s.yb-s.ya)*(s.b-s.t)
    def ax(s, xl='x', yl='y'):
        x0 = s.X(max(s.xa, 0)) if s.xa <= 0 <= s.xb else s.l; y0 = s.Y(0) if s.ya <= 0 <= s.yb else s.b
        return ar(s.l-6, y0, s.r+18, y0, K, w=1.5) + ar(x0, s.b+6, x0, s.t-16, K, w=1.5) + lb(s.r+20, y0+24, xl, K, 'end', 17) + lb(x0-12, s.t-6, yl, K, 'end', 17)
    def f(s, fn, a=None, b=None, c=R, w=3, n_=90):
        a = s.xa if a is None else a; b = s.xb if b is None else b; pts = []
        for i in range(n_+1):
            x = a+(b-a)*i/n_; y = fn(x)
            if s.ya-1e-6 <= y <= s.yb+1e-6: pts.append((s.X(x), s.Y(y)))
        return pl(pts, c, w)
    def fill(s, fn, a, b, lo=0, c=H):
        g_ = lo if callable(lo) else (lambda x: lo)
        P1 = [(s.X(a+(b-a)*i/50), s.Y(fn(a+(b-a)*i/50))) for i in range(51)]; P2 = [(s.X(a+(b-a)*i/50), s.Y(g_(a+(b-a)*i/50))) for i in range(50, -1, -1)]
        return poly(P1+P2, c, 'none', 0)
    def pt(s, x, y, l='', c=K, dx=8, dy=-10, a='start', r=5): return dot(s.X(x), s.Y(y), c, r) + (lb(s.X(x)+dx, s.Y(y)+dy, l, c, a) if l else '')
    def px(s, x, y, l, c=G):  # drop to x axis with label
        y0 = s.Y(0) if s.ya <= 0 <= s.yb else s.b
        return dash(f'M{fmt(s.X(x))} {fmt(s.Y(y))}V{fmt(y0)}') + lb(s.X(x), y0+24, l, c, z=16)
    def py(s, x, y, l, c=G):
        x0 = s.X(0) if s.xa <= 0 <= s.xb else s.l
        return dash(f'M{fmt(s.X(x))} {fmt(s.Y(y))}H{fmt(x0)}') + lb(x0-8, s.Y(y)+6, l, c, 'end', 16)

def _seg(a, b, kind, k=1.4, n_=24):
    (x1, y1), (x2, y2) = a, b; out = []
    for i in range(n_+1):
        u = i/n_
        if kind == 'l': out.append((x1+(x2-x1)*u, y1+(y2-y1)*u))
        elif kind == 'h': x = x1+(x2-x1)*u; e = math.log(y1/y2)/math.log(x2/x1); out.append((x, y1*(x1/x)**e))
        elif kind == 'e': out.append((x1+(x2-x1)*u, y1*(y2/y1)**u))
    return out
CY = {
 'otto': (('V', 'P'), {1: (4.2, 1), 2: (1, 4.6), 3: (1, 8.2), 4: (4.2, 2)}, [(1, 2, 'h'), (2, 3, 'l'), (3, 4, 'h'), (4, 1, 'l')], (2, 3), (4, 1)),
 'diesel': (('V', 'P'), {1: (4.4, 1), 2: (0.9, 7.6), 3: (1.9, 7.6), 4: (4.4, 2.3)}, [(1, 2, 'h'), (2, 3, 'l'), (3, 4, 'h'), (4, 1, 'l')], (2, 3), (4, 1)),
 'dual': (('V', 'P'), {1: (4.4, 1), 2: (0.9, 5), 3: (0.9, 7.8), 4: (1.8, 7.8), 5: (4.4, 2.2)}, [(1, 2, 'h'), (2, 3, 'l'), (3, 4, 'l'), (4, 5, 'h'), (5, 1, 'l')], (3, 4), (5, 1)),
 'brayton': (('s', 'T'), {1: (1.2, 1.4), 2: (1.2, 3.6), 3: (4, 8), 4: (4, 3.4)}, [(1, 2, 'l'), (2, 3, 'e'), (3, 4, 'l'), (4, 1, 'e')], (2, 3), (4, 1)),
 'braytonPV': (('V', 'P'), {1: (3.4, 1.2), 2: (0.9, 7.4), 3: (1.9, 7.4), 4: (4.8, 1.2)}, [(1, 2, 'h'), (2, 3, 'l'), (3, 4, 'h'), (4, 1, 'l')], (2, 3), (4, 1)),
 'actual': (('s', 'T'), {1: (1.2, 1.4), '2s': (1.2, 3.8), '2a': (1.8, 4.6), 3: (4, 8), '4s': (4, 3.3), '4a': (4.6, 4.1)}, [(1, '2s', 'l'), ('2s', 3, 'e'), (3, '4s', 'l'), ('4s', 1, 'e')], None, None),
 'regen': (('s', 'T'), {1: (1, 1.2), 2: (1, 3), 5: (2.6, 5), 3: (4.3, 8.2), 4: (4.3, 5.2), 6: (2.7, 3.1)}, [(1, 2, 'l'), (2, 5, 'e'), (5, 3, 'e'), (3, 4, 'l'), (4, 6, 'e'), (6, 1, 'e')], (5, 3), (6, 1)),
 'carnot': (('s', 'T'), {1: (1.4, 6.8), 2: (4, 6.8), 3: (4, 2.2), 4: (1.4, 2.2)}, [(1, 2, 'l'), (2, 3, 'l'), (3, 4, 'l'), (4, 1, 'l')], (1, 2), (3, 4)),
 'rcarnot': (('s', 'T'), {1: (4, 2.2), 2: (4, 6.8), 3: (1.4, 6.8), 4: (1.4, 2.2)}, [(1, 2, 'l'), (2, 3, 'l'), (3, 4, 'l'), (4, 1, 'l')], None, None),
 'stirling': (('s', 'T'), {1: (2.2, 7), 2: (4.4, 7), 3: (3, 2.2), 4: (0.9, 2.2)}, [(1, 2, 'l'), (2, 3, 'e'), (3, 4, 'l'), (4, 1, 'e')], (1, 2), (3, 4)),
 'rankine': (('s', 'T'), {1: (4.2, 8.2), 2: (4.2, 2), 3: (1.2, 2), 4: (1.2, 2.7)}, None, None, None),
 'reheat': (('s', 'T'), {1: (3.7, 8), 2: (3.7, 4.2), 3: (4.6, 8), 4: (4.6, 2), 5: (1.2, 2), 6: (1.2, 2.7)}, None, None, None),
 'regenR': (('s', 'T'), {1: (4.2, 8.2), 2: (4.2, 4.2), 3: (4.2, 2), 4: (1.1, 2), 5: (1.1, 2.5), 6: (1.75, 4.2), 7: (1.75, 4.8)}, None, None, None),
 'vcr': (('h', 'P'), {1: (3.7, 2), 2: (4.7, 6.4), 3: (1.7, 6.4), 4: (1.7, 2)}, [(1, 2, 'l'), (2, 3, 'l'), (3, 4, 'l'), (4, 1, 'l')], None, None),
 'gasref': (('s', 'T'), {1: (4, 3.6), 2: (4, 8), 3: (1.5, 4.4), 4: (1.5, 1.6)}, [(1, 2, 'l'), (2, 3, 'e'), (3, 4, 'l'), (4, 1, 'e')], None, None),
 'recip': (('V', 'P'), {1: (4.6, 1.8), 2: (1.9, 6.8), 3: (0.8, 6.8), 4: (1.5, 1.8)}, [(1, 2, 'h'), (2, 3, 'l'), (3, 4, 'h'), (4, 1, 'l')], None, None),
}
def dome(P_, top=6.2, l=0.7, r=5.1, base=1.0):
    m = (l+r)/2
    return P_.f(lambda x: base + (top-base)*(1-((x-m)/((r-l)/2))**2)**0.75 if abs(x-m) < (r-l)/2 else base, l, r, M, 1.6)
def cyc(kind, lab=None, q=None, qr=None, px=None, py=None, hl=(), arrows=(), tg=None, xl=None, extra=''):
    """Cycle chart. lab: text at a state ({1:'T_1'}); px/py: state -> axis label; q/qr: heat labels; hl: thick segments [(a,b)]; arrows: [(a,b,label)] energy between two states."""
    (xn, yn), ptz, segs, qa, qo = CY[kind]; P_ = PL(0, 5.4, 0, 9, b=325 if not tg else 305); s = P_.ax(xl or xn, yn)
    lab = lab or {}
    if kind in ('rankine', 'reheat', 'regenR'):
        s += dome(P_, base=1.0)
        pl_ = {'rankine': [4, (1.85, 5), (3.55, 5), 1, 2, 3, 4], 'reheat': [6, (1.85, 5), (3.3, 5), 1, 2, 3, 4, 5, 6], 'regenR': [7, (2.0, 5.2), (3.5, 5.2), 1, 3, 4, 5, 6, 7]}[kind]
        pts = [(P_.X(a), P_.Y(b)) for a, b in [ptz[q_] if not isinstance(q_, tuple) else q_ for q_ in pl_]]
        s += pl(pts, R, 2.6)
        if kind == 'regenR': s += dash(f'M{P_.X(4.2)} {P_.Y(4.2)}H{P_.X(1.75)}', O)
    else:
        allp = []
        for a, b, k in segs: allp += [(P_.X(x), P_.Y(y)) for x, y in _seg(ptz[a], ptz[b], k)]
        s += poly(allp, H, 'none', 0)
        if kind == 'vcr': s = P_.ax(xl or xn, yn) + dome(P_, 8.2, 0.9, 4.3, 0.9)
        for a, b, k in segs: s += pl([(P_.X(x), P_.Y(y)) for x, y in _seg(ptz[a], ptz[b], k)], R if (a, b) in hl or not hl else M, 3.4 if (a, b) in hl else 2.4)
        if kind == 'actual': s += dash(f'M{P_.X(1.2)} {P_.Y(1.4)}L{P_.X(1.8)} {P_.Y(4.6)}', G, 2.2) + dash(f'M{P_.X(4)} {P_.Y(8)}L{P_.X(4.6)} {P_.Y(4.1)}', G, 2.2)
    for a, l in (px or {}).items(): s += P_.px(*ptz[a], l)
    for a, l in (py or {}).items(): s += P_.py(*ptz[a], l)
    cx = sum(x for x, _ in ptz.values())/len(ptz); cy = sum(y for _, y in ptz.values())/len(ptz)
    for k_, (x, y) in ptz.items():
        left = x < cx; up = y > cy
        dx, dy, an = (-9 if left else 9), (-8 if up else 20), ('end' if left else 'start')
        if kind in ('regenR',) and k_ in (5, 6): dx, dy, an = -9, 4, 'end'
        s += dot(P_.X(x), P_.Y(y), K, 4.5) + lb(P_.X(x)+dx, P_.Y(y)+dy, lab.get(k_, str(k_)), K, an, 16)
    def mid(e): (x1, y1), (x2, y2) = ptz[e[0]], ptz[e[1]]; return P_.X((x1+x2)/2), P_.Y((y1*y2)**.5 if 'l' not in [z for a, b, z in segs if (a, b) == tuple(e)] else (y1+y2)/2)
    if q and qa:
        x, y = mid(qa); v = abs(ptz[qa[0]][0]-ptz[qa[1]][0]) < .1
        s += (ar(x-52, y, x-6, y, O, w=3) + lb(x-56, y+6, q, O, 'end')) if v else (ar(x-20, y-46, x-6, y-6, O, w=3) + lb(x-22, y-50, q, O))
    if qr and qo:
        x, y = mid(qo); v = abs(ptz[qo[0]][0]-ptz[qo[1]][0]) < .1
        s += (ar(x+24, y, x+58, y, G, w=3) + lb(x+62, y+6, qr, G, 'start')) if v else (ar(x+2, y+6, x+16, y+40, G, w=3) + lb(x+24, y+40, qr, G, 'start'))
    for a, b, l in arrows:
        (x1, y1), (x2, y2) = ptz[a], ptz[b]
        if abs(x1-x2) < .15: s += ar(P_.X(x1)+26, P_.Y(y1), P_.X(x1)+26, P_.Y(y2), O, w=2.4) + lb(P_.X(x1)+36, (P_.Y(y1)+P_.Y(y2))/2+6, l, O, 'start')
        else: yy = min(P_.b-8, max(P_.Y(y1), P_.Y(y2)) + (22 if y1 < cy else -22)); s += dim(min(P_.X(x1), P_.X(x2)), max(P_.X(x1), P_.X(x2)), yy, l, O, off=20 if y1 < cy else -10)
    if tg: s += tags(tg, 366)
    return s + (extra(P_) if callable(extra) else extra)
def proc(k, xl='V', yl='P', area='W', q=None, l1='1', l2='2', p1=(1, 7.6), p2=(4.3, 2), px=None, py=None, hz=False, tg=None):
    """One process 1->2 on a P-V (or T-s) chart. k: 'h' curve, 'l' line. hz: shade to the P axis (steady flow)."""
    P_ = PL(0, 5.4, 0, 9, b=325 if not tg else 305); pts = _seg(p1, p2, k); X = [(P_.X(a), P_.Y(b)) for a, b in pts]
    s = P_.ax(xl, yl)
    if area: s += poly(X + ([(P_.X(0), X[-1][1]), (P_.X(0), X[0][1])] if hz else [(X[-1][0], P_.b), (X[0][0], P_.b)]), H, 'none', 0)
    s += pl(X, R, 3.2) + dot(*X[0], K) + dot(*X[-1], K) + lb(X[0][0]+8, X[0][1]-10, l1, K, 'start') + lb(X[-1][0]+10, X[-1][1]-6, l2, K, 'start')
    mx = sum(a for a, _ in X)/len(X); my = P_.b
    if area: s += lb((P_.X(0)+X[len(X)//2][0])/2 if hz else mx, (X[0][1]+X[-1][1])/2+6 if hz else P_.b-24, area, R)
    for a, l in (px or {}).items(): s += P_.px(*(p1 if a == 1 else p2), l)
    for a, l in (py or {}).items(): s += P_.py(*(p1 if a == 1 else p2), l)
    if q: s += ar(X[12][0]+66, X[12][1]-46, X[12][0]+10, X[12][1]-6, O, w=3) + lb(X[12][0]+72, X[12][1]-48, q, O, 'start')
    if tg: s += tags(tg, 366)
    return s

def psy(pts, links=(), px=None, py=None, hd=None, tg=None, extra=''):
    """Psychrometric chart. pts {name:(x,y)} x 0..10 (dry bulb), y 0..10 (W). px/py: axis labels; hd: enthalpy labels {name:'h_a'}."""
    P_ = PL(0, 10, 0, 10, l=70, r=450, b=320 if not tg else 300); f = lambda x: 0.6*math.exp(0.285*x)
    s = P_.f(f, 0, 9.8, G, 2.4) + ar(64, P_.b, 470, P_.b, K, w=1.5) + ar(450, P_.b+6, 450, 62, K, w=1.5) + lb(470, P_.b+26, 't_{db}', K, 'end', 17) + lb(462, 72, 'W', K, 'start', 17)
    for a, b in links: s += ar(P_.X(pts[a][0]), P_.Y(pts[a][1]), P_.X(pts[b][0]), P_.Y(pts[b][1]), R, w=2.8)
    for a, l in (px or {}).items(): s += dash(f'M{P_.X(pts[a][0])} {P_.Y(pts[a][1])}V{P_.b}') + lb(P_.X(pts[a][0]), P_.b+22, l, G, z=15)
    for a, l in (py or {}).items(): s += dash(f'M{P_.X(pts[a][0])} {P_.Y(pts[a][1])}H450') + lb(458, P_.Y(pts[a][1])+6, l, G, 'start', 15)
    for a, l in (hd or {}).items():
        x, y = pts[a]; s += dash(f'M{P_.X(x)} {P_.Y(y)}L{P_.X(max(.2, x-3.4))} {P_.Y(y+3.0)}', O) + lb(P_.X(max(.2, x-3.4))-6, P_.Y(y+3.0)-4, l, O, 'end', 16)
    for a, (x, y) in pts.items(): s += dot(P_.X(x), P_.Y(y), K, 5) + lb(P_.X(x)+9, P_.Y(y)+18, a, K, 'start', 16)
    if tg: s += tags(tg, 362)
    return s + extra

# ------------------------------------------------ coefficient picker
# ------------------------------------------------ equations as text, measured with the real font
def _fonts():
    from PIL import ImageFont
    for f in (os.path.expanduser('~/.fonts/space-grotesk-latin-600-normal.ttf'),):
        if os.path.exists(f): return ImageFont.truetype(f, 100)
_F100 = _fonts()
def tw(s, z=18):
    """Width of a label, with _sub and ^super at 70 %."""
    def w(q, k): return sum((_F100.getlength(c) if _F100 and ord(c) < 0x250 else 62) for c in q)*z*k/100
    n_ = 0; p_ = 0
    for m in re.finditer(r'[_^](\{[^}]*\}|\([^)]*\)|.)', s): n_ += w(s[p_:m.start()], 1) + w(m[1].strip('{}'), .7); p_ = m.end()
    return n_ + w(s[p_:], 1)
_SUP = dict(zip('⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ', '0123456789−+n'))
def sup(t):
    """Unicode superscripts -> ^{..}, so every exponent is drawn in the label font."""
    return re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+', lambda m: '^{'+''.join(_SUP[c] for c in m[0])+'}', t)
CC = [R, G, O, WL, '#8A5AA8', M]
def rich(x, y, toks, z=22):
    toks = [(sup(q[0]), q[1]) if isinstance(q, tuple) else sup(q) for q in toks]
    return _rich(x, y, toks, z)
def _rich(x, y, toks, z):
    """One centred line of text with coloured parts; keeps natural spacing."""
    out = ''.join(f'<tspan fill="{CC[q[1] % 6]}">{sb(q[0])}</tspan>' if isinstance(q, tuple) else sb(q) for q in toks)
    return f'<text x="{fmt(x)}" y="{fmt(y)}" fill="{K}" font-size="{z}" font-weight="600" font-family="{SANS}" font-style="normal" text-anchor="middle">{out}</text>'
def steps(L, y0=100, gap=36, z=22, x=280):
    """Working shown step by step: every step sits in its own box, arrows run from box to box.
    L: list of rows; a row is a list of boxes, a box is a list of tokens."""
    s = ''; h = z+26; row = y0
    for i, boxes in enumerate(L):
        W_ = [tw(sup(''.join(q[0] if isinstance(q, tuple) else q for q in b)), z)+36 for b in boxes]; X_ = x-(sum(W_)+16*(len(W_)-1))/2; C_ = []
        for b, w in zip(boxes, W_):
            c = CC[b[0][1] % 6] if len(b) == 1 and isinstance(b[0], tuple) else '#D8D5CA'
            s += rc(X_, row, w, h, W, c, 10, 1.4) + rich(X_+w/2, row+h/2+z*.33, b, z); C_.append(X_+w/2); X_ += w+16
        if i+1 < len(L):
            n_ = len(L[i+1]); nxt = L[i+1]
            if n_ == 1 or len(boxes) == n_ == 1: s += ar(x, row+h+3, x, row+h+gap-3, K, w=1.8)
            else:
                V = [tw(sup(''.join(q[0] if isinstance(q, tuple) else q for q in b)), z)+36 for b in nxt]; q_ = x-(sum(V)+16*(n_-1))/2
                for b, w in zip(nxt, V): cx_ = q_+w/2; k_ = CC[b[0][1] % 6] if isinstance(b[0], tuple) else K; s += ar(x+(cx_-x)*.35, row+h+3, x+(cx_-x)*.8, row+h+gap-3, k_ if k_ in MK else K, w=1.8); q_ += w+16
        row += h+gap
    return s
def pick(gen, ex, res=None, y=120, fig='', sub=None):
    """Where each letter comes from. gen / ex: same-length lists of tokens; a token written as ('A', c) is a coefficient
    (c = colour index); plain strings are ink. res: list of (text, colour index) shown at the bottom."""
    raw = lambda q: sup(q[0] if isinstance(q, tuple) else q)
    fs = 24
    def cols(z):
        o = []
        P_ = list(zip(gen, ex)); hugs = lambda i: i < len(P_) and (raw(P_[i][0])[:1] in ('^', '_') or raw(P_[i][1])[:1] in ('^', '_'))
        for i, (a, b) in enumerate(P_): o.append(max(tw(raw(a), z), tw(raw(b), z)) + (2 if hugs(i+1) else z*.24 if hugs(i) else z*.34))
        return o
    while sum(cols(fs)) > 500 and fs > 15: fs -= 1
    cw = cols(fs); x = 280 - sum(cw)/2; s = ''
    for a, b, w in zip(gen, ex, cw):
        col = CC[a[1] % 6] if isinstance(a, tuple) else K
        s += lb(x+w/2, y, raw(a), col, z=fs) + lb(x+w/2, y+74, raw(b), col, z=fs)
        if isinstance(a, tuple): s += ar(x+w/2, y+14, x+w/2, y+44, col if col in MK else K, w=1.8)
        x += w
    if sub: s += lb(280, y+112, sub, M, z=15)
    if res:
        z = 17
        while sum(tw(a, z)+26 for a, _ in res)+8*(len(res)-1) > 520 and z > 12: z -= 1
        W_ = [tw(a, z)+26 for a, _ in res]; x = 280-(sum(W_)+8*(len(res)-1))/2; yy = y + (160 if sub else 140)
        for (a, i), w in zip(res, W_):
            c = CC[i % 6] if i is not None else K
            s += rc(x, yy-20, w, 34, W, c, 8, 1.6) + lb(x+w/2, yy+3, a, c, z=z); x += w+8
    return s + fig

# ------------------------------------------------ circuits
def res(x, y, l='', v=False, c=K, below=False):
    """Resistor centred at x,y (horizontal, or vertical when v)."""
    if v: return rc(x-9, y-24, 18, 48, W, c) + (lb(x+18, y+6, l, c, 'start', 17) if l else '')
    return rc(x-26, y-9, 52, 18, W, c) + (lb(x, y+30 if below else y-16, l, c, z=17) if l else '')
def machine(kind='shunt', motor=False, E_='E', V='V_L', Ia='I_a', Ish='I_{sh}', IL='I_L', Ra="R_a'", Rsh='R_{sh}', Rse='R_{se}', Ise='', tg=None):
    """DC machine circuit: series / shunt / long / short / sep."""
    y1, y2 = 110, 300; xa = 120; xl = 470; s = ln(xa, y1, xl, y1, K, 2) + ln(xa, y2, xl, y2, K, 2) + ln(xa, y1, xa, y2, K, 2)
    s += ci(xa, 245, 26, H) + lb(xa, 252, E_, R, z=17) + res(xa, 160, '', True) + lb(xa-16, 166, Ra, K, 'end', 17)
    f = 1 if not motor else -1
    s += (ar(xa+58, y1-10, xa+100, y1-10, G) if f > 0 else ar(xa+100, y1-10, xa+58, y1-10, G)) + lb(xa+52, y1-16, Ia, G, 'end', 17).replace('end', 'middle')
    if kind in ('shunt', 'long', 'short'):
        xs = {'shunt': 290, 'long': 350, 'short': 235}[kind]
        s += ln(xs, y1, xs, y2, K, 2) + res(xs, 205, Rsh, True, O) + ar(xs-16, 130, xs-16, 168, O) + lb(xs-22, 156, Ish, O, 'end', 17)
    if kind in ('series', 'long', 'short'):
        xr = {'series': 290, 'long': 275, 'short': 330}[kind]; s += res(xr, y1, Rse, False, WL, True)
        if Ise: s += lb(xr, y1-20, Ise, WL, z=16)
    s += (ar(405, y1-10, 450, y1-10, R) if f > 0 else ar(450, y1-10, 405, y1-10, R)) + lb(428, y1-18, IL, R, z=17)
    s += (ln(xl, y1, xl, y2, K, 2) + res(xl, 205, '', True, G) if not motor else dot(xl, y1, K, 5) + dot(xl, y2, K, 5) + ar(xl, y1+14, xl, y2-14, G, True)) + lb(xl+18, 211, V, G, 'start', 17)
    if kind == 'sep': s += p('M225 230h16a8 8 0 0 1 0 16a8 8 0 0 1 0 16h-16', O, w=2) + sm(236, 284, 'field', O)
    if tg: s += tags(tg, 352)
    return s
def circuit(series=True, lab=('R_1', 'R_2'), src='V', cur=None, cap=False):
    y1, y2 = 110, 300; s = ln(100, y1, 460, y1, K, 2) + ln(100, y2, 460, y2, K, 2) + ln(100, y1, 100, y2, K, 2) + ci(100, 205, 24, H) + lb(100, 211, src, R, z=16)
    def el_(x, y, l, v):
        if cap: return (rc(x-14, y-5, 28, 10, W, W) + ln(x-16, y-5, x+16, y-5, K, 3) + ln(x-16, y+5, x+16, y+5, K, 3) + lb(x+24, y+6, l, K, 'start', 17)) if v else (rc(x-5, y-14, 10, 28, W, W) + ln(x-5, y-16, x-5, y+16, K, 3) + ln(x+5, y-16, x+5, y+16, K, 3) + lb(x, y-24, l, K, z=17))
        return res(x, y, l, v)
    n_ = len(lab)
    if series:
        s += ln(460, y1, 460, y2, K, 2)
        for i, l in enumerate(lab): s += el_(180+ i*(200/max(1, n_-1)), y1, l, False)
        if cur: s += ar(300, y2-12, 240, y2-12, G) + lb(270, y2-22, cur[0], G)
    else:
        for i, l in enumerate(lab):
            x = 240 + i*(220/max(1, n_-1)); s += ln(x, y1, x, y2, K, 2) + el_(x, 205, l, True)
            if cur and i+1 < len(cur): s += ar(x-14, 125, x-14, 160, G) + lb(x-20, 150, cur[i+1], G, 'end', 16)
        if cur: s += ar(130, y1-10, 180, y1-10, G) + lb(155, y1-20, cur[0], G)
    return s

# ------------------------------------------------ hydraulics
def pipe(L='L', D='D', v='v', hl='h_L', tg=None, f=None, roof=True):
    s = rc(90, 190, 380, 60, BLUE, 'none') + ln(90, 190, 470, 190, K, 3) + ln(90, 250, 470, 250, K, 3)
    s += ar(130, 220, 200, 220, WL if WL in MK else G, w=3) + lb(210, 226, v, G, 'start')
    if D: s += vdim(420, 190, 250, D, K)
    if L: s += dim(90, 470, 282, L, K)
    if hl:
        s += rc(114, 110, 12, 80, W, K) + rc(116, 124, 8, 66, BLUE, 'none') + rc(344, 110, 12, 80, W, K) + rc(346, 164, 8, 26, BLUE, 'none') + dash('M126 124H350') + vdim(330, 124, 164, hl, R, -1)
    if f: s += lb(280, 180, f, R)
    if tg: s += tags(tg, 356)
    return s
def reservoir(lab, tg=None):
    """Two tanks and a pump: lab keys zs, zd, H, hf, Ps, Pd, Q."""
    s = tank(60, 250, 120, 80, .7) + tank(390, 90, 110, 80, .7) + p('M150 300V318H250', K, w=7) + p('M150 300V318H250', BLUE, w=4) + p('M300 318H365V80H420V110', K, w=7) + p('M300 318H365V80H420V110', BLUE, w=4) + pump_sym(275, 318, 26, H)
    if 'H' in lab: s += vdim(330, 114, 274, lab['H'], R, -1) + dash('M180 274H340') + dash('M330 114H390')
    if 'Q' in lab: s += ar(200, 298, 240, 298, G) + lb(212, 290, lab['Q'], G)
    for k, x, y in (('Ps', 100, 242), ('Pd', 470, 82)):
        if k in lab: s += lb(x, y, lab[k], O)
    if 'P' in lab: s += lb(275, 368, lab['P'], O) + ar(275, 382, 275, 350, O) if False else lb(275, 370, lab['P'], O)
    if tg: s += tags(tg, 388)
    return s

# ------------------------------------------------ solids (2.5-D)
def cylinder(x, y, r, h, ry=None, fill=H, hid=True):
    ry = ry or r*.28; s = p(f'M{x-r} {y}V{y+h}A{r} {ry} 0 0 0 {x+r} {y+h}V{y}', K, fill) + el(x, y, r, ry, W)
    return s + (dash(f'M{x-r} {y+h}A{r} {ry} 0 0 1 {x+r} {y+h}') if hid else '')
def frustum(x, y, r1, r2, h, fill=H):
    a, b = r1*.28, r2*.28; s = p(f'M{x-r1} {y}L{x-r2} {y+h}A{r2} {b} 0 0 0 {x+r2} {y+h}L{x+r1} {y}', K, fill)
    return s + (el(x, y, r1, a, W) if r1 > 1 else '') + dash(f'M{x-r2} {y+h}A{r2} {b} 0 0 1 {x+r2} {y+h}')
def box3(x, y, w, h, d, fill=H):
    return poly([(x, y), (x+w, y), (x+w, y+h), (x, y+h)], fill) + poly([(x, y), (x+d, y-d*.6), (x+w+d, y-d*.6), (x+w, y)], W) + poly([(x+w, y), (x+w+d, y-d*.6), (x+w+d, y+h-d*.6), (x+w, y+h)], WELL)
def sphere(x, y, r, fill=H): return ci(x, y, r, fill) + dash(f'M{x-r} {y}A{r} {r*.28} 0 0 1 {x+r} {y}') + p(f'M{x-r} {y}A{r} {r*.28} 0 0 0 {x+r} {y}', M, w=1.2)

# ------------------------------------------------ triangles
def rtri(a='a', b='b', c='c', th='θ', tg=None, x0=130, y0=310, w=290, h=190):
    s = poly([(x0, y0), (x0+w, y0), (x0+w, y0-h)], H) + p(f'M{x0+w-16} {y0}v-16h16', K, w=1.2)
    if a: s += lb(x0+w+14, y0-h/2+6, a, G, 'start')
    if b: s += lb(x0+w/2, y0+28, b, O)
    if c: s += lb(x0+w/2-14, y0-h/2-14, c, R, 'end')
    if th: s += adim(x0, y0, 52, -math.degrees(math.atan2(h, w)), 0, th, K, 74)
    if tg: s += tags(tg, 366)
    return s
def otri(lab, tg=None, pts=((110, 300), (450, 300), (330, 110))):
    """Oblique triangle; lab keys a b c (sides opposite A B C), A B C (vertices), aA aB aC (angles)."""
    A, B, C = pts; s = poly(pts, H)
    mid = lambda p_, q_: ((p_[0]+q_[0])/2, (p_[1]+q_[1])/2)
    if 'c' in lab: m = mid(A, B); s += lb(m[0], m[1]+28, lab['c'], O)
    if 'b' in lab: m = mid(A, C); s += lb(m[0]-12, m[1]-10, lab['b'], G, 'end')
    if 'a' in lab: m = mid(B, C); s += lb(m[0]+14, m[1]-4, lab['a'], R, 'start')
    for k, q_, dx, dy in (('A', A, -14, 8), ('B', B, 14, 8), ('C', C, 0, -14)):
        if k in lab: s += lb(q_[0]+dx, q_[1]+dy, lab[k], K)
    ang = lambda o, q_: math.degrees(math.atan2(q_[1]-o[1], q_[0]-o[0]))
    if 'aA' in lab: s += adim(*A, 40, ang(A, C), 0, lab['aA'], K, 60)
    if 'aB' in lab: s += adim(*B, 34, 180, 180+math.degrees(math.atan2(B[1]-C[1], B[0]-C[0])), lab['aB'], K, 54)
    if 'aC' in lab: s += adim(*C, 34, ang(C, B), ang(C, A), lab['aC'], K, 56)
    if tg: s += tags(tg, 366)
    return s

# ------------------------------------------------ beams / members
def beam(sup, load, lab, M_=None, d=None, L='L', sec=False, tg=None):
    """sup: ss | cant | fix ; load: P (end/mid) | w | tri | couple | mid. lab: load label; M_: moment label; d: deflection label."""
    x1, x2, y = 100, 460, 190; s = ''
    cur = {'ss': lambda u: math.sin(math.pi*u), 'cant': lambda u: u*u*(3-u)/2, 'fix': lambda u: (1-math.cos(2*math.pi*u))/2}[sup]
    if d: s += pl([(x1+(x2-x1)*i/40, y+8+46*cur(i/40)) for i in range(41)], R, 2).replace('fill="none"', 'fill="none" stroke-dasharray="6 4"')
    s += rc(x1, y-8, x2-x1, 16, H)
    if sup == 'ss': s += pin_support(x1, y+8) + roller_support(x2, y+8)
    if sup in ('cant', 'fix'): s += wallv(x1, y-50, y+50)
    if sup == 'fix': s += wallv(x2, y-50, y+50, 1)
    if load in ('P', 'mid'):
        xp = x2-4 if (sup == 'cant' and load == 'P') else (x1+x2)/2; s += ar(xp, y-80, xp, y-10, G, w=3) + lb(xp+12, y-58, lab, G, 'start')
    if load == 'w': s += ln(x1, y-52, x2, y-52, G, 2) + ''.join(ar(x, y-52, x, y-10, G, w=1.6) for x in range(x1+4, x2, 32)) + lb((x1+x2)/2, y-62, lab, G)
    if load == 'tri':
        n_ = 11; mx = (lambda u: 1-u) if sup == 'cant' else (lambda u: u)
        s += pl([(x1+(x2-x1)*i/40, y-10-56*mx(i/40)) for i in range(41)], G, 2) + ''.join(ar(x1+(x2-x1)*i/n_, y-10-56*mx(i/n_), x1+(x2-x1)*i/n_, y-10, G, w=1.6) for i in range(n_+1) if mx(i/n_) > .15) + lb(x1+24 if sup == 'cant' else x2-24, y-76, lab, G)
    if load == 'couple': s += arc_ar(x2, y, 34, 150, -60, G) if False else arc_ar(x2-2, y, 36, 120, -70, G) + lb(x2+40, y-28, lab, G, 'start')
    if L: s += dim(x1, x2, y+92, L, K)
    if M_:
        xm = x1+14 if sup in ('cant', 'fix') else (x1+x2)/2; s += arc_ar(xm, y, 26, 230, 130, O) if sup != 'ss' else arc_ar(xm, y, 24, 200, -20, O); s += lb(xm+(24 if sup != 'ss' else -30), y+(38 if sup != 'ss' else 32), M_, O, 'start' if sup != 'ss' else 'end')
    if d:
        xm = x2 if sup == 'cant' else (x1+x2)/2; s += vdim(xm+(16 if sup == 'cant' else 40), y+8, y+54, d, R)
    if tg: s += tags(tg, 356)
    return s
def shaft(lab, hollow=False, tg=None):
    """Cantilevered shaft: lab keys D (or Do, Di), T, M, L, tau, th, N, P, F."""
    s = wallv(110, 130, 270) + p('M110 160H380A18 40 0 0 1 380 240H110Z', K, H) + el(380, 200, 18, 40, W) + cl(96, 200, 420, 200)
    if hollow: s += el(380, 200, 9, 21, WELL)
    if 'D' in lab: s += vdim(440, 160, 240, lab['D'], K) + dash('M380 160H446M380 240H446', M, .9)
    if 'Di' in lab: s += vdim(416, 179, 221, '', G) + leader(452, 262, 418, 215, lab['Di'], 'start', G, 18)
    if 'T' in lab: s += arc_ar(344, 200, 56, -62, 62, R, 3) if False else p('M330 146C352 160 352 240 330 254', R, w=3, x='marker-end="url(#r)"') + lb(328, 138, lab['T'], R)
    if 'M' in lab: s += p('M190 130Q240 96 290 130', O, w=3, x='marker-end="url(#o)"') + lb(240, 100, lab['M'], O)
    if 'L' in lab: s += dim(110, 380, 292, lab['L'], K)
    if 'tau' in lab: s += ar(200, 162, 240, 162, G) + ar(240, 172, 200, 172, G) + lb(220, 190, lab['tau'], G, z=17)
    if 'th' in lab: s += ln(380, 200, 392, 168, O, 2) + ln(380, 200, 372, 166, O, 2) + lb(384, 154, lab['th'], O)
    if 'F' in lab: s += ar(400, 200, 470, 200, G, w=3) + lb(478, 206, lab['F'], G, 'start')
    if tg: s += tags(tg, 352)
    return s
def mohr(lab, extra='', tg=None):
    """Mohr circle: lab keys s1 s2 tau sx sy txy C R th."""
    y = 220; cx, r = 300, 92; s = ar(90, y, 500, y, K, w=1.5) + ar(130, 340, 130, 80, K, w=1.5) + lb(500, y+24, 'σ', K) + lb(118, 88, 'τ', K, 'end') + ci(cx, y, r, H, R, 2.4) + dot(cx, y, K, 4)
    X = (cx+70, y-60); Y_ = (cx-70, y+60)
    if 's1' in lab: s += dot(cx+r, y) + lb(cx+r+10, y-10, lab['s1'], R, 'start')
    if 's2' in lab: s += dot(cx-r, y) + lb(cx-r-10, y-10, lab['s2'], R, 'end')
    if 'tau' in lab: s += ln(cx, y, cx, y-r, O, 2.6) + dot(cx, y-r, O) + lb(cx-8, y-r-12, lab['tau'], O)
    if 'sx' in lab: s += ln(*X, *Y_, G, 2) + dot(*X, G) + dot(*Y_, G) + dash(f'M{X[0]} {X[1]}V{y}M{Y_[0]} {Y_[1]}V{y}') + lb(X[0]-2, y+22, lab['sx'], G) + lb(Y_[0], y-12, lab['sy'], G)
    if 'txy' in lab: s += lb(X[0]+10, y-28, lab['txy'], G, 'start')
    if 'th' in lab: s += adim(cx, y, 34, -40.6, 0, lab['th'], O, 54)
    if tg: s += tags(tg, 366)
    return s + extra
def column(lab, tg=None, ends='pin', sec='circ'):
    s = ar(200, 70, 200, 112, R, w=3) + lb(214, 92, lab.get('P', 'P'), R, 'start') + rc(168, 114, 64, 10, WELL) + p('M200 126Q252 220 200 314', K, w=9) + p('M200 126Q252 220 200 314', PEACH, w=5) + dash('M200 126V314') + rc(168, 316, 64, 10, WELL) + ground(156, 244, 326)
    if 'L' in lab: s += vdim(138, 126, 314, lab['L'], K, -1)
    if 'd' in lab: s += dim(200, 226, 226, '', O) + lb(238, 226, lab['d'], O, 'start')
    x = 390
    if sec == 'circ' and ('D' in lab or 'k' in lab): s += ci(x, 210, 48, H) + cl(x-66, 210, x+66, 210)
    if sec == 'circ' and 'D' in lab: s += dim(x-48, x+48, 280, lab['D'], G)
    if sec == 'rect': s += rc(x-30, 160, 60, 100, H) + dim(x-30, x+30, 282, lab.get('h', 'h'), G) + vdim(x+46, 160, 260, lab.get('b', 'b'), K)
    for i, k in enumerate(('k', 'A', 'I')):
        if k in lab: s += lb(x if k != 'I' else x+72, 204 if k != 'I' else 204, lab[k], [O, R, M][i]) if k != 'k' or 'A' not in lab else lb(x+58, 200, lab[k], O, 'start')
    if tg: s += tags(tg, 366)
    return s

# ------------------------------------------------ transmission parts
def thinl(d): return p(d, M, w=1)
def dia(x, y, r, l, c, ang=0, k=.56, off=14):
    """Diameter arrow through the centre, label beside it."""
    a = math.radians(ang); u, v = math.cos(a), math.sin(a); lx, ly = x-u*r*k, y-v*r*k
    return ar(x-u*r, y-v*r, x+u*r, y+v*r, c, True, 1.8)+(lb(lx, ly-off, l, c) if abs(u) > .5 else lb(lx+10, ly+6, l, c, 'start'))
def gears(lab, tg=None, r1=54, r2=92, T1=14, T2=24, y=200):
    """Meshing pair with real teeth. lab: D1 D2 T1 T2 N1 N2 C P1 P2 Ft Fr."""
    x1 = 280-(r1+r2)/2-14; x2 = x1+r1+r2; m = 2*(r1+r2)/(T1+T2); r1, r2 = m*T1/2, m*T2/2; a = m*.85
    s = gear(x1, y, r1, T1, H, rot=0)+gear(x2, y, r2, T2, SAGE, rot=mate(0, T1, 0, T2))
    if 'D1' in lab: s += dia(x1, y, r1, lab['D1'], R)
    if 'D2' in lab: s += dia(x2, y, r2, lab['D2'], G, 180)
    if 'T1' in lab: s += lb(x1-r1-a-12, y+6, lab['T1'], R, 'end') if 'N1' not in lab else lb(x1, y+r1+a+26, lab['T1'], R)
    if 'T2' in lab: s += lb(x2+r2+a+12, y+6, lab['T2'], G, 'start') if 'N2' not in lab else lb(x2, y+r2+a+26, lab['T2'], G)
    if 'N1' in lab: s += arc_ar(x1, y, r1+a+12, 120, 210, R)+lb(x1-r1-26, y+54, lab['N1'], R, 'end')
    if 'N2' in lab: s += arc_ar(x2, y, r2+a+12, 60, -20, G)+lb(x2+r2+26, y+62, lab['N2'], G, 'start')
    if 'C' in lab: s += dim(x1, x2, y+r2+a+26, lab['C'], K)+thinl(f'M{x1:.1f} {y+r1+a+6:.1f}V{y+r2+a+34:.1f}M{x2:.1f} {y+r2+a+6:.1f}V{y+r2+a+34:.1f}')
    if 'P1' in lab: s += ar(x1-112, y-r1, x1-r1+2, y-r1+30, R, w=3)+lb(x1-106, y-r1-12, lab['P1'], R)
    if 'P2' in lab: s += ar(x2+r2+a+4, y-34, x2+r2+a+58, y-48, G, w=3)+lb(x2+r2+46, y-62, lab['P2'], G)
    xp = x1+r1
    if 'Ft' in lab: s += ar(xp, y, xp, y-88, O, w=3.2)+lb(xp-8, y-94, lab['Ft'], O)
    if 'Fr' in lab: s += ar(xp, y, xp-38, y, K, w=3)+lb(xp-28, y-9, lab['Fr'], K)
    if tg: s += tags(tg, 366 if 'C' not in lab else 386)
    return s
def tooth(lab, tg=None):
    """One gear tooth, large; only the lines the dimensions need. lab: a d c Wh Wk t p L Ft b"""
    yt, yp, yr = 100, 180, 290; s = '<!--gear-->'+p(f'M90 {yr}H190Q208 {yr} 214 260L240 {yt+8}Q242 {yt} 250 {yt}H310Q318 {yt} 320 {yt+8}L346 260Q352 {yr} 370 {yr}H470V330H90Z', K, H)
    if 'a' in lab or 'd' in lab: s += p(f'M210 {yp}H420', O, w=1.4)
    if 'a' in lab: s += thinl(f'M322 {yt}H420')+vdim(410, yt, yp, lab['a'], R)
    if 'd' in lab: s += vdim(410, yp, yr, lab['d'], G)
    if 'Wh' in lab: s += thinl(f'M120 {yt}H238')+vdim(130, yt, yr, lab['Wh'], K, -1)
    if 'Wk' in lab: s += thinl(f'M120 {yt}H238M120 {yr-22}H206')+vdim(130, yt, yr-22, lab['Wk'], K, -1)
    if 'c' in lab: s += vdim(440, yr-22, yr, lab['c'], G)+thinl(f'M356 {yr-22}H450')
    if 't' in lab: s += dim(228, 332, yp, '', O)+lb(280, yp-10, lab['t'], O)
    if 'tb' in lab: s += dim(208, 352, yr+18, lab['tb'], K)
    if 'Ft' in lab: s += ar(420, yt+12, 324, yt+12, R, w=3.4)+lb(426, yt+18, lab['Ft'], R, 'start')
    if 'L' in lab: s += thinl(f'M166 {yt+12}H236')+vdim(176, yt+12, yr-10, lab['L'], K, -1)
    if tg: s += tags(tg, 366)
    return s
def belt(lab, cross=False, tg=None, kind='belt'):
    """Two pulleys. lab: D1 D2 C F1 F2 th N1 N2 v b t"""
    x1, x2, y, r1, r2 = 150, 400, 200, 42, 74; col = O
    s = pulley(x1, y, r1) + pulley(x2, y, r2)
    if not cross: s += belt_open((x1, y), r1, (x2, y), r2, col, 4)
    else:
        D_ = x2-x1; b_ = math.acos((r1+r2)/D_); q_ = lambda cx, r, a: (cx+r*math.cos(a), y+r*math.sin(a))
        for sg in (1, -1): a_ = q_(x1, r1, sg*b_); c_ = q_(x2, r2, math.pi+sg*b_); s += ln(*a_, *c_, col, 4)
        A_ = q_(x1, r1, b_); B_ = q_(x1, r1, -b_); s += p(f'M{fmt(A_[0])} {fmt(A_[1])}A{r1} {r1} 0 1 1 {fmt(B_[0])} {fmt(B_[1])}', col, w=4)
        A_ = q_(x2, r2, math.pi-b_); B_ = q_(x2, r2, math.pi+b_); s += p(f'M{fmt(A_[0])} {fmt(A_[1])}A{r2} {r2} 0 1 0 {fmt(B_[0])} {fmt(B_[1])}', col, w=4)
    if 'D1' in lab: s += dim(x1-r1, x1+r1, y-r1-46, lab['D1'], K, off=-10)
    if 'D2' in lab: s += dim(x2-r2, x2+r2, y-r2-18, lab['D2'], K, off=-10)
    if 'C' in lab: s += dim(x1, x2, y+r2+26, lab['C'], K) + dash(f'M{x1} {y}V{y+r2+30}M{x2} {y}V{y+r2+30}')
    if 'F1' in lab: s += ar(300, 130, 230, 146, R, w=3) + lb(258, 124, lab['F1'], R)
    if 'F2' in lab: s += ar(230, 258, 300, 274, G, w=3) + lb(254, 288, lab['F2'], G)
    if 'th' in lab: s += arc_ar(x1, y, r1+14, 100, 258, R, two=True) + lb(x1-r1-24, y+6, lab['th'], R, 'end')
    if 'N1' in lab: s += lb(x1, y+r1+28, lab['N1'], R)
    if 'N2' in lab: s += lb(x2, y+r2+(28 if 'C' not in lab else 60), lab['N2'], G)
    if 'v' in lab: s += lb(330, 118, lab['v'], O)
    if tg: s += tags(tg, 366)
    return s
def cone(lab, tg=None):
    """Cone clutch section. lab: a D d b F Fn Rm"""
    s = poly([(190, 110), (340, 160), (340, 260), (190, 310)], H) + poly([(180, 92), (356, 150), (356, 164), (190, 110)], STEEL) + poly([(180, 328), (356, 270), (356, 256), (190, 310)], STEEL) + rc(356, 185, 90, 50, WELL) + rc(100, 185, 90, 50, WELL) + cl(80, 210, 470, 210)
    if 'a' in lab: s += dash('M340 160H200', M) + adim(340, 160, 66, 180, 198.4, lab['a'], O, 88)
    if 'D' in lab: s += vdim(160, 110, 310, lab['D'], K, -1)
    if 'd' in lab: s += vdim(380, 160, 260, lab['d'], K)
    if 'b' in lab: s += ar(192, 82, 356, 136, G, True, 1.5) + lb(282, 94, lab['b'], G)
    if 'F' in lab: s += ar(60, 210, 98, 210, R, w=3.4) + lb(66, 196, lab['F'], R)
    if 'Fd' in lab: s += ar(98, 210, 56, 210, R, w=3.4) + lb(66, 196, lab['Fd'], R)
    if 'Fn' in lab: s += ar(248, 68, 264, 126, G, w=3) + lb(238, 74, lab['Fn'], G, 'end')
    if 'Rm' in lab: s += ar(264, 210, 264, 138, K, w=2) + lb(274, 186, lab['Rm'], K, 'start')
    if tg: s += tags(tg, 366)
    return s
def spring(lab, tg=None, sq=False):
    """Vertical coil spring. lab: F Dm d dl L p n"""
    s = rc(190, 104, 120, 10, WELL) + spring_v(250, 114, 300, 38, 7, K, 6) + ground(180, 320, 306)
    if 'F' in lab: s += ar(250, 60, 250, 102, R, w=3.2) + lb(262, 80, lab['F'], R, 'start')
    if 'Dm' in lab: s += dim(212, 288, 336, lab['Dm'], K)
    if 'L' in lab: s += vdim(160, 114, 300, lab['L'], K, -1)
    if 'dl' in lab: s += dash('M190 78H350') + vdim(340, 78, 104, lab['dl'], O)
    if 'p' in lab: s += vdim(312, 194, 221, lab['p'], G)
    if 'n' in lab: s += lb(330, 250, lab['n'], M, 'start')
    if 'd' in lab: s += (rc(400, 180, 34, 34, H) if sq else ci(417, 197, 18, H)) + dim(400, 434, 236, lab['d'], G) + leader(400, 160, 292, 158, 'wire', 'start')
    if tg: s += ''.join(tag(440, 276+i*42 if 'd' in lab else 160+i*46, a_, b_) for i, (a_, b_) in enumerate(tg))
    return s
def drum(lab, tg=None):
    """Internal shoe brake. lab: PR PL r a c F th Mn Mf w"""
    x, y = 250, 200; s = ci(x, y, 112, WELL) + ci(x, y, 100, W)
    for sg, c in ((1, H), (-1, SAGE)):
        a1, a2 = (math.radians(-55), math.radians(62)) if sg > 0 else (math.radians(118), math.radians(235)); P1 = [(x+97*math.cos(a1+(a2-a1)*i/20), y+97*math.sin(a1+(a2-a1)*i/20)) for i in range(21)]; P2 = [(x+80*math.cos(a1+(a2-a1)*i/20), y+80*math.sin(a1+(a2-a1)*i/20)) for i in range(20, -1, -1)]; s += poly(P1+P2, c)
    s += dot(x+20, y+70, K, 5) + dot(x-20, y+70, K, 5)
    if 'F' in lab: s += ar(x, y-62, x+44, y-62, R, w=3) + ar(x, y-62, x-44, y-62, R, w=3) + lb(x, y-72, lab['F'], R)
    if 'c' in lab: s += vdim(x+4, y-62, y+70, '', G) + lb(x+14, y+34, lab['c'], G, 'start')
    if 'r' in lab: s += ar(x, y, x+72, y-68, K, w=1.6) + lb(x+22, y-14, lab['r'], K, 'start') + dot(x, y, K, 3)
    if 'a' in lab: s += ln(x, y, x+20, y+70, O, 2) + lb(x-6, y+36, lab['a'], O, 'end')
    if 'PR' in lab: s += ar(x+160, y, x+116, y, R, w=3) + lb(x+166, y+6, lab['PR'], R, 'start')
    if 'PL' in lab: s += ar(x-160, y, x-116, y, G, w=3) + lb(x-166, y+6, lab['PL'], G, 'end')
    if 'th' in lab: s += p(f'M{x+20} {y+70}L{fmt(x+97*math.cos(.4))} {fmt(y+97*math.sin(.4))}', O, w=1.4) + lb(x+128, y+70, lab['th'], O, 'start')
    if 'Mn' in lab: s += arc_ar(x+20, y+70, 26, 20, 160, O) + lb(x+36, y+134, lab['Mn'], O, 'start')
    if tg: s += tags(tg, 366)
    return s
def bolt(lab, tg=None):
    """Bolted joint section. lab: F D d p L Ti b As"""
    s = rc(150, 150, 220, 50, H) + rc(150, 200, 220, 50, SAGE) + bolt_v(260, 150, 140, 36, True, 250, 205)
    if 'F' in lab: s += ar(260, 122, 260, 66, R, w=3) + ar(260, 296, 260, 344, R, w=3) + lb(274, 84, lab['F'], R, 'start')
    if 'D' in lab: s += dim(242, 278, 322 if 'F' not in lab else 306, '', K) + lb(300, 326 if 'F' not in lab else 312, lab['D'], K, 'start')
    if 'L' in lab: s += vdim(120, 150, 250, lab['L'], K, -1)
    if 'Ti' in lab: s += p('M200 116A62 18 0 0 0 322 116', O, w=3, x='marker-end="url(#o)"') + lb(336, 118, lab['Ti'], O, 'start')
    if any(k in lab for k in ('p', 'd', 'As', 'dm')):
        s += ci(450, 200, 40, WELL) + ci(450, 200, 30, H) 
        if 'As' in lab: s += lb(450, 206, lab['As'], R)
        if 'd' in lab: s += dim(420, 480, 262, lab['d'], G)
    if 'p' in lab: s += vdim(300, 268, 280, '', G) + lb(316, 280, lab['p'], G, 'start')
    if tg: s += tags(tg, 380)
    return s
def screw(lab, tg=None):
    """Power screw. lab: W Dm L a TR Tc Dc F R"""
    s = rc(170, 90, 140, 16, WELL) + rc(214, 106, 52, 200, WELL)
    s += ''.join(ln(214, yy+18, 266, yy, K, 2.4) for yy in range(112, 290, 24)) + rc(180, 200, 34, 60, H) + rc(266, 200, 34, 60, H)
    if 'W' in lab: s += ar(240, 54, 240, 88, R, w=3.4) + lb(254, 74, lab['W'], R, 'start')
    if 'Dm' in lab: s += dim(218, 262, 326, lab['Dm'], K)
    if 'L' in lab: s += vdim(330, 136, 160, lab['L'], G) + dash('M266 136H340M266 160H340', M)
    if 'T' in lab: s += p('M180 178A62 16 0 0 0 304 178', O, w=3, x='marker-end="url(#o)"') + lb(170, 178, lab['T'], O, 'end')
    if 'Dc' in lab: s += dim(170, 310, 122, '', M) + lb(322, 116, lab['Dc'], M, 'start')
    if 'a' in lab: s += poly([(380, 290), (490, 290), (490, 250)], H) + adim(380, 290, 44, -20, 0, lab['a'], O, 62) + lb(435, 316, 'πD_m', K, z=16) + lb(498, 276, 'L', G, 'start', 16)
    if 'th' in lab: s += p('M390 130L420 200H470L500 130', K, H) + dash('M445 110V210') + adim(420, 200, 40, -113, -90, lab['th'], O, 58) + dash('M420 200V140')
    if tg: s += tags(tg, 380)
    return s
def wheel(lab, tg=None):
    """Flywheel. lab: w v Dm t Rm F S W T"""
    x, y = 230, 200; s = pulley(x, y, 104, H)
    if 'w' in lab: s += arc_ar(x, y, 122, -160, -100, R, 3) + lb(x-86, y-106, lab['w'], R, 'end')
    if 'v' in lab: s += ar(x, y-104, x+92, y-104, G, w=3) + lb(x+100, y-98, lab['v'], G, 'start')
    if 'Dm' in lab: s += dim(x-94, x+94, y+134, lab['Dm'], K)
    if 'Rm' in lab: s += ar(x, y, x+81, y-50, O, w=2.4) + lb(x+34, y-32, lab['Rm'], O, 'end')
    if 'S' in lab: s += ''.join(ar(x+106*math.cos(a), y+106*math.sin(a), x+128*math.cos(a), y+128*math.sin(a), O) for a in [i*math.pi/4 for i in range(8)]) + lb(x+136, y+30, lab['S'], O, 'start')
    if 't' in lab: s += rc(420, 110, 34, 180, H) + dim(420, 454, 312, lab.get('b', 'b'), K) + rc(420, 110, 34, 24, R).replace(f'fill="{R}"', f'fill="{PEACH}"') + vdim(470, 110, 134, lab['t'], G)
    if lab.get('I'): s += lb(x-118, y+60, lab['I'], K, 'end')
    if tg: s += tags(tg, 372)
    return s
def swing(lab, tg=None):
    """Speed or stress against time. lab: max min mean amp"""
    P_ = PL(0, 10, 0, 10, b=310); s = P_.ax('t', lab.get('y', 'N')) + P_.f(lambda x: 5.4+3*math.sin(x*1.25), 0, 10)
    for k, v, c in (('max', 8.4, R), ('mean', 5.4, O), ('min', 2.4, G)):
        if k in lab: s += dash(f'M{P_.l} {P_.Y(v)}H{P_.r}', c) + lb(P_.r+8, P_.Y(v)+6, lab[k], c, 'start')
    if 'amp' in lab: s += vdim(P_.X(3.75), P_.Y(5.4), P_.Y(2.4), lab['amp'], K)
    if tg: s += tags(tg, 358)
    return s
def cut(lab, tg=None):
    """Orthogonal cutting. lab: to tc phi alpha Fc FT Fs Fn v vc vs b R"""
    s = p('M60 220H250L300 270H510V340H60Z', K, H) + p('M250 220L300 270L352 130Q356 110 330 110L300 112Z', K, SAGE) + poly([(300, 270), (356, 118), (440, 96), (410, 262)], STEEL)
    if 'to' in lab: s += vdim(110, 220, 270, lab['to'], K, -1) + dash('M100 270H300')
    if 'tc' in lab: s += ar(292, 150, 346, 164, O, True, 1.6) + lb(286, 146, lab['tc'], O, 'end')
    if 'phi' in lab: s += ln(250, 220, 300, 270, R, 3.4) + dash('M300 270H200') + adim(300, 270, 56, 180, 225, lab['phi'], R, 76)
    if 'alpha' in lab: s += dash('M300 270V96') + adim(300, 270, 120, -90, -70, lab['alpha'], G, 138)
    if 'v' in lab: s += ar(70, 200, 140, 200, G, w=3) + lb(100, 190, lab['v'], G)
    if 'vc' in lab: s += ar(316, 176, 340, 104, O, w=3) + lb(334, 94, lab['vc'], O, 'end')
    if 'vs' in lab: s += ar(262, 206, 292, 236, R, w=2.6).replace('262', '296').replace('292', '266') if False else ar(296, 252, 258, 214, R, w=2.6) + lb(250, 206, lab['vs'], R, 'end')
    if 'Fc' in lab: s += ar(470, 290, 400, 290, R, w=3) + lb(478, 296, lab['Fc'], R, 'start')
    if 'FT' in lab: s += ar(440, 96, 440, 60, G, w=3) + lb(450, 74, lab['FT'], G, 'start')
    if 'Fs' in lab: s += ar(262, 246, 236, 220, O, w=3) + lb(230, 252, lab['Fs'], O, 'end')
    if tg: s += tags(tg, 366)
    return s
def weld(kind, lab, tg=None):
    """Lap joint plan. kind: trans | par | both | butt"""
    s = rc(70, 140, 250, 130, SAGE) + rc(230, 160, 250, 90, H) if kind != 'butt' else ''
    f = lambda x, y, w, h: rc(x, y, w, h, R).replace(f'fill="{R}"', 'fill="#D45432" fill-opacity="0.6"')
    if kind in ('trans', 'both'): s += f(218, 160, 12, 90) + vdim(196, 160, 250, lab.get('Lt', 'L'), K, -1)
    if kind in ('par', 'both'): s += f(230, 148, 90, 12) + f(230, 250, 90, 12) + dim(230, 320, 122, lab.get('Lp', 'L'), K, off=-12)
    if kind == 'butt': s += poly([(70, 170), (260, 170), (276, 240), (70, 240)], SAGE) + poly([(490, 170), (300, 170), (284, 240), (490, 240)], H) + poly([(260, 170), (300, 170), (284, 240), (276, 240)], PEACH) + vdim(150, 170, 240, lab.get('t', 't'), K)
    s += ar(482, 205, 530, 205, R, w=3) + ar(68, 205, 24, 205, R, w=3) + lb(520, 192, lab.get('F', 'F'), R)
    if 'b' in lab: s += poly([(370, 340), (420, 340), (370, 290)], PEACH) + dim(370, 420, 356, '', K) + lb(430, 360, lab['b'], K, 'start') + ln(370, 340, 395, 315, G, 2.5) + lb(404, 312, lab.get('t', 't'), G, 'start')
    if tg: s += tags(tg, 366 if 'b' not in lab else 90)
    return s
def section(kind, lab):
    """Cross-section with its measured sides and axis."""
    s = ''
    if kind == 'rect': s = rc(200, 110, 130, 190, H) + dim(200, 330, 324, lab['b'], G) + vdim(420, 110, 300, lab['h'], R)
    if kind == 'tri': s = poly([(170, 290), (370, 290), (250, 100)], H) + dim(170, 370, 316, lab['b'], G) + vdim(440, 100, 290, lab['h'], R)
    if kind == 'circ': s = ci(270, 205, 95, H) + dim(175, 365, 326, lab['D'], G)
    if kind == 'ring': s = ci(270, 205, 95, H) + ci(270, 205, 55, W) + dim(175, 365, 326, lab['D'], R) + dim(215, 325, 205, '', G) + lb(270, 196, lab['d'], G)
    if kind == 'ell': s = el(270, 205, 130, 80, H) + ar(270, 205, 400, 205, G) + lb(340, 196, lab['a'], G) + ar(270, 205, 270, 125, R) + lb(280, 160, lab['b'], R, 'start')
    if kind == 'semi': s = p('M160 270A110 110 0 0 1 380 270Z', K, H) + ar(270, 270, 348, 192, G) + lb(322, 246, lab['r'], G, 'start')
    return s
def axis(y, l='x', x1=110, x2=390): return cl(x1, y, x2, y, O) + lb(x2+10, y+6, l, O, 'start')
def axisv(x, l='y', y1=70, y2=340): return cl(x, y1, x, y2, O) + lb(x, y1-8, l, O)

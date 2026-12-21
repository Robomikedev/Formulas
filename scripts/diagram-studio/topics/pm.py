"""Formulas with a ± / ∓ condition: one diagram per case, picked with the switch under the diagram."""
from lib import *
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from latex2chip import chip_eq
_F = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'formulas.json'), encoding='utf8'))
D, EQ, VARIANTS = {}, {}, {}
BASE_EQ = {'econ-uniform-gradient': 'P = Σ [A ± G(x − 1)]/(1 + i)^x,  x = 1…n'}

def signed(fid, plus):
    e = BASE_EQ.get(fid) or chip_eq(_F[fid]['latex'])
    a, b = ('+', '−') if plus else ('−', '+')
    return e.replace('±', a).replace('∓', b)

def add(fid, cases, cap=None):
    """cases: [(key, label, plus?, body, caption)]"""
    VARIANTS[fid] = [(k, lab) for k, lab, *_ in cases]
    for k, lab, plus, body, c in cases:
        D[f'{fid}--{k}'] = (body, c if c is not None else cap)
        EQ[f'{fid}--{k}'] = signed(fid, plus)
    if fid in BASE_EQ: EQ[fid] = BASE_EQ[fid]
def P_(c, ang, r): return (c[0] + r*math.cos(math.radians(ang)), c[1] + r*math.sin(math.radians(ang)))

# ======================= straight-line motion: speeding up / slowing down =======================
def vt(kind, acc, n):
    """n: names dict (v0, vf, s, a, t). kind: v | s | v2 | w"""
    X = lambda t_: 100 + t_*38; Y = lambda v: 330 - v*22
    s = axes(100, 330, 500, 70, 't', 'ω' if kind == 'w' else 'v')
    v0, v1 = (3, 11) if acc else (11, 3)
    T = 9
    line = ln(X(0), Y(v0), X(T), Y(v1), R, 3.5)
    if kind == 's':
        lo = min(v0, v1)
        s += rc(X(0), Y(v0), X(T) - X(0), Y(0) - Y(v0), 'rgba(43,122,87,.16)', 'none') if acc else ''
        if acc:
            s += poly([(X(0), Y(v0)), (X(T), Y(v1)), (X(T), Y(v0))], 'rgba(212,84,50,.22)', 'none')
            s += lb(X(T/2), Y(v0/2) + 6, f'{n["v0"]} t', G) + lb(X(T*0.72), Y(v0 + (v1 - v0)*0.36) + 4, '+ ½at²', R)
        else:
            s += poly([(X(0), Y(0)), (X(0), Y(v0)), (X(T), Y(v1)), (X(T), Y(0))], 'rgba(43,122,87,.16)', 'none')
            s += poly([(X(0), Y(v0)), (X(T), Y(v1)), (X(T), Y(v0))], 'rgba(212,84,50,.10)', R, 1).replace('/>', ' stroke-dasharray="5 4"/>')
            s += lb(X(T/2), Y(lo/2 + 1) + 6, f'{n["s"]} = area', G) + lb(X(T*0.45), Y(v0 - 1.4) + 4, '− ½at²', R)
        s += dash(f'M{X(T)} {Y(max(v0, v1))}V330', M) + lb(X(T), 352, 't', K)
    if kind in ('v', 'w'):
        t1, t2 = 4.5, 6.5
        y1, y2 = v0 + (v1 - v0)*t1/T, v0 + (v1 - v0)*t2/T
        s += ln(X(t1), Y(y1), X(t2), Y(y1), G, 2) + ln(X(t2), Y(y1), X(t2), Y(y2), G, 2)
        s += lb(X(t2) + 8, Y((y1 + y2)/2) + 6, ('+' if acc else '−') + ('α' if kind == 'w' else 'a') + ' per s', G, 'start')
    if kind == 'v2':
        s += poly([(X(0), Y(0)), (X(0), Y(v0)), (X(T), Y(v1)), (X(T), Y(0))], 'rgba(43,122,87,.14)', 'none') + lb(X(T/2), Y(2) + 6, n['s'], G)
    s += line + lb(X(0) - 10, Y(v0) + 6, n['v0'], R, 'end') + lb(X(T) + 10, Y(v1) + 6, n['vf'], R, 'start')
    s += sm(130, 92, 'speeding up', R, 'start') if acc else sm(470, 116, 'slowing down', G, 'end')
    return s
KIN = {
    'sci-rect-vf': ('v', dict(v0='v_o', vf='v_f', s='S')),
    'sci-rect-s': ('s', dict(v0='v_o', vf='v_f', s='S')),
    'sci-rect-v2': ('v2', dict(v0='v_o', vf='v_f', s='S')),
    'md-mech-rect-v': ('v', dict(v0='v_1', vf='v_2', s='s')),
    'md-mech-rect-s': ('s', dict(v0='v_1', vf='v_2', s='s')),
    'md-mech-rect-v2': ('v2', dict(v0='v_1', vf='v_2', s='s')),
    'sci-circ-w': ('w', dict(v0='ω_o', vf='ω_f', s='θ')),
}
CAPS = {'v': ('line rises a every second', 'line falls a every second'),
        's': ('distance = rectangle + triangle on top', 'distance = rectangle − triangle cut off'),
        'v2': ('speeding up: final speed higher after distance S', 'slowing down: final speed lower after distance S'),
        'w': ('spinning up: ω grows by α each second', 'slowing down: ω drops by α each second')}
for fid, (kind, n) in KIN.items():
    cp = CAPS[kind]
    if kind == 'v2' and n['s'] == 's': cp = (cp[0].replace('S', 's'), cp[1].replace('S', 's'))
    add(fid, [('accel', '+ speeding up', True, vt(kind, True, n), cp[0]), ('decel', '− slowing down', False, vt(kind, False, n), cp[1])])

# ======================= projectile: point above / below the launch level =======================
def proj_y(above):
    x0, y0 = 120, 210 if above else 150
    th, g = 52, 0.0040
    pts = []
    for i in range(0, 200):
        xx = i*2.2; yy = xx*math.tan(math.radians(th)) - g*xx*xx
        Y_ = y0 - yy
        if Y_ > 380: break
        pts.append((x0 + xx, Y_))
    s = ''
    if not above:
        s += rc(40, y0, x0 - 40, 380 - y0, WELL, K, 0) + ln(40, y0, x0, y0, K, 2.5)
    else:
        s += ln(40, y0, 520, y0, K, 2)
    s += pl(pts, R, 3)
    s += dash(f'M{x0} {y0}H520', M) + sm(516, y0 - 8, 'launch level', M, 'end')
    s += ar(x0, y0, x0 + 70*math.cos(math.radians(th)), y0 - 70*math.sin(math.radians(th)), G, w=3) + lb(x0 + 40, y0 - 80, 'v_o', G, 'end')
    s += adim(x0, y0, 38, -th, 0, 'θ', O, 56)
    tx = 330 if above else 480
    py = min(pts, key=lambda q: abs(q[0] - tx))[1]
    s += dot(x0 + (tx - x0), py, K, 6)
    s += vdim(tx + (22 if above else -22), min(y0, py), max(y0, py), '+y (above)' if above else '−y (below)', R, 1 if above else -1)
    return s
add('md-mech-proj-y', [('above', '+ y above launch', True, proj_y(True), 'point above the launch level: y is positive'),
                       ('below', '− y below launch', False, proj_y(False), 'point below the launch level (off a cliff): y is negative')])

# ======================= thermal area / volume change =======================
def thermal(vol, heat):
    s = ''
    if not vol:
        w0, h0 = 220, 150; cx, cy = 260, 210
        old = (w0, h0); new = (w0*(1.12 if heat else 0.86), h0*(1.12 if heat else 0.86))
        s += rc(cx - new[0]/2, cy - new[1]/2, new[0], new[1], H if heat else SAGE, K, 0, 2)
        s += rc(cx - old[0]/2, cy - old[1]/2, old[0], old[1], 'none', M, 0, 1.5).replace('/>', ' stroke-dasharray="6 4"/>')
        s += lb(cx, cy + 6, 'A_o + ΔA' if heat else 'A_o − ΔA', R if heat else G)
    else:
        def box(x, y, a, b, c, fill, dashd=False):
            dx, dy = c*0.55, c*0.35
            out = poly([(x, y), (x + a, y), (x + a, y + b), (x, y + b)], fill) + poly([(x, y), (x + dx, y - dy), (x + a + dx, y - dy), (x + a, y)], SAND if fill != 'none' else 'none') + poly([(x + a, y), (x + a + dx, y - dy), (x + a + dx, y + b - dy), (x + a, y + b)], SAGE if fill != 'none' else 'none')
            return out.replace(f'stroke="{K}"', f'stroke="{M}" stroke-dasharray="6 4"') if dashd else out
        a0 = 150; f = 1.14 if heat else 0.84
        x0, y0 = 170, 150
        if heat:
            s += box(x0 - (f - 1)*a0/2, y0 - (f - 1)*a0/2, a0*f, a0*f, a0*f, H) + box(x0, y0, a0, a0, a0, 'none', True)
        else:
            s += box(x0, y0, a0, a0, a0, 'none', True) + box(x0 + (1 - f)*a0/2, y0 + (1 - f)*a0/2, a0*f, a0*f, a0*f, H)
        s += lb(x0 + a0/2, y0 + a0/2 + 6, 'V_o + ΔV' if heat else 'V_o − ΔV', R if heat else G)
    th = 'T_2 > T_1' if heat else 'T_2 < T_1'
    s += sm(260, 366, th, R if heat else G)
    return s
for fid, vol in (('md-str-thermal-area', False), ('md-str-thermal-vol', True)):
    add(fid, [('heat', '+ heating', True, thermal(vol, True), 'expansion: the size grows with the temperature rise'),
              ('cool', '− cooling', False, thermal(vol, False), 'contraction: the size shrinks with the temperature drop')])

# ======================= spur gears: external / internal =======================
def ring_gear(cx, cy, r, teeth, fill=SAGE):
    pts = []
    for i in range(teeth*4):
        a = 2*math.pi*i/(teeth*4)
        rr = r - 9 if i % 4 in (1, 2) else r + 4
        pts.append((cx + rr*math.cos(a), cy + rr*math.sin(a)))
    inner = 'M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts) + 'Z'
    outer = f'M{fmt(cx + r + 36)} {fmt(cy)}A{r + 36} {r + 36} 0 1 0 {fmt(cx - r - 36)} {fmt(cy)}A{r + 36} {r + 36} 0 1 0 {fmt(cx + r + 36)} {fmt(cy)}Z'
    return p(outer + inner, K, fill, 1.5, 'fill-rule="evenodd"')
def sg_center(ext):
    if ext:
        rp, rg = 62, 98
        cp, cg = (130, 215), (130 + rp + rg, 215)
        s = gear(*cp, rp, 16, H) + gear(*cg, rg, 26, SAGE)
    else:
        rp, rg = 56, 132
        cg = (270, 222); cp = (270 + rg - rp, 222)
        s = ring_gear(*cg, rg, 36) + gear(*cp, rp, 14, H)
    s += ci(*cp, rp, 'none', R, 1.2).replace('/>', ' stroke-dasharray="5 4"/>') + ci(*cg, rg, 'none', G, 1.2).replace('/>', ' stroke-dasharray="5 4"/>')
    s += dot(*cp, K, 4) + dot(*cg, K, 4)
    if ext:
        ytop = 64
        s += dash(f'M{fmt(cp[0])} {cp[1] - 8}V{ytop}M{fmt(cg[0])} {cg[1] - 8}V{ytop}', M) + dim(min(cp[0], cg[0]), max(cp[0], cg[0]), ytop + 10, '', K, off=0) + lb((cp[0] + cg[0])/2, ytop + 2, 'C', K)
    else:
        yd = 304
        s += dash(f'M{fmt(cp[0])} {cp[1] + 8}V{yd + 8}M{fmt(cg[0])} {cg[1] + 8}V{yd + 8}', M) + dim(cg[0], cp[0], yd, '', K, off=0) + lb((cp[0] + cg[0])/2, yd + 24, 'C', K)
    s += lb(cp[0], cp[1] + rp + 34, 'D_p', R) if ext else lb(cp[0], cp[1] - rp - 12, 'D_p', R)
    s += lb(cg[0], cg[1] + rg + 30, 'D_g', G) if ext else lb(cg[0] - 40, cg[1] + 6, 'D_g', G)
    return s
add('md-sg-center', [('external', '+ external gears', True, sg_center(True), 'external pair: centres are the two pitch radii apart'),
                     ('internal', '− internal gear', False, sg_center(False), 'pinion inside a ring gear: centres are the difference of the radii')])

# ======================= modified tooth thickness =======================
def tooth_mod(enlarge):
    th = 20; py = 200; cx = 280
    tn = math.tan(math.radians(th))
    half = 70; hh = 100
    def tooth(dy, col, fill, dashed=False):
        top, bot = py - 70 + dy, py + 60 + dy
        tl = (cx - half + (py - top)*tn + 0, top); tr = (cx + half - (py - top)*tn, top)
        bl = (cx - half - (bot - py)*tn, bot); br = (cx + half + (bot - py)*tn, bot)
        out = poly([bl, tl, tr, br], fill, col, 2)
        return out.replace('/>', ' stroke-dasharray="6 4"/>') if dashed else out
    e = 26
    dy = e if enlarge else -e
    s = tooth(dy, K, H) + tooth(0, M, 'none', True)
    s += dash(f'M90 {py}H470', O) + sm(474, py + 5, 'pitch line', O, 'start')
    w_std = 2*half; w_new = w_std + (2*e*tn if enlarge else -2*e*tn)
    s += dim(cx - w_new/2, cx + w_new/2, py + 96, 't_t', R, off=24)
    s += dim(cx - half, cx + half, py - 104, 'P_c/2', M, off=-12)
    s += vdim(cx + half + 70, py - 70, py - 70 + dy, 'e', G) if enlarge else vdim(cx + half + 70, py - 70 + dy, py - 70, 'e', G)
    s += adim(cx + half, py, 40, -90, -90 + th, 'θ', O, 58)
    return s
add('md-sg-tt-mod', [('enlarge', '+ enlarged', True, tooth_mod(True), 'each flank gains e tan θ at the pitch line'),
                     ('reduce', '− reduced', False, tooth_mod(False), 'each flank loses e tan θ at the pitch line')])

# ======================= open belt: angle of wrap on each pulley =======================
def wrap(large):
    c1, r1, c2, r2 = (150, 215), 52, (400, 215), 96
    x1, y1 = c1; x2, y2 = c2
    al = math.asin((r2 - r1)/(x2 - x1))
    t1 = (x1 - r1*math.sin(al), y1 - r1*math.cos(al)); t2 = (x2 - r2*math.sin(al), y2 - r2*math.cos(al))
    b1 = (x1 - r1*math.sin(al), y1 + r1*math.cos(al)); b2 = (x2 - r2*math.sin(al), y2 + r2*math.cos(al))
    s = pulley(x1, y1, r1, H, 6) + pulley(x2, y2, r2, SAGE, 6) + belt_open(c1, r1, c2, r2, O, 6)
    if large:
        s += p(f'M{fmt(t2[0])} {fmt(t2[1])}A{r2} {r2} 0 1 1 {fmt(b2[0])} {fmt(b2[1])}', R, w=9, x='stroke-opacity="0.55"')
        s += lb(x2 + r2 + 18, y2 + 6, 'θ', R, 'start') + sm(x2, y2 + r2 + 36, '180° + 2α', R)
    else:
        s += p(f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 0 0 {fmt(b1[0])} {fmt(b1[1])}', R, w=9, x='stroke-opacity="0.55"')
        s += lb(x1 - r1 - 18, y1 + 6, 'θ', R, 'end') + sm(x1, y1 + r1 + 40, '180° − 2α', R)
    s += dash(f'M{x1} {y1}H{x2}', M) + ln(x2, y2, *t2, M, 1) + ln(x2, y2, x2, y2 - r2, M, 1)
    s += adim(x2, y2, 34, -90 - math.degrees(al), -90, 'α', O, 50)
    s += lb(x1, y1 - r1 - 18, 'D_1', K) + lb(x2 + 30, y2 - r2 - 14, 'D_2', K, 'start')
    s += dim(x1, x2, 360, 'C', G, off=-10)
    return s
add('md-blt-open-ang', [('large', '+ large pulley', True, wrap(True), 'sin α = (D₂ − D₁)/2C; the large pulley wraps more'),
                        ('small', '− small pulley', False, wrap(False), 'sin α = (D₂ − D₁)/2C; the small pulley wraps less (governs slip)')])

# ======================= hoist rope tension =======================
def hoist(up):
    s = ci(280, 96, 40, WELL) + ci(280, 96, 8, K, K) + rc(180, 50, 200, 12, STEEL, K, 0)
    for x in (264, 296): s += ln(x, 110, x, 250, K, 2.5)
    s += rc(232, 250, 96, 78, H, K, 4) + lb(280, 296, 'W_L', K)
    s += ar(380, 300 if up else 240, 380, 240 if up else 300, R, w=3.5) + lb(392, 276, 'a', R, 'start')
    s += lb(330, 170, 'n ropes, W_R', M, 'start') + ar(296, 150, 296, 118, G, w=2.5) + lb(304, 140, 'F_t', G, 'start')
    return s
add('md-wr-tension', [('up', '+ a upward', True, hoist(True), 'rope must also supply the upward acceleration'),
                      ('down', '− a downward', False, hoist(False), 'downward acceleration lightens the rope load')])

# ======================= grinding: external / internal =======================
def grind(ext):
    if ext:
        cw, rw, cp_, rp = (190, 200), 92, (358, 200), 76
        s = ci(*cp_, rp, H) + ci(*cw, rw, '#ADA89E') + ci(*cw, 18, W)
        s += lb(cw[0], cw[1] + rw + 30, 'wheel D_w', K) + lb(cp_[0], cp_[1] + rp + 30, 'work D_p', R)
    else:
        cp_, rp, cw, rw = (280, 214), 140, (280 + 140 - 56, 214), 56
        s = ci(*cp_, rp + 30, H) + ci(*cp_, rp, W) + ci(*cw, rw, '#ADA89E') + ci(*cw, 12, W)
        s += lb(cp_[0] - 40, cp_[1] + 6, 'bore D_p', R) + lb(cw[0], cw[1] + 6 + rw + 22, 'wheel D_w', K)
    cx = cw[0] + rw if ext else cw[0] + rw
    s += leader(470, 360, cx, cw[1], 'l_c', 'end', R)
    return s
add('md-msp-grnd-lc', [('external', '+ external', True, grind(True), 'external grinding: D_e is smaller than either diameter'),
                       ('internal', '− internal', False, grind(False), 'internal grinding: D_e is larger, so contact is longer')])

# ======================= economy: increasing / decreasing gradient =======================
def gradient(inc):
    n_ = 6
    downs = {k: ((30 + 16*(k - 1)) if inc else (110 - 16*(k - 1)), '') for k in range(1, n_ + 1)}
    s = cashflow(n_, 70, 490, 210, None, {0: (120, 'P')}, downs)
    x = lambda k: 70 + 420*k/n_
    s += sm(x(1), 210 + downs[1][0] + 20, 'A', R) + sm(x(2), 210 + downs[2][0] + 20, 'A+G' if inc else 'A−G', R) + sm(x(3), 210 + downs[3][0] + 20, 'A+2G' if inc else 'A−2G', R)
    return s
add('econ-uniform-gradient', [('inc', '+ increasing', True, gradient(True), 'payments that grow by a fixed amount G'),
                              ('dec', '− decreasing', False, gradient(False), 'payments that shrink by a fixed amount G')])

# ======================= hydrostatics / absolute pressure =======================
def hydro(down):
    s = tank(150, 90, 260, 270, 0.88)
    yref = 200
    s += dot(230, yref, K, 6) + lb(222, yref + 6, 'P_o', K, 'end')
    y2 = yref + 110 if down else yref - 70
    s += dot(340, y2, R, 6) + lb(352, y2 + 6, 'P', R, 'start')
    s += dash(f'M230 {yref}H400', M) + vdim(370, min(yref, y2), max(yref, y2), 'h', G)
    return s
add('pp-fm-hydro-p', [('down', '+ going down', True, hydro(True), 'deeper point: add γh'),
                      ('up', '− going up', False, hydro(False), 'higher point: subtract γh')])
def pabs(gage):
    s = ln(180, 70, 180, 350, K, 3)
    marks = [(340, 'absolute zero', M), (220, 'atmosphere', K)]
    for y, t_, c in marks: s += ln(168, y, 192, y, K, 2.5) + sm(204, y + 5, t_, c, 'start')
    py = 120 if gage else 280
    s += ln(168, py, 192, py, R, 3) + lb(204, py + 6, 'gage' if gage else 'vacuum', R, 'start')
    s += vdim(84, 220, 340, 'P_{atm}', K, -1)
    s += vdim(152, min(py, 220), max(py, 220), 'P_{gage}', R, -1) if gage else vdim(152, 220, py, 'P_{vac}', R, -1)
    s += vdim(470, py, 340, 'P_{abs}', G)
    return s
add('pp-th-pabs', [('gage', '+ above atmosphere', True, pabs(True), 'gage pressure adds to atmospheric'),
                   ('vacuum', '− vacuum', False, pabs(False), 'vacuum reading subtracts from atmospheric')])

# ======================= trig: sum / difference =======================
def sum_angle(kind, plus):
    O_ = (130, 330); x, y = 34, 22
    s = ar(120, 330, 500, 330, K, w=1.4) + ar(130, 340, 130, 74, K, w=1.4)
    A1 = P_(O_, -x, 260); tot = x + y if plus else x - y
    A2 = P_(O_, -tot, 260)
    s += ln(*O_, *A1, G, 2.5) + ln(*O_, *A2, R, 3.5) + adim(*O_, 70, -x, 0, 'x', G, 88)
    if plus: s += adim(*O_, 120, -(x + y), -x, '+y', O, 142)
    else: s += adim(*O_, 120, -x, -(x - y), '−y', O, 142)
    s += dash(f'M{fmt(A2[0])} {fmt(A2[1])}V330', R) + dot(*A2, R, 5)
    nm = 'x + y' if plus else 'x − y'
    if kind == 's': s += lb(A2[0] + 12, (A2[1] + 330)/2 + 6, f'sin({nm})', R, 'start')
    else: s += dim(130, A2[0], 362, f'cos({nm})', R, off=-12)
    return s
add('trig-sum-sin', [('sum', 'sin(x + y)', True, sum_angle('s', True), 'height reached after turning x then y further'),
                     ('diff', 'sin(x − y)', False, sum_angle('s', False), 'height reached after turning x then y back')])
add('trig-sum-cos', [('sum', 'cos(x + y)', True, sum_angle('c', True), 'horizontal reach after turning x then y further'),
                     ('diff', 'cos(x − y)', False, sum_angle('c', False), 'horizontal reach after turning x then y back')])

# ======================= analytic geometry =======================
def plot_axes(cx=280, cy=220):
    return ar(70, cy, 500, cy, K, w=1.4) + ar(cx, 372, cx, 70, K, w=1.4) + t(496, cy + 24, 'x', K, 16, a='end') + t(cx - 10, 82, 'y', K, 16, a='end')
def parab(axis, plus):
    cx, cy, u = 280, 220, 30          # px per unit; a = 1
    s = plot_axes()
    h, k = 0.0, 0.0
    sg = 1 if plus else -1
    if axis == 'v':
        pts = [(cx + x*u, cy - sg*(x*x/4)*u) for x in [i/10 for i in range(-50, 51)] if abs(x*x/4) < 4.6]
        s += pl(pts, R, 3.5) + dot(cx, cy - sg*u, K, 5) + ln(90, cy + sg*u, 470, cy + sg*u, G, 2)
        s += lb(cx + 10, cy - sg*u - (6 if plus else -18), 'focus', K, 'start') + lb(450, cy + sg*u + (22 if plus else -10), 'directrix', G, 'end')
        s += vdim(cx - 100, min(cy, cy - sg*u), max(cy, cy - sg*u), 'a', O, -1)
        s += sm(470, 352 if plus else 96, 'opens up' if plus else 'opens down', R, 'end')
    else:
        pts = [(cx + sg*(y*y/4)*u, cy - y*u) for y in [i/10 for i in range(-50, 51)] if abs(y*y/4) < 6.5]
        s += pl(pts, R, 3.5) + dot(cx + sg*u, cy, K, 5) + ln(cx - sg*u, 80, cx - sg*u, 360, G, 2)
        s += lb(cx + sg*u + (10 if plus else -10), cy - 12, 'focus', K, 'start' if plus else 'end') + lb(cx - sg*u + (-8 if plus else 8), 100, 'directrix', G, 'end' if plus else 'start')
        s += dim(min(cx, cx + sg*u), max(cx, cx + sg*u), cy + 70, 'a', O, off=22)
        s += sm(90 if plus else 470, 352, 'opens right' if plus else 'opens left', R, 'start' if plus else 'end')
    s += lb(cx - 10, cy + 22, 'V(h, k)', K, 'end') if axis == 'v' else lb(cx - 10 if plus else cx + 10, cy + 24, 'V(h, k)', K, 'end' if plus else 'start')
    return s
add('ag-parabola-vert', [('up', '+ opens up', True, parab('v', True), 'focus a above the vertex, directrix a below'),
                         ('down', '− opens down', False, parab('v', False), 'focus a below the vertex, directrix a above')])
add('ag-parabola-horiz', [('right', '+ opens right', True, parab('h', True), 'focus a right of the vertex, directrix a left'),
                          ('left', '− opens left', False, parab('h', False), 'focus a left of the vertex, directrix a right')])
def polar_circle(kind, plus):
    cx, cy, R2 = 280, 220, 140
    s = plot_axes() + dot(cx, cy, K, 4) + sm(cx - 8, cy + 18, 'pole', M, 'end')
    sg = 1 if plus else -1
    # a sample point P(r, θ) on the circle
    th = 40 if kind == 'cos' else 55
    if kind == 'cos': rr = sg*R2*math.cos(math.radians(th))
    else: rr = sg*R2*math.sin(math.radians(th))
    px, py = cx + rr*math.cos(math.radians(th)), cy - rr*math.sin(math.radians(th))
    s += ln(cx, cy, px, py, O, 2.5) + dot(px, py, O, 5) + lb(px + (10 if px >= cx else -10), py - 8, 'P(r, θ)', O, 'start' if px >= cx else 'end')
    s += adim(cx, cy, 34, -th, 0, 'θ', O, 52) if rr > 0 else adim(cx, cy, 34, -th, 0, 'θ', O, 52) + dash(f'M{cx} {cy}L{fmt(cx + 120*math.cos(math.radians(th)))} {fmt(cy - 120*math.sin(math.radians(th)))}', M)
    if kind == 'cos':
        cc = (cx + sg*R2/2, cy)
        s += ci(*cc, R2/2, 'none', R, 3.5) + dim(min(cx, cx + sg*R2), max(cx, cx + sg*R2), cy + R2/2 + 30, '2a', G)
    else:
        cc = (cx, cy - sg*R2/2)
        s += ci(*cc, R2/2, 'none', R, 3.5)
        s += vdim(cx - R2/2 - 30, cy - R2, cy, '2a', G, -1) if plus else vdim(cx + R2/2 + 30, cy, cy + R2, '2a', G)
    return s
add('ag-polar-circle-cos', [('plus', 'r = +2a cos θ', True, polar_circle('cos', True), 'circle of diameter 2a touching the pole'),
                            ('minus', 'r = −2a cos θ', False, polar_circle('cos', False), 'circle of diameter 2a touching the pole')])
add('ag-polar-circle-sin', [('plus', 'r = +2a sin θ', True, polar_circle('sin', True), 'circle of diameter 2a touching the pole'),
                            ('minus', 'r = −2a sin θ', False, polar_circle('sin', False), 'circle of diameter 2a touching the pole')])

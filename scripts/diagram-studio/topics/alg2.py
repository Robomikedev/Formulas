"""Second pass on the algebra set: the formula's own variables are shown where users read them,
arrows and angle arcs are tied to the geometry, and ± formulas get one diagram per case."""
from lib import *
import importlib.util, os
_s = importlib.util.spec_from_file_location('alg', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'alg.py'))
A = importlib.util.module_from_spec(_s); _s.loader.exec_module(A)
D = {}
EQ = {'alg-binomial-thm': '(x + y)^n = Σ C(n, r) x^{n−r} y^r,  r = 0 … n'}
VARIANTS = {}
def P_(c, ang, r): return (c[0] + r*math.cos(math.radians(ang)), c[1] + r*math.sin(math.radians(ang)))

# ------------------------------------------------------------------ (x ± y)²
def sq_plus():
    s, xs = A.area_model([0.62, 0.38], lambda i, j: H if i == j == 0 else (SAGE if i == j else SAND),
                         x0=130, y0=100, S=240, labels=[['x²', 'xy'], ['xy', 'y²']])
    s += dim(xs[0], xs[1], 82, 'x', R, off=-12) + dim(xs[1], xs[2], 82, 'y', G, off=-12)
    s += vdim(xs[2] + 22, 100, 100 + 240, 'x + y', K)
    return s
def sq_minus():
    x0, y0, S, yy = 130, 100, 240, 84
    a = S - yy
    s = rc(x0, y0, a, a, H) + rc(x0 + a, y0, yy, a, SAND) + rc(x0, y0 + a, a, yy, SAND) + rc(x0 + a, y0 + a, yy, yy, SAGE)
    s += rc(x0, y0, S, S, 'none', K, 0, 2.5)
    s += lb(x0 + a/2, y0 + a/2 + 7, '(x − y)²', K) + lb(x0 + a + yy/2, y0 + a/2 + 7, 'xy', K) + lb(x0 + a/2, y0 + a + yy/2 + 7, 'xy', K) + lb(x0 + a + yy/2, y0 + a + yy/2 + 7, 'y²', K)
    s += dim(x0, x0 + S, 82, 'x', R, off=-12) + vdim(x0 + S + 22, y0 + a, y0 + S, 'y', G) + vdim(x0 - 22, y0, y0 + a, 'x − y', K, -1)
    return s
D['alg-perfect-square--plus'] = (sq_plus(), 'square of side x + y = x² + two xy strips + y²')
D['alg-perfect-square--minus'] = (sq_minus(), 'x² minus both xy strips; the y² corner was taken twice, so add it back')
EQ['alg-perfect-square--plus'] = '(x + y)^2 = x^2 + 2xy + y^2'
EQ['alg-perfect-square--minus'] = '(x − y)^2 = x^2 − 2xy + y^2'
VARIANTS['alg-perfect-square'] = [('plus', '(x + y)²'), ('minus', '(x − y)²')]

# ------------------------------------------------------------------ x³ ± y³
def cubes_sum():
    s = A.iso_cube(90, 170, 170) + A.iso_cube(340, 246, 94, H, SAND, SAGE)
    s += lb(300, 300, '+', K, z=30)
    s += dim(90, 260, 362, 'x', R, off=24) + dim(340, 434, 362, 'y', G, off=24)
    s += lb(175, 260, 'x³', K, z=22) + lb(387, 300, 'y³', K, z=20)
    return s
def cubes_diff():
    a, b = 180, 76
    s = A.iso_cube(140, 150, a)
    s += A.iso_cube(140 + a - b, 150, b, W, W, W).replace(f'stroke="{K}"', f'stroke="{R}"')
    s += leader(470, 112, 140 + a - b/2, 150 + b/2, 'y³ removed', 'start', R)
    s += dim(140, 140 + a, 356, 'x', R, off=24) + vdim(140 + a - b - 16, 150, 150 + b, 'y', G, -1)
    return s
D['alg-factoring-cubes--sum'] = (cubes_sum(), 'SOAP: same sign, opposite sign, always positive')
D['alg-factoring-cubes--diff'] = (cubes_diff(), 'SOAP: same sign, opposite sign, always positive')
EQ['alg-factoring-cubes--sum'] = 'x^3 + y^3 = (x + y)(x^2 − xy + y^2)'
EQ['alg-factoring-cubes--diff'] = 'x^3 − y^3 = (x − y)(x^2 + xy + y^2)'
VARIANTS['alg-factoring-cubes'] = [('sum', 'x³ + y³'), ('diff', 'x³ − y³')]

# ------------------------------------------------------------------ (x ± y)³
def bin_cube(sign):
    cx, cy, a, k = 90, 150, 200, 0.62
    s = A.iso_cube(cx, cy, a)
    if sign == '+':
        s += ln(cx + a*k, cy, cx + a*k, cy + a, K, 1.5) + ln(cx, cy + a*(1 - k), cx + a, cy + a*(1 - k), K, 1.5)
        s += dim(cx, cx + a*k, 366, 'x', R, off=22) + dim(cx + a*k, cx + a, 366, 'y', G, off=22)
        rows = [('x³', '', K), ('+3x²y', '', K), ('+3xy²', '', K), ('+y³', '', K)]
    else:
        b = a*(1 - k)
        s += rc(cx, cy + b, a - b, a - b, 'rgba(212,84,50,.30)', R, 0, 2)
        s += ln(cx + a - b, cy, cx + a - b, cy + a, K, 1.5) + ln(cx, cy + b, cx + a, cy + b, K, 1.5)
        s += lb(cx + (a - b)/2, cy + b + (a - b)/2 + 6, '(x − y)³', R, z=16)
        s += dim(cx, cx + a, 366, 'x', K, off=22) + vdim(cx - 18, cy, cy + b, 'y', G, -1)
        rows = [('x³', '', K), ('−3x²y', '', R), ('+3xy²', '', G), ('−y³', '', R)]
    for i, (term, note, c) in enumerate(rows):
        s += lb(420, 160 + i*44, term, c, 'start')
    return s
D['alg-binomial-cube--plus'] = (bin_cube('+'), 'a cube of side x + y splits into 8 blocks')
D['alg-binomial-cube--minus'] = (bin_cube('−'), 'signs alternate +, −, +, −')
EQ['alg-binomial-cube--plus'] = '(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3'
EQ['alg-binomial-cube--minus'] = '(x − y)^3 = x^3 − 3x^2y + 3xy^2 − y^3'
VARIANTS['alg-binomial-cube'] = [('plus', '(x + y)³'), ('minus', '(x − y)³')]

# ------------------------------------------------------------------ clock: + ahead / − behind
def clock(h, m, ahead):
    cx, cy, r = 190, 218, 140
    s = ci(cx, cy, r, W, K, 3)
    for a in range(0, 360, 30):
        s += ln(*P_((cx, cy), a, r - 14), *P_((cx, cy), a, r - 2), K, 3 if a % 90 == 0 else 1.5)
    for k in range(12):
        x, y = P_((cx, cy), -90 + k*30, r - 32); s += sm(x, y + 5, str(k or 12), K, z=15)
    am = -90 + m*6
    ah = -90 + (h + m/60)*30
    s += adim(cx, cy, 104, -90, -90 + 30*h, '', M).replace('stroke-width="2"', 'stroke-width="1.5" stroke-dasharray="4 4"')
    lx, ly = P_((cx, cy), -90 + 15*h, 122)
    s += ln(cx, cy, *P_((cx, cy), -90 + 30*h, r - 18), M, 1).replace('/>', ' stroke-dasharray="3 4"/>')
    if ahead: s += adim(cx, cy, 58, ah, am, 'θ', O, 80)
    else: s += adim(cx, cy, 58, am, ah, 'θ', O, 80)
    s += ln(cx, cy, *P_((cx, cy), am, r - 40), G, 4) + ln(cx, cy, *P_((cx, cy), ah, r - 72), R, 7) + ci(cx, cy, 6, K, K)
    tx = 360
    s += lb(tx, 110, f'{h}:{m:02d}', K, 'start') + sm(tx, 138, f'∠ref = 30H = {30*h}°', M, 'start')
    s += lb(tx, 200, 'minute', G, 'start') + lb(tx, 226, 'hour', R, 'start')
    s += lb(tx, 290, '+θ: ahead' if ahead else '−θ: behind', O, 'start')
    return s
D['alg-clock--ahead'] = (clock(3, 40, True), 't = minutes after H o\'clock; minute hand ahead → +θ')
D['alg-clock--behind'] = (clock(3, 5, False), 't = minutes after H o\'clock; minute hand behind → −θ')
EQ['alg-clock--ahead'] = 't = 2/11 (∠_{ref} + θ)'
EQ['alg-clock--behind'] = 't = 2/11 (∠_{ref} − θ)'
VARIANTS['alg-clock'] = [('ahead', '+ minute hand ahead'), ('behind', '− minute hand behind')]

# ------------------------------------------------------------------ quadratic family
QA, QB, QC = 0.45, 0.54, -2.44                 # y = ax² + bx + c drawn on the grid
X = lambda x: 280 + x*46
Y = lambda y: 230 - y*36
f = lambda x: QA*x*x + QB*x + QC
xv = -QB/(2*QA); dlt = math.sqrt(QB*QB - 4*QA*QC)/(2*QA)
r1, r2 = xv - dlt, xv + dlt
def quad_base(eq_lab=True):
    s = ar(56, 230, 506, 230, K, w=1.4) + ar(280, 372, 280, 66, K, w=1.4) + t(500, 254, 'x', K, 16, a='end') + t(270, 78, 'y', K, 16, a='end')
    s += curve(f, -4.7, 3.6, X, Y, 90, R, 3)
    s += dot(X(r1), 230, K, 5) + dot(X(r2), 230, K, 5) + lb(X(r1) - 8, 256, 'x_1', K, 'end') + lb(X(r2) + 8, 256, 'x_2', K, 'start')
    if eq_lab: s += lb(X(2.45), Y(1.0) + 6, 'y = ax² + bx + c', R, 'start')
    return s
def quadratic():
    s = quad_base()
    s += dash(f'M{fmt(X(xv))} 92V352', O) + lb(X(xv), 372, 'x = −b/2a', O)
    s += dim(X(xv), X(r2), 200, '+√Δ/2a', G, off=-12) + dim(X(r1), X(xv), 200, '−√Δ/2a', G, off=-12)
    s += dot(280, Y(QC), M, 4) + leader(320, 330, 280, Y(QC), 'c', 'start', K)
    return s
def vieta_sum():
    s = quad_base()
    s += dash(f'M{fmt(X(xv))} 92V352', O) + lb(X(xv), 372, 'm = −b/2a', O)
    s += dim(X(r1), X(xv), 200, 'd', G, off=-12) + dim(X(xv), X(r2), 200, 'd', G, off=-12)
    s += sm(486, 316, 'x₁ + x₂ = 2m', K, 'end')
    return s
def vieta_prod():
    s = quad_base()
    s += dot(280, Y(QC), G, 6) + leader(330, 330, 280, Y(QC), 'c', 'start', G)
    return s
def disc_panel(x0, kind):
    w, y0, h = 150, 104, 186
    ax_y = y0 + 120
    s = ar(x0, ax_y, x0 + w, ax_y, K, w=1.2) + ar(x0 + w/2, y0 + h, x0 + w/2, y0 - 6, K, w=1.2)
    k = {'pos': 70, 'zero': 0, 'neg': -46}[kind]
    col = {'pos': R, 'zero': O, 'neg': G}[kind]
    U = 62 if kind != 'neg' else 46
    pts = [(x0 + w/2 + u, ax_y + k - 0.035*u*u) for u in range(-U, U + 1, 2)]
    s += pl(pts, col, 3)
    if kind == 'pos':
        u = math.sqrt(k/0.035); s += dot(x0 + w/2 - u, ax_y, K, 5) + dot(x0 + w/2 + u, ax_y, K, 5)
    if kind == 'zero': s += dot(x0 + w/2, ax_y, K, 5)
    head = {'pos': 'Δ > 0', 'zero': 'Δ = 0', 'neg': 'Δ < 0'}[kind]
    sub = {'pos': '2 roots', 'zero': '1 root', 'neg': 'no roots'}[kind]
    s += lb(x0 + w/2, y0 + h + 34, head, col) + sm(x0 + w/2, y0 + h + 56, sub, M)
    return s
def discriminant():
    s = ''.join(disc_panel(x0, k) for x0, k in ((40, 'pos'), (205, 'zero'), (370, 'neg')))
    return s
D['alg-quadratic'] = (quadratic(), '+ gives x₂, − gives x₁, each √Δ/2a from −b/2a')
D['alg-vieta-sum'] = (vieta_sum(), 'roots sit the same distance d either side of −b/2a')
D['alg-vieta-prod'] = (vieta_prod(), 'the constant term c equals a·x₁x₂')
D['alg-discriminant'] = (discriminant(), 'sign of Δ: how often y = ax² + bx + c meets the x-axis')

# ------------------------------------------------------------------ negative exponent
def neg_exp():
    terms = [('x³', 'x·x·x'), ('x²', 'x·x'), ('x¹', 'x'), ('x⁰', '1'), ('x^{−1}', '1/x')]
    xs = [72 + i*104 for i in range(5)]
    s = ''
    for i, (tt, v) in enumerate(terms):
        last = i == 4
        s += lb(xs[i], 206, tt, R if last else K, z=24) + lb(xs[i], 256, '= ' + v, R if last else G, z=16)
    for i in range(4):
        s += ar(xs[i] + 28, 198, xs[i+1] - (46 if i == 3 else 28), 198, R, w=2) + sm((xs[i] + xs[i+1])/2, 180, '÷ x', R)
    s += rc(xs[4] - 40, 166, 80, 108, 'none', R, 8, 1.5)
    return s
D['alg-exp-negative'] = (neg_exp(), 'each step down divides by x, so x⁻ᵃ = 1/xᵃ')

# ------------------------------------------------------------------ difference of squares
def diff_sq():
    x0, y0, S, yy = 50, 110, 150, 58
    a = S - yy
    s = rc(x0, y0, S, a, H) + rc(x0, y0 + a, a, yy, SAGE) + rc(x0 + a, y0 + a, yy, yy, W, M, 0).replace('/>', ' stroke-dasharray="4 4"/>')
    s += lb(x0 + S/2, y0 + a/2 + 7, 'A', R) + lb(x0 + a/2, y0 + a + yy/2 + 7, 'B', G) + sm(x0 + a + yy/2, y0 + a + yy/2 + 5, 'y²', M)
    s += dim(x0, x0 + S, y0 - 18, 'x', K, off=-12) + vdim(x0 + S + 14, y0 + a, y0 + S, 'y', M)
    s += lb(x0 + S/2, y0 + S + 34, 'x² − y²', K)
    s += ar(236, y0 + S + 22, 292, y0 + S + 22, K, w=2.5) + sm(264, y0 + S + 8, 'move B', G)
    rx = 310
    s += rc(rx, y0, S, a, H) + rc(rx + S, y0, yy, a, SAGE)
    s += lb(rx + S/2, y0 + a/2 + 7, 'A', R) + lb(rx + S + yy/2, y0 + a/2 + 7, 'B', G)
    s += dim(rx, rx + S + yy, y0 - 18, 'x + y', K, off=-12) + vdim(rx - 14, y0, y0 + a, 'x − y', K, -1)
    s += lb(rx + (S + yy)/2, y0 + S + 34, '(x + y)(x − y)', K)
    return s
D['alg-diff-squares'] = (diff_sq(), 'pieces A and B re-form an (x + y) by (x − y) rectangle')

# ------------------------------------------------------------------ cofactor
def cofactor():
    x0, y0, c = 110, 110, 66
    vals = [['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']]
    s = ''
    for i in range(3):
        for j in range(3):
            cut = i == 0 or j == 1
            fill = H if (i == 0 and j == 1) else (WELL if cut else SAGE)
            s += rc(x0 + j*c, y0 + i*c, c, c, fill, K, 0)
            s += t(x0 + j*c + c/2, y0 + i*c + c/2 + 7, vals[i][j], '#ADA89E' if cut else K, 20)
    s += rc(x0 - 4, y0 + c/2 - 2, 3*c + 8, 4, R, 'none') + rc(x0 + 1.5*c - 2, y0 - 4, 4, 3*c + 8, R, 'none')
    s += sm(x0 + 1.5*c, y0 - 14, 'j = 2', R) + sm(x0 - 12, y0 + c/2 + 5, 'i = 1', R, 'end')
    tx = x0 + 3*c + 34
    s += lb(tx, 160, 'M₁₂ = di − fg', G, 'start') + lb(tx, 214, '(−1)^{1+2} = −1', K, 'start') + lb(tx, 268, 'C₁₂ = −M₁₂', R, 'start')
    return s
D['alg-matrix-cofactor'] = (cofactor(), 'cross out row i and column j, then apply the sign')

# ------------------------------------------------------------------ De Moivre roots
def demoivre_roots():
    k_, rr, cx, cy = 5, 118, 260, 220
    s = ar(110, cy, 420, cy, K, w=1.4) + ar(cx, 362, cx, 76, K, w=1.4) + t(418, cy + 22, 'Re', K, 15, a='end') + t(cx - 8, 88, 'Im', K, 15, a='end')
    s += ci(cx, cy, rr, 'none', M, 1).replace('/>', ' stroke-dasharray="4 4"/>')
    th0 = -14
    pts = [P_((cx, cy), th0 - 72*m, rr) for m in range(k_)]
    s += poly(pts, 'rgba(212,84,50,.08)', R, 1.2)
    s += ln(cx, cy, *pts[0], R, 2.5) + ln(cx, cy, *pts[1], R, 2.5)
    s += adim(cx, cy, 50, th0 - 72, th0, '360°/k', O, 86)
    s += lb(*[v + d for v, d in zip(P_((cx, cy), th0, rr*0.55), (6, 22))], 'r^{1/k}', R, 'start')
    s += ''.join(dot(*q, R, 6) for q in pts)
    s += sm(470, 340, 'k = 5', M, 'end')
    return s
D['alg-demoivre-roots'] = (demoivre_roots(), 'k roots sit evenly round a circle of radius r^{1/k}')

# ------------------------------------------------------------------ vectors
def dot_angle():
    s = A.vec2('dot')
    return re.sub(r'<text[^>]*>A·B = \|A\| × shadow of B</text>', '', s)
D['alg-vector-dot'] = (dot_angle(), 'length of A times the projection of B on A')
def dot_comp():
    rows = [('x', R), ('y', G), ('z', O)]
    s = lb(150, 96, 'A', R, z=22) + lb(270, 96, 'B', G, z=22)
    for i, (c, col) in enumerate(rows):
        y = 140 + i*66
        s += rc(110, y - 26, 80, 44, W, K, 6) + lb(150, y + 4, f'a_{c}', K) + rc(230, y - 26, 80, 44, W, K, 6) + lb(270, y + 4, f'b_{c}', K)
        s += lb(210, y + 4, '×', col) + ar(318, y - 4, 360, y - 4, col, w=2) + lb(376, y + 4, f'a_{{{c}}} b_{{{c}}}', col, 'start')
        if i: s += lb(366, y - 30, '+', K)
    s += ln(360, 330, 470, 330, K, 2) + lb(376, 360, 'A·B', K, 'start')
    return s
D['alg-vector-dot-comp'] = (dot_comp(), 'multiply matching components, then add')
def iso(x, y, z, O_=(260, 270), sc=1.0):
    return (O_[0] + sc*(y - 0.62*x), O_[1] + sc*(0.40*x - z))
def cross3():
    O_ = (250, 278)
    pr = lambda x, y, z: iso(x, y, z, O_)
    s = ar(*O_, *pr(0, 0, 200), K, w=1.4) + ar(*O_, *pr(0, 230, 0), K, w=1.4) + ar(*O_, *pr(210, 0, 0), K, w=1.4)
    s += t(*[v + d for v, d in zip(pr(0, 0, 200), (-10, 6))], 'z', K, 16, a='end') + t(*[v + d for v, d in zip(pr(0, 230, 0), (8, 6))], 'y', K, 16, a='start') + t(*[v + d for v, d in zip(pr(210, 0, 0), (-8, 12))], 'x', K, 16, a='end')
    Av, Bv = (150, 60, 0), (20, 170, 0)
    Pa, Pb, Pab = pr(*Av), pr(*Bv), pr(Av[0] + Bv[0], Av[1] + Bv[1], 0)
    s += poly([O_, Pa, Pab, Pb], 'rgba(212,84,50,.14)', M, 1)
    s += ar(*O_, *Pa, R, w=3) + ar(*O_, *Pb, G, w=3) + ar(*O_, *pr(0, 0, 150), O, w=4)
    s += lb(Pa[0] - 10, Pa[1] + 18, 'A', R, 'end') + lb(Pb[0] + 8, Pb[1] + 20, 'B', G, 'start') + lb(pr(0, 0, 150)[0] + 12, pr(0, 0, 150)[1] + 10, 'A × B', O, 'start')
    aA = math.degrees(math.atan2(Pa[1] - O_[1], Pa[0] - O_[0])); aB = math.degrees(math.atan2(Pb[1] - O_[1], Pb[0] - O_[0]))
    s += adim(*O_, 42, min(aA, aB), max(aA, aB), 'θ', K, 58)
    s += leader(500, 372, (O_[0] + Pab[0])/2 + 10, (O_[1] + Pab[1])/2, 'area = |A × B|', 'end', R)
    return s
D['alg-vector-cross'] = (cross3(), 'determinant expansion gives the vector perpendicular to A and B')

# ------------------------------------------------------------------ work / pipes
def taps(kind):
    s = tank(180, 170, 200, 170, 0.45)
    for x, lab, sub, col in ((220, 'A', 't_A' if kind == 'rate' else 't_1', R), (340, 'B', 't_B' if kind == 'rate' else 't_2', G)):
        s += rc(x - 70, 104, 70, 18, BLUE) + rc(x - 8, 104, 16, 34, BLUE) + ln(x, 140, x, 228, '#4C8FB0', 4)
        s += ar(x + (-16 if col == R else 16), 150, x + (-16 if col == R else 16), 196, col, w=2.5)
    s += lb(150, 92, 'A', R) + sm(150, 152, ('t_A' if kind == 'rate' else 't_1'), R) + lb(410, 92, 'B', G) + sm(410, 152, ('t_B' if kind == 'rate' else 't_2'), G)
    s += sm(280, 366, 'both open: T' if kind == 'rate' else 'together: t', M)
    return s
D['alg-work-rate'] = (taps('rate'), 'add the rates (jobs per hour), not the times')
D['alg-work-sim'] = (taps('sim'), 'each does t/tᵢ of the job; the parts sum to 1')

# ------------------------------------------------------------------ mixture: + adding / − removing
def mixture(sign):
    bk = A.beaker
    if sign == '+':
        s = bk(50, 140, 100, 130, 0.7, 'rgba(212,84,50,.35)', 'm_1', 'at x_1 %') + lb(180, 215, '+', K, z=28) + bk(205, 160, 80, 110, 0.6, 'rgba(43,122,87,.35)', 'm_2', 'at x_2 %')
        s += ar(305, 210, 355, 210, K, w=2.5) + bk(380, 110, 120, 160, 0.75, 'rgba(184,123,20,.35)', 'm_1 + m_2', 'at x_3 %')
    else:
        s = bk(50, 120, 120, 150, 0.75, 'rgba(212,84,50,.35)', 'm_1', 'at x_1 %') + lb(200, 215, '−', K, z=30) + bk(225, 170, 80, 100, 0.55, 'rgba(76,143,176,.35)', 'm_2', 'at x_2 %')
        s += ar(325, 210, 370, 210, K, w=2.5) + bk(390, 140, 100, 130, 0.7, 'rgba(184,123,20,.35)', 'm_1 − m_2', 'at x_3 %')
        s += p('M265 165q-10 -26 4 -46m14 46q-10 -26 4 -46', '#4C8FB0', w=2)
    return s
D['alg-mixture--add'] = (mixture('+'), 'pure substance before = pure substance after')
D['alg-mixture--remove'] = (mixture('−'), 'pure substance before = pure substance after')
EQ['alg-mixture--add'] = 'm_1x_1 + m_2x_2 = (m_1 + m_2)x_3'
EQ['alg-mixture--remove'] = 'm_1x_1 − m_2x_2 = (m_1 − m_2)x_3'
VARIANTS['alg-mixture'] = [('add', '+ adding'), ('remove', '− removing')]

# ------------------------------------------------------------------ Pascal (balanced, no side label pulling it)
def pascal(hl=None, note=''):
    s = ''
    rows = [[1]]
    for i in range(1, 6): rows.append([1] + [rows[-1][j] + rows[-1][j+1] for j in range(i - 1)] + [1])
    for i, row in enumerate(rows):
        for j, v in enumerate(row):
            x = 280 + (j - i/2)*62; y = 78 + i*48
            on = i == 5 and (hl is None or j == hl)
            s += ci(x, y, 20, H if on else W, R if on else K) + lb(x, y + 6, str(v), R if on else K, z=16)
    s += sm(280 - 5*31 - 30, 78 + 5*48 + 5, 'n = 5', R, 'end')
    return s
D['alg-binomial-thm'] = (pascal(None, 'row n = 5 gives (x + y)⁵ = x⁵ + 5x⁴y + 10x³y² + 10x²y³ + 5xy⁴ + y⁵'), 'row n of Pascal\'s triangle gives the coefficients C(n, r)')
D['alg-binomial-term'] = (pascal(2, 'term r + 1 = 3 uses C(5, 2) = 10'), 'pick the (r + 1)th entry of row n')

# ------------------------------------------------------------------ significant figures: N = a × 10^k
def sigfig():
    s = ''
    for i, ch in enumerate('0.004050'):
        s += t(130 + i*36, 150, ch, G if i >= 4 else M, 40, MONO)
    s += t(104, 150, 'N =', K, 22, a='end')
    s += dim(262, 394, 186, '4 sig. figs', G)
    s += lb(280, 296, '= 4.050 × 10^{−3}', K, z=30)
    s += leader(150, 346, 205, 306, 'a = 4.050', 'start', R) + leader(420, 346, 372, 276, 'k = −3', 'start', O)
    return s
D['alg-sig-figs'] = (sigfig(), 'scientific notation shows exactly which digits are significant')

from lib import *
D = {}
EQ = {
    'alg-vector-cross': 'A×B = det[i j k; a_x a_y a_z; b_x b_y b_z]',
    'alg-demoivre-roots': 'Z^{1/k} = r^{1/k}[cos((θ+360°m)/k) + i sin((θ+360°m)/k)]',
    'alg-exp-radical': 'x^{a/b} = (x^a)^{1/b}',
    'alg-pf-repeated': 'P/(ax+b)^k = A_1/(ax+b) + A_2/(ax+b)^2 + … + A_k/(ax+b)^k',
    'alg-pf-quadratic': 'P/[(x−r)(ax^2+bx+c)] = A/(x−r) + (Bx+C)/(ax^2+bx+c)',
    'alg-pf-linear': 'P/[(ax+b)(cx+d)] = A/(ax+b) + B/(cx+d)',
    'alg-mixture': 'm_1x_1 ± m_2x_2 = (m_1 ± m_2)x_3',
    'stat-venn3': 'n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C)',
}

# ---------- area models ----------
def area_model(parts, cols, x0=120, y0=100, S=250, labels=None):
    """parts: list of lengths along each axis (fractions summing to 1). cols: grid colour fn(i,j)."""
    s = ''
    xs = [x0];
    for f in parts: xs.append(xs[-1] + f*S)
    for i in range(len(parts)):
        for j in range(len(parts)):
            s += rc(xs[i], y0 + (xs[j]-x0), xs[i+1]-xs[i], xs[j+1]-xs[j], cols(i, j))
            if labels: s += lb((xs[i]+xs[i+1])/2, y0 + (xs[j]+xs[j+1])/2 - x0 + 7, labels[j][i])
    return s, xs
def perf_sq():
    s, xs = area_model([0.62, 0.38], lambda i, j: H if i == j == 0 else (SAGE if i == j else SAND), labels=[['x²', 'xy'], ['xy', 'y²']])
    s += dim(xs[0], xs[1], 82, 'x', R, off=-12) + dim(xs[1], xs[2], 82, 'y', G, off=-12) + sm(392, 220, '+2xy from the', M, 'start') + sm(392, 240, 'two strips', M, 'start')
    return s
D['alg-perfect-square'] = (perf_sq(), 'square of side x + y: x² + two xy strips + y²')
def tri_sq():
    s, xs = area_model([0.42, 0.33, 0.25], lambda i, j: H if i == j else SAND, x0=120, y0=100, S=250, labels=[['x²', 'xy', 'xz'], ['xy', 'y²', 'yz'], ['xz', 'yz', 'z²']])
    s += dim(xs[0], xs[1], 82, 'x', R, off=-12) + dim(xs[1], xs[2], 82, 'y', G, off=-12) + dim(xs[2], xs[3], 82, 'z', O, off=-12)
    return s
D['alg-trinomial-square'] = (tri_sq(), 'diagonal squares plus each cross product twice')
def diff_sq():
    s = rc(70, 100, 190, 190, H) + rc(190, 220, 70, 70, W, M, 0) + p('M190 220h70v70h-70z', M, 'none', 1, 'stroke-dasharray="4 4"')
    s += dim(70, 260, 82, 'x', R, off=-12) + vdim(276, 220, 290, 'y', G) + lb(130, 170, 'x² − y²')
    s += ar(286, 200, 314, 200, K, w=2)
    s += rc(320, 150, 160, 100, H) + rc(320+100, 150, 60, 100, 'none', M, 0)
    s += dim(320, 480, 132, 'x + y', R, off=-12) + vdim(492, 150, 250, 'x − y', G)
    s += sm(390, 300, 'cut the L-shape and slide', M)
    return s
D['alg-diff-squares'] = (diff_sq(), 'L-shaped leftover re-forms an (x+y) by (x−y) rectangle')
def iso_cube(cx, cy, a, fill=H, top=SAND, side=SAGE):
    dx, dy = a*0.6, a*0.35
    s = poly([(cx, cy), (cx+a, cy), (cx+a, cy+a), (cx, cy+a)], fill) + poly([(cx, cy), (cx+dx, cy-dy), (cx+a+dx, cy-dy), (cx+a, cy)], top) + poly([(cx+a, cy), (cx+a+dx, cy-dy), (cx+a+dx, cy+a-dy), (cx+a, cy+a)], side)
    return s
def bin_cube():
    s = iso_cube(110, 150, 200)
    k = 0.62
    s += ln(110+200*k, 150, 110+200*k, 350, K, 1.5) + ln(110, 150+200*(1-k), 310, 150+200*(1-k), K, 1.5)
    s += dim(110, 110+200*k, 366, 'x', R, off=22) + dim(110+200*k, 310, 366, 'y', G, off=22)
    s += sm(470, 140, '1 cube  x³', M, 'start') + sm(470, 165, '3 slabs  x²y', M, 'start') + sm(470, 190, '3 rods  xy²', M, 'start') + sm(470, 215, '1 cube  y³', M, 'start')
    return s
D['alg-binomial-cube'] = (bin_cube(), 'a cube of side x + y splits into 8 blocks')
def cubes_diff():
    a, b = 180, 76
    s = iso_cube(110, 150, a)
    s += iso_cube(110 + a - b, 150, b, W, W, W).replace(f'stroke="{K}"', f'stroke="{R}"')
    s += leader(430, 110, 110 + a - b/2, 150 + b/2, 'y³ removed', 'start', R)
    s += dim(110, 110 + a, 356, 'x', K, off=24) + vdim(110 + a - b - 16, 150, 150 + b, 'y', R, -1)
    return s
D['alg-factoring-cubes'] = (cubes_diff(), 'a cube with a corner cube removed factors into two parts')
def pascal(nrow=5, hl_r=None):
    s = ''
    rows = [[1]]
    for i in range(1, nrow+1): rows.append([1] + [rows[-1][j]+rows[-1][j+1] for j in range(i-1)] + [1])
    for i, row in enumerate(rows):
        for j, v in enumerate(row):
            x = 280 + (j - i/2)*62; y = 80 + i*50
            on = (i == nrow) and (hl_r is None or j == hl_r)
            s += ci(x, y, 20, H if on else W, R if on else K) + lb(x, y+6, str(v), R if on else K, z=16)
    s += lb(470, 80+nrow*50+6, f'n = {nrow}', R, 'start')
    return s
D['alg-binomial-thm'] = (pascal() + sm(280, 380, 'coefficients of (x + y)⁵: 1 5 10 10 5 1', M), 'row n of Pascal\'s triangle gives the coefficients')
D['alg-binomial-term'] = (pascal(5, 2) + sm(280, 380, 'term r + 1 = 3 uses ₅C₂ = 10', M), 'pick the (r+1)th entry of row n')
def clock(h=3, m=40):
    cx, cy, r = 230, 215, 140
    s = ci(cx, cy, r, W, K, 3) + ''.join(ln(*[cx+(r-14)*math.cos(math.radians(a)), cy+(r-14)*math.sin(math.radians(a))], cx+(r-2)*math.cos(math.radians(a)), cy+(r-2)*math.sin(math.radians(a)), K, 3 if a % 90 == 0 else 1.5) for a in range(0, 360, 30))
    s += ''.join(sm(cx+(r-32)*math.cos(math.radians(-90+k*30)), cy+(r-32)*math.sin(math.radians(-90+k*30))+5, str(k if k else 12), K, z=15) for k in range(12))
    am = -90 + m*6; ah = -90 + (h + m/60)*30
    s += ln(cx, cy, cx+(r-40)*math.cos(math.radians(am)), cy+(r-40)*math.sin(math.radians(am)), G, 4) + ln(cx, cy, cx+(r-75)*math.cos(math.radians(ah)), cy+(r-75)*math.sin(math.radians(ah)), R, 6) + ci(cx, cy, 6, K, K)
    s += adim(cx, cy, 46, ah, am + 360 if am < ah else am, 'θ', O, 64)
    s += lb(420, 120, 'minute hand', G, 'start') + sm(420, 142, '6° per min', G, 'start') + lb(420, 200, 'hour hand', R, 'start') + sm(420, 222, '0.5° per min', R, 'start') + sm(420, 280, 'gap closes at', M, 'start') + sm(420, 300, '5.5° per min', M, 'start')
    return s
D['alg-clock'] = (clock(), 'minute hand gains 11/2 degrees per minute on the hour hand')
def argand(kind='mod'):
    O_ = (150, 300); a, b = 240, 170
    Pp = (O_[0]+a, O_[1]-b)
    s = ar(60, 300, 510, 300, K, w=1.4) + ar(150, 370, 150, 70, K, w=1.4) + t(505, 324, 'Re', K, 16, a='end') + t(140, 82, 'Im', K, 16, a='end')
    if kind in ('mod', 'arg', 'polar'):
        s += dash(f'M{Pp[0]} {Pp[1]}V300', G) + dash(f'M150 {Pp[1]}H{Pp[0]}', G) + ln(*O_, *Pp, R, 3.5) + dot(*Pp, R, 6)
        s += lb(Pp[0]+12, Pp[1]-8, 'a + bi', R, 'start') + lb((150+Pp[0])/2, 322, 'a', G) + lb(Pp[0]+12, 240, 'b', G, 'start')
        s += lb((O_[0]+Pp[0])/2-14, (O_[1]+Pp[1])/2-14, 'r', R, 'end') + adim(*O_, 56, -35.3, 0, 'θ', O, 76)
    if kind == 'pow':
        r0 = 130; th = 28
        for k_ in range(1, 4):
            rr = r0*(0.9**(k_-1)); ang = -th*k_
            Pk = P_(O_, ang, rr)
            s += ln(*O_, *Pk, R if k_ == 3 else M, 3 if k_ == 3 else 1.5) + dot(*Pk, R if k_ == 3 else M, 5) + sm(Pk[0]+10, Pk[1]-6, f'Z{["", "", "²", "³"][k_]}', R if k_ == 3 else M, 'start')
        s += adim(*O_, 50, -3*th, 0, 'nθ', O, 74) + sm(420, 120, 'power n: multiply the', M, 'middle') + sm(420, 140, 'angle by n, raise r to n', M)
    if kind == 'roots':
        k_ = 5; rr = 110; cx, cy = 280, 220
        s = ar(130, 220, 440, 220, K, w=1.4) + ar(280, 360, 280, 80, K, w=1.4) + ci(cx, cy, rr, 'none', M, 1).replace('/>', ' stroke-dasharray="4 4"/>')
        pts = [P_((cx, cy), -20 - 72*m, rr) for m in range(k_)]
        s += poly(pts, 'rgba(212,84,50,.08)', R, 1.5) + ''.join(dot(*q, R, 6) for q in pts)
        s += adim(cx, cy, 40, -92, -20, '360°/k', O, 70) + sm(470, 330, 'k = 5 roots, evenly spaced', M, 'end')
    return s
def P_(c, ang, r): return (c[0]+r*math.cos(math.radians(ang)), c[1]+r*math.sin(math.radians(ang)))
D['alg-complex-modulus'] = (argand('mod'), 'distance of the point from the origin')
D['alg-complex-arg'] = (argand('arg'), 'angle of the point measured from the real axis')
D['alg-complex-polar'] = (argand('polar'), 'same point: rectangular (a, b) or polar (r, θ)')
D['alg-demoivre'] = (argand('pow'), 'raise r to the n and multiply the angle by n')
D['alg-demoivre-roots'] = (argand('roots'), 'k roots sit evenly round a circle of radius r^{1/k}')
def parab(kind):
    X = lambda x: 280 + x*46; Y = lambda y: 240 - y*36
    s = ar(60, 240, 510, 240, K, w=1.4) + ar(280, 370, 280, 70, K, w=1.4) + t(505, 264, 'x', K, 16, a='end') + t(270, 82, 'y', K, 16, a='end')
    if kind == 'disc':
        s += curve(lambda x: 0.5*x*x - 3.5, -3.6, 3.6, X, Y, 80, R, 3) + curve(lambda x: 0.5*(x-0)**2, -2.9, 2.9, X, Y, 80, O, 3) + curve(lambda x: 0.5*x*x + 1.6, -2.2, 2.2, X, Y, 80, G, 3)
        s += lb(X(-2.4), Y(4.0), 'Δ < 0', G, 'end') + lb(X(3.0), Y(4.2)+6, 'Δ = 0', O, 'start') + lb(X(3.7), Y(2.4)+30, 'Δ > 0', R, 'start')
        s += sm(470, 352, 'two / one / no real roots', M, 'end')
        return s
    f = lambda x: 0.45*(x+0.6)**2 - 2.6
    r1, r2 = -0.6-math.sqrt(2.6/0.45), -0.6+math.sqrt(2.6/0.45)
    s += curve(f, -4.6, 3.4, X, Y, 80, R, 3) + dot(X(r1), 240, K, 5) + dot(X(r2), 240, K, 5)
    s += lb(X(r1), 266, 'x_1', K) + lb(X(r2), 266, 'x_2', K)
    if kind == 'quad':
        s += dash(f'M{X(-0.6)} 80V340', O) + lb(X(-0.6), 360, '−b/2a', O) + dim(X(-0.6), X(r2), 212, '√Δ / 2a', G, off=-12)
    if kind == 'sum':
        s += dash(f'M{X(-0.6)} 80V340', O) + lb(X(-0.6)-8, 104, 'axis x = −b/2a', O, 'end') + sm(400, 352, 'x_1 + x_2 = 2 × midpoint', M)
    if kind == 'prod':
        s += dot(280, Y(f(0)), G, 6) + lb(268, Y(f(0))+24, 'y-intercept c', G, 'end') + sm(390, 352, 'a(x − x_1)(x − x_2) → c = a x_1 x_2', M)
    return s
D['alg-quadratic'] = (parab('quad'), 'roots sit symmetric about the axis x = −b/2a')
D['alg-discriminant'] = (parab('disc'), 'sign of Δ tells how many times the curve hits the x-axis')
D['alg-vieta-sum'] = (parab('sum'), 'roots are mirror images about −b/2a')
D['alg-vieta-prod'] = (parab('prod'), 'expanded form: constant term = a x_1 x_2')
def chips(rows, title_r=None):
    s = ''
    for k_, (y, items, col) in enumerate(rows):
        for i, it in enumerate(items):
            s += rc(80 + i*44, y, 38, 38, col if it else W, K if it else M, 6) + (lb(99 + i*44, y+26, it, K) if it else '')
    return s
def exps(kind):
    if kind == 'prod':
        s = chips([(100, ['x', 'x', 'x'], H), (100, [None]*0, H)])
        s = ''.join(rc(80+i*44, 100, 38, 38, H, K, 6) + lb(99+i*44, 126, 'x') for i in range(3)) + lb(232, 126, '·') + ''.join(rc(250+i*44, 100, 38, 38, SAGE, K, 6) + lb(269+i*44, 126, 'x') for i in range(2))
        s += dim(80, 210, 160, 'a = 3', R) + dim(250, 332, 160, 'b = 2', G)
        s += ''.join(rc(80+i*44, 250, 38, 38, H if i < 3 else SAGE, K, 6) + lb(99+i*44, 276, 'x') for i in range(5)) + dim(80, 292, 310, 'a + b = 5 factors', K)
        return s
    if kind == 'quot':
        s = ''.join(rc(140+i*44, 110, 38, 38, H, K, 6) + lb(159+i*44, 136, 'x') for i in range(5)) + ln(120, 175, 380, 175, K, 2.5) + ''.join(rc(140+i*44, 196, 38, 38, SAGE, K, 6) + lb(159+i*44, 222, 'x') for i in range(2))
        s += ''.join(ln(140+i*44, 110+38, 178+i*44, 110, R, 2.5) + ln(140+i*44, 196+38, 178+i*44, 196, R, 2.5) for i in range(2))
        s += lb(400, 140, 'a = 5', R, 'start') + lb(400, 226, 'b = 2', G, 'start') + lb(280, 300, 'x^{5−2} = x³ left', K) + sm(280, 324, 'matching factors cancel', M)
        return s
    if kind == 'power':
        s = ''.join(rc(130+i*44, 100+j*50, 38, 38, H if j % 2 == 0 else SAND, K, 6) + lb(149+i*44, 126+j*50, 'x') for i in range(3) for j in range(4))
        s += dim(130, 262, 86, 'a = 3 per group', R, off=-12) + vdim(290, 100, 288, 'b = 4 groups', G) + sm(220, 330, '3 × 4 = 12 factors of x', K)
        return s
    if kind == 'neg':
        s = ''.join(lb(90+i*90, 150, f'x^{k}', K) for i, k in enumerate(['3', '2', '1', '0', '{−1}'])) + ''.join(ar(110+i*90, 160, 160+i*90, 160, R, w=2) for i in range(4))
        s += ''.join(sm(135+i*90, 190, '÷ x', R) for i in range(4))
        s += lb(450, 250, '= 1/x', R) + sm(280, 300, 'each step down divides by x', M)
        return s
    if kind == 'rad':
        s = lb(280, 120, 'x^{a/b}', K, z=30) + ar(200, 150, 150, 220, G) + ar(360, 150, 410, 220, O)
        s += lb(150, 260, '(x^a)^{1/b}', G) + sm(150, 284, 'power then root', G) + lb(410, 260, '(x^{1/b})^a', O) + sm(410, 284, 'root then power', O)
        s += sm(280, 340, 'denominator b = which root', M)
        return s
D['alg-exp-product'] = (exps('prod'), 'same base multiplied: count the factors, add exponents')
D['alg-exp-quotient'] = (exps('quot'), 'same base divided: cancel pairs, subtract exponents')
D['alg-exp-power'] = (exps('power'), 'power of a power: b groups of a factors')
D['alg-exp-negative'] = (exps('neg'), 'going below x⁰ = 1 keeps dividing by x')
D['alg-exp-radical'] = (exps('rad'), 'fractional exponent: numerator = power, denominator = root')
def matrix_grid(kind):
    x0, y0, c = 150, 110, 64
    vals = [['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']]
    s = ''
    for i in range(3):
        for j in range(3):
            cross = kind == 'cof' and (i == 0 or j == 1)
            fill = W
            if kind == 'cof' and not cross: fill = SAGE
            if kind == 'cof' and i == 0 and j == 1: fill = H
            s += rc(x0+j*c, y0+i*c, c, c, fill, K, 0) + lb(x0+j*c+c/2, y0+i*c+c/2+7, vals[i][j] if kind != 'sign' else ['+', '−'][(i+j) % 2], (R if (i+j) % 2 else G) if kind == 'sign' else (M if cross else K))
    if kind == 'cof':
        s += ln(x0-10, y0+c/2, x0+3*c+10, y0+c/2, R, 3) + ln(x0+c*1.5, y0-10, x0+c*1.5, y0+3*c+10, R, 3)
        s += lb(400, 150, 'C₁₂ = −M₁₂', K, 'start') + sm(400, 176, 'M₁₂ = det of green 2×2', G, 'start')
        s += sm(x0+1.5*c, y0+3*c+40, 'delete row i and column j', M)
        s = s.replace('x="400"', 'x="370"')
    if kind == 'adj':
        s += ar(x0+20, y0+3*c+24, x0+3*c-10, y0+3*c+24, M, w=0) if False else ''
        s += p(f'M{x0-12} {y0-12}L{x0+3*c+12} {y0+3*c+12}', O, w=2, x='stroke-dasharray="6 4"') + sm(x0+3*c+18, y0+3*c+12, 'flip over the diagonal', O, 'start')
        s += lb(x0+1.5*c, y0-24, 'cofactor matrix C', K) + lb(440, 160, 'adj(A) = Cᵀ', R)
    if kind == 'inv':
        s += lb(x0+1.5*c, y0-24, 'adj(A)', G) + lb(440, 190, '÷ |A|', R, 'middle') + sm(440, 216, '|A| ≠ 0 needed', R) + sm(440, 260, 'A A⁻¹ = I', M)
    if kind == 'sign':
        s += lb(x0+1.5*c, y0-24, 'sign pattern (−1)^{i+j}', K) + sm(440, 200, 'checkerboard', M)
    return s
D['alg-matrix-cofactor'] = (matrix_grid('cof'), 'minor of the remaining 2×2, with a checkerboard sign')
D['alg-matrix-adjoint'] = (matrix_grid('adj'), 'adjoint = cofactor matrix transposed')
D['alg-matrix-inverse'] = (matrix_grid('inv'), 'inverse = adjoint divided by the determinant')
def beaker(x, y, w, h, lvl, fill, lab, sub):
    return rc(x, y+h*(1-lvl), w, h*lvl, fill, 'none') + p(f'M{x} {y}V{y+h}H{x+w}V{y}', K, w=2.5) + lb(x+w/2, y+h+26, lab) + sm(x+w/2, y+h+46, sub)
def mixture():
    s = beaker(60, 140, 100, 130, 0.7, 'rgba(212,84,50,.35)', 'm_1', 'at x_1 %') + lb(185, 210, '+', K, z=28) + beaker(210, 160, 80, 110, 0.6, 'rgba(43,122,87,.35)', 'm_2', 'at x_2 %')
    s += ar(310, 210, 360, 210, K) + beaker(380, 110, 120, 160, 0.75, 'rgba(184,123,20,.35)', 'm_1 + m_2', 'at x_3 %')
    s += sm(280, 98, 'pure substance is conserved', M)
    return s
D['alg-mixture'] = (mixture(), 'amount of pure substance before = after (± for removing)')
def pf(kind):
    s = rc(70, 110, 180, 120, WELL, K, 8) + lb(160, 150, 'P(x)', K) + ln(90, 165, 230, 165, K, 2)
    if kind == 'lin':
        s += lb(126, 200, '(ax+b)', R) + lb(196, 200, '(cx+d)', G)
        parts = [('A', '(ax+b)', R), ('B', '(cx+d)', G)]
    elif kind == 'rep':
        s += lb(160, 200, '(ax+b)^k', R)
        parts = [('A_1', '(ax+b)', R), ('A_2', '(ax+b)²', R), ('A_k', '(ax+b)^k', R)]
    else:
        s += lb(118, 200, '(x−r)', R) + lb(196, 200, '(ax²+bx+c)', G)
        parts = [('A', '(x−r)', R), ('Bx+C', 'ax²+bx+c', G)]
    s += ar(255, 170, 290, 170, K)
    for i, (num, den, c) in enumerate(parts):
        y = 90 + i*(220/len(parts)) + (30 if len(parts) == 2 else 0)
        s += rc(305, y, 180, 70, W, c, 8) + lb(395, y+28, num, c) + ln(320, y+38, 470, y+38, c, 1.5) + lb(395, y+62, den, c)
        if i: s += lb(296, y-4, '+', K)
    note = {'lin': 'one constant per linear factor', 'rep': 'one term for every power up to k', 'quad': 'quadratic factor gets a linear numerator'}[kind]
    s += sm(160, 270, note, M)
    return s
D['alg-pf-linear'] = (pf('lin'), 'split into one simple fraction per factor')
D['alg-pf-repeated'] = (pf('rep'), 'repeated factor: a term for each power')
D['alg-pf-quadratic'] = (pf('quad'), 'irreducible quadratic keeps a Bx + C numerator')
def dt_graph(kind):
    s = axes(90, 330, 500, 70, 't', 'S')
    if kind == 'avg':
        s += pl([(90, 330), (240, 230), (460, 130)], R, 3.5) + dash('M90 330L460 130', G) + dot(240, 230, R) + dot(460, 130, R)
        s += lb(150, 272, 'S_1, t_1', R, 'end') + lb(350, 168, 'S_2, t_2', R, 'end') + lb(330, 280, 'average', G, 'start') + sm(330, 302, 'total S ÷ total t', G, 'start')
    else:
        s += ln(90, 330, 450, 130, R, 3.5) + dash('M450 130V330M90 130H450', M) + lb(460, 230, 'S', K, 'start') + lb(270, 355, 't', K) + lb(300, 210, 'slope = v', R, 'end')
    return s
D['alg-rate-avg'] = (dt_graph('avg'), 'average speed is not the average of the two speeds')
D['alg-rate-dist'] = (dt_graph('dist'), 'constant speed: straight line, slope v')
def sigfig():
    s = lb(280, 130, '0.004 050', K, z=40)
    digs = [(178, '0'), (214, '.'), (236, '0'), (262, '0'), (286, '4'), (318, '0'), (344, '5'), (370, '0')]
    s = ''
    num = '0.004050'
    xs = 130
    for i, ch in enumerate(num):
        sig = i >= 4
        s += t(xs + i*36, 150, ch, G if sig else M, 40, MONO)
    s += dim(262, 394, 186, '4 significant figures', G) + sm(166, 100, 'leading zeros: placeholders', M)
    s += lb(280, 300, '= 4.050 × 10^{−3}', K, z=30) + sm(280, 334, 'trailing 0 after the decimal point counts', M)
    return s
D['alg-sig-figs'] = (sigfig(), 'scientific notation shows exactly which digits are significant')
def variation(kind):
    X = lambda x: 90 + x*80; Y = lambda y: 330 - y*55
    s = axes(90, 330, 500, 70, 'y' if kind != 'joint' else 'z', 'x')
    if kind == 'dir': s += curve(lambda v: 0.9*v, 0, 5, X, Y, 10, R, 3.5) + lb(X(4.4), Y(4.4)-6, 'x = ky', R, 'end') + sm(X(3.4), Y(1.6), 'double y → double x', M)
    if kind == 'inv': s += curve(lambda v: 1.2/v, 0.27, 5, X, Y, 80, R, 3.5) + lb(X(1.3), Y(1.6)-10, 'x = k/y', R, 'start') + sm(X(3.4), Y(2.4), 'double y → half x', M)
    if kind == 'joint': s += curve(lambda v: 1.6/(v*v), 0.55, 5, X, Y, 80, R, 3.5) + curve(lambda v: 3.2/(v*v), 0.78, 5, X, Y, 80, O, 3) + lb(X(1.3), Y(1.9)-6, 'y', R, 'start') + lb(X(1.4), Y(3.2)-14, '2y', O, 'start') + sm(X(3.4), Y(2.4), 'up with y, down with z²', M)
    return s
D['alg-var-direct'] = (variation('dir'), 'straight line through the origin, slope k')
D['alg-var-inverse'] = (variation('inv'), 'product stays constant: a hyperbola')
D['alg-var-joint'] = (variation('joint'), 'grows with y, falls with the square of z')
def vec2(kind):
    O_ = (110, 320); A = (380, 270); B = (210, 150)
    s = ''
    if kind == 'crossmag':
        s += poly([O_, A, (A[0]+B[0]-O_[0], A[1]+B[1]-O_[1]), B], H) + lb(350, 210, 'area = |A×B|', R)
    s += ar(*O_, *A, R, w=3) + ar(*O_, *B, G, w=3) + lb(A[0]+10, A[1]+18, 'A', R, 'start') + lb(B[0]-10, B[1]-6, 'B', G, 'end')
    angA = math.degrees(math.atan2(A[1]-O_[1], A[0]-O_[0])); angB = math.degrees(math.atan2(B[1]-O_[1], B[0]-O_[0]))
    s += adim(*O_, 50, angB, angA, 'θ', O, 70)
    if kind == 'dot':
        # projection of B onto A
        ux, uy = (A[0]-O_[0]), (A[1]-O_[1]); L = math.hypot(ux, uy); ux, uy = ux/L, uy/L
        pr = (B[0]-O_[0])*ux + (B[1]-O_[1])*uy
        Fp = (O_[0]+ux*pr, O_[1]+uy*pr)
        s += dash(f'M{B[0]} {B[1]}L{fmt(Fp[0])} {fmt(Fp[1])}', M) + ln(*O_, *Fp, O, 6) + lb(Fp[0]-6, Fp[1]+30, '|B| cos θ', O)
        s += sm(400, 110, 'A·B = |A| × shadow of B', M)
    return s
D['alg-vector-dot'] = (vec2('dot'), 'length of A times the projection of B on A')
D['alg-vector-cross-mag'] = (vec2('crossmag'), 'magnitude = area of the parallelogram')
def vec3(kind):
    O_ = (230, 260)
    s = ar(*O_, 230, 80, K, w=1.4) + ar(*O_, 470, 260, K, w=1.4) + ar(*O_, 110, 360, K, w=1.4) + t(230, 72, 'z', K, 16) + t(480, 266, 'y', K, 16, a='start') + t(100, 372, 'x', K, 16, a='end')
    A = (380, 300); B = (150, 250)
    if kind == 'cross':
        s += poly([O_, A, (A[0]+B[0]-O_[0], A[1]+B[1]-O_[1]), B], 'rgba(212,84,50,.10)', M, 1) + ar(*O_, *A, R, w=3) + ar(*O_, *B, G, w=3) + ar(*O_, 230, 120, O, w=4)
        s += lb(A[0]+8, A[1]+18, 'A', R, 'start') + lb(B[0]-8, B[1]-8, 'B', G, 'end') + lb(244, 130, 'A × B', O, 'start') + sm(430, 120, '⟂ to both (right-hand rule)', M)
    else:
        Pp = (360, 170)
        s += ar(*O_, *Pp, R, w=3) + lb(Pp[0]+8, Pp[1]-8, 'A', R, 'start')
        s += dash(f'M{Pp[0]} {Pp[1]}V{Pp[1]+120}', M) + dash(f'M{O_[0]} {O_[1]}L{Pp[0]} {Pp[1]+120}', M)
        s += lb(330, 330, 'a_x b_x + a_y b_y + a_z b_z', K) + sm(330, 354, 'multiply matching components, add', M)
    return s
D['alg-vector-cross'] = (vec3('cross'), 'determinant expansion gives the perpendicular vector')
D['alg-vector-dot-comp'] = (vec3('comp'), 'component form of the dot product')
def pipes(kind):
    la, lb_, note = ('A alone: t_A', 'B alone: t_B', 'rates add: 1/t_A + 1/t_B = 1/T together') if kind == 'rate' else ('A works t of t_1', 'B works t of t_2', 'fractions of the job done add up to 1')
    s = tank(200, 160, 200, 180, 0.45) + rc(90, 112, 120, 18, BLUE) + rc(350, 112, 120, 18, BLUE) + ln(210, 130, 210, 160, '#4C8FB0', 3) + ln(350, 130, 350, 160, '#4C8FB0', 3)
    s += lb(150, 100, la, R) + lb(410, 100, lb_, G)
    s += ar(210, 140, 230, 200, R) + ar(350, 140, 330, 200, G)
    s += sm(300, 372, note, M)
    return s
D['alg-work-rate'] = (pipes('rate'), 'add the rates (jobs per hour), not the times')
D['alg-work-sim'] = (pipes('sim'), 'each worker does t/t_i of the job; parts sum to 1')

# ============================ PROGRESSIONS ============================
def bars(vals, x0=80, w=40, gap=14, scale=1.0, col=H, y0=330, labs=None):
    s = ''
    for i, v in enumerate(vals):
        h = v*scale
        s += rc(x0+i*(w+gap), y0-h, w, h, col(i) if callable(col) else col)
        if labs: s += sm(x0+i*(w+gap)+w/2, y0+20, labs[i], M)
    return s
ap = [40 + 30*i for i in range(7)]
D['prog-ap-term'] = (ln(70, 330, 470, 330, K, 2) + bars(ap, labs=['a', '', '', '', '', '', 'L']) + vdim(476+20-24, 330-ap[0], 330-ap[1], 'd', G).replace('', '') + dash(f'M120 {330-ap[0]}H186', M) + sm(180, 120, 'same step d each time', M), 'start at a, add d (n − 1) times')
D['prog-ap-sum'] = (ln(70, 330, 470, 330, K, 2) + ''.join(rc(80+i*54, 330-ap[i], 40, ap[i], H) + rc(80+i*54, 330-ap[i]-ap[6-i], 40, ap[6-i], SAGE) for i in range(7)) + dash(f'M70 {330-ap[0]-ap[6]}H470', R) + lb(476, 330-ap[0]-ap[6]+6, 'a + L', R, 'start') + sm(280, 360, 'copy flipped on top → n bars of height a + L; take half', M), 'pair first with last: n/2 pairs of (a + L)')
gp = [12*1.55**i for i in range(7)]
D['prog-gp-term'] = (ln(70, 330, 470, 330, K, 2) + bars(gp, labs=['a', 'ar', 'ar²', '', '', '', 'L']) + sm(200, 130, 'each bar × r', M), 'start at a, multiply by r (n − 1) times')
D['prog-gp-sum'] = (ln(70, 330, 470, 330, K, 2) + bars(gp, col=lambda i: H if i % 2 == 0 else SAND) + sm(220, 130, 'S = a + ar + ar² + … (n terms)', M), 'add n terms that grow (or shrink) by r')
def halving():
    s = ''; x, y, w, h = 120, 80, 280, 280
    for k in range(7):
        fill = [H, SAND, SAGE, H, SAND, SAGE, H][k]
        if k % 2 == 0:
            s += rc(x, y, w/2, h, fill); lab = (x + w/4, y + h/2); x += w/2; w /= 2
        else:
            s += rc(x, y, w, h/2, fill); lab = (x + w/2, y + h/4); y += h/2; h /= 2
        if k < 4: s += lb(lab[0], lab[1]+6, ['1/2', '1/4', '1/8', '1/16'][k], K, z=[18, 18, 15, 12][k])
    s += sm(440, 200, 'a = 1/2, r = 1/2', M, 'start') + sm(440, 224, 'fills exactly 1', R, 'start')
    return s
D['prog-gp-inf'] = (halving(), 'when |r| < 1 the pieces fill a finite total a/(1 − r)')
def numline_mean():
    s = ln(70, 220, 490, 220, K, 2) + dot(110, 220, K, 6) + dot(450, 220, K, 6) + dot(280, 220, R, 7)
    s += lb(110, 252, 'a') + lb(450, 252, 'b') + lb(280, 190, 'AM', R) + dim(110, 280, 290, 'equal', G) + dim(280, 450, 290, 'equal', G)
    return s
D['prog-am'] = (numline_mean(), 'the number exactly halfway between a and b')
def means(hl):
    a, b = 70, 190
    x0 = 90; S = 1.6; R_ = (a+b)/2*S; cx = x0 + R_; cy = 320
    Dx = x0 + a*S
    s = p(f'M{x0} {cy}A{R_} {R_} 0 0 1 {x0+2*R_} {cy}', K, 'rgba(212,84,50,.06)', 2) + ln(x0, cy, x0+2*R_, cy, K, 2)
    s += dim(x0, Dx, cy+22, 'a', K) + dim(Dx, x0+2*R_, cy+22, 'b', K)
    gm = math.sqrt(a*b)*S; Pt = (Dx, cy-gm)
    s += dot(cx, cy, K, 4)
    if 'AM' in hl: s += ln(cx, cy, cx+R_*math.cos(math.radians(-60)), cy+R_*math.sin(math.radians(-60)), G, 3) + lb(cx+R_*0.5*0.5+16, cy-R_*0.43, 'AM', G, 'start')
    if 'GM' in hl: s += ln(Dx, cy, *Pt, R, 3.5) + lb(Dx-10, cy-gm/2, 'GM', R, 'end')
    if 'HM' in hl:
        ux, uy = (Pt[0]-cx), (Pt[1]-cy); L = math.hypot(ux, uy); ux, uy = ux/L, uy/L
        pr = (Dx-cx)*ux + 0*uy; F = (cx+ux*pr, cy+uy*pr)
        s += ln(cx, cy, *Pt, M, 1.5) + ln(Dx, cy, *F, O, 3) + lb(F[0]+14, F[1]+26, 'HM', O, 'start')
    return s
D['prog-gm'] = (means(('GM',)), 'height of the semicircle above the split point: √(ab)')
D['prog-hm'] = (means(('GM', 'HM')), 'HM = 2ab/(a + b), always the smallest of the three')
D['prog-mean-rel'] = (means(('AM', 'GM', 'HM')) + sm(450, 110, 'AM ≥ GM ≥ HM', M, 'middle'), 'GM is the geometric mean of AM and HM')
hp = [1/(0.5 + 0.5*i) for i in range(7)]
D['prog-hp-term'] = (ln(70, 330, 470, 330, K, 2) + bars([v*120 for v in hp], col=SAND, labs=['1/a', '', '', '', '', '', '1/L']) + sm(330, 130, 'reciprocals of an AP', M), 'flip each term of the arithmetic progression')

# ============================== STATISTICS ==============================
def binom_bars():
    n_, p_ = 6, 0.4
    vals = [math.comb(n_, r)*p_**r*(1-p_)**(n_-r) for r in range(n_+1)]
    s = ln(70, 330, 480, 330, K, 2) + bars([v*700 for v in vals], 90, 44, 12, col=lambda i: 'rgba(212,84,50,.55)' if i == 2 else H, labs=[f'r={r}' for r in range(n_+1)])
    s += sm(400, 110, 'n = 6 trials, p = 0.4', M)
    return s
D['stat-binomial-dist'] = (binom_bars(), 'chance of exactly r successes in n independent trials')
def dots_choose(kind):
    s = ''
    cols = ['#D45432', '#2B7A57', '#B87B14', '#5E5C56', '#4C8FB0']
    for i in range(5):
        s += ci(90 + i*56, 120, 20, cols[i], K)
    s += lb(220, 82, 'n = 5 objects', K)
    if kind == 'comb':
        s += rc(110, 210, 300, 70, W, G, 12) + ci(170, 245, 20, cols[0], K) + ci(260, 245, 20, cols[2], K) + ci(350, 245, 20, cols[4], K)
        s += lb(260, 312, 'a group of r = 3', G) + sm(260, 336, 'order inside the group does not matter', M)
    else:
        for i, c_ in enumerate([cols[2], cols[0], cols[4]]):
            s += rc(120 + i*100, 210, 80, 70, W, K, 6) + ci(160 + i*100, 245, 20, c_, K) + sm(160 + i*100, 300, ['1st', '2nd', '3rd'][i], M)
        s += sm(260, 336, 'r = 3 ordered slots: 5 × 4 × 3', M)
    return s
D['stat-comb'] = (dots_choose('comb'), 'number of different groups, ignoring order')
D['stat-perm'] = (dots_choose('perm'), 'number of ordered arrangements of r out of n')
def alike():
    letters = 'BALLOON'
    s = ''.join(rc(70 + i*60, 150, 50, 60, SAND if ch == 'L' else (SAGE if ch == 'O' else W), K, 6) + lb(95 + i*60, 190, ch) for i, ch in enumerate(letters))
    s += sm(280, 250, 'n = 7 letters;  s = 2 (L),  t = 2 (O)', M) + sm(280, 272, 'swapping identical letters changes nothing', M) + lb(280, 318, '7! / (2! 2!) = 1260', K)
    return s
D['stat-perm-alike'] = (alike(), 'divide out the swaps of identical objects')
def round_table():
    cx, cy, r = 250, 215, 70
    s = ci(cx, cy, r, WELL) + ''.join(ci(cx + 120*math.cos(math.radians(a)), cy + 120*math.sin(math.radians(a)), 22, [H, SAGE, SAND, H, SAGE][k], K) + lb(cx + 120*math.cos(math.radians(a)), cy + 120*math.sin(math.radians(a))+6, 'ABCDE'[k]) for k, a in enumerate(range(-90, 270, 72)))
    s += arc_ar(cx, cy, 160, 200, 240, R) + sm(70, 100, 'rotating the table', M, 'start') + sm(70, 120, 'gives the same seating', M, 'start')
    s += sm(450, 320, 'fix one person: (n−1)!', R)
    return s
D['stat-perm-circle'] = (round_table(), 'rotations are the same arrangement')
def venn(n_):
    s = rc(70, 80, 420, 290, W, K, 6) + sm(84, 100, 'S', M, 'start')
    if n_ == 1:
        s += ci(250, 225, 100, H) + lb(250, 232, 'E', R) + lb(420, 330, 'not E', G)
        return s
    if n_ == 2:
        s += ci(220, 225, 100, 'rgba(212,84,50,.18)') + ci(340, 225, 100, 'rgba(43,122,87,.18)') + lb(170, 232, 'A', R) + lb(390, 232, 'B', G) + lb(280, 232, 'A∩B', K, z=15)
        s += sm(280, 355, 'overlap counted twice → subtract once', M)
        return s
    s += ci(230, 190, 90, 'rgba(212,84,50,.18)') + ci(330, 190, 90, 'rgba(43,122,87,.18)') + ci(280, 275, 90, 'rgba(184,123,20,.18)')
    s += lb(190, 160, 'A', R) + lb(370, 160, 'B', G) + lb(280, 330, 'C', O) + lb(280, 222, 'A∩B∩C', K, z=12)
    return s
D['stat-prob-comp'] = (venn(1), 'E and not E cover everything: probabilities sum to 1')
D['stat-prob-total'] = (venn(2), 'add both, then remove the double-counted overlap')
D['stat-venn3'] = (venn(3), 'add singles, subtract pairs, add back the triple')
def expectation():
    outcomes = [('win', 0.25, 400, G), ('lose', 0.75, -100, R)]
    s = dot(110, 215, K, 6) + lb(96, 220, 'play', K, 'end')
    for i, (n_, pr, v, c) in enumerate(outcomes):
        y = 140 + i*150
        s += ln(110, 215, 300, y, c, 2.5) + lb(205, (215+y)/2 - 10, f'P = {pr}', c) + rc(310, y-26, 170, 52, W, c, 8) + lb(395, y+6, f'{n_}: V = {v}', c)
    s += lb(280, 370, 'E = 0.25(400) + 0.75(−100) = 25', K)
    return s
D['stat-expectation'] = (expectation(), 'average payoff over many plays: Σ P × V')
def dotplot(kind):
    data = [2, 3, 3, 4, 5, 5, 5, 6, 7, 9]
    X = lambda v: 80 + v*40
    s = ln(60, 260, 500, 260, K, 2) + ''.join(ln(X(v), 254, X(v), 266, K, 1.5) + sm(X(v), 286, str(v)) for v in range(0, 11))
    cnt = {}
    for v in data:
        cnt[v] = cnt.get(v, 0) + 1
        s += ci(X(v), 260 - cnt[v]*26, 11, H)
    mu = sum(data)/len(data)
    s += sm(280, 100, 'n = 10 values x_i', M)
    if kind == 'mean': s += poly([(X(mu), 262), (X(mu)-16, 292), (X(mu)+16, 292)], 'rgba(212,84,50,.6)', K) + lb(X(mu), 320, 'x̄ = 4.9  balance point', R)
    if kind in ('sd', 'sds', 'var'):
        s += dash(f'M{X(mu)} 120V262', R) + lb(X(mu), 112, 'x̄', R)
        for v in (2, 9):
            s += ar(X(mu), 300 if v == 2 else 320, X(v), 300 if v == 2 else 320, G, w=2)
        s += sm(X(9)+12, 324, 'x_i − x̄', G, 'start')
        note = {'sd': 'square, average over n, root', 'sds': 'divide by n − 1 for a sample', 'var': 'variance = square of the spread'}[kind]
        s += sm(280, 360, note, M)
    if kind == 'rms':
        s += lb(280, 330, 'square → average → root', K) + sm(280, 354, 'weights large values more than the mean', M)
    return s
D['stat-mean'] = (dotplot('mean'), 'sum of values ÷ how many')
D['stat-sd-pop'] = (dotplot('sd'), 'typical distance of the data from the mean')
D['stat-sd-sample'] = (dotplot('sds'), 'sample version: n − 1 corrects the bias')
D['stat-variance'] = (dotplot('var'), 'standard deviation squared')
D['stat-rms'] = (dotplot('rms'), 'quadratic mean of the values')

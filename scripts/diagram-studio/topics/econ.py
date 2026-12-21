from lib import *
D = {}
EQ = {
    'econ-uniform-gradient': 'P = Σ [A ± G(x − 1)]/(1 + i)^x,  x = 1…n',
    'econ-bond-value': 'P = A[((1+i)^n − 1)/((1+i)^n i)] + C/(1+i)^n',
}

def cf(n_, ups=None, downs=None, labels=None, y=230, x0=80, x1=480, extra=''):
    return cashflow(n_, x0, x1, y, labels, ups, downs) + extra

def xs(n_, i, x0=80, x1=480): return x0 + (x1-x0)*i/n_

# ============================ INTEREST ============================
def growth(kind):
    X = lambda n_: 90 + n_*40; Y = lambda v: 330 - v*40
    s = axes(90, 330, 510, 70, 'n', 'F')
    if kind in ('simple', 'sfut', 'cmp'):
        s += pl([(X(n_), Y(1 + 0.4*n_)) for n_ in range(0, 10)], G, 3) + ''.join(dot(X(n_), Y(1 + 0.4*n_), G, 4) for n_ in range(0, 10))
        s += lb(X(9)+10, Y(4.6), 'simple', G, 'start')
    if kind in ('cmp', 'cpres', 'cont'):
        s += pl([(X(n_), Y(1.25**n_)) for n_ in range(0, 9)], R, 3) + ''.join(dot(X(n_), Y(1.25**n_), R, 4) for n_ in range(0, 9))
        s += lb(X(8)+10, Y(1.25**8)+16, 'compound', R, 'start')
    if kind == 'cont':
        s += curve(lambda n_: math.exp(0.24*n_), 0, 8.4, X, Y, 80, O, 2) + lb(X(7.2)-8, Y(math.exp(0.24*7.2))-8, 'continuous', O, 'end')
    if kind == 'dec':
        s += pl([(X(n_), Y(4*(0.82)**n_)) for n_ in range(0, 10)], R, 3) + ''.join(dot(X(n_), Y(4*(0.82)**n_), R, 4) for n_ in range(0, 10))
        s += lb(X(0)+12, Y(4)-6, 'P', R, 'start') + lb(X(9)+8, Y(4*0.82**9)-10, 'F', R, 'start') + sm(330, 110, 'loses i of its value each period', M)
    if kind == 'simple':
        s += vdim(X(9)+28, Y(1), Y(4.6), 'I = Pin', R) + dash(f'M{X(0)} {Y(1)}H{X(9)+30}', M) + lb(X(0)+10, Y(1)+24, 'P', K, 'start')
    if kind == 'cpres':
        s += lb(X(0)+12, Y(1)+24, 'P', R, 'start') + lb(X(8)-10, Y(1.25**8)-8, 'F', R, 'end') + ar(X(7), Y(1.25**8)-20, X(1), Y(1.2)-20, O, w=2) + lb(X(4), Y(3)-30, 'discount back', O)
    return s
D['econ-simple-interest'] = (growth('simple'), 'interest earned only on the principal: a straight line')
D['econ-simple-future'] = (growth('sfut'), 'principal plus straight-line interest')
D['econ-compound-future'] = (growth('cmp'), 'interest on interest: growth by (1 + i) each period')
D['econ-compound-present'] = (growth('cpres'), 'present worth: discount F back n periods')
D['econ-continuous-future'] = (growth('cont'), 'compounding every instant: F = P e^{in}')
D['econ-continuous-eff'] = (growth('cont') + sm(110, 110, 'one year continuous = eⁱ − 1 effective', M, 'start'), 'effective yearly rate under continuous compounding')
D['econ-decreasing-value'] = (growth('dec'), 'value that shrinks by a fixed percentage each period')
def eff_rate():
    s = ln(80, 200, 480, 200, K, 2)
    for k in range(13): s += ln(80+k*400/12, 194, 80+k*400/12, 206, K, 1.2)
    s += ''.join(arc_ar(80+k*400/12+400/24, 200, 400/24-4, 200, 340, G, 1.6) for k in range(12))
    s += sm(80, 230, 'start') + sm(480, 230, '1 year') + lb(280, 140, 'm = 12 periods at i_n/m each', G)
    s += rc(150, 270, 260, 60, W, R, 8) + lb(280, 306, 'same as one rate i_e per year', R)
    return s
D['econ-effective-rate'] = (eff_rate(), 'nominal rate compounded m times = one effective rate')
def discount(kind):
    s = rc(90, 130, 380, 60, SAGE) + lb(280, 167, 'O = maturity value (face)', K)
    s += rc(90, 230, 300, 60, H) + rc(390, 230, 80, 60, SAND) + lb(240, 267, 'A = cash received now', K) + lb(430, 267, 'D', O)
    s += sm(280, 330, 'discount taken out in advance' if kind == 'amt' else 'd = D ÷ O (based on the face value)', M)
    return s
D['econ-discount-amt'] = (discount('amt'), 'bank deducts interest up front')
D['econ-discount-rate'] = (discount('rate'), 'discount rate is measured on the maturity value')
def breakeven():
    X = lambda q: 90 + q*34; Y = lambda v: 330 - v*21
    s = axes(90, 330, 510, 70, 'units Q', '₱')
    s += ln(X(0), Y(3), X(10), Y(3+0.6*10), R, 3) + ln(X(0), Y(0), X(10), Y(1.2*10), G, 3) + dash(f'M{X(0)} {Y(3)}H{X(10)}', M)
    q = 3/0.6; s += dot(X(q), Y(1.2*q), K, 6) + dash(f'M{X(q)} {Y(1.2*q)}V330', M) + lb(X(q), 352, 'break-even', K)
    s += lb(X(10)+6, Y(12)+6, 'income I', G, 'start') + lb(X(10)+6, Y(9)+10, 'VC + FC', R, 'start') + sm(X(0)+8, Y(3)+20, 'fixed cost FC', M, 'start')
    s += sm(X(8), Y(11.5), 'profit', G) + sm(X(2), Y(4.8)+30, 'loss', R)
    return s
D['econ-breakeven'] = (breakeven(), 'income line meets total-cost line')

# ============================ ANNUITIES ============================
A6 = {k: (48, 'R') for k in range(1, 7)}
def nbr(k0, k1, n_=6, txt='n payments, rate i'):
    a, b = xs(n_, k0) - 10, xs(n_, k1) + 10
    return p(f'M{fmt(a)} 316V326H{fmt(b)}V316', O, w=1.5) + sm((a + b)/2, 348, txt, O)
D['econ-ord-annuity-f'] = (cf(6, ups={6: (120, 'F')}, downs=A6) + nbr(1, 6), 'payments at period ends; F at the last payment')
D['econ-ord-annuity-p'] = (cf(6, ups={0: (120, 'P')}, downs=A6) + nbr(1, 6), 'P one period before the first payment')
D['econ-annuity-due-f'] = (cf(6, ups={6: (120, 'F')}, downs={k: (48, 'R') for k in range(0, 6)}) + nbr(0, 5, txt='n payments, rate i'), 'due: payments at period starts; F one period after the last')
D['econ-annuity-due-p'] = (cf(6, ups={0: (120, 'P')}, downs={k: (48, 'R') for k in range(0, 6)}) + nbr(0, 5, txt='n payments, rate i'), 'due: first payment is right now')
D['econ-deferred-annuity'] = (cf(8, ups={0: (120, 'P')}, downs={k: (48, 'A') for k in range(4, 9)}) + p(f'M{xs(8,0)} 296V310H{xs(8,3)}V296', O, w=1.5) + lb((xs(8,0)+xs(8,3))/2, 334, 'k idle periods', O), 'payments start late: shift back k more periods')
D['econ-perpetuity'] = (cf(6, ups={0: (120, 'P')}, downs={k: (48, 'R') for k in range(1, 7)}, labels=['0', '1', '2', '3', '4', '…', '∞']) + sm(420, 120, 'payments never stop', M) + nbr(1, 6, txt='rate i, forever'), 'endless payments: P = R/i')
D['econ-uniform-gradient'] = (cf(6, ups={0: (140, 'P')}, downs={k: (22 + 18*(k-1), 'A' if k == 1 else ('A+G' if k == 2 else '')) for k in range(1, 7)}) + sm(420, 110, 'each payment grows by G', M), 'payments that grow by a fixed amount G')
D['econ-cont-annuity-f'] = (cf(6, ups={6: (120, 'F')}, downs=A6) + sm(280, 110, 'money compounds continuously (e^{in})', M) + nbr(1, 6, txt='n payments, rate i'), 'end-of-period payments, continuous compounding')
D['econ-cont-annuity-p'] = (cf(6, ups={0: (120, 'P')}, downs=A6) + sm(280, 110, 'money compounds continuously (e^{in})', M) + nbr(1, 6, txt='n payments, rate i'), 'present worth of R with continuous compounding')

# =========================== DEPRECIATION ===========================
def bv(kind):
    n_ = 6; FC, SV = 100, 16
    X = lambda m: 100 + m*62; Y = lambda v: 330 - v*2.4
    s = axes(100, 330, 510, 70, 'year m', 'BV')
    s += dash(f'M100 {Y(SV)}H{X(n_)}', G) + lb(X(n_)+8, Y(SV)+6, 'SV', G, 'start') + lb(92, Y(FC)+6, 'FC', R, 'end') + dot(X(0), Y(FC), R, 5)
    if kind in ('sl', 'bv'):
        s += ln(X(0), Y(FC), X(n_), Y(SV), R, 3.5) + ''.join(dot(X(m), Y(FC - (FC-SV)*m/n_), R, 4) for m in range(n_+1))
        if kind == 'sl': s += ln(X(1), Y(FC-(FC-SV)/n_), X(2), Y(FC-(FC-SV)/n_), O, 2) + vdim(X(2)+14, Y(FC-(FC-SV)/n_), Y(FC-2*(FC-SV)/n_), 'D', O)
        else:
            m = 3; v = FC-(FC-SV)*m/n_
            s += vdim(X(m)+16, Y(FC), Y(v), 'D_T', O) + dash(f'M{X(0)} {Y(FC)}H{X(m)+24}', M) + lb(X(m)-10, Y(v)+28, 'BV_m', R, 'end')
    if kind in ('db', 'dbk'):
        k = 1 - (SV/FC)**(1/n_)
        s += pl([(X(m), Y(FC*(1-k)**m)) for m in range(n_+1)], R, 3.5) + ''.join(dot(X(m), Y(FC*(1-k)**m), R, 4) for m in range(n_+1))
        s += sm(360, 110, f'each year keeps (1 − k) of the last', M)
    if kind in ('soyd', 'sum'):
        vals = [FC];
        for m in range(1, n_+1): vals.append(vals[-1] - (FC-SV)*(n_-m+1)/21)
        s += pl([(X(m), Y(v)) for m, v in enumerate(vals)], R, 3.5) + ''.join(dot(X(m), Y(v), R, 4) for m, v in enumerate(vals))
        if kind == 'sum':
            s = ''.join(rc(140 + i*55, 320 - (i+1)*32, 40, (i+1)*32, H) + sm(160+i*55, 340, str(i+1)) for i in range(6)) + lb(280, 120, '1 + 2 + … + n = n(n + 1)/2', K) + sm(280, 145, 'n = 6 → 21', M)
        else: s += sm(360, 110, 'biggest share first: n/SOYD, then (n−1)/SOYD …', M)
    if kind == 'sf':
        s += pl([(X(m), Y(FC - (FC-SV)*((1.1**m-1)/(1.1**n_-1)))) for m in range(n_+1)], R, 3.5) + ''.join(dot(X(m), Y(FC - (FC-SV)*((1.1**m-1)/(1.1**n_-1))), R, 4) for m in range(n_+1))
        s += sm(360, 110, 'fund grows with interest: slow drop first', M)
    if kind in ('macrs1', 'macrsm'):
        vals = [FC, FC - FC/n_]
        for m in range(2, n_+1): vals.append(vals[-1]*(1-2/n_))
        s += pl([(X(m), Y(v)) for m, v in enumerate(vals)], R, 3.5) + ''.join(dot(X(m), Y(v), R, 4) for m, v in enumerate(vals))
        if kind == 'macrs1': s += vdim(X(1)+14, Y(FC), Y(vals[1]), 'D_1', O) + sm(360, 110, 'half-year rule: year 1 gets FC/n', M)
        else: s += vdim(X(3)+14, Y(vals[2]), Y(vals[3]), 'D_m', O) + sm(360, 110, 'then 2/n of last year\'s book value', M)
    return s
D['econ-dep-sl'] = (bv('sl'), 'same depreciation every year: straight-line book value')
D['econ-book-value'] = (bv('bv'), 'book value = first cost minus depreciation so far')
D['econ-dep-db-bv'] = (bv('db'), 'fixed percentage k of the remaining value each year')
D['econ-dep-db-rate'] = (bv('dbk'), 'k chosen so the curve lands on SV at year n')
D['econ-dep-soyd-dm'] = (bv('soyd'), 'sum-of-years digits: large early, small late')
D['econ-dep-soyd-sum'] = (bv('sum'), 'add the year numbers 1 to n')
D['econ-dep-sf'] = (bv('sf'), 'sinking fund: deposits plus interest cover the loss')
D['econ-dep-macrs-y1'] = (bv('macrs1'), 'MACRS first year')
D['econ-dep-macrs-ym'] = (bv('macrsm'), 'MACRS later years: double declining balance')

# ============================== EVALUATION ==============================
def stack(parts, title, x=180, w=200, y0=330):
    s = ''; y = y0
    for lab, h, col in parts:
        s += rc(x, y-h, w, h, col) + lb(x+w/2, y-h/2+6, lab); y -= h
    s += lb(x+w+20, (y+y0)/2+6, title, R, 'start')
    return s
D['econ-annual-cost'] = (stack([('depreciation D', 70, H), ('interest FC·i', 60, SAND), ('O & M', 80, SAGE)], '= AC per year'), 'yearly cost of owning and running the asset')
D['econ-capital-recovery'] = (stack([('sinking fund: FC − SV', 90, H), ('interest on FC', 70, SAND)], '= CR per year', 140, 240), 'yearly amount that recovers the capital plus interest')
D['econ-capitalized-cost'] = (cf(6, ups=None, downs={0: (110, 'FC'), **{k: (36, 'OM') for k in range(1, 7)}}, labels=['0', '1', '2', '3', '4', '…', '∞']) + sm(420, 120, 'OM forever → OM/i today', M), 'first cost plus a perpetuity of the yearly costs')
D['econ-bc-ratio'] = (stack([('benefits B', 150, SAGE)], '', 100, 140) + stack([('annual cost', 110, H)], '', 300, 140) + lb(240, 120, 'B/C > 1: worth doing', G) + sm(170, 350, 'net of O&M', M) + sm(370, 350, 'C_ann', M), 'benefits divided by annual cost')
D['econ-bond-div'] = (cf(6, ups={k: (40, 'A') for k in range(1, 7)}) + rc(150, 300, 260, 50, W, G, 8) + lb(280, 332, 'coupon A = face F × rate r', G), 'each period pays face value × bond rate')
D['econ-bond-value'] = (cf(6, ups={**{k: (40, 'A') for k in range(1, 6)}, 6: (120, 'A + C')}, downs={0: (90, 'P')}), 'price = present worth of coupons + redemption C')
def payback():
    X = lambda y: 100 + y*60; Y = lambda v: 220 - v*1.3
    s = axes(100, 330, 510, 70, 'year', 'cum. cash')
    s = ar(90, 220, 510, 220, K, w=1.4) + ar(100, 340, 100, 70, K, w=1.4) + t(505, 244, 'year', K, 16, a='end')
    pts = [(X(y), Y(-90 + 30*y)) for y in range(7)]
    s += pl(pts, R, 3.5) + ''.join(dot(*p_, R, 4) for p_ in pts) + dot(X(3), 220, K, 6) + lb(X(3), 248, 'n_{pb}', K)
    s += t(110, 82, 'cumulative cash', K, 15, a='start') + lb(X(0)+10, Y(-90)+6, '−FC', R, 'start') + sm(X(3.6), Y(60)-6, 'slope = net annual inflow', M, 'end')
    return s
D['econ-payback'] = (payback(), 'years until cumulative cash returns to zero')

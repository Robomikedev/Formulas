from lib import *
D = {}
EQ = {
    'dc-tangent-line': "y − k = m(x − h),  m = y'(h)",
    'dc-partial-rates': 'dQ/dt = (∂Q/∂x)(dx/dt) + (∂Q/∂y)(dy/dt)',
    'dc-lhopital': "lim f(x)/g(x) = lim f'(x)/g'(x)  (0/0 or ∞/∞)",
    'de-aux-method': 'y^{(n)} → m^n:  a_n m^n + … + a_1 m + a_0 = 0',
    'ic-shell-method': 'V = ∫ 2π (x̄) y dx',
}

class Plot:
    def __init__(self, xa, xb, ya, yb, box=(80, 70, 500, 340)):
        self.xa, self.xb, self.ya, self.yb = xa, xb, ya, yb
        self.l, self.t_, self.r, self.b = box
    def X(self, x): return self.l + (x-self.xa)/(self.xb-self.xa)*(self.r-self.l)
    def Y(self, y): return self.b - (y-self.ya)/(self.yb-self.ya)*(self.b-self.t_)
    def axes(self, xl='x', yl='y'):
        x0 = self.X(0) if self.xa <= 0 <= self.xb else self.l
        y0 = self.Y(0) if self.ya <= 0 <= self.yb else self.b
        return (ar(self.l-8, y0, self.r+8, y0, K, w=1.4) + ar(x0, self.b+8, x0, self.t_-8, K, w=1.4)
                + t(self.r+8, y0+22, xl, K, 16, a='end') + t(x0-8, self.t_+4, yl, K, 16, a='end'))
    def f(self, fn, a=None, b=None, c=R, w=3, steps=200):
        a = self.xa if a is None else a; b = self.xb if b is None else b
        segs, cur = [], []
        for i in range(steps+1):
            x = a + (b-a)*i/steps
            try: y = fn(x)
            except (ValueError, ZeroDivisionError): y = None
            if y is None or y != y or y < self.ya or y > self.yb:
                if len(cur) > 1: segs.append(cur)
                cur = []; continue
            cur.append((self.X(x), self.Y(y)))
        if len(cur) > 1: segs.append(cur)
        return ''.join(pl(sg, c, w) for sg in segs)
    def area(self, fn, a, b, g_=None, fill='rgba(212,84,50,.20)', steps=80):
        g_ = g_ or (lambda x: 0)
        top = [(self.X(a+(b-a)*i/steps), self.Y(fn(a+(b-a)*i/steps))) for i in range(steps+1)]
        bot = [(self.X(b-(b-a)*i/steps), self.Y(g_(b-(b-a)*i/steps))) for i in range(steps+1)]
        return poly(top+bot, fill, 'none')
    def pt(self, x, y, c=R, r=5): return dot(self.X(x), self.Y(y), c, r)
    def tangent(self, fn, x0, half=1.2, c=O, w=2.5, h=1e-4):
        m = (fn(x0+h)-fn(x0-h))/(2*h)
        return ln(self.X(x0-half), self.Y(fn(x0)-m*half), self.X(x0+half), self.Y(fn(x0)+m*half), c, w)

# ============================ DERIVATIVES ============================
def pair(fn, dfn, xa, xb, ya, yb, lf, ldf, x0, cap_extra=''):
    P_ = Plot(xa, xb, ya, yb)
    s = P_.axes() + P_.f(fn, c=R, w=3.5) + P_.f(dfn, c=G, w=2.5) + P_.tangent(fn, x0, 0.9) + P_.pt(x0, fn(x0), O, 5)
    s += dash(f'M{fmt(P_.X(x0))} {fmt(P_.Y(fn(x0)))}V{fmt(P_.Y(dfn(x0)))}', M) + P_.pt(x0, dfn(x0), G, 5)
    s += rc(330, 350, 22, 4, R, R) + sm(358, 357, lf, R, 'start') + rc(330, 378, 22, 4, G, G) + sm(358, 385, ldf, G, 'start')
    return s
PI = math.pi
D['dc-sin'] = (pair(math.sin, math.cos, -0.3, 2*PI+0.3, -1.4, 1.4, 'sin u', 'cos u = its slope', 1.0), 'slope of sin u at every point is cos u')
D['dc-cos'] = (pair(math.cos, lambda x: -math.sin(x), -0.3, 2*PI+0.3, -1.4, 1.4, 'cos u', '−sin u = its slope', 1.0), 'slope of cos u is −sin u')
D['dc-tan'] = (pair(math.tan, lambda x: 1/math.cos(x)**2, -1.35, 1.35, -4, 6, 'tan u', 'sec²u = its slope', 0.6), 'tan u is always rising; slope sec²u ≥ 1')
D['dc-sec'] = (pair(lambda x: 1/math.cos(x), lambda x: math.sin(x)/math.cos(x)**2, -1.3, 1.3, -5, 5, 'sec u', 'sec u tan u', 0.7), 'slope of sec u is sec u · tan u')
D['dc-exp-e'] = (pair(math.exp, lambda x: math.exp(x)*1.0, -2.5, 2, -0.6, 6, 'eᵘ', 'its slope is the same curve', 1.0).replace(G, G), 'eᵘ is its own derivative')
D['dc-exp-a'] = (pair(lambda x: 3**x, lambda x: 3**x*math.log(3), -2.5, 1.6, -0.6, 6, 'aᵘ (a = 3)', 'aᵘ ln a', 0.8), 'any base: scale by ln a')
D['dc-ln'] = (pair(math.log, lambda x: 1/x, 0.05, 5, -3, 4, 'ln u', '1/u', 1.4), 'slope of ln u is 1/u')
D['dc-power-rule'] = (pair(lambda x: x**3/3, lambda x: x*x, -2.2, 2.2, -3, 4.5, 'u³/3', 'u² (power drops by 1)', 1.4), 'bring the power down, reduce it by one')
D['dc-constant'] = (Plot(-1, 5, -1, 4).axes() + Plot(-1, 5, -1, 4).f(lambda x: 2.4, c=R, w=3.5) + Plot(-1, 5, -1, 4).f(lambda x: 0, c=G, w=4) + lb(420, 128, 'y = C', R) + lb(420, 270, 'slope 0', G), 'a flat line has zero slope everywhere')
def slope_rule():
    P_ = Plot(-1, 5, -0.5, 6); fn = lambda x: 0.25*x*x + 0.5
    s = P_.axes() + P_.f(fn, c=R, w=3.5) + P_.tangent(fn, 2.2, 1.6) + P_.pt(2.2, fn(2.2), O)
    y0 = fn(2.2); m = 0.5*2.2
    s += ln(P_.X(2.2), P_.Y(y0), P_.X(3.2), P_.Y(y0), G, 2) + ln(P_.X(3.2), P_.Y(y0), P_.X(3.2), P_.Y(y0+m), G, 2)
    s += lb(P_.X(2.7), P_.Y(y0)+22, 'dx', G) + lb(P_.X(3.2)+10, P_.Y(y0+m/2)+6, 'dy', G, 'start') + lb(P_.X(1.0), P_.Y(4.6), 'm = dy/dx', O)
    return s
D['dc-slope-rule'] = (slope_rule(), 'derivative = slope of the tangent at that point')
def rules(kind):
    if kind == 'prod':
        s = rc(130, 110, 220, 150, H) + rc(350, 110, 40, 150, SAND) + rc(130, 260, 220, 36, SAGE) + rc(350, 260, 40, 36, WELL)
        s += dim(130, 350, 92, 'u', R, off=-12) + dim(350, 390, 92, 'du', O, off=-12) + vdim(110, 110, 260, 'v', R, -1) + vdim(110, 260, 296, 'dv', G, -1)
        s += lb(240, 192, 'uv') + lb(370, 192, 'v du', O, z=14) + lb(240, 285, 'u dv', G) + sm(440, 300, 'tiny corner: du dv → 0', M, 'start')
        return s.replace('x="440"', 'x="400"')
    if kind == 'quot':
        s = lb(280, 140, 'd(u/v)', K, z=26) + ln(140, 175, 420, 175, K, 2)
        s += lb(280, 215, 'v du − u dv', K) + ln(170, 235, 390, 235, K, 1.5) + lb(280, 265, 'v²', K)
        s += sm(280, 320, 'low d-high minus high d-low, over low squared', M)
        return s
def chain_rule():
    s = rc(70, 160, 110, 70, H, K, 10) + lb(125, 200, 'x') + rc(225, 160, 110, 70, SAND, K, 10) + lb(280, 200, 'θ') + rc(380, 160, 110, 70, SAGE, K, 10) + lb(435, 200, 'tan θ')
    s += ar(182, 195, 222, 195, K) + ar(337, 195, 377, 195, K) + sm(280, 140, 'dθ/dt', O) + sm(435, 140, 'sec²θ', G)
    s += lb(280, 300, 'd(tan θ)/dt = sec²θ · dθ/dt', K) + sm(280, 324, 'outer derivative × inner rate', M)
    return s
D['dc-product-rule'] = (rules('prod'), 'growing rectangle: change = u dv + v du')
D['dc-quotient-rule'] = (rules('quot'), 'quotient rule')
D['dc-related-tan'] = (chain_rule(), 'chain rule through the angle')
def ladder():
    s = wallv(420, 70, 330, 1) + ground(80, 440, 330) + ln(160, 330, 420, 140, R, 6)
    s += dim(160, 420, 360, 'x', G, off=-10) + vdim(440, 330, 140, 'y', G) + adim(160, 330, 46, -36, 0, 'θ', O, 66)
    s += ar(160, 300, 110, 300, G) + lb(108, 290, 'dx/dt', G, 'end') + ar(400, 150, 400, 106, G) + lb(392, 104, 'dy/dt', G, 'end')
    s += sm(240, 120, 'Q depends on x and y,', M) + sm(240, 140, 'both change with time', M)
    return s
D['dc-partial-rates'] = (ladder(), 'add each partial effect × its own rate')
def motion(kind):
    P_ = Plot(0, 6, 0, 10)
    s = P_.axes('t', 'S' if kind == 'v' else 'v') + P_.f(lambda x: 0.25*x*x+0.5, c=R, w=3.5) + P_.tangent(lambda x: 0.25*x*x+0.5, 3.6, 1.4) + P_.pt(3.6, 0.25*3.6**2+0.5, O)
    s += lb(P_.X(3.6)+20, P_.Y(4.0), 'v = dS/dt' if kind == 'v' else 'a = dv/dt', O, 'start').replace('start', 'end').replace(f'x="{fmt(P_.X(3.6)+20)}"', f'x="{fmt(P_.X(3.6)-14)}"')
    s += sm(350, 110, 'slope of the curve', M) if kind == 'v' else sm(350, 110, 'slope of v-t = second derivative of S', M)
    return s
D['dc-vel'] = (motion('v'), 'velocity = slope of the position–time curve')
D['dc-accel'] = (motion('a'), 'acceleration = slope of the velocity–time curve')
def crit(kind):
    fn = lambda x: 0.15*x**3 - 1.2*x + 1.6
    P_ = Plot(-4, 4, -1.5, 4.8)
    s = P_.axes() + P_.f(fn, -3.8, 3.8)
    x1, x2 = -math.sqrt(1.2/0.45), math.sqrt(1.2/0.45)
    if kind == 'crit':
        for x in (x1, x2): s += ln(P_.X(x-0.9), P_.Y(fn(x)), P_.X(x+0.9), P_.Y(fn(x)), O, 2.5) + P_.pt(x, fn(x), O, 6)
        s += lb(P_.X(x1), P_.Y(fn(x1))-16, 'max', O) + lb(P_.X(x2), P_.Y(fn(x2))+30, 'min', O) + sm(400, 110, 'tangent is flat: slope 0', M)
    else:
        s += P_.pt(0, fn(0), G, 6) + P_.tangent(fn, 0, 1.3, G) + lb(P_.X(0)+14, P_.Y(fn(0))-12, 'inflection', G, 'start')
        s += lb(P_.X(-2.5), P_.Y(3.6), 'concave down', R) + lb(P_.X(2.6), P_.Y(-0.2)+50, 'concave up', R) + sm(400, 110, "y'' changes sign here", M)
    return s
D['dc-critical-pts'] = (crit('crit'), 'peaks and valleys have a horizontal tangent')
D['dc-inflection'] = (crit('infl'), 'bend switches direction where y\'\' = 0')
def tan_normal(kind):
    fn = lambda x: 0.18*x*x + 0.5
    P_ = Plot(-1, 6, -0.5, 6)
    x0 = 3; y0 = fn(x0); m = 0.36*x0
    s = P_.axes() + P_.f(fn, -0.8, 5.5) + P_.pt(x0, y0, K, 5) + lb(P_.X(x0)+16, P_.Y(y0)+32, '(h, k)', K, 'start')
    s += ln(P_.X(x0-1.8), P_.Y(y0-1.8*m), P_.X(x0+1.8), P_.Y(y0+1.8*m), O if kind == 't' else M, 3 if kind == 't' else 1.5)
    if kind == 'n':
        mn = -1/m
        s += ln(P_.X(x0-1.6), P_.Y(y0-1.6*mn), P_.X(x0+1.6), P_.Y(y0+1.6*mn), G, 3)
        s += lb(P_.X(x0-1.4)-6, P_.Y(y0-1.4*mn), 'normal: slope −1/m', G, 'end')
    else: s += lb(P_.X(x0+1.6)+6, P_.Y(y0+1.6*m)+4, 'slope m', O, 'start')
    return s
D['dc-tangent-line'] = (tan_normal('t'), 'line through (h, k) with the curve\'s slope there')
D['dc-normal-line'] = (tan_normal('n'), 'perpendicular to the tangent at the same point')
def curvature(kind):
    fn = lambda x: 0.12*(x-2.5)**2 + 0.6
    P_ = Plot(-0.5, 6, -0.3, 5)
    x0 = 2.5; Rr = 1/0.24
    s = P_.axes() + P_.f(fn, -0.3, 5.8, R, 3.5)
    cx, cy = P_.X(x0), P_.Y(fn(x0)+Rr)
    rpx = P_.Y(fn(x0)) - cy
    s += ci(cx, cy, rpx, 'none', G, 2).replace('/>', ' stroke-dasharray="6 5"/>') + dot(cx, cy, G, 4) + ln(cx, cy, cx, P_.Y(fn(x0)), G, 2.5) + P_.pt(x0, fn(x0), K, 5)
    s += lb(cx+10, (cy+P_.Y(fn(x0)))/2, 'R_C' if kind == 'R' else 'R_C = 1/κ', G, 'start')
    s += sm(440, 110, 'circle that hugs the curve', M) if kind == 'R' else sm(440, 110, 'sharper bend → bigger κ', M)
    return s
D['dc-radius-curv'] = (curvature('R'), 'radius of the circle that best fits the curve there')
D['dc-curvature'] = (curvature('k'), 'curvature is 1 over the radius of curvature')
def diffs(kind):
    fn = lambda x: 0.12*x**3 - 0.6*x + 1.8
    P_ = Plot(-1, 5, -0.5, 6)
    x0, h = 2.0, 0.9
    s = P_.axes() + P_.f(fn, -0.8, 4.4)
    for k_, lab in [(-1, 'x − h'), (0, 'x'), (1, 'x + h')]:
        x = x0 + k_*h
        s += dash(f'M{fmt(P_.X(x))} {fmt(P_.Y(fn(x)))}V{fmt(P_.Y(0))}', M) + P_.pt(x, fn(x), R if k_ == 0 else O, 5) + sm(P_.X(x), P_.Y(0)+22, lab)
    if kind == 'calc':
        s += P_.tangent(fn, x0, 0.7, G) + P_.tangent(fn, x0+h, 0.7, G) + lb(P_.X(x0)-10, P_.Y(fn(x0))-14, 'A = y\'(x)', G, 'end') + lb(P_.X(x0+h)+10, P_.Y(fn(x0+h))-14, "B = y'(x+h)", G, 'start')
    else:
        s += sm(330, 110, 'three samples, step h apart', M)
    return s
D['dc-second-diff'] = (diffs('sec'), 'curvature from three nearby values: no derivative needed')
D['dc-calc-y2'] = (diffs('calc'), 'change in slope over a small step h')
def lhop():
    P_ = Plot(-0.5, 4, -2.4, 3.2)
    a = 1.5
    s = P_.axes() + P_.f(lambda x: 1.6*(x-a), c=R) + P_.f(lambda x: 0.9*(x-a) + 0.3*(x-a)**2, c=G) + P_.pt(a, 0, K, 6)
    s += lb(P_.X(3.0), P_.Y(1.6*1.5)+24, 'f', R, 'start') + lb(P_.X(2.8), P_.Y(0.9*1.3+0.3*1.69)-12, 'g', G, 'end') + lb(P_.X(a)+12, P_.Y(0)+28, 'x = a: both 0', K, 'start')
    s += sm(240, 110, 'near a, the ratio of values', M) + sm(240, 130, '= ratio of slopes', M)
    return s
D['dc-lhopital'] = (lhop(), '0/0: compare how fast each one leaves zero')
def gutter():
    s = p('M150 110V300H410V110', K, w=0) + rc(150, 290, 260, 12, H) + rc(140, 120, 12, 182, H) + rc(410, 120, 12, 182, H)
    s += rc(152, 200, 258, 90, BLUE, 'none') + vdim(450, 120, 300, 'x', G) + dim(152, 410, 330, 'w − 2x', G)
    s += sm(280, 90, 'sheet of width w, sides of height x folded up', M) + lb(280, 250, 'max area at x = w/4', R)
    return s
D['dc-opt-gutter'] = (gutter(), 'fold a quarter of the width up each side')
def cyl_opt(open_):
    s = el(250, 110, 90, 24, W if open_ else H) + p('M160 110V300A90 24 0 0 0 340 300V110', K, SAGE) + p('M160 300A90 24 0 0 0 340 300', K) + el(250, 110, 90, 24, W if open_ else H)
    s += vdim(372, 110, 300, 'h', R) + ln(250, 300, 340, 300, G, 2) + lb(296, 292, 'r', G)
    s += lb(470, 190, 'h = r' if open_ else 'h = 2r = D', R) + sm(470, 214, 'open top' if open_ else 'closed both ends', M)
    return s
D['opt-cyl-closed'] = (cyl_opt(False), 'least metal for a given volume: height = diameter')
D['opt-cyl-open'] = (cyl_opt(True), 'open-top can: height equals the radius')
D['opt-polygon-perim-area'] = (poly([(280 + 110*math.cos(math.radians(-90+72*i)), 220 + 110*math.sin(math.radians(-90+72*i))) for i in range(5)], H)
                               + poly([(120, 330), (200, 300), (190, 360)], WELL).replace('', '') if False else
                               poly([(280 + 120*math.cos(math.radians(-90+72*i)), 220 + 120*math.sin(math.radians(-90+72*i))) for i in range(5)], H) + ''.join(sm(280 + 132*math.cos(math.radians(-54+72*i)), 226 + 132*math.sin(math.radians(-54+72*i)), 's', R) for i in range(5)) + sm(280, 226, 'all sides equal: s = P/n', K), 'for a fixed perimeter, equal sides enclose the most area')

# ============================ INTEGRALS ============================
def area_rule(fn, F_lab, a, b, xa, xb, ya, yb, lab):
    P_ = Plot(xa, xb, ya, yb)
    s = P_.axes('u', 'y') + P_.area(fn, a, b) + P_.f(fn) + dash(f'M{fmt(P_.X(a))} {fmt(P_.Y(0))}V{fmt(P_.Y(fn(a)))}M{fmt(P_.X(b))} {fmt(P_.Y(0))}V{fmt(P_.Y(fn(b)))}', M)
    xl = xb - 0.12*(xb-xa)
    while fn(xl) > yb*0.9: xl -= 0.02*(xb-xa)
    s += lb(P_.X(xl)-8, P_.Y(fn(xl))-12, lab, R, 'end') + lb((P_.X(a)+P_.X(b))/2, (P_.Y(0)+P_.Y(fn((a+b)/2)))/2+6, F_lab, K, z=15)
    return s
D['ic-power'] = (area_rule(lambda x: x*x, 'area = u³/3', 0, 2, -0.3, 2.6, -0.5, 6.5, 'u²'), 'raise the power by one, divide by the new power')
D['ic-sin'] = (area_rule(math.sin, 'area = −cos u', 0, PI, -0.3, 2*PI, -1.4, 1.4, 'sin u'), 'antiderivative of sin u is −cos u')
D['ic-cos'] = (area_rule(math.cos, 'area = sin u', 0, PI/2, -0.3, 2*PI, -1.4, 1.4, 'cos u'), 'antiderivative of cos u is sin u')
D['ic-sec2'] = (area_rule(lambda x: 1/math.cos(x)**2, 'area = tan u', 0, 1.0, -1.3, 1.35, -0.5, 6, 'sec² u'), 'reverse of d(tan u) = sec²u du')
D['ic-tan'] = (area_rule(math.tan, 'ln|sec u|', 0, 1.1, -1.3, 1.4, -3, 4, 'tan u'), 'tan u = sin u/cos u gives a log')
D['ic-exp-e'] = (area_rule(math.exp, 'area = eᵘ', -2, 1, -2.5, 1.6, -0.5, 5.5, 'eᵘ'), 'eᵘ is its own antiderivative')
D['ic-exp-a'] = (area_rule(lambda x: 2**x, 'aᵘ / ln a', -2, 1.5, -2.5, 2.4, -0.5, 5.5, 'aᵘ'), 'divide by ln a for any base')
D['ic-ln'] = (area_rule(lambda x: 1/x, 'area = ln u', 1, 3, 0.05, 4.5, -0.4, 4, '1/u'), 'area under 1/u from 1 to u is ln u')
def strips(kind):
    P_ = Plot(-0.5, 5, -0.5, 5)
    top = lambda x: 4 - 0.3*(x-2)**2; bot = lambda x: 0.4*x + 0.3
    s = P_.axes()
    if kind == 'vert':
        s += P_.area(top, 0.2, 4.0, bot, 'rgba(212,84,50,.16)') + P_.f(top, 0, 4.6, R) + P_.f(bot, 0, 4.6, G)
        x = 2.4; s += rc(P_.X(x)-7, P_.Y(top(x)), 14, P_.Y(bot(x))-P_.Y(top(x)), 'rgba(184,123,20,.55)', K, 0, 1.2) + lb(P_.X(x)+14, P_.Y(top(x))-8, 'y_{top}', R, 'start') + lb(P_.X(x)+14, P_.Y(bot(x))+22, 'y_{bot}', G, 'start') + lb(P_.X(x), P_.Y(0)+22, 'dx', O)
    else:
        right = lambda y: 4.2 - 0.25*(y-2)**2; left = lambda y: 0.15*y*y + 0.3
        pts_r = [(P_.X(right(0.3+3.6*i/60)), P_.Y(0.3+3.6*i/60)) for i in range(61)]
        pts_l = [(P_.X(left(3.9-3.6*i/60)), P_.Y(3.9-3.6*i/60)) for i in range(61)]
        s += poly(pts_r+pts_l, 'rgba(212,84,50,.16)', 'none') + pl(pts_r, R, 3) + pl(pts_l, G, 3)
        y = 2.2; s += rc(P_.X(left(y)), P_.Y(y)-7, P_.X(right(y))-P_.X(left(y)), 14, 'rgba(184,123,20,.55)', K, 0, 1.2)
        s += lb(P_.X(right(y))+10, P_.Y(y)-12, 'x_{right}', R, 'start') + lb(P_.X(left(y))-10, P_.Y(y)-12, 'x_{left}', G, 'end') + lb(P_.X(0)-14, P_.Y(y)+6, 'dy', O, 'end')
    return s
D['ic-area-vert'] = (strips('vert'), 'add up thin vertical strips: top minus bottom')
D['ic-area-horiz'] = (strips('horiz'), 'add up thin horizontal strips: right minus left')
def chord():
    P_ = Plot(-0.5, 5, -0.5, 5.5)
    fn = lambda x: 0.6*(x-2.2)**2 + 0.6; x1, x2 = 0.6, 4.0
    ln_ = lambda x: fn(x1) + (fn(x2)-fn(x1))/(x2-x1)*(x-x1)
    s = P_.axes() + P_.area(ln_, x1, x2, fn) + P_.f(fn, 0, 4.6) + ln(P_.X(x1), P_.Y(fn(x1)), P_.X(x2), P_.Y(fn(x2)), G, 2.5) + P_.pt(x1, fn(x1), K) + P_.pt(x2, fn(x2), K)
    s += dash(f'M{fmt(P_.X(x1))} {fmt(P_.Y(fn(x1)))}V{fmt(P_.Y(0))}M{fmt(P_.X(x2))} {fmt(P_.Y(fn(x2)))}V{fmt(P_.Y(0))}', M) + lb(P_.X(x1), P_.Y(0)+22, 'x_1') + lb(P_.X(x2), P_.Y(0)+22, 'x_2')
    s += sm(420, 110, 'depends only on a and the chord width', M, 'end')
    return s
D['ic-parabola-chord'] = (chord(), 'area between a parabola and any chord')
def revolve(kind):
    s = cl(60, 230, 500, 230) + t(500, 222, 'axis', M, 13, a='end')
    fn = lambda x: 70 + 40*math.sin((x-100)/90)
    xs = list(range(100, 421, 4))
    s += pl([(x, 230-fn(x)) for x in xs], R, 3) + pl([(x, 230+fn(x)) for x in xs], R, 1.2).replace('stroke-width="1.2"', 'stroke-width="1.2" stroke-dasharray="5 4"')
    xm = 300; r = fn(xm)
    if kind == 'ring':
        gfn = lambda x: 30 + 10*math.sin((x-100)/60)
        s += pl([(x, 230-gfn(x)) for x in xs], G, 2.5)
        s += el(xm, 230, 12, r, 'rgba(212,84,50,.25)') + el(xm, 230, 6, gfn(xm), W, G)
        s += lb(xm+22, 230-r+16, 'r_o', R, 'start') + lb(xm+18, 230-gfn(xm)/2, 'r_i', G, 'start')
    elif kind == 'disk':
        s += el(xm, 230, 12, r, 'rgba(212,84,50,.35)') + ln(xm, 230, xm, 230-r, O, 2.5) + lb(xm+18, 230-r/2, 'r', O, 'start')
    s += sm(xm, 360, 'thin slice of thickness dh', M)
    return s
D['ic-vol-disk'] = (revolve('disk'), 'stack thin discs: π r² each')
D['ic-vol-ring'] = (revolve('ring'), 'washers: outer disc minus the hole')
def shell():
    s = cl(200, 70, 200, 360) + p('M200 330H460', K, w=2)
    fn = lambda x: 260 - 0.0018*(x-200)**2*1.0
    s += pl([(x, 330 - (fn(x)-90)) for x in range(200, 461, 5)], R, 3)
    x = 350; yv = 330 - (fn(x)-90)
    s += rc(x-6, yv, 12, 330-yv, 'rgba(184,123,20,.55)', K, 0, 1.2)
    s += el(200, yv, x-200, 16, 'none', O, 1.5).replace('/>', ' stroke-dasharray="5 4"/>') + el(200, 330, x-200, 16, 'none', O, 1.5).replace('/>', ' stroke-dasharray="5 4"/>')
    s += dim(200, x, 372, 'x̄', G, off=-10) + lb(x+14, (yv+330)/2, 'y', R, 'start') + sm(200, 62, 'axis', M)
    s += sm(500, 120, 'strip swept round = a thin tube', M, 'end')
    return s
D['ic-shell-method'] = (shell(), 'shell: circumference 2πx̄ × height y × thickness dx')

# ======================= DIFFERENTIAL EQUATIONS =======================
def de_sol(kind):
    P_ = Plot(0, 6, -2.2, 3)
    s = P_.axes('x', 'y')
    if kind == 'complex':
        s += P_.f(lambda x: 2.4*math.exp(-0.32*x)*math.cos(2.4*x), c=R, w=3.5) + P_.f(lambda x: 2.4*math.exp(-0.32*x), c=M, w=1.2) + P_.f(lambda x: -2.4*math.exp(-0.32*x), c=M, w=1.2)
        s += sm(400, 110, 'roots a ± bi: oscillates, envelope e^{ax}', M)
    elif kind == 'distinct':
        s += P_.f(lambda x: 2.0*math.exp(-0.4*x) + 0.6*math.exp(-1.8*x), c=R, w=3.5) + P_.f(lambda x: 2.0*math.exp(-0.4*x), c=G, w=1.6) + P_.f(lambda x: 0.6*math.exp(-1.8*x), c=O, w=1.6)
        s += lb(P_.X(5), P_.Y(2*math.exp(-2))-14, 'C_1 e^{m_1x}', G) + lb(P_.X(1.2), P_.Y(0.6*math.exp(-2.16))+24, 'C_2 e^{m_2x}', O)
    elif kind in ('equal', 'repk'):
        s += P_.f(lambda x: (0.5 + 2.4*x)*math.exp(-0.9*x), c=R, w=3.5) + P_.f(lambda x: 0.5*math.exp(-0.9*x), c=M, w=1.5)
        s += sm(400, 110, 'repeated root: extra factor x' if kind == 'equal' else 'k-fold root: 1, x, …, x^{k−1}', M)
    return s
D['de-2nd-complex'] = (de_sol('complex'), 'complex roots a ± bi: decaying or growing oscillation')
D['de-2nd-distinct'] = (de_sol('distinct'), 'two real roots: sum of two exponentials')
D['de-2nd-equal'] = (de_sol('equal'), 'equal roots: multiply the second solution by x')
D['de-homog-repeated-k'] = (de_sol('repk'), 'root repeated k times: polynomial of degree k − 1 times e^{mx}')
def aux():
    s = lb(280, 120, "a y'' + b y' + c y = 0", K, z=22) + ar(280, 140, 280, 190, K) + sm(300, 170, 'try y = e^{mx}', M, 'start')
    s += lb(280, 230, 'a m² + b m + c = 0', R, z=22)
    for i, (lab, c) in enumerate([('2 real roots', G), ('1 double root', O), ('complex pair', R)]):
        x = 110 + i*170; s += ar(280, 248, x, 300, c, w=1.6) + rc(x-72, 304, 144, 44, W, c, 8) + lb(x, 332, lab, c, z=15)
    return s
D['de-aux-method'] = (aux(), 'each derivative becomes a power of m')
def slope_field(kind):
    P_ = Plot(-3, 3, -2.4, 2.4)
    s = P_.axes()
    for i in range(-5, 6):
        for j in range(-4, 5):
            x, y = i*0.55, j*0.55
            if kind == 'homog': m = (y/x if abs(x) > 0.05 else 99)
            else: m = -x/(y if abs(y) > 0.05 else 0.05)
            a = math.atan(m); L = 0.18
            s += ln(P_.X(x-L*math.cos(a)), P_.Y(y-L*math.sin(a)), P_.X(x+L*math.cos(a)), P_.Y(y+L*math.sin(a)), M, 1.3)
    if kind == 'homog':
        for k in (0.5, -1.2): s += P_.f(lambda x, k=k: k*x, -2.8, 2.8, R, 3)
        s += sm(400, 110, 'slope depends only on y/x', M)
    else:
        s += ci(P_.X(0), P_.Y(0), P_.X(1.6)-P_.X(0), 'none', R, 3)
        s += sm(400, 110, 'separate: y dy = −x dx', M)
    return s
D['de-homog'] = (slope_field('homog'), 'same slope along each ray: substitute v = y/x')
D['de-separable'] = (slope_field('sep'), 'put all x on one side, all y on the other, integrate')
def orth():
    P_ = Plot(-3, 3, -2.4, 2.4)
    s = P_.axes()
    for k in (0.4, 0.9, 1.6): s += P_.f(lambda x, k=k: k*x*x, -2.6, 2.6, R, 2.5)
    for c in (0.8, 1.5, 2.2):
        pts = [(P_.X(c*math.cos(a)*1.0), P_.Y(c*math.sin(a)/math.sqrt(2))) for a in [i*2*math.pi/80 for i in range(81)]]
        s += pl(pts, G, 2.5)
    s += lb(470, 110, 'given family', R, 'end') + lb(470, 360, 'orthogonal trajectories', G, 'end')
    return s
D['de-orthogonal-traj'] = (orth(), 'every crossing is at 90°: slopes are negative reciprocals')
def exact():
    s = lb(280, 110, 'M dx + N dy = 0', K, z=24)
    s += rc(70, 160, 190, 110, W, R, 10) + lb(165, 206, '∂M/∂y', R, z=22) + rc(300, 160, 190, 110, W, G, 10) + lb(395, 206, '∂N/∂x', G, z=22)
    s += lb(280, 222, '=', K, z=28) + sm(165, 244, 'cross derivative of M', M) + sm(395, 244, 'cross derivative of N', M)
    s += sm(280, 320, 'equal → it is dF of some F(x, y): solve F = C', M)
    return s
D['de-exact'] = (exact(), 'test for an exact equation')

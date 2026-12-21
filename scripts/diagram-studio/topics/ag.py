from lib import *
import importlib.util
_spec = importlib.util.spec_from_file_location('calc', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'calc.py')); _c = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_c)
Plot = _c.Plot
D = {}
EQ = {
    'ag-coord-area': 'A = ½ |det[x_1 y_1 1; x_2 y_2 1; x_3 y_3 1]|',
    'ag-perp-slopes': 'm_1 · m_2 = −1  ⇔  m_2 = −1/m_1',
    'ag-midpoint': 'M = ((x_1 + x_2)/2, (y_1 + y_2)/2)',
}
def grid_axes(P_):
    s = ''
    for x in range(math.ceil(P_.xa), math.floor(P_.xb)+1):
        s += ln(P_.X(x), P_.t_, P_.X(x), P_.b, '#E2DED5', 0.8)
    for y in range(math.ceil(P_.ya), math.floor(P_.yb)+1):
        s += ln(P_.l, P_.Y(y), P_.r, P_.Y(y), '#E2DED5', 0.8)
    return s + P_.axes()
P0 = lambda: Plot(-1, 8, -1, 6)

def two_pts(kind):
    P_ = P0(); a, b = (1, 1), (6, 4.6)
    s = grid_axes(P_) + ln(P_.X(a[0]), P_.Y(a[1]), P_.X(b[0]), P_.Y(b[1]), R, 3) + P_.pt(*a, K, 6) + P_.pt(*b, K, 6)
    s += lb(P_.X(a[0])-10, P_.Y(a[1])+22, '(x_1, y_1)', K, 'start').replace('start', 'middle') + lb(P_.X(b[0])+4, P_.Y(b[1])-14, '(x_2, y_2)', K)
    if kind in ('dist', 'slope'):
        s += dash(f'M{P_.X(a[0])} {P_.Y(a[1])}H{P_.X(b[0])}V{P_.Y(b[1])}', G) + lb((P_.X(a[0])+P_.X(b[0]))/2, P_.Y(a[1])+24, 'x_2 − x_1' if kind == 'dist' else 'run', G) + lb(P_.X(b[0])+12, (P_.Y(a[1])+P_.Y(b[1]))/2+6, 'y_2 − y_1' if kind == 'dist' else 'rise', G, 'start')
        s += lb((P_.X(a[0])+P_.X(b[0]))/2-16, (P_.Y(a[1])+P_.Y(b[1]))/2-16, 'D' if kind == 'dist' else 'm = rise/run', R, 'end')
    if kind == 'mid':
        m = ((a[0]+b[0])/2, (a[1]+b[1])/2); s += P_.pt(*m, R, 7) + lb(P_.X(m[0])+14, P_.Y(m[1])+22, 'M', R, 'start') + sm(P_.X(m[0])+14, P_.Y(m[1])+42, 'average the x\'s and y\'s', M, 'start')
    return s
D['ag-dist-2d'] = (two_pts('dist'), 'Pythagoras on the horizontal and vertical gaps')
D['ag-slope'] = (two_pts('slope'), 'rise over run between two points')
D['ag-midpoint'] = (two_pts('mid'), 'the point halfway along the segment')
def dist3d():
    O_ = (220, 270)
    s = ar(*O_, 220, 80, K, w=1.4) + ar(*O_, 480, 270, K, w=1.4) + ar(*O_, 100, 370, K, w=1.4) + t(220, 72, 'z', K, 16) + t(490, 276, 'y', K, 16, a='start') + t(92, 382, 'x', K, 16, a='end')
    A = (170, 230); B = (400, 120)
    box = [(170, 230), (300, 230), (400, 200), (270, 200)]
    s += poly([(170, 300), (300, 300), (400, 260), (270, 260)], 'rgba(43,122,87,.08)', M, 1) + dash('M170 300V230M300 300V230M400 260V120M270 260V200', M)
    s += ln(*A, *B, R, 3) + dot(*A, K, 6) + dot(*B, K, 6) + lb(A[0]-10, A[1]-26, 'P_1', K, 'end') + sm(A[0]-10, A[1]-8, '(x_1, y_1, z_1)', K, 'end') + lb(B[0]+10, B[1]-22, 'P_2', K, 'start') + sm(B[0]+10, B[1]-4, '(x_2, y_2, z_2)', K, 'start') + lb(290, 160, 'd', R)
    s += sm(470, 330, 'box sides: x₂ − x₁, y₂ − y₁, z₂ − z₁', M, 'end')
    return s
D['ag-dist-3d'] = (dist3d(), 'space diagonal of the box between the points')
def dircos():
    O_ = (220, 270)
    s = ar(*O_, 220, 80, K, w=1.4) + ar(*O_, 480, 270, K, w=1.4) + ar(*O_, 100, 370, K, w=1.4) + t(220, 72, 'z', K, 16) + t(490, 276, 'y', K, 16, a='start') + t(92, 382, 'x', K, 16, a='end')
    s += ar(*O_, 360, 140, R, w=3.5) + lb(370, 136, '(x, y, z)', R, 'start') + adim(*O_, 60, 137, 140+180-180, '', O) if False else ar(*O_, 360, 140, R, w=3.5) + lb(370, 136, '(x, y, z)', R, 'start')
    s += adim(*O_, 64, -90, -43, 'θ_z', O, 88) + adim(*O_, 90, -43, 0, 'θ_y', G, 112)
    s += sm(420, 330, 'cos²θ_x + cos²θ_y + cos²θ_z = 1', M)
    return s
D['ag-dir-cosine'] = (dircos(), 'cosine of the angle with each axis')
def line_forms(kind):
    P_ = Plot(-2, 7, -2, 6)
    m, b = 0.6, 1.2
    s = grid_axes(P_) + P_.f(lambda x: m*x+b, -1.9, 6.8, R, 3)
    if kind == 'si': s += P_.pt(0, b, G, 6) + lb(P_.X(0)+12, P_.Y(b)+22, 'b = y-intercept', G, 'start') + ln(P_.X(2), P_.Y(m*2+b), P_.X(4), P_.Y(m*2+b), O, 2) + ln(P_.X(4), P_.Y(m*2+b), P_.X(4), P_.Y(m*4+b), O, 2) + lb(P_.X(4)+10, P_.Y(m*3+b)+6, 'm', O, 'start')
    if kind == 'ps': s += P_.pt(3, m*3+b, K, 6) + lb(P_.X(3)-10, P_.Y(m*3+b)-14, '(x_1, y_1)', K, 'end') + lb(P_.X(5.6), P_.Y(m*5.6+b)-14, 'slope m', R)
    if kind == 'int':
        a_, b_ = 5, 3; P_ = Plot(-2, 7, -2, 6)
        s = grid_axes(P_) + P_.f(lambda x: b_ - b_/a_*x, -1, 6.5, R, 3) + P_.pt(a_, 0, G, 6) + P_.pt(0, b_, G, 6) + lb(P_.X(a_), P_.Y(0)+24, 'a', G) + lb(P_.X(0)-12, P_.Y(b_)+6, 'b', G, 'end')
    if kind == 'gen': s += sm(400, 300, 'slope = −A/B', R) + sm(400, 322, 'y-intercept = −C/B', G) + P_.pt(0, b, G, 6)
    return s
D['ag-line-slope-int'] = (line_forms('si'), 'slope m and where it crosses the y-axis')
D['ag-line-pt-slope'] = (line_forms('ps'), 'one known point and the slope')
D['ag-line-intercept'] = (line_forms('int'), 'line through (a, 0) and (0, b)')
D['ag-line-general'] = (line_forms('gen'), 'any straight line; read slope and intercept from A, B, C')
def two_lines(kind):
    P_ = Plot(-2, 7, -2, 6)
    s = grid_axes(P_)
    if kind == 'angle':
        s += P_.f(lambda x: 0.3*x+1, c=R) + P_.f(lambda x: 1.4*x-1.2, -0.4, 5, G)
        xi = 2.2/1.1; s += adim(P_.X(xi), P_.Y(0.3*xi+1), 60, -math.degrees(math.atan(1.4*48/44)), -math.degrees(math.atan(0.3*48/44)), 'θ', O, 80)
        s += lb(P_.X(6.4), P_.Y(0.3*6.4+1)-12, 'm_1', R) + lb(P_.X(4.6)+14, P_.Y(4.6*1.4-1.2), 'm_2', G, 'start')
    if kind == 'perp':
        s += P_.f(lambda x: 0.6*x+0.5, c=R) + P_.f(lambda x: -1/0.6*(x-3)+2.3, 0.6, 5, G) + lb(P_.X(6.3), P_.Y(4.3)-10, 'm_1', R) + lb(P_.X(1.2)-10, P_.Y(5.3), 'm_2 = −1/m_1', G, 'end').replace('end', 'start')
        s += P_.pt(3, 2.3, K, 4)
    if kind == 'par':
        s += P_.f(lambda x: 0.5*x+0.2, c=R) + P_.f(lambda x: 0.5*x+2.6, c=R)
        x0 = 2; y0 = 0.5*x0+0.2; t_ = 2.4/(1+0.25); xn, yn = x0 - 0.5*t_, y0 + t_
        s += ln(P_.X(x0), P_.Y(y0), P_.X(xn), P_.Y(yn), G, 3) + lb((P_.X(x0)+P_.X(xn))/2-12, (P_.Y(y0)+P_.Y(yn))/2, 'd', G, 'end') + sm(400, 300, 'Ax + By + C_1 = 0', R) + sm(400, 322, 'Ax + By + C_2 = 0', R)
    if kind == 'ptline':
        s += P_.f(lambda x: 0.5*x+0.5, c=R) + P_.pt(2, 4.4, K, 6) + lb(P_.X(2)-10, P_.Y(4.4)-12, '(x_1, y_1)', K, 'end')
        t_ = (4.4 - (0.5*2+0.5))/(1+0.25); xn, yn = 2 + 0.5*t_, 4.4 - t_
        s += ln(P_.X(2), P_.Y(4.4), P_.X(xn), P_.Y(yn), G, 3) + lb((P_.X(2)+P_.X(xn))/2+12, (P_.Y(4.4)+P_.Y(yn))/2, 'd', G, 'start') + sm(390, 335, 'Ax + By + C = 0', R)
    return s
D['ag-angle-lines'] = (two_lines('angle'), 'angle from the two slopes')
D['ag-perp-slopes'] = (two_lines('perp'), 'perpendicular lines: slopes multiply to −1')
D['ag-parallel-lines'] = (two_lines('par'), 'gap between parallel lines, measured square to them')
D['ag-pt-to-line'] = (two_lines('ptline'), 'shortest (perpendicular) distance to the line')
def pt_plane():
    s = poly([(90, 260), (330, 230), (470, 300), (230, 340)], 'rgba(43,122,87,.15)') + lb(410, 330, 'Ax + By + Cz + D = 0', G)
    s += dot(260, 110, K, 6) + lb(272, 106, '(x, y, z)', K, 'start') + ar(260, 116, 270, 278, R, w=3) + lb(276, 200, 'D', R, 'start') + p('M270 278l12-2 2 10', K, w=1.2)
    return s
D['ag-pt-to-plane'] = (pt_plane(), 'perpendicular distance from a point to a plane')
def coord_area():
    P_ = P0(); A, B, C = (1, 1), (6.5, 2), (3, 5)
    s = grid_axes(P_) + poly([(P_.X(x), P_.Y(y)) for x, y in (A, B, C)], H) + ''.join(P_.pt(*q, K, 5) for q in (A, B, C))
    s += lb(P_.X(1)-8, P_.Y(1)+22, '(x_1, y_1)', K) + lb(P_.X(6.5), P_.Y(2)+24, '(x_2, y_2)', K) + lb(P_.X(3), P_.Y(5)-12, '(x_3, y_3)', K)
    return s + sm(390, 330, 'list vertices counter-clockwise', M)
D['ag-coord-area'] = (coord_area(), 'area from the corner coordinates (shoelace)')
def conic(kind):
    P_ = Plot(-6, 6, -4, 4.4)
    s = grid_axes(P_)
    if kind in ('circ', 'circr'):
        h, k, r = 1, 0.5, 2.8
        s += ci(P_.X(h), P_.Y(k), P_.X(r)-P_.X(0), H, R) + P_.pt(h, k, K, 5) + lb(P_.X(h)-10, P_.Y(k)+24, '(h, k)', K, 'end') + ln(P_.X(h), P_.Y(k), P_.X(h+r*0.7), P_.Y(k+r*0.71), G, 2.5) + lb(P_.X(h+1.2), P_.Y(k+1.6), 'r', G)
        if kind == 'circr': s += sm(90, 330, 'complete the square on', M, 'start') + sm(90, 352, 'Ax² + Ay² + Dx + Ey + F = 0', M, 'start')
    if kind in ('ell', 'ellf', 'lr'):
        a, b = 4.5, 2.6; c = math.sqrt(a*a-b*b)
        s += el(P_.X(0), P_.Y(0), P_.X(a)-P_.X(0), P_.Y(0)-P_.Y(b), H, R)
        s += ln(P_.X(0), P_.Y(0), P_.X(a), P_.Y(0), O, 2.5) + lb(P_.X(a/2), P_.Y(0)-10, 'a', O) + ln(P_.X(0), P_.Y(0), P_.X(0), P_.Y(b), G, 2.5) + lb(P_.X(0)+10, P_.Y(b/2), 'b', G, 'start')
        s += P_.pt(c, 0, K, 5) + P_.pt(-c, 0, K, 5) + lb(P_.X(c)-8, P_.Y(0)+24, 'F', K, 'end') + lb(P_.X(-c), P_.Y(0)+24, 'F', K)
        if kind == 'ellf': s += ln(P_.X(0), P_.Y(b), P_.X(c), P_.Y(0), R, 2) + lb(P_.X(c/2)+10, P_.Y(b/2)-10, 'a', R, 'start') + dim(P_.X(0), P_.X(c), P_.Y(-b)-20, 'c', K, off=26)
        if kind == 'lr': ly = b*b/a; s += ln(P_.X(c), P_.Y(-ly), P_.X(c), P_.Y(ly), R, 4) + lb(P_.X(c)+10, P_.Y(ly)-6, 'LR', R, 'start')
    if kind in ('hyp', 'hypf', 'asym'):
        a, b = 2, 1.5; c = math.sqrt(a*a+b*b)
        for sg in (1, -1):
            pts = [(P_.X(sg*a*math.cosh(u)), P_.Y(b*math.sinh(u))) for u in [i/20 for i in range(-36, 37)] if abs(b*math.sinh(u)) < 4.3 and abs(a*math.cosh(u)) < 5.9]
            s += pl(pts, R, 3)
        s += rc(P_.X(-a), P_.Y(b), P_.X(a)-P_.X(-a), P_.Y(-b)-P_.Y(b), 'none', M, 0, 1).replace('/>', ' stroke-dasharray="4 4"/>')
        s += lb(P_.X(a/2), P_.Y(0)-10, 'a', O) + lb(P_.X(0)+10, P_.Y(b/2)+4, 'b', G, 'start') + ln(P_.X(0), P_.Y(0), P_.X(a), P_.Y(0), O, 2.5) + ln(P_.X(0), P_.Y(0), P_.X(0), P_.Y(b), G, 2.5)
        if kind == 'asym': s += P_.f(lambda x: b/a*x, -5.5, 5.5, G, 2) + P_.f(lambda x: -b/a*x, -5.5, 5.5, G, 2) + lb(P_.X(5), P_.Y(b/a*5)-8, 'slope ± b/a', G, 'end')
        if kind == 'hypf': s += P_.pt(c, 0, K, 5) + P_.pt(-c, 0, K, 5) + lb(P_.X(c), P_.Y(0)+24, 'F', K) + ln(P_.X(0), P_.Y(0), P_.X(a), P_.Y(b), R, 2) + lb(P_.X(a/2), P_.Y(b/2)-14, 'c', R) + sm(440, 110, 'c = half-diagonal of the box', M)
    return s
D['ag-circle-std'] = (conic('circ'), 'all points r away from the centre (h, k)')
D['ag-circle-radius'] = (conic('circr'), 'radius from the general-form coefficients')
D['ag-ellipse-std'] = (conic('ell'), 'semi-axes a (major) and b (minor)')
D['ag-ellipse-focus'] = (conic('ellf'), 'focus distance c: a² = b² + c²')
D['ag-ellipse-lr'] = (conic('lr'), 'latus rectum: chord through a focus, square to the axis')
D['ag-hyperbola-std'] = (conic('hyp'), 'two branches opening along the x-axis')
D['ag-hyperbola-focus'] = (conic('hypf'), 'foci beyond the vertices: c² = a² + b²')
D['ag-hyperbola-asymp'] = (conic('asym'), 'branches approach the box diagonals')
def parabola(kind):
    P_ = Plot(-5, 5, -2.5, 5)
    a = 1.0
    s = grid_axes(P_)
    if kind == 'vert':
        s += P_.f(lambda x: x*x/(4*a), -4.4, 4.4, R, 3.5) + P_.pt(0, a, K, 5) + lb(P_.X(0)+10, P_.Y(a)-6, 'focus', K, 'start') + P_.f(lambda x: -a, c=G, w=2) + lb(P_.X(4), P_.Y(-a)+22, 'directrix', G)
        s += lb(P_.X(0)-10, P_.Y(0)+22, 'V(h, k)', K, 'end') + vdim(P_.X(-3.6), P_.Y(0), P_.Y(a), 'a', O, -1)
    if kind == 'horiz':
        s += P_.f(lambda y: 0, c='none')
        pts = [(P_.X(y*y/(4*a)), P_.Y(y)) for y in [i/20 for i in range(-80, 81)] if y*y/(4*a) < 4.9]
        s += pl(pts, R, 3.5) + P_.pt(a, 0, K, 5) + lb(P_.X(a)+10, P_.Y(0)-10, 'focus', K, 'start') + ln(P_.X(-a), P_.t_, P_.X(-a), P_.b, G, 2) + lb(P_.X(-a)-8, P_.Y(4.2), 'directrix', G, 'end')
    if kind == 'area':
        s += P_.f(lambda x: x*x/(4*a), -4.4, 4.4, R, 3.5) + P_.area(lambda x: a, -2*a, 2*a, lambda x: x*x/(4*a)) + ln(P_.X(-2*a), P_.Y(a), P_.X(2*a), P_.Y(a), G, 3)
        s += lb(P_.X(0), P_.Y(a)-12, 'LR = 4a', G) + P_.pt(0, a, K, 5)
    return s
D['ag-parabola-vert'] = (parabola('vert'), 'opens up (+) or down (−); vertex at (h, k)')
D['ag-parabola-horiz'] = (parabola('horiz'), 'opens right (+) or left (−)')
D['ag-parabola-area'] = (parabola('area'), 'area cut off by the latus rectum')
def conic_disc():
    P_ = Plot(-6, 6, -4, 4.4)
    s = grid_axes(P_) + el(P_.X(-2.6), P_.Y(1.6), 70, 40, 'none', G, 3) + P_.f(lambda x: 0.3*(x-1)**2-2.6, -2.2, 4.2, O, 3)
    pts = [(P_.X(3.2+1.0*math.cosh(u)), P_.Y(1.6+0.8*math.sinh(u))) for u in [i/20 for i in range(-36, 37)] if abs(1.6+0.8*math.sinh(u)) < 4.2]
    s += pl(pts, R, 3)
    s += lb(P_.X(-2.6), P_.Y(1.6)-52, 'Δ < 0 ellipse', G) + lb(P_.X(1), P_.Y(-3.2)+30, 'Δ = 0 parabola', O) + lb(P_.X(5.2), P_.Y(3.9), 'Δ > 0 hyperbola', R, 'end')
    return s
D['ag-conic-disc'] = (conic_disc(), 'sign of B² − 4AC names the conic')
def polar(kind):
    P_ = Plot(-4, 4, -3, 3.6)
    s = grid_axes(P_)
    if kind in ('x', 'y'):
        r, th = 3.2, 40
        Pp = (P_.X(r*math.cos(math.radians(th))), P_.Y(r*math.sin(math.radians(th))))
        s += ln(P_.X(0), P_.Y(0), *Pp, R, 3) + dot(*Pp, R, 6) + adim(P_.X(0), P_.Y(0), 40, -th, 0, 'θ', O, 60) + lb((P_.X(0)+Pp[0])/2-10, (P_.Y(0)+Pp[1])/2-12, 'r', R, 'end')
        cx = G if kind == 'x' else M; cy = G if kind == 'y' else M
        s += ln(P_.X(0), P_.Y(0), Pp[0], P_.Y(0), cx, 4 if kind == 'x' else 1.5) + ln(Pp[0], P_.Y(0), *Pp, cy, 4 if kind == 'y' else 1.5)
        s += lb((P_.X(0)+Pp[0])/2, P_.Y(0)+24, 'x = r cos θ', cx) + lb(Pp[0]+10, (P_.Y(0)+Pp[1])/2+6, 'y = r sin θ', cy, 'start')
    if kind == 'pole': s += ci(P_.X(0), P_.Y(0), P_.X(2.2)-P_.X(0), 'none', R, 3.5) + ln(P_.X(0), P_.Y(0), P_.X(1.56), P_.Y(1.56), G, 2.5) + lb(P_.X(0.9)-8, P_.Y(0.9)-10, 'a', G, 'end')
    if kind == 'cos': s += ci(P_.X(1.4), P_.Y(0), P_.X(1.4)-P_.X(0), 'none', R, 3.5) + dim(P_.X(0), P_.X(2.8), P_.Y(0)+40, '2a', G) + sm(P_.X(-2.4), 110, 'passes through the pole', M)
    if kind == 'sin': s += ci(P_.X(0), P_.Y(1.4), P_.X(1.4)-P_.X(0), 'none', R, 3.5) + vdim(P_.X(2.0), P_.Y(0), P_.Y(2.8), '2a', G) + sm(P_.X(-2.4), 110, 'passes through the pole', M)
    if kind == 'dist':
        A = (2.6, 25); B = (2.0, 115)
        pa = (P_.X(A[0]*math.cos(math.radians(A[1]))), P_.Y(A[0]*math.sin(math.radians(A[1])))); pb = (P_.X(B[0]*math.cos(math.radians(B[1]))), P_.Y(B[0]*math.sin(math.radians(B[1]))))
        s += ln(P_.X(0), P_.Y(0), *pa, G, 2.5) + ln(P_.X(0), P_.Y(0), *pb, O, 2.5) + ln(*pa, *pb, R, 3.5) + dot(*pa, K, 5) + dot(*pb, K, 5)
        s += lb(pa[0]+8, pa[1]+6, 'r_1', G, 'start') + lb(pb[0]-8, pb[1]+6, 'r_2', O, 'end') + lb((pa[0]+pb[0])/2+4, (pa[1]+pb[1])/2-12, 'D', R) + adim(P_.X(0), P_.Y(0), 36, -B[1], -A[1], 'Δθ', K, 58)
    return s
D['ag-polar-x'] = (polar('x'), 'horizontal coordinate from polar (r, θ)')
D['ag-polar-y'] = (polar('y'), 'vertical coordinate from polar (r, θ)')
D['ag-polar-circle-pole'] = (polar('pole'), 'constant r: circle centred at the pole')
D['ag-polar-circle-cos'] = (polar('cos'), 'circle of diameter 2a on the horizontal axis')
D['ag-polar-circle-sin'] = (polar('sin'), 'circle of diameter 2a on the vertical axis')
D['ag-polar-dist'] = (polar('dist'), 'law of cosines with the angle between the radii')

from lib import *
D = {}
EQ = {}
def P(a, ang, r): return (a[0] + r*math.cos(math.radians(ang)), a[1] + r*math.sin(math.radians(ang)))
def tick(x1, y1, x2, y2, n_=1, c=M):
    mx, my = (x1+x2)/2, (y1+y2)/2; dx, dy = x2-x1, y2-y1; L = math.hypot(dx, dy); nx, ny = -dy/L*7, dx/L*7
    return ''.join(ln(mx+nx + k*dx/L*5, my+ny + k*dy/L*5, mx-nx + k*dx/L*5, my-ny + k*dy/L*5, c, 1.6) for k in range(n_))
def right_mark(x, y, dx=1, dy=-1, s_=14): return pl([(x+dx*s_, y), (x+dx*s_, y+dy*s_), (x, y+dy*s_)], K, 1.2)
def mid(a, b): return ((a[0]+b[0])/2, (a[1]+b[1])/2)
def side_lab(a, b, s, c=K, off=18, flip=False, away=None):
    mx, my = mid(a, b); dx, dy = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dy); nx, ny = dy/L, -dx/L
    if flip: nx, ny = -nx, -ny
    if away is not None and (mx-away[0])*nx + (my-away[1])*ny < 0: nx, ny = -nx, -ny
    return lb(mx + nx*off, my + ny*off + 6, s, c)

# ================================ CIRCLES ================================
C0 = (250, 220); RR = 130
def circ(fill=H): return ci(*C0, RR, fill) + dot(*C0, K, 3.5)
D['circle-area'] = (circ() + ar(*C0, C0[0]+RR, C0[1], G) + lb(C0[0]+RR/2, C0[1]-10, 'r', G) + lb(400, 120, 'area A', R, 'start') + sm(400, 142, 'whole shaded disc', M, 'start'), 'area grows with the square of the radius')
D['circle-circumference'] = (ci(*C0, RR, 'none', R, 3.5) + dot(*C0, K, 3.5) + ar(*C0, C0[0]+RR*0.71, C0[1]-RR*0.71, G) + lb(C0[0]+40, C0[1]-60, 'r', G) + lb(C0[0]+RR+18, C0[1]+70, 'C', R, 'start') + sm(C0[0]+RR+18, C0[1]+92, 'distance around', M, 'start'), 'perimeter of a circle: 2π times the radius')
D['annulus'] = (ci(*C0, RR, H) + ci(*C0, 66, W) + dot(*C0, K, 3.5) + ar(*C0, *P(C0, -135, RR), R) + lb(C0[0]-70, C0[1]-90, 'R', R) + ar(*C0, C0[0]+66, C0[1], G) + lb(C0[0]+34, C0[1]-10, 'r', G) + lb(450, 150, 'ring area', R, 'start') + sm(450, 172, 'big disc − hole', M, 'start'), 'area of the ring between two concentric circles')

def sector(theta=70, start=-80, seg=False, lab='θ', ex=''):
    a1, a2 = start, start + theta
    p1, p2 = P(C0, a1, RR), P(C0, a2, RR)
    s = ci(*C0, RR, 'none', M, 1).replace('/>', ' stroke-dasharray="5 5"/>')
    if not seg:
        s += p(f'M{C0[0]} {C0[1]}L{fmt(p1[0])} {fmt(p1[1])}A{RR} {RR} 0 0 1 {fmt(p2[0])} {fmt(p2[1])}Z', K, H)
    else:
        s += p(f'M{fmt(p1[0])} {fmt(p1[1])}A{RR} {RR} 0 0 1 {fmt(p2[0])} {fmt(p2[1])}Z', K, H)
        s += p(f'M{C0[0]} {C0[1]}L{fmt(p1[0])} {fmt(p1[1])}M{C0[0]} {C0[1]}L{fmt(p2[0])} {fmt(p2[1])}', K) + ln(*p1, *p2, R, 2)
    s += dot(*C0, K, 3.5) + adim(*C0, 40, a1, a2, lab, O, 58)
    s += side_lab(C0, p2, 'r', G, 16, True)
    return s + ex
D['circular-sector'] = (sector(), 'pie slice: fraction θ/2π of the whole disc (θ in rad)')
D['circle-sector-deg'] = (sector(lab='θ°'), 'same slice with θ in degrees: θ/360 of the disc')
D['circular-segment'] = (sector(100, -140, True) + leader(392, 96, 300, 104, 'sector − triangle', 'start', R), 'cap cut off by a chord (θ in radians)')
def arcl(deg=False):
    s = sector(70, -80, False, 'θ°' if deg else 'θ').replace(f'fill="{H}"', 'fill="none"')
    p1, p2 = P(C0, -80, RR), P(C0, -10, RR)
    s += p(f'M{fmt(p1[0])} {fmt(p1[1])}A{RR} {RR} 0 0 1 {fmt(p2[0])} {fmt(p2[1])}', R, w=4.5)
    s += lb(*P(C0, -45, RR+26), 's', R) if not deg else lb(*P(C0, -45, RR+26), 'S', R)
    if deg: s += dim(C0[0]-RR, C0[0]+RR, 380, 'D', G, off=-12) + dash(f'M{C0[0]-RR} {C0[1]}V371M{C0[0]+RR} {C0[1]}V371', M)
    return s
D['arc-length'] = (arcl(), 'arc length: radius times angle in radians')
D['circle-arc-deg'] = (arcl(True), 'arc length with θ in degrees: θ/360 of the circumference')
D['circle-tangent-radius'] = (ci(190, 220, 100, WELL) + dot(190, 220, K, 3.5) + ln(190, 220, *P((190, 220), -60, 100), G, 2) + lb(150, 180, 'r', G)
    + ln(*P((190, 220), -60, 100), 470, 220, R, 3) + dash('M190 220H470', K, 1.5) + dot(470, 220, K, 4.5) + lb(482, 214, 'P', K, 'start')
    + lb(360, 150, 't', R) + lb(330, 246, 'd', K) + poly([P((190,220),-60,100), P(P((190,220),-60,100),-60+180,12), P(P(P((190,220),-60,100),-60+180,12),30,12), P(P((190,220),-60,100),30,12)], 'none', K, 1.2), 'radius meets the tangent at 90°: right triangle r, t, d')
D['ellipse'] = (el(270, 215, 190, 110, H) + dot(270, 215, K, 3.5) + ar(270, 215, 460, 215, R) + lb(365, 205, 'a', R) + ar(270, 215, 270, 105, G) + lb(284, 162, 'b', G, 'start') + cl(70, 215, 480, 215), 'a circle stretched: π times both semi-axes')
D['parabolic-segment'] = (p('M110 330Q280 -10 450 330Z', K, H) + dash('M280 330V160', G) + vdim(480, 330, 160, 'h', G) + dim(110, 450, 360, 'b', R, off=-12).replace(f'y="{fmt(348)}"', 'y="348"') + right_mark(280, 330, 1, -1, 12) + rc(110, 160, 340, 170, 'none', M, 0, 1).replace('/>', ' stroke-dasharray="4 4"/>') + sm(380, 150, '2/3 of the box', M, 'start'), 'area = two-thirds of the enclosing rectangle b·h')

# ============================= SOLIDS =============================
def trunc_cyl():
    cx, r, ry = 270, 110, 30
    s = p(f'M{cx-r} 300V185L{cx+r} 120V300', K, SAGE) + el(cx, 300, r, ry, SAGE) + p(f'M{cx-r} 300A{r} {ry} 0 0 0 {cx+r} 300', K, w=1.5)
    s = p(f'M{cx-r} 300V185L{cx+r} 120V300A{r} {ry} 0 0 1 {cx-r} 300Z', K, SAGE) + p(f'M{cx-r} 300A{r} {ry} 0 0 1 {cx+r} 300', M, w=1, x='stroke-dasharray="4 4"')
    s += g(el(0, 0, r*1.02, ry*1.05, H), f'translate({cx} 152.5) rotate(-16.5)')
    s += vdim(cx-r-28, 300, 185, 'h_1', R, -1) + vdim(cx+r+28, 300, 120, 'h_2', R)
    s += ln(cx, 300, cx+r, 300, G, 2) + lb(cx+50, 292, 'r', G) + dot(cx, 300, K, 3)
    s += dash(f'M{cx} 300V152', M) + sm(cx+8, 230, 'mean height', M, 'start')
    return s
D['truncated-cylinder'] = (trunc_cyl(), 'slanted cut: use the average of the two heights')
def trunc_prism():
    A, B, C = (130, 320), (380, 340), (460, 280)
    hs = [160, 110, 190]
    tops = [(A[0], A[1]-hs[0]), (B[0], B[1]-hs[1]), (C[0], C[1]-hs[2])]
    s = poly([A, B, tops[1], tops[0]], SAGE) + poly([B, C, tops[2], tops[1]], WELL)
    s += p(f'M{A[0]} {A[1]}L{C[0]} {C[1]}', M, w=1, x='stroke-dasharray="4 4"') + ln(C[0], C[1], tops[2][0], tops[2][1], M, 1)
    s += poly([A, B, C], 'rgba(43,122,87,.18)', 'none') + poly(tops, H)
    s += lb(A[0]-24, A[1]-hs[0]/2, 'h_1', R, 'end') + lb(B[0]+16, B[1]-hs[1]/2+20, 'h_2', R, 'start') + lb(C[0]+18, C[1]-hs[2]/2, 'h_3', R, 'start')
    s += lb(300, 372, 'base area A', G)
    return s
D['truncated-tri-prism'] = (trunc_prism(), 'base area times the average of the three edges')

# ============================= POLYGONS =============================
def reg(n_, cx=250, cy=215, r=130, rot=-90):
    return [P((cx, cy), rot + 360*i/n_, r) for i in range(n_)]
pent = reg(5)
D['polygon-angles'] = (poly(pent, H) + adim(*pent[2], 40, -72+0, 0, '', O).replace('', '') if False else poly(pent, H) + adim(pent[2][0], pent[2][1], 36, -72, 0, 'θ', O, 56) + adim(pent[1][0], pent[1][1], 36, 108-180+180, 216-0, '', O) if False else
    poly(pent, H) + adim(pent[2][0], pent[2][1], 34, -72, 0, 'θ', O, 54) + sm(250, 222, 'n = 5 sides', K) + sm(400, 120, 'all angles equal', M, 'start'), 'interior angle of a regular n-gon')
hexa = reg(6, 250, 215, 135, -90)
D['polygon-diagonals'] = (poly(hexa, WELL) + ''.join(ln(*hexa[i], *hexa[j], R, 1.6) for i in range(6) for j in range(i+2, 6) if not (i == 0 and j == 5)) + ''.join(dot(*v, K, 4) for v in hexa) + sm(450, 130, 'hexagon:', M, 'start') + lb(450, 156, '9 diagonals', R, 'start'), 'each vertex joins n − 3 others; halve the double count')
D['regular-polygon'] = (poly(hexa, H) + dot(250, 215, K, 3.5) + ln(250, 215, *mid(hexa[1], hexa[2]), G, 2.5) + right_mark(*mid(hexa[1], hexa[2]), -1, -1, 0) + lb(305, 238, 'a', G) + sm(305, 258, 'apothem', G) + leader(440, 110, *mid(hexa[0], hexa[1]), 'perimeter P', 'start', R), 'half the perimeter times the apothem')

# ============================= TRIANGLES =============================
TA, TB, TC = (110, 330), (450, 330), (190, 110)    # A left, B right, C apex
def tri(fill=H, pts=None): return poly(pts or [TA, TB, TC], fill)
def tri_labels(vtx=True, sides=True, pts=None):
    A, B, C = pts or (TA, TB, TC)
    s = ''
    if vtx: s += lb(A[0]-16, A[1]+8, 'A', K, 'end') + lb(B[0]+16, B[1]+8, 'B', K, 'start') + lb(C[0], C[1]-14, 'C', K)
    cen = ((A[0]+B[0]+C[0])/3, (A[1]+B[1]+C[1])/3)
    if sides: s += side_lab(B, C, 'a', R, 18, away=cen) + side_lab(C, A, 'b', G, 18, away=cen) + side_lab(A, B, 'c', O, 22, away=cen)
    return s
D['triangle-area'] = (tri() + dash(f'M{TC[0]} {TC[1]}V{TA[1]}', G) + right_mark(TC[0], TA[1], 1, -1) + lb(TC[0]+14, 230, 'h', G, 'start') + dim(TA[0], TB[0], 362, 'b', R, off=-12).replace('', ''), 'half of base × height')
D['triangle-sas'] = (tri() + side_lab(TA, TC, 'a', R, 18) + side_lab(TA, TB, 'b', G, -24) + adim(*TA, 46, -70, 0, 'θ', O, 66), 'two sides and the angle between them')
D['triangle-semiperimeter'] = (tri(WELL) + p(f'M{TA[0]} {TA[1]}L{TB[0]} {TB[1]}L{TC[0]} {TC[1]}Z', R, w=3) + tri_labels(False) + sm(400, 150, 's = half the perimeter', M, 'start'), 'semi-perimeter: half of a + b + c')
D['heron'] = (tri() + tri_labels(False) + sm(400, 140, 'only the 3 sides', M, 'start') + sm(400, 160, 'are needed', M, 'start'), 'area from the three sides alone, via s')
D['law-of-cosines'] = (tri(WELL) + tri_labels() + adim(*TC, 36, math.degrees(math.atan2(TB[1]-TC[1], TB[0]-TC[0])), math.degrees(math.atan2(TA[1]-TC[1], TA[0]-TC[0])), '', O), 'side opposite C from the other two sides and angle C')
D['law-of-sines'] = (ci(*((TA[0]+TB[0])/2, 279.5), 1, 'none', 'none') + tri(WELL) + tri_labels() + sm(470, 120, 'same ratio for', M, 'end') + sm(470, 140, 'every side', M, 'end'), 'each side over the sine of the opposite angle')
D['pythagorean'] = (poly([(130, 320), (430, 320), (130, 120)], H) + right_mark(130, 320, 1, -1, 18) + side_lab((130, 320), (130, 120), 'a', R, 20, True) + side_lab((130, 320), (430, 320), 'b', G, -26) + side_lab((430, 320), (130, 120), 'c', O, 20) + sm(300, 190, 'hypotenuse', O, 'start'), 'right triangle: hypotenuse² = sum of legs²')
EQ['trig-sin'] = None
def bis():
    A, B, C = (250, 110), (90, 330), (470, 330)
    # bisector from A to BC
    b_ = math.dist(A, C); c_ = math.dist(A, B); k = c_/(b_+c_)
    Dp = (B[0] + (C[0]-B[0])*k, B[1])
    s = poly([A, B, C], H) + ln(*A, *Dp, R, 3) + lb(A[0], A[1]-14, 'A') + side_lab(A, B, 'c', K, 18, True) + side_lab(A, C, 'b', K, 18) + side_lab(B, C, 'a', K, -24)
    a1 = math.degrees(math.atan2(B[1]-A[1], B[0]-A[0])); a2 = math.degrees(math.atan2(Dp[1]-A[1], Dp[0]-A[0])); a3 = math.degrees(math.atan2(C[1]-A[1], C[0]-A[0]))
    s += p(f'M{fmt(P(A, a1, 44)[0])} {fmt(P(A, a1, 44)[1])}A44 44 0 0 0 {fmt(P(A, a2, 44)[0])} {fmt(P(A, a2, 44)[1])}', O, w=2) + p(f'M{fmt(P(A, a2, 54)[0])} {fmt(P(A, a2, 54)[1])}A54 54 0 0 0 {fmt(P(A, a3, 54)[0])} {fmt(P(A, a3, 54)[1])}', O, w=2)
    s += lb((A[0]+Dp[0])/2+16, (A[1]+Dp[1])/2+20, 'h_A', R, 'start')
    return s
D['tri-angle-bisector'] = (bis(), 'line from A that splits angle A into two equal halves')
def median():
    A, B, C = (230, 110), (90, 330), (470, 330); Mp = mid(B, C)
    s = poly([A, B, C], H) + ln(*A, *Mp, R, 3) + dot(*Mp, R, 5) + lb(A[0], A[1]-14, 'A') + side_lab(A, B, 'c', K, 18, True) + side_lab(A, C, 'b', K, 18)
    s += dim(B[0], Mp[0], 360, 'a/2', G, off=-12) + dim(Mp[0], C[0], 360, 'a/2', G, off=-12)
    s += lb((A[0]+Mp[0])/2+14, (A[1]+Mp[1])/2, 'm_a', R, 'start')
    return s
D['tri-median'] = (median(), 'from vertex A to the midpoint of side a')
def vec_area():
    O_ = (110, 330); Bv = (200, 160); Cv = (360, 270)
    s = axes(110, 320, 500, 80, 'x', 'y') + poly([O_, Bv, Cv], H) + ar(*O_, *Bv, R, w=3) + ar(*O_, *Cv, G, w=3)
    s += lb(Bv[0]-10, Bv[1]-10, 'B⃗', R, 'end') + lb(Cv[0]+10, Cv[1]-6, 'C⃗', G, 'start') + lb(270, 230, 'A', K) + sm(110, 342, 'origin', M)
    s += dash(f'M{Bv[0]} {Bv[1]}L{Bv[0]+Cv[0]-O_[0]} {Bv[1]+Cv[1]-O_[1]}L{Cv[0]} {Cv[1]}', M) + sm(470, 372, 'dashed: parallelogram |B⃗ × C⃗|', M, 'end')
    return s
D['tri-vec-area'] = (vec_area(), 'triangle is half the parallelogram of the two vectors')
def eq_tri():
    A, B, C = (130, 330), (430, 330), (280, 330-300*0.866)
    s = poly([A, B, C], H) + tick(*A, *B) + tick(*B, *C) + tick(*C, *A)
    s += side_lab(A, B, 'a', R, -26) + side_lab(B, C, 'a', R, 18) + side_lab(C, A, 'a', R, 18)
    s += ''.join(sm(x, y, '60°', O) for x, y in [(A[0]+44, A[1]-12), (B[0]-44, B[1]-12), (C[0], C[1]+46)])
    return s
D['equilateral-triangle'] = (eq_tri(), 'all sides a and all angles 60°')
def circum():
    A, B, C = (160, 270), (400, 270), (220, 130)
    ax, ay = A; bx, by = B; cx, cy = C
    d = 2*(ax*(by-cy) + bx*(cy-ay) + cx*(ay-by))
    ux = ((ax*ax+ay*ay)*(by-cy) + (bx*bx+by*by)*(cy-ay) + (cx*cx+cy*cy)*(ay-by))/d
    uy = ((ax*ax+ay*ay)*(cx-bx) + (bx*bx+by*by)*(ax-cx) + (cx*cx+cy*cy)*(bx-ax))/d
    Rr = math.dist((ux, uy), A)
    s = ci(ux, uy, Rr, 'none', R, 2).replace('/>', ' stroke-dasharray="7 5"/>') + poly([A, B, C], WELL) + dot(ux, uy, R, 4.5)
    s += ln(ux, uy, *B, R, 2.5) + lb((ux+B[0])/2, (uy+B[1])/2-12, 'R', R) + tri_labels(False, True, (A, B, C))
    return s
D['triangle-circumradius'] = (circum(), 'circle through all three corners')
def inrad():
    A, B, C = (110, 330), (450, 330), (230, 110)
    a = math.dist(B, C); b = math.dist(A, C); c = math.dist(A, B); pp = a+b+c
    ix = (a*A[0]+b*B[0]+c*C[0])/pp; iy = (a*A[1]+b*B[1]+c*C[1])/pp; r = iy - 330
    r = 330 - iy
    s = poly([A, B, C], WELL) + ci(ix, iy, r, H) + dot(ix, iy, K, 4) + ln(ix, iy, ix, 330, G, 2.5) + right_mark(ix, 330, 1, -1, 10) + lb(ix+12, iy+r/2+6, 'r', G, 'start')
    s += tri_labels(False, True, (A, B, C)) + sm(470, 130, 'area A, semi-perimeter s', M, 'end')
    return s
D['triangle-inradius'] = (inrad(), 'largest circle inside, touching all three sides')

# =========================== QUADRILATERALS ===========================
D['rectangle'] = (rc(130, 120, 300, 190, H) + right_mark(130, 310, 1, -1) + right_mark(430, 120, -1, 1) + dim(130, 430, 345, 'l', R, off=-12).replace('', '') + vdim(460, 310, 120, 'w', G), 'length times width')
D['square'] = (rc(170, 110, 220, 220, H) + right_mark(170, 330, 1, -1) + tick(170, 330, 390, 330) + tick(390, 330, 390, 110) + tick(390, 110, 170, 110) + tick(170, 110, 170, 330) + dim(170, 390, 358, 's', R, off=-12) + vdim(420, 330, 110, 's', R), 'side times itself')
D['parallelogram'] = (poly([(110, 320), (380, 320), (460, 120), (190, 120)], H) + dash('M190 120V320', G) + right_mark(190, 320, 1, -1) + lb(204, 230, 'h', G, 'start') + dim(110, 380, 350, 'b', R, off=-12) , 'base times perpendicular height')
D['rhombus'] = (poly([(280, 90), (460, 220), (280, 350), (100, 220)], H) + ln(100, 220, 460, 220, R, 2.5) + ln(280, 90, 280, 350, G, 2.5) + right_mark(280, 220, 1, -1, 12) + lb(390, 210, 'd_1', R) + lb(296, 150, 'd_2', G, 'start'), 'half the product of the diagonals (they cross at 90°)')
D['trapezoid'] = (poly([(100, 320), (460, 320), (370, 140), (190, 140)], H) + dash('M190 140V320', G) + right_mark(190, 320, 1, -1) + lb(204, 236, 'h', G, 'start') + dim(190, 370, 112, 'a', O, off=-12) + dim(100, 460, 350, 'b', R, off=-12), 'average of the parallel sides times the height')

# ============================= TRIGONOMETRY =============================
def rt(hl=''):
    A, B, C = (110, 320), (440, 320), (440, 120)
    s = poly([A, B, C], WELL) + right_mark(440, 320, -1, -1, 16) + adim(*A, 56, -31.2, 0, 'A', O, 76)
    cols = {'a': R if 'a' in hl else M, 'b': G if 'b' in hl else M, 'c': O if 'c' in hl else M}
    s += ln(*B, *C, cols['a'], 4 if 'a' in hl else 1.5) + ln(*A, *B, cols['b'], 4 if 'b' in hl else 1.5) + ln(*A, *C, cols['c'], 4 if 'c' in hl else 1.5)
    s += lb(462, 226, 'a', cols['a'], 'start') + sm(462, 248, 'opposite', cols['a'], 'start')
    s += lb(275, 350, 'b', cols['b']) + sm(275, 370, 'adjacent', cols['b'])
    s += lb(250, 196, 'c', cols['c'], 'end') + sm(250, 216, 'hypotenuse', cols['c'], 'end')
    return s
D['trig-sin'] = (rt('ac'), 'SOH: opposite over hypotenuse')
D['trig-cos'] = (rt('bc'), 'CAH: adjacent over hypotenuse')
D['trig-tan'] = (rt('ab'), 'TOA: opposite over adjacent')
def unit_circle(hl='sc'):
    O_, r, th = (220, 225), 140, 50
    Pp = P(O_, -th, r)
    s = cl(60, 225, 400, 225) + cl(220, 65, 220, 385) + ci(*O_, r, 'none', K, 1.6)
    s += poly([O_, (Pp[0], 225), Pp], 'rgba(212,84,50,.12)', 'none')
    s += ln(*O_, *Pp, K, 2.5) + ln(Pp[0], 225, *Pp, R, 4) + ln(*O_, Pp[0], 225, G, 4) + dot(*Pp, K, 5)
    s += t(Pp[0]+6, 196, 'sin θ', R, 16, a='start') + lb((O_[0]+Pp[0])/2, 250, 'cos θ', G) + lb(165, 180, '1', K) + adim(*O_, 40, -th, 0, 'θ', O, 60)
    if 't' in hl:
        Tp = (O_[0]+r, 225 - r*math.tan(math.radians(th)))
        s += ln(O_[0]+r, 225, *Tp, O, 4) + ln(*O_, *Tp, M, 1) + lb(Tp[0]+12, 190, 'tan θ', O, 'start') + lb(O_[0]+(Tp[0]-O_[0])*0.55-12, 225+(Tp[1]-225)*0.55, 'sec θ', M, 'end')
    if 'k' in hl:
        Kp = (O_[0] + r/math.tan(math.radians(th)), 225-r)
        s += ln(220, 85, Kp[0], 85, O, 4) + lb((220+Kp[0])/2, 74, 'cot θ', O) + ln(*O_, *Kp, M, 1) + lb(Kp[0]+6, Kp[1]+30, 'csc θ', M, 'start')
    return s
D['trig-pyth-sin-cos'] = (unit_circle() + sm(400, 120, 'radius 1 → Pythagoras', M, 'start'), 'on the unit circle: sin² + cos² = 1²')
D['trig-pyth-tan-sec'] = (unit_circle('sct'), 'divide sin² + cos² = 1 by cos²')
D['trig-pyth-cot-csc'] = (unit_circle('sck'), 'divide sin² + cos² = 1 by sin²')
def angles_wheel():
    O_, r = (250, 220), 130
    s = ci(*O_, r, WELL) + cl(100, 220, 400, 220) + cl(250, 70, 250, 370)
    s += arc_ar(*O_, r+16, -90, 260, R, 2.5) + lb(250+r+22, 222+44, '1 rev', R, 'start')
    rows = [('360°', 'degrees'), ('2π rad', 'radians'), ('400 grad', 'gradians'), ('6400 mils', 'military')]
    s += ''.join(lb(430, 110 + i*58, a, K, 'start') + sm(430, 130 + i*58, b, M, 'start') for i, (a, b) in enumerate(rows))
    s += sm(250+r*0.7+8, 220-6, '90° = π/2', M, 'start').replace('start', 'middle') if False else ''
    s += lb(250, 212, 'one full turn', K)
    return s
D['trig-angles'] = (angles_wheel(), 'one full turn written in four units')
def waves(kind):
    X = lambda v: 80 + v*60; Y = lambda v: 220 - v*80
    s = axes(80, 220, 500, 90, 'x', 'y').replace(f'M70 220', 'M70 220') + ln(80, 330, 80, 100, K, 0)
    s = ar(70, 220, 505, 220, K, w=1.4) + ar(80, 340, 80, 90, K, w=1.4) + t(505, 244, 'x', K, 16, a='end')
    if kind == 'sin2':
        s += curve(lambda x: math.sin(x), 0, 7, X, Y, 140, G, 2) + curve(lambda x: math.sin(2*x), 0, 7, X, Y, 200, R, 3.5)
        s += lb(110, 370, 'sin 2x', R, 'start') + lb(230, 370, 'sin x', G, 'start')
    else:
        s += curve(lambda x: math.cos(x)**2, 0, 7, X, Y, 140, G, 2) + curve(lambda x: -math.sin(x)**2, 0, 7, X, Y, 140, O, 2) + curve(lambda x: math.cos(2*x), 0, 7, X, Y, 200, R, 3.5)
        s += lb(110, 370, 'cos 2x', R, 'start') + lb(230, 370, 'cos²x', G, 'start') + lb(330, 370, '−sin²x', O, 'start')
    s += sm(X(math.pi), 244, 'π') + sm(X(2*math.pi), 244, '2π')
    return s
D['trig-double-sin'] = (waves('sin2'), 'doubling the angle doubles the frequency')
D['trig-double-cos'] = (waves('cos2'), 'cos 2x = gap between cos²x and sin²x')
def sum_angle(kind):
    O_ = (120, 330); x, y = 32, 24
    s = ar(110, 330, 500, 330, K, w=1.4) + ar(120, 340, 120, 80, K, w=1.4)
    A1 = P(O_, -x, 260); A2 = P(O_, -(x+y), 260)
    s += ln(*O_, *A1, G, 2.5) + ln(*O_, *A2, R, 3) + adim(*O_, 70, -x, 0, 'x', G, 90) + adim(*O_, 110, -(x+y), -x, 'y', O, 130)
    s += dash(f'M{fmt(A2[0])} {fmt(A2[1])}V330', R) + dot(*A2, R, 5)
    if kind == 's': s += lb(A2[0]+12, (A2[1]+330)/2, 'sin(x + y)', R, 'start')
    else: s += dim(120, A2[0], 362, 'cos(x + y)', R, off=-12)
    return s
D['trig-sum-sin'] = (sum_angle('s'), 'height reached after turning x then y')
D['trig-sum-cos'] = (sum_angle('c'), 'horizontal reach after turning x then y')
def logscale(kind):
    s = ln(60, 230, 500, 230, K, 2)
    for k in range(0, 5):
        xx = 80 + k*100; s += ln(xx, 222, xx, 238, K, 1.5) + sm(xx, 258, ['1', '10', '100', '1000', '10⁴'][k])
    if kind == 'prod':
        s += ar(80, 200, 180, 200, G, w=3) + lb(130, 188, 'log x', G) + ar(180, 200, 380, 200, O, w=3) + lb(280, 188, 'log y', O) + ar(80, 300, 380, 300, R, w=3) + lb(230, 326, 'log(xy) = add the lengths', R)
    if kind == 'quot':
        s += ar(80, 200, 380, 200, G, w=3) + lb(230, 188, 'log x', G) + ar(380, 300, 180, 300, O, w=3) + lb(280, 326, 'subtract log y', O) + dash('M180 300V238', M) + lb(180, 150, 'log(x/y)', R)
    if kind == 'pow':
        s += ''.join(ar(80+k*100, 200, 180+k*100, 200, G, w=3) for k in range(3)) + lb(230, 180, 'n equal steps of log x', G) + lb(230, 320, 'log(xⁿ) = n · log x', R)
    if kind == 'base':
        s += ln(60, 330, 500, 330, K, 2) + ''.join(ln(80+k*(400/math.log(10, 2))/3.32*3.32/ (math.log2(10)/1) , 322, 80+k*(400/math.log(10, 2))/3.32*3.32/(math.log2(10)/1), 338, K, 1) for k in range(0))
        for k in range(0, 14):
            xx = 80 + k*400/math.log2(10000)
            if xx > 490: break
            s += ln(xx, 322, xx, 338, K, 1.5) + (sm(xx, 358, '2^{'+str(k)+'}') if k % 2 == 0 else '')
        s += lb(500, 210, 'base 10 ruler', K, 'end') + lb(500, 310, 'base 2 ruler', K, 'end') + sm(280, 140, 'same points, rescaled by 1/ln b', M)
    return s
D['trig-log-prod'] = (logscale('prod'), 'logs turn multiplying into adding lengths')
D['trig-log-quot'] = (logscale('quot'), 'logs turn dividing into subtracting lengths')
D['trig-log-pow'] = (logscale('pow'), 'a power becomes repeated equal steps')
D['trig-log-base'] = (logscale('base'), 'any base is a rescaled natural log')
def expo(kind):
    X = lambda t_: 90 + t_*40; Y = lambda v: 330 - v*120
    s = axes(90, 330, 510, 70, 't', 'x')
    if kind == 'decay':
        s += curve(lambda t_: 2*math.exp(-0.35*t_), 0, 10, X, Y, 100, R, 3.5) + curve(lambda t_: 0.4*math.exp(0.22*t_), 0, 7.2, X, Y, 100, G, 3)
        s += lb(X(1.5), Y(2*math.exp(-0.5))-12, 'k < 0 decay', R, 'start') + lb(X(7.2)+10, Y(0.4*math.exp(1.58))+20, 'k > 0 growth', G, 'start') + dot(90, Y(2), R) + lb(100, Y(2)-10, 'x_0', R, 'start')
    else:
        k = 0.3; hl = math.log(2)/k
        s += curve(lambda t_: 2*math.exp(-k*t_), 0, 10, X, Y, 100, R, 3.5)
        s += dash(f'M90 {Y(1)}H{X(hl)}V330', O) + dash(f'M90 {Y(0.5)}H{X(2*hl)}V330', M)
        s += sm(82, Y(2)+5, 'x_0', M, 'end') + sm(82, Y(1)+5, 'x_0/2', O, 'end') + lb(X(hl), 356, 't_{1/2}', O) + sm(X(2*hl), 356, '2 t_{1/2}', M)
    return s
D['trig-exp-decay'] = (expo('decay'), 'rate of change proportional to the amount present')
D['trig-half-life'] = (expo('half'), 'time for the amount to fall to one half')

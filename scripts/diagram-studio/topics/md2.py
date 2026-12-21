from lib import *
D = {}

# =============================== GEAR TRAINS ===============================
def rot(cx, cy, r, cw=True, c=R, lab=None, side='top'):
    a1, a2 = (-140, -40) if side == 'top' else (40, 140)
    if not cw: a1, a2 = a2, a1
    s = arc_ar(cx, cy, r, a1, a2, c, 2.4)
    if lab: s += lb(cx, cy - r - 10 if side == 'top' else cy + r + 24, lab, c)
    return s

def simple_pair(extra='', labels=True):
    s = gear(170, 220, 70, 16, H) + gear(170+70+110, 220, 110, 26, SAGE, rot=6.9)
    s += rot(170, 220, 92, True, R, 'N_1 driver') + rot(350, 220, 132, False, G, 'N_2 driven')
    if labels: s += lb(170, 320, 'T_1') + lb(350, 362, 'T_2')
    return s + extra

D['md-gt-simple'] = (simple_pair(), 'meshing gears turn opposite ways; speed ∝ 1/teeth')

def compound(hl=''):
    s = ''
    # gear 1 (small) -> 2 (big) | 3 (small, same shaft) -> 4 (big) | 5 -> 6
    s += gear(95, 250, 40, 10, H) + gear(95+40+62, 250, 62, 16, SAGE, rot=11)
    s += gear(197, 250, 30, 8, H, hub=False) + ci(197, 250, 8, W)
    s += gear(197+30+70, 250, 70, 18, SAGE, rot=10) + gear(297, 250, 34, 9, H, hub=False) + ci(297, 250, 8, W)
    s += gear(297+34+80, 250, 80, 20, SAGE, rot=9)
    s += lb(95, 322, 'T_1', R) + lb(197, 340, 'T_2 | T_3') + lb(297, 352, 'T_4 | T_5') + lb(411, 362, 'T_6', G)
    s += sm(197, 172, 'shared shaft', M) + sm(297, 160, 'shared shaft', M)
    s += ar(95, 160, 95, 205, R) + lb(95, 150, 'in N_1', R) + ar(411, 160, 411, 165, G) + lb(411, 150, 'out N_6', G)
    return s + hl

D['md-gt-compound'] = (compound(sm(280, 385, 'driving: 1, 3, 5      driven: 2, 4, 6', K)), 'two gears on one shaft turn together: N_2 = N_3')
D['md-gt-tv'] = (compound(sm(280, 385, 'TV = product of driving ÷ product of driven', K)), 'train value = N_{last}/N_{first} = 1/VR')

def reverted():
    """Kinematic side view: input and output coaxial, countershaft below."""
    s = cl(40, 150, 520, 150) + cl(60, 270, 500, 270)
    s += rc(60, 143, 210, 14, WELL) + rc(300, 143, 220, 14, WELL) + rc(80, 263, 410, 14, WELL)
    for x in (100, 230, 330, 460):
        s += rc(x-8, 120, 16, 60, WELL) if False else ''
    s += rc(150, 120, 22, 60, H) + lb(161, 110, 'T_1', R)          # gear 1 on input (small)
    s += rc(150, 195, 22, 150, SAGE) + lb(161, 365, 'T_2', G)     # gear 2 countershaft (big)
    s += rc(390, 100, 22, 100, SAGE) + lb(401, 92, 'T_4', G)      # gear 4 on output (big)
    s += rc(390, 230, 22, 80, H) + lb(401, 330, 'T_3', R)          # gear 3 countershaft (small)
    s += ar(30, 150, 58, 150, R) + lb(30, 135, 'in', R) + ar(522, 150, 548, 150, G) + lb(540, 135, 'out', G)
    s += lb(280, 205, 'same axis in and out', K)
    for x in (100, 480):
        s += rc(x-12, 290, 24, 16, WELL) if False else ''
    return s

D['md-gt-reverted'] = (reverted(), 'reverted train: output shaft lines up with input')

def rolling(kind='ext', hl=()):
    if kind == 'ext':
        c1, r1, c2, r2 = (190, 220), 70, (190+70+110, 220), 110
        s = ci(*c1, r1, H) + ci(*c2, r2, SAGE) + ci(*c1, 6, K, K) + ci(*c2, 6, K, K)
        s += dot(c1[0]+r1, 220, O, 6)
        if 'C' in hl: s += dim(c1[0], c2[0], 350, 'C = (D_1 + D_2)/2', G)
        s += ar(c1[0], 220, c1[0]-r1*0.7, 220-r1*0.7, O) + lb(c1[0]-60, 140, 'D_1/2', O, 'end')
        s += ar(c2[0], 220, c2[0]+r2*0.7, 220-r2*0.7, O) + lb(c2[0]+80, 120, 'D_2/2', O, 'start')
        if 'v' in hl:
            s += ar(c1[0]+r1, 220, c1[0]+r1, 150, R, w=3) + lb(c1[0]+r1+10, 160, 'v', R, 'start')
            s += rot(*c1, r1+16, True, R, None, 'bot') + lb(c1[0], c1[1]+r1+44, 'N_1', R)
            s += rot(*c2, r2+16, False, G, None, 'bot') + lb(c2[0], c2[1]+r2+44, 'N_2', G)
        s += sm(c1[0]+r1, 96, 'contact: no slip', M) + dash(f'M{c1[0]+r1} 104V214', M)
        return s
    # internal
    s = ci(280, 200, 135, SAGE) + ci(280, 200, 122, W) + ci(280+122-62, 200, 62, H)
    s += ci(280, 200, 5, K, K) + ci(280+60, 200, 5, K, K)
    s += cl(130, 200, 440, 200)
    s += ar(280, 200, 280-122*0.6, 200-122*0.8, O) + lb(200, 90, 'D_2/2', O, 'end')
    s += ar(340, 200, 340+62*0.6, 200+62*0.8, O) + lb(384, 282, 'D_1/2', O, 'start')
    s += dim(280, 340, 356, '', G) + lb(360, 362, 'C', G, 'start') + dash('M280 205V347M340 205V347', M)
    s += sm(470, 190, 'pinion inside ring:', M, 'end') if False else ''
    return s

D['md-gt-roll-cext'] = (rolling('ext', ('C',)), 'external contact: centres apart by the sum of radii')
D['md-gt-roll-cint'] = (rolling('int'), 'internal contact: centres apart by the difference of radii')
D['md-gt-roll-dn'] = (rolling('ext', ('v',)), 'same surface speed at contact: π D_1 N_1 = π D_2 N_2')

def internal_ring(cx, cy, r, teeth=48, fill=SAGE, ro=None):
    ro = ro or r + 22; depth = 9
    pts = []
    for i in range(teeth):
        a = 2*math.pi*i/teeth; dw = 2*math.pi/teeth
        for f, rad in [(0, r+depth*0.5), (0.18, r+depth*0.5), (0.32, r-depth*0.6), (0.58, r-depth*0.6), (0.72, r+depth*0.5)]:
            pts.append((cx + rad*math.cos(a+f*dw), cy + rad*math.sin(a+f*dw)))
    inner = 'M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts) + 'Z'
    outer = f'M{cx+ro} {cy}A{ro} {ro} 0 1 0 {cx-ro} {cy}A{ro} {ro} 0 1 0 {cx+ro} {cy}Z'
    return p(outer + inner, K, fill, 1.5, 'fill-rule="evenodd"')

def planetary(fixed='ring', show=('Tsun', 'Tring'), extra=''):
    cx, cy = 260, 220
    rs, rp = 44, 40; rr = rs + 2*rp
    s = internal_ring(cx, cy, rr, 50, SAGE if fixed != 'ring' else WELL)
    arm = ''
    for k in range(3):
        a = math.radians(-90 + k*120)
        px, py = cx + (rs+rp)*math.cos(a), cy + (rs+rp)*math.sin(a)
        arm += ln(cx, cy, px, py, O, 7)
        s += gear(px, py, rp, 11, W, hub=False, rot=k*7) + ci(px, py, 7, O, K)
    s += gear(cx, cy, rs, 12, H, hub=False, rot=5) + arm + ci(cx, cy, 10, O, K)
    lab = {'ring': (cx+rr+24, cy-40, 'ring'), 'sun': (cx, cy+6, ''), 'carrier': (cx, cy, '')}
    s += leader(430, 82, cx+rr*0.7, cy-rr*0.7, 'ring  T_{ring}', 'start', G) if 'Tring' in show else ''
    s += leader(430, 372, cx+rs*0.5, cy+rs*0.6, 'sun  T_{sun}', 'start', R) if 'Tsun' in show else ''
    s += leader(24, 82, cx-(rs+rp)*0.866, cy-(rs+rp)*0.5, 'planet', 'start', K) if 'Tplan' in show else ''
    s += leader(24, 372, cx-(rs+rp)*0.45, cy+(rs+rp)*0.26, 'carrier (arm)', 'start', O)
    fx, fy = {'ring': (cx-rr-20, cy), 'sun': (cx, cy), 'carrier': (cx-(rs+rp)*0.866, cy+(rs+rp)*0.5)}[fixed]
    s += rc(440, 190, 104, 50, W, R, 8) + lb(492, 212, 'fixed:', R) + lb(492, 232, fixed, R)
    return s + extra

D['md-gt-ep-vr1'] = (planetary('ring'), 'ring held: sun in, carrier out (big reduction)')
D['md-gt-ep-vr2'] = (planetary('sun'), 'sun held: ring in, carrier out (ratio 1 to 2)')
D['md-gt-ep-vr3'] = (planetary('carrier'), 'carrier held: plain train, ring turns backwards')
D['md-gt-ep-sun-ring'] = (planetary('carrier', ('Tsun', 'Tring')), 'speeds measured relative to the carrier')
D['md-gt-ep-sun-plan'] = (planetary('carrier', ('Tsun', 'Tplan')), 'sun–planet mesh, speeds relative to the carrier')

# ============================ PRESSURE VESSELS ============================
def thick_section(hl=(), cx=210, cy=200, ri=58, ro=112, po=False):
    s = ci(cx, cy, ro, H) + ci(cx, cy, ri, BLUE)
    s += cl(cx-ro-14, cy, cx+ro+14, cy) + cl(cx, cy-ro-14, cx, cy+ro+14)
    for k in range(8):
        a = math.radians(k*45+22.5)
        s += ar(cx+26*math.cos(a), cy+26*math.sin(a), cx+(ri-4)*math.cos(a), cy+(ri-6)*math.sin(a), R, w=1.8)
    s += lb(cx, cy+6, 'P_i', R)
    if po:
        for k in range(8):
            a = math.radians(k*45)
            s += ar(cx+(ro+40)*math.cos(a), cy+(ro+40)*math.sin(a), cx+(ro+4)*math.cos(a), cy+(ro+4)*math.sin(a), G, w=1.8)
        s += lb(cx+ro+44, cy-60, 'P_o', G, 'start')
    if 'r' in hl:
        s += ar(cx, cy, cx+ri*0.7, cy+ri*0.71, O) + lb(cx+20, cy+70, 'r_i', O)
        s += ar(cx, cy, cx-ro*0.8, cy+ro*0.6, O) + lb(cx-ro*0.8-6, cy+ro*0.6+20, 'r_o', O, 'end')
    if 't' in hl: s += vdim(cx+ro+24, cy-ro, cy-ri, 't', G)
    if 'Di' in hl: s += dim(cx-ri, cx+ri, cy+ro+26, 'D_i', G, off=24) + dash(f'M{cx-ri} {cy}V{cy+ro+17}M{cx+ri} {cy}V{cy+ro+17}', M)
    if 'Do' in hl: s += dim(cx-ro, cx+ro, cy+ro+26, 'D_o', G, off=24)
    return s

def lame_plot(mark, x0=380, y0=330):
    # hoop stress vs radius from r_i to r_o (internal pressure only)
    ri, ro = 1.0, 1.9
    st = lambda r: (ri**2*(1 + ro**2/r**2))/(ro**2 - ri**2)
    X = lambda r: x0 + (r-ri)/(ro-ri)*140; Y = lambda v: y0 - v*60
    s = ar(x0-6, y0, x0+160, y0, K, w=1.4) + ar(x0, y0+6, x0, y0-200, K, w=1.4)
    s += t(x0+160, y0+22, 'r', K, 16, a='end') + t(x0-8, y0-186, 'σ_t', K, 16, a='end')
    s += curve(st, ri, ro, X, Y, 40, R, 3)
    s += sm(X(ri), y0+20, 'r_i') + sm(X(ro), y0+20, 'r_o')
    if mark == 'i': s += dot(X(ri), Y(st(ri))) + lb(X(ri)+12, Y(st(ri))-6, 'S_{ti} max', R, 'start')
    if mark == 'o': s += dot(X(ro), Y(st(ro))) + lb(X(ro)-4, Y(st(ro))-16, 'S_{to}', R, 'end')
    if mark == 'a': s += ln(X(ri), Y(0.6), X(ro), Y(0.6), G, 3) + lb(X(ro), Y(0.6)+24, "S_a' uniform", G, 'end')
    return s

D['md-pv-lame-sti'] = (thick_section(('r',), 170, 215, 50, 110, True) + lame_plot('i'), 'hoop stress is largest at the inner wall')
D['md-pv-lame-sto'] = (thick_section(('r',), 170, 215, 50, 110, True) + lame_plot('o'), 'hoop stress at the outer wall (smallest)')
D['md-pv-lame-axial'] = (thick_section(('r',), 170, 215, 50, 110, True) + lame_plot('a'), 'closed ends: axial stress is even across the wall')
D['md-pv-lame-brittle'] = (thick_section(('t', 'Di')) + lb(420, 150, 'brittle', K, 'start') + sm(420, 172, 'max normal stress', M, 'start'), 'thick wall sized by max normal stress (P_o = 0)')
D['md-pv-lame-ductile'] = (thick_section(('t', 'Di')) + lb(420, 150, 'ductile', K, 'start') + sm(420, 172, 'max shear stress', M, 'start'), 'thick wall sized by max shear stress')
D['md-pv-birnie'] = (thick_section(('t', 'Di')) + lb(420, 150, 'open ends', K, 'start') + sm(420, 172, 'ductile, uses ν', M, 'start'), 'Birnie: open-ended ductile cylinder')
D['md-pv-barlow'] = (thick_section(('t', 'Do')) + lb(420, 150, 'uses D_o', R, 'start') + sm(420, 172, 'outside diameter', M, 'start'), 'Barlow: pipe wall from the OUTSIDE diameter')

def thin_hoop():
    # half-ring free body: pressure up on the inside, wall force S t L at both cuts
    cx, cy, r = 280, 250, 150
    s = p(f'M{cx-r} {cy}A{r} {r} 0 0 1 {cx+r} {cy}H{cx+r-14}A{r-14} {r-14} 0 0 0 {cx-r+14} {cy}Z', K, H)
    for k in range(1, 10):
        x = cx - r + 14 + k*(2*r-28)/10
        s += ar(x, cy-6, x, cy-60, R, w=1.8)
    s += lb(cx, cy-80, 'P_i', R) + ln(cx-r-20, cy, cx+r+20, cy, M, 1)
    s += ar(cx-r+7, cy+4, cx-r+7, cy+70, G, w=3) + ar(cx+r-7, cy+4, cx+r-7, cy+70, G, w=3)
    s += lb(cx-r+7, cy+92, 'S t', G) + lb(cx+r-7, cy+92, 'S t', G)
    s += dim(cx-r+14, cx+r-14, cy+30, 'D_i', K, off=-8) if False else dim(cx-r+14, cx+r-14, 370, 'D_i', K, off=-12)
    s += vdim(cx+r+26, cy-r, cy-r+14, 't', O)
    return s

def thin_long():
    # cylinder cut across: end cap pushed by pressure, resisted by wall ring
    s = rc(70, 140, 300, 150, BLUE, K, 0) + rc(70, 128, 300, 12, H) + rc(70, 290, 300, 12, H)
    s += p('M70 128Q30 215 70 302', K, w=1.5) + p('M70 128Q30 215 70 302', K, H)
    for y in (160, 184, 244, 268): s += ar(330, y, 100, y, R, w=1.6)
    s += lb(215, 225, 'P_i on end cap', R)
    s += ar(372, 134, 450, 134, G, w=3) + ar(372, 296, 450, 296, G, w=3) + lb(462, 140, 'S', G, 'start') + lb(462, 302, 'S', G, 'start')
    s += dash('M372 110V320', M) + sm(372, 100, 'cut', M)
    s += vdim(56, 140, 290, 'D_i', K, -1)
    return s

D['md-pv-thin-hoop'] = (thin_hoop(), 'hoop: pressure on a half-ring held by two wall strips')
D['md-pv-thin-long'] = (thin_long(), 'longitudinal: pressure on the end held by the wall ring')

def sphere(kind):
    cx, cy, r = 250, 205, 108
    s = ci(cx, cy, r, H) + ci(cx, cy, r-14, BLUE)
    if kind == 'stress':
        s = p(f'M{cx-r} {cy}A{r} {r} 0 0 1 {cx+r} {cy}H{cx+r-14}A{r-14} {r-14} 0 0 0 {cx-r+14} {cy}Z', K, H)
        s += p(f'M{cx-r+14} {cy}A{r-14} {r-14} 0 0 1 {cx+r-14} {cy}Z', 'none', BLUE)
        for k in range(1, 8):
            x = cx-r+14+k*(2*r-28)/8; s += ar(x, cy-4, x, cy-50, R, w=1.8)
        s += lb(cx, cy-70, 'P', R) + ln(cx-r-20, cy, cx+r+20, cy, M, 1)
        s += ar(cx-r+7, cy+4, cx-r+7, cy+64, G, w=3) + ar(cx+r-7, cy+4, cx+r-7, cy+64, G, w=3) + lb(cx+r+10, cy+50, 'S on whole rim πD_i t', G, 'start')
        s += dim(cx-r+14, cx+r-14, 340, 'D_i', K, off=-12)
        return s + sm(460, 110, 'same S every way', M, 'end')
    s += ci(cx, cy, r+20, 'none', R, 2).replace('/>', ' stroke-dasharray="7 5"/>')
    s += lb(cx, cy+6, 'P', R) + vdim(cx+r+40, cy-r, cy-r-20, 'δD/2', R) if kind == 'dd' else lb(cx, cy+6, 'V → V + δV', R)
    s += dim(cx-r+14, cx+r-14, 356, 'D_i', K, off=24)
    s += vdim(cx-r-18, cy-7, cy+7, 't', O, -1) if False else leader(80, 120, cx-r+6, cy-40, 'wall t', 'end', O)
    return s

D['md-pv-sph-stress'] = (sphere('stress'), 'sphere: half the hoop stress of a cylinder')
D['md-pv-sph-dd'] = (sphere('dd'), 'diameter grows a little under internal pressure')
D['md-pv-sph-dv'] = (sphere('dv'), 'volume grows with the strain in both directions')
D['md-pv-class'] = (ci(200, 205, 118, H) + ci(200, 205, 106, BLUE) + vdim(340, 87, 99, 't', R) + dim(94, 306, 346, 'D_i', G, off=24) + dash('M94 205V337M306 205V337', M)
                    + lb(450, 190, 'thin wall', G) + sm(450, 212, 't/D_i ≤ 0.1', G) + lb(450, 270, 'thick wall', R) + sm(450, 292, 't/D_i > 0.1 → Lamé', R), 'thin-wall formulas hold only when t is small vs D_i')

# ============================ RIVETED JOINTS ============================
def lap_section(hl=(), double=False):
    """Side section of a lap joint (or butt joint with two cover plates)."""
    s = ''
    if not double:
        s += rc(60, 190, 280, 30, H) + rc(220, 220, 280, 30, SAGE)
        s += rivet_side(280, 190, 250, 22)
        s += ar(58, 205, 20, 205, R, w=3) + lb(28, 192, 'F', R) + ar(502, 235, 540, 235, R, w=3) + lb(532, 222, 'F', R)
        if 'shear' in hl: s += ln(250, 220, 310, 220, R, 3.5) + lb(320, 290, '1 shear plane', R, 'start') + p('M300 226L318 276', M, w=1)
        if 't' in hl: s += vdim(350, 190, 220, 't', G)
    else:
        s += rc(40, 200, 230, 30, H) + rc(290, 200, 230, 30, H) + rc(150, 170, 260, 30, SAGE) + rc(150, 230, 260, 30, SAGE)
        s += rivet_side(210, 170, 260, 20) + rivet_side(350, 170, 260, 20)
        s += ar(38, 215, 10, 215, R, w=3) + ar(522, 215, 550, 215, R, w=3)
        s += ln(185, 200, 235, 200, R, 3.5) + ln(185, 230, 235, 230, R, 3.5) + lb(280, 320, 'n_s = 2 shear planes per rivet', R)
        s += sm(280, 155, 'cover plates', M)
    return s

def plan_strip(hl=(), w_rows=1):
    """Plan view of plate with a row of holes; pitch p and hole d."""
    s = rc(60, 110, 440, 210, H)
    ys = [145 + k*46 for k in range(4)] if w_rows else []
    for y in ys:
        for x in (180, 380): s += ci(x, y, 13, W)
    s += cl(280, 100, 280, 330) if False else ''
    return s

def pitch_view(hl=()):
    s = rc(80, 120, 400, 190, H)
    xs = [160, 280, 400]
    for x in xs: s += ci(x, 215, 22, W) + cl(x, 180, x, 250)
    s += dim(160, 280, 95, 'p', G, off=-12) + dash('M160 105V180M280 105V180', M)
    s += dim(258, 302, 345, 'd', O)
    if 'tear' in hl:
        s += ln(182, 215, 258, 215, R, 4) + ln(302, 215, 378, 215, R, 4) + lb(220, 205, 'p − d', R)
        s += sm(280, 290, 'plate tears between holes', R)
    if 'solid' in hl: s = rc(80, 120, 400, 190, H) + dim(160, 280, 95, 'p', G, off=-12) + dash('M160 105V310M280 105V310', M) + lb(220, 225, 'p t', K)
    s += ar(78, 215, 30, 215, R, w=3) + ar(482, 215, 530, 215, R, w=3) + lb(40, 200, 'F', R) + lb(520, 200, 'F', R)
    return s

def width_view():
    s = rc(160, 70, 240, 290, H)
    for y in (110, 170, 230, 290): s += ci(280, y, 16, W)
    s += ln(280, 126, 280, 154, R, 4) + ln(280, 186, 280, 214, R, 4) + ln(280, 246, 280, 274, R, 4)
    s += ln(280, 76, 280, 94, R, 4) + ln(280, 306, 280, 354, R, 4)
    s += vdim(420, 70, 360, 'w', G) + sm(130, 215, 'n holes', K, 'end') + leader(130, 240, 264, 230, 'in the row', 'end')
    s += ar(158, 215, 110, 215, R, w=3) if False else ''
    s += ar(280, 60, 280, 30, R, w=3) if False else ''
    return s

D['md-riv-tear-p'] = (pitch_view(('tear',)), 'net plate area left between holes, per pitch')
D['md-riv-tear-w'] = (width_view() + sm(280, 395, '', M), 'tearing along the row: w minus all holes')
D['md-riv-solid'] = (pitch_view(('solid',)), 'unholed plate strength over one pitch length')
D['md-riv-eff-geom'] = (pitch_view(('tear',)), 'ligament efficiency: metal left ÷ pitch')
D['md-riv-shear-1'] = (lap_section(('shear', 't')), 'lap joint: each rivet shears across one plane')
D['md-riv-shear-ns'] = (lap_section((), True), 'butt joint with cover plates: double shear')

def crush():
    s = rc(80, 180, 220, 40, H) + rc(260, 220, 220, 40, SAGE)
    s += rc(258, 180, 44, 80, W, 'none')
    s += rivet_side(280, 180, 260, 44)
    s += rc(258, 180, 22, 40, 'rgba(212,84,50,.35)', R, 0, 2) + rc(280, 220, 22, 40, 'rgba(212,84,50,.35)', R, 0, 2)
    s += vdim(330, 180, 220, 't', G) + dim(258, 302, 320, 'd', G)
    s += leader(110, 120, 266, 198, 'bearing area d × t', 'start', R)
    s += ar(78, 200, 30, 200, R, w=3) + ar(482, 240, 530, 240, R, w=3)
    return s
D['md-riv-crush'] = (crush(), 'rivet presses on the hole wall: projected area n d t')

def eff_bars():
    vals = [('F_t', 0.78, 'tearing'), ('F_s', 0.66, 'shearing'), ('F_c', 0.84, 'crushing'), ('F', 1.0, 'solid plate')]
    s = ln(70, 330, 500, 330, K, 2)
    for i, (l, v, sub) in enumerate(vals):
        x = 95 + i*104; h = v*230
        col = R if l == 'F_s' else (WELL if l == 'F' else SAGE)
        s += rc(x, 330-h, 66, h, col if col != R else 'rgba(212,84,50,.35)', K, 0) + lb(x+33, 330-h-10, l, R if l == 'F_s' else K) + sm(x+33, 352, sub)
    s += dash('M95 178H500', R) + lb(500, 170, 'weakest', R, 'end')
    return s
D['md-riv-eff'] = (eff_bars(), 'joint fails by the weakest mode; compare with solid plate')

def rivet_len(kind):
    s = rc(160, 180, 240, 30, H) + rc(160, 210, 240, 30, SAGE)
    s += rc(266, 150, 28, 120 if kind == 'snap' else 105, WELL, K, 0)
    s += p('M252 180A28 24 0 0 1 308 180Z', K, STEEL) if kind == 'snap' else poly([(250, 180), (310, 180), (294, 196), (266, 196)], STEEL)
    s = s.replace(rc(266, 150, 28, 120 if kind == 'snap' else 105, WELL, K, 0), rc(266, 180, 28, 90 if kind == 'snap' else 75, WELL, K, 0))
    tail = 270 if kind == 'snap' else 255
    s += vdim(430, 180, 240, 't grip', G)
    s += vdim(130, 180, tail, 'L', R, -1) + dash(f'M140 {tail}H266M140 180H250', M)
    s += sm(280, 300, ('1.2 d' if kind == 'snap' else '0.7 d') + ' sticks out to form the head', M)
    return s
D['md-riv-len-snap'] = (rivet_len('snap'), 'snap (button) head needs 1.2 d extra shank')
D['md-riv-len-csk'] = (rivet_len('csk'), 'countersunk head needs only 0.7 d extra')

def unwin(unit):
    s = rc(120, 190, 320, 40, H) + rc(120, 230, 320, 40, SAGE) + rivet_side(280, 190, 270, 30)
    s += vdim(470, 190, 230, 't', G) + dim(265, 295, 330, 'd', R)
    s += sm(280, 140, 'thicker plate → bigger rivet', M)
    return s
D['md-riv-unwin-in'] = (unwin('in'), 'Unwin: rivet size from plate thickness (inches)')
D['md-riv-unwin-mm'] = (unwin('mm'), 'Unwin: rivet size from plate thickness (mm)')

# ============================ SIMPLE MACHINES ============================
def lever(hl=()):
    s = lever_fulcrum(220, 262) + p('M60 250L500 274', K, w=7) + rc(70, 200, 70, 50, H, K, 3) + lb(105, 232, 'load')
    s += ar(470, 200, 470, 266, R, w=3) + lb(470, 190, 'F_o effort', R)
    s += ar(105, 252, 105, 330, G, w=3) + lb(105, 350, 'F_e on load', G)
    if 'dist' in hl:
        s += p('M470 290q14 50 0 100', O, w=0) if False else ''
        s = lever_fulcrum(220, 262) + p('M60 250L500 274', K, w=7) + p('M60 278L500 238', M, w=2, x='stroke-dasharray="6 5"')
        s += rc(70, 200, 70, 50, H, K, 3) + lb(105, 232, 'load')
        s += vdim(520, 238, 274, 'D_i', R) + vdim(46, 250, 278, 'D_L', G, -1)
        s += sm(300, 340, 'effort moves far, load moves a little', M)
    return s
D['md-sm-ama'] = (lever(), 'measured output force over input force (with friction)')
D['md-sm-ima'] = (lever(('dist',)), 'ideal: effort distance over load distance')

def incline(hl=()):
    x0, y0, L, th = 90, 330, 380, 30
    x1, y1 = x0 + L*math.cos(math.radians(th)), y0 - L*math.sin(math.radians(th))
    s = poly([(x0, y0), (x1, y0), (x1, y1)], H) + ground(60, 500, y0)
    bx, by = x0 + 0.55*(x1-x0), y0 + 0.55*(y1-y0)
    s += g(rc(-30, -46, 60, 44, WELL, K, 3) + lb(0, -18, 'W'), f'translate({fmt(bx)} {fmt(by)}) rotate({-th})')
    s += ar(bx+20, by-50, bx+20+90*math.cos(math.radians(th)), by-50-90*math.sin(math.radians(th)), R, w=3) + lb(bx+60, by-110, 'effort', R)
    s += adim(x0, y0, 70, -th, 0, 'θ', O, 90)
    if 'h' in hl: s += vdim(x1+24, y0, y1, 'h', G)
    if 'L' in hl:
        nx, ny = -math.sin(math.radians(th)), -math.cos(math.radians(th))
        s += ar(x0+nx*-28, y0+ny*-28, x1+nx*-28, y1+ny*-28, G, True, 1.5) if False else ''
        s += lb((x0+x1)/2+26, (y0+y1)/2+40, 'L_d', G) + ar(x0+14, y0+14, x1+14, y1+14, G, True, 1.5)
    return s
D['md-sm-incline-ang'] = (incline(('h',)), 'shallower ramp → bigger advantage: 1/sin θ')
D['md-sm-incline-len'] = (incline(('h', 'L')), 'push along L_d to lift through h')
D['md-sm-incline-sin'] = (incline(('h', 'L')), 'ramp angle from rise over slope length')

def diff_pulley():
    cx, cy = 280, 140
    s = rc(240, 66, 80, 14, WELL) + ln(280, 80, 280, 100, K, 3)
    s += pulley(cx, cy, 52, WELL, 6) + ci(cx, cy, 30, W) + ci(cx, cy, 30, 'none', K, 1.5)
    s += ar(cx, cy, cx+52, cy, O) + lb(cx+64, cy-6, 'R', O, 'start') + ar(cx, cy, cx-30, cy, G) + lb(cx-42, cy+22, 'r', G, 'end')
    pass
    s += ln(cx-52, cy, cx-52, 270, O, 3) + ln(cx-30, cy, cx-30, 262, G, 3) + pulley(cx-41, 278, 22, WELL, 4)
    s += rc(cx-71, 315, 60, 46, H, K, 3) + lb(cx-41, 344, 'W') + ln(cx-41, 300, cx-41, 315, K, 2)
    s += ln(cx+52, cy, cx+52, 300, R, 3) + ar(cx+52, 300, cx+52, 350, R, w=3) + lb(cx+66, 342, 'F effort', R, 'start')
    s += sm(470, 100, 'two upper sheaves', M, 'end') if False else leader(352, 96, cx+40, cy-36, 'R and r turn together', 'start')
    return s
D['md-sm-diff-pulley'] = (diff_pulley(), 'chain hoist: small difference R − r gives big IMA')

def jack():
    s = rc(200, 300, 160, 36, H) + rc(254, 140, 52, 160, WELL)
    s += ''.join(p(f'M254 {y}l52 -12', K, w=1.5) for y in range(162, 300, 20))
    s += rc(220, 110, 120, 30, H) + rc(240, 70, 80, 40, WELL, K, 3) + lb(280, 97, 'load W')
    s += p('M306 210H490', K, w=8) + ci(490, 210, 8, K, K)
    s += dim(280, 490, 250, 'L lever arm', G)
    s += p('M490 170A40 40 0 0 1 490 250', R, w=2.5, x='marker-end="url(#r)"') + lb(510, 214, 'F', R, 'start')
    s += vdim(236, 162, 182, 'p', O, -1)
    s += sm(280, 370, 'one handle turn: effort travels 2πL, load rises p', M)
    return s
D['md-sm-screw-jack'] = (jack(), 'IMA = circle of the handle ÷ screw pitch')

def sankey(kind='bal'):
    s = p('M60 160H300C360 160 380 150 420 150H500V210H420C390 210 370 214 340 220L300 230V260H60Z', K, 'rgba(43,122,87,.18)')
    s += p('M300 230L340 220C330 260 320 290 300 330H250C270 300 280 270 280 260L300 260Z', K, 'rgba(212,84,50,.30)')
    s += lb(120, 216, 'W_i  work in', K)
    s += lb(440, 188, 'W_o', G) + sm(440, 236, 'useful out', G)
    s += lb(240, 360, 'W_f  lost to friction (heat)', R)
    if kind == 'eff': s += rc(360, 70, 170, 50, W, G, 8) + lb(445, 102, 'e = W_o / W_i', G)
    return s
D['md-sm-work-bal'] = (sankey(), 'every joule in either does work or goes to friction')
D['md-sm-eff'] = (sankey('eff'), 'efficiency = useful share = AMA/IMA')

# ============================== WELDED JOINTS ==============================
def butt(double=False):
    s = ''
    if not double:
        s += poly([(60, 200), (262, 200), (262, 250), (280, 250), (280, 250), (60, 250)], H)
        s += poly([(500, 200), (298, 200), (298, 250), (280, 250), (500, 250)], SAGE)
        s += poly([(262, 196), (298, 196), (282, 250), (278, 250)], 'rgba(212,84,50,.55)', K, 1.2)
        s = (rc(60, 200, 200, 50, H) + rc(300, 200, 200, 50, SAGE) +
             poly([(240, 200), (320, 200), (300, 250), (260, 250)], 'rgba(212,84,50,.55)', K, 1.2) +
             p('M240 200Q280 186 320 200', K, 'rgba(212,84,50,.55)', 1.2))
        s += vdim(530, 200, 250, 't', G) + sm(280, 170, 'single-V groove, full penetration', M)
    else:
        s = (rc(60, 190, 200, 70, H) + rc(300, 190, 200, 70, SAGE) +
             poly([(240, 190), (320, 190), (284, 225), (276, 225)], 'rgba(212,84,50,.55)', K, 1.2) +
             poly([(240, 260), (320, 260), (284, 225), (276, 225)], 'rgba(212,84,50,.55)', K, 1.2))
        s += vdim(512, 190, 225, 't_1', G) + vdim(512, 225, 260, 't_2', G) + sm(280, 160, 'double-V groove (X)', M)
    s += ar(58, 225, 20, 225, R, w=3) + ar(502, 225, 545, 225, R, w=3) if False else ar(58, 225 if double else 225, 18, 225, R, w=3) + ar(502, 225, 545, 225, R, w=3)
    s += lb(30, 212, 'F', R) + lb(530, 212, 'F', R) if False else ''
    s += lb(280, 310, 'weld length L into the page', K) + sm(280, 334, 'area = throat × L', M)
    return s
D['md-wld-butt-1'] = (butt(), 'single-V butt weld: throat = plate thickness t')
D['md-wld-butt-2'] = (butt(True), 'double-V: both penetrations carry load')

def throat():
    x, y, b = 170, 280, 170
    s = rc(60, y, 440, 40, H) + rc(x-40, 90, 40, y-90, SAGE)
    s += poly([(x, y), (x+b, y), (x, y-b)], 'rgba(212,84,50,.45)', K, 1.5)
    s += dim(x, x+b, y+62, 'b', G, off=24) + dash(f'M{x} {y}V{y+53}M{x+b} {y}V{y+53}', M)
    s += vdim(x-60, y-b, y, 'b', G, -1)
    s += ar(x, y, x+b/2, y-b/2, R, False, 3) + lb(x+b/2+14, y-b/2-8, 't throat', R, 'start')
    s += adim(x+b, y, 40, 180, 225, '45°', O, 58)
    return s
D['md-wld-throat'] = (throat(), 'throat = shortest path through the weld: b cos 45°')

def lap_fillet(kind='trans'):
    """Plan view of a lap joint: top plate on a bottom plate, welds shown red."""
    s = rc(40, 140, 290, 150, SAGE) + rc(220, 160, 300, 110, H)
    if kind in ('trans', 'comb', 'q'):
        s += rc(214, 160, 10, 110, 'rgba(212,84,50,.6)', K, 0, 1)
        s += vdim(196, 160, 270, 'L_1' if kind == 'comb' else ('L_t' if kind == 'q' else 'L'), O, -1) if kind != 'trans' else vdim(196, 160, 270, 'L', O, -1)
    if kind in ('par', 'comb', 'q'):
        s += rc(220, 154, 140, 8, 'rgba(212,84,50,.6)', K, 0, 1) + rc(220, 268, 140, 8, 'rgba(212,84,50,.6)', K, 0, 1)
        s += dim(220, 360, 126, 'L_2' if kind == 'comb' else ('L_p' if kind == 'q' else 'L'), O, off=-12)
    s += ar(38, 215, 10, 215, R, w=3) + ar(522, 215, 552, 215, R, w=3)
    labels = {'trans': 'transverse fillet', 'par': 'two parallel fillets', 'comb': 'transverse + parallel', 'q': 'q per unit length of weld'}
    s += lb(280, 340, labels[kind], R)
    return s
D['md-wld-trans'] = (lap_fillet('trans'), 'weld across the load: area 0.707 b L')
D['md-wld-par'] = (lap_fillet('par'), 'welds along the load carry it in shear')
D['md-wld-comb'] = (lap_fillet('comb'), 'add the transverse and the parallel capacities')
D['md-wld-qload'] = (lap_fillet('q'), 'rated load per inch × total weld length')

def circ_weld(kind):
    s = wallv(110, 90, 340, -1) + rc(110, 170, 300, 90, WELL, K, 0) + cl(96, 215, 430, 215)
    s += poly([(110, 170), (132, 170), (110, 148)], 'rgba(212,84,50,.6)', K, 1.2) + poly([(110, 260), (132, 260), (110, 282)], 'rgba(212,84,50,.6)', K, 1.2)
    s += vdim(440, 170, 260, 'd', G)
    if kind == 'bend': s += ar(410, 130, 410, 168, R, w=3) + lb(410, 120, 'load', R) + p('M210 125Q280 95 350 125', O, w=3, x='marker-end="url(#o)"') + lb(280, 92, 'M', O)
    else: s += p('M470 180C500 195 500 235 470 250', R, w=3, x='marker-end="url(#r)"') + lb(510, 222, 'T', R, 'start')
    s += leader(170, 340, 118, 268, 'fillet all round', 'start', R)
    return s
D['md-wld-circ-bend'] = (circ_weld('bend'), 'ring of weld acts like a thin tube in bending')
D['md-wld-circ-tors'] = (circ_weld('tors'), 'ring of weld acts like a thin tube in torsion')

def twin_long(kind):
    s = rc(130, 110, 220, 230, SAGE) + rc(180, 130, 120, 190, H)
    s += rc(172, 130, 8, 190, 'rgba(212,84,50,.6)', K, 0, 1) + rc(300, 130, 8, 190, 'rgba(212,84,50,.6)', K, 0, 1)
    s += vdim(108, 130, 320, 'L', O, -1)
    s += dot(240, 225, K, 4) + arc_ar(240, 225, 60, 200, 320, R, 3) + lb(240, 150, 'T', R)
    s += sm(420, 200, 'two long welds', M, 'start') if False else leader(400, 200, 308, 225, 'two long welds', 'start', R)
    return s
D['md-wld-long-j'] = (twin_long('j'), 'two parallel weld lines: J about the centre')
D['md-wld-long-tors'] = (twin_long('t'), 'torque gives the highest shear at weld ends')

def unsym():
    s = rc(60, 120, 440, 200, SAGE)  # gusset
    s += rc(140, 170, 320, 22, H) + rc(140, 192, 22, 90, H)  # angle section (L)
    s += rc(240, 164, 220, 6, 'rgba(212,84,50,.65)', K, 0, 1) + rc(320, 282, 140, 6, 'rgba(212,84,50,.65)', K, 0, 1)
    s += dim(240, 460, 98, 'L_x', R, off=-12) + dash('M240 107V164M460 107V164', M) + dim(320, 460, 312, 'L_y', R)
    s += cl(100, 214, 500, 214) + sm(100, 207, 'c.g. line', M, 'start')
    s += vdim(490, 167, 214, 'x', G) + vdim(490, 214, 285, 'y', G)
    s += ar(140, 214, 70, 214, R, w=3) + lb(92, 236, 'F_a', R)
    return s
D['md-wld-unsym-len'] = (unsym(), 'longer weld nearer the centroid line balances moments')
D['md-wld-unsym-ss'] = (unsym(), 'shear = load ÷ total throat area of both welds')

def ks():
    s = rc(60, 240, 300, 40, H) + rc(160, 120, 40, 120, SAGE) + poly([(200, 240), (250, 240), (200, 190)], 'rgba(212,84,50,.45)', K)
    s += dot(250, 240, R, 7) + leader(300, 180, 250, 238, 'stress peak at the toe', 'start', R)
    rows = [('reinforced butt', '1.2'), ('transverse fillet toe', '1.5'), ('T-butt, sharp', '2.0'), ('parallel fillet end', '2.7')]
    for i, (a, v) in enumerate(rows):
        y = 312 + i*0
    s += ''.join(sm(400, 120 + i*28, a, M, 'end') + lb(420, 125 + i*28, v, R, 'start') for i, (a, v) in enumerate(rows)) if False else ''
    s += ''.join(rc(60 + i*112, 320, 100, 44, W, M, 6) + lb(110 + i*112, 340, 'K_s ' + v, R) + sm(110 + i*112, 357, a.split(',')[0][:15], M, z=11) for i, (a, v) in enumerate(rows))
    return s
D['md-wld-ks-fat'] = (ks(), 'fatigue: divide allowable stress by K_s for the weld type')

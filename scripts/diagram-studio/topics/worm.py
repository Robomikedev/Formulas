from lib import *
TOPIC = 'md-worm-gears'
D = {}

GX, GY, GR = 280, 262, 102     # worm-gear centre and pitch radius
WY, WR = GY - GR - 30, 30       # worm axis and pitch radius (C = GR + WR)

def mesh(hl=(), extra='', cap=''):
    """Worm (top, side view) driving a worm gear (bottom). hl: C, Dw, Dg, N, L, Pc, v."""
    s = gear(GX, GY, GR, 30, H if 'gear' not in hl else SAGE, rot=3)
    s += worm(140, 420, WY, WR, 24)
    if 'C' in hl:
        s += cl(GX, WY, GX, GY) + ln(GX-6, WY, GX+6, WY, G, 1.5) + vdim(470, WY, GY, 'C', G)
        s += dash(f'M{GX} {WY}H470', M) + dash(f'M{GX} {GY}H470', M)
    if 'Dw' in hl: s += vdim(110, WY-WR, WY+WR, 'D_w', O, -1)
    if 'Dg' in hl: s += ar(GX, GY, GX-GR*0.72, GY+GR*0.72, O) + lb(GX-GR-22, GY+GR*0.72+8, 'D_g/2', O, 'end')
    if 'Tg' in hl: s += leader(GX+GR+40, GY-40, GX+GR*0.8, GY-GR*0.6, 'T_g teeth', 'start', K)
    if 'Nw' in hl: s += arc_ar(470, WY, 16, 200, 470-360, R, 2.5) if False else p(f'M445 {WY-22}q18 22 0 44', R, w=2.5, x='marker-end="url(#r)"') + lb(476, WY+6, 'N_w', R, 'start')
    if 'Ng' in hl: s += arc_ar(GX, GY, GR+26, 20, 70, R) + lb(GX+GR+12, GY+78, 'N_g', R, 'start')
    if 'Pc' in hl:
        # two adjacent teeth at the top of the gear: circular pitch arc
        s += arc_ar(GX, GY, GR+20, 300, 312, O, 2, True) + lb(GX+GR*0.62+16, GY-GR*0.62-14, 'P_c', O, 'start')
    if 'v' in hl: s += ar(GX+GR+4, GY-10, GX+GR+4, GY+60, G) + lb(GX+GR+16, GY+30, 'v', G, 'start')
    return s + extra

def unroll(hl=(), cap=''):
    """Lead triangle: one turn of the worm thread unrolled."""
    x0, y0, base, hgt = 110, 330, 330, 150
    s = poly([(x0, y0), (x0+base, y0), (x0+base, y0-hgt)], H)
    s += dim(x0, x0+base, y0+22, 'π D_w', G, off=24)
    s += vdim(x0+base+26, y0, y0-hgt, 'L = n P_a', G)
    s += adim(x0, y0, 70, -24.4, 0, 'λ', O, 92)
    s += lb(x0+base/2-30, y0-hgt/2-18, 'thread helix', K)
    s += sm(x0+base/2-30, y0-hgt/2+2, 'unrolled', M)
    if 'n' in hl:
        s += ln(x0+base*0.33, y0, x0+base*0.33, y0-hgt*0.33, M, 1) + ln(x0+base*0.66, y0, x0+base*0.66, y0-hgt*0.66, M, 1)
    if 'Ln' in hl:
        # normal lead: perpendicular from the apex onto hypotenuse
        ang = math.atan2(hgt, base)
        fx = x0 + base*math.cos(ang)**2; fy = y0 - base*math.cos(ang)*math.sin(ang)
        s += ln(x0+base, y0-hgt, fx, fy, R, 2.5) + lb((x0+base+fx)/2-14, (y0-hgt+fy)/2-14, 'L_n', R, 'end')
    return s

def worm_side(hl=(), cap=''):
    """Worm side view with axial pitch and lead marked."""
    cy, r = 175, 42
    s = rc(90, cy-r, 380, 2*r, WELL, K, 8) + rc(40, cy-14, 50, 28, WELL) + rc(470, cy-14, 50, 28, WELL) + cl(28, cy, 532, cy)
    pa = 58
    for i in range(6):
        x = 112 + i*pa
        s += p(f'M{x} {cy+r}L{x+34} {cy-r}', K, w=2.5)
    if 'Pa' in hl: s += dim(146, 146+pa, cy-r-26, 'P_a', O, off=-12)
    if 'L' in hl: s += dim(146, 146+2*pa, cy+r+30, 'L = n P_a  (n = 2 starts)', G)
    if 'lam' in hl: s += adim(112, cy+r, 46, -51, -90, 'λ', O, 62) if False else ''
    if 'Pcn' in hl:
        # normal pitch measured perpendicular to the thread
        s += dim(146, 146+pa, cy-r-26, 'P_a', O, off=-12)
        ang = math.atan2(2*r, 34); px, py = 180, cy-6
        dx, dy = pa*math.sin(ang)*math.cos(ang), pa*math.sin(ang)*math.sin(ang)
        s += ar(px-10, py+10, px-10+pa*math.sin(ang)**2, py+10+pa*math.sin(ang)*math.cos(ang)*0, R, True) if False else ''
        # perpendicular distance between two thread lines (direction (34,-2r))
        ux, uy = 34, -2*r; Ln = math.hypot(ux, uy); nx, ny = -uy/Ln, ux/Ln
        d = pa*abs(nx)
        bx, by = 146+17, cy
        s += ar(bx, by, bx+nx*d, by+ny*d, R, True) + lb(bx+nx*d+24, by+ny*d+64, 'P_{cn}', R, 'start')
    return s

def forces(hl=(), cap=''):
    """Force components on a worm thread at the mesh point (3-axis sketch)."""
    ox, oy = 280, 250
    s = worm(110, 450, oy, 46, 30)
    s += ci(ox, oy-46, 7, R, K)
    comps = {
        'Wt': (ox, oy-46, ox+150, oy-46-0, R, 'W_t  tangential', 'start', 12, 6),
        'Wa': (ox, oy-46, ox-140, oy-46, G, 'W_a  axial', 'end', -8, -10),
        'Ws': (ox, oy-46, ox, oy+80, O, 'W_s  separating', 'start', 12, 4),
    }
    # draw tangential as going into the page: use an oblique arrow
    comps['Wt'] = (ox, oy-46, ox+95, oy-46-80, R, 'W_t  tangential', 'start', 8, 2)
    for k, (x1, y1, x2, y2, c, l, a, dx, dy) in comps.items():
        on = k in hl or 'all' in hl
        s += ar(x1, y1, x2, y2, c if on else M, w=3 if on else 1.6) + t(x2+dx, y2+dy, l, c if on else M, 16, a=a)
    if 'Wn' in hl:
        s += ar(ox, oy-46, ox-60, oy-46-110, K, w=3) + lb(ox-68, oy-150, 'W_n', K, 'end')
    s += sm(450, 330, 'gear side', M, 'end') if False else ''
    return s

def effcurve(mark=None, extra='', y50=True):
    X = lambda v: 90 + v*4.6; Y = lambda e: 330 - e*250
    def eff(l, f=0.1, th=14.5):
        L = math.radians(max(l, 0.5)); c = math.cos(math.radians(th))
        return max(0, (c - f*math.tan(L))/(c + f/math.tan(L)))
    s = axes(90, 330, 520, 60, 'λ', 'e') + grid(90, 330, 504, 80, 46, 50).replace('#CFCAC0', '#E2DED5')
    s += ''.join(sm(X(v), 352, f'{v}°') for v in (0, 15, 30, 45, 60, 75))
    s += ''.join(sm(78, Y(e)+5, f'{int(e*100)}%', a='end') for e in (0.5, 1.0))
    s += curve(eff, 0.5, 89, X, Y, 120, R, 3)
    if y50: s += dash(f'M90 {Y(0.5)}H500', M)
    if mark == 'max':
        lm = max(range(1,89), key=lambda v: eff(v))
        s += dot(X(lm), Y(eff(lm))) + dash(f'M{X(lm)} {Y(eff(lm))}V330', R) + lb(X(lm), Y(eff(lm))-16, 'tan λ = √(1+f²) − f', R)
    if mark == 'lock':
        lk=next(v for v in [x/10 for x in range(5,600)] if eff(v)>=0.5)
        s += rc(X(0), 80, X(lk)-X(0), 250, 'rgba(212,84,50,.10)', 'none') + lb(X(lk)+12, 300, 'self-locking zone: λ < ' + str(round(lk)) + '°', R, 'start')
    return s + extra

def powerflow(hl=(), cap=''):
    s = rc(60, 170, 120, 80, W, K, 10) + lb(120, 205, 'motor') + sm(120, 228, 'P = P_w')
    s += ar(182, 210, 236, 210, R, w=3)
    s += worm(240, 400, 210, 26, 22)
    s += ar(445, 210, 495, 210, G, w=3) + lb(505, 205, 'P_g', G, 'start') + sm(505, 226, 'to gear', G, 'start')
    s += p('M320 238q-14 30 0 52q14 22 0 46', R, w=2) + p('M300 238q-14 30 0 52q14 22 0 46', R, w=2) + p('M340 238q-14 30 0 52q14 22 0 46', R, w=2)
    s += lb(360, 330, 'P_f = heat', R, 'start')
    return s

D['md-wg-center-dia'] = (mesh(('C', 'Dw', 'Dg')), 'centre distance = half the sum of pitch diameters')
D['md-wg-center-agma'] = (mesh(('C', 'Dw', 'Pc')), 'AGMA: worm diameter tied to centre distance C')
D['md-wg-center-vr'] = (mesh(('C', 'Nw', 'Ng')) + sm(120, 380, 'VR = N_w/N_g', G, 'start'), 'centre distance from worm lead L, λ and VR')
D['md-wg-lead-ang'] = (unroll(), 'one thread turn unrolled: rise L over run π D_w')
D['md-wg-lead-compact'] = (mesh(('Nw', 'Ng')) + rc(330, 352, 190, 32, W, M, 6) + sm(425, 373, 'λ from speed ratio only'), 'compact design: lead angle from N_g/N_w')
D['md-wg-lead'] = (unroll(('n', 'Ln')), 'lead = starts × axial pitch; L_n normal to thread')
D['md-wg-pc'] = (mesh(('Pc', 'Dg', 'Tg')), 'gear circular pitch = worm axial pitch P_a')
D['md-wg-pcn'] = (worm_side(('Pcn',)), 'normal pitch measured square to the thread')
D['md-wg-vr'] = (mesh(('Nw', 'Ng', 'Tg')) + sm(120, 380, 'T_w = worm starts', M, 'start'), 'one worm turn advances the gear by T_w teeth')
D['md-wg-vel-g'] = (mesh(('Ng', 'v', 'Dg')), 'gear pitch-line speed')
D['md-wg-vel-w'] = (worm_side(('L',)) + ar(150, 300, 330, 300, R, w=3) + lb(345, 306, 'v = L N_w', R, 'start') + p('M500 140q18 35 0 70', R, w=2.5, x='marker-end="url(#r)"') + lb(522, 182, 'N_w', R, 'start'), 'threads advance one lead L per worm turn')
D['md-wg-theta-n'] = (forces(('Wn', 'Ws')) + adim(280, 204, 56, -118.6, -90, 'θ_n', O, 76), 'pressure angle shrinks by cos λ in the normal plane')
D['md-wg-wt-torque'] = (forces(('Wt',)) + vdim(90, 204, 250, 'D_w/2', G, -1), 'worm torque over pitch radius')
D['md-wg-wt-wn'] = (forces(('Wt', 'Wn')), 'tangential share of the normal tooth load')
D['md-wg-wa-wn'] = (forces(('Wa', 'Wn')), 'axial share of the normal tooth load')
D['md-wg-ws-wn'] = (forces(('Ws', 'Wn')) + adim(280, 204, 56, -118.6, -90, 'θ_n', O, 76), 'separating (radial) share: W_n sin θ_n')
D['md-wg-ws-wt'] = (forces(('Ws', 'Wt')), 'separating force found from W_t')
D['md-wg-ft-wt'] = (forces(('Wt', 'Wa')) + sm(110, 375, 'F_t on gear = W_a on worm', M, 'start'), 'gear tangential force vs worm tangential force')
D['md-wg-wn-res'] = (forces(('all',)), 'resultant of the three perpendicular components')
D['md-wg-eff'] = (effcurve(), 'mesh efficiency vs lead angle λ')
D['md-wg-eff-sq'] = (effcurve('lock'), 'square thread (θ_n = 0): same curve, cos θ_n = 1')
D['md-wg-eff-max'] = (effcurve('max'), 'efficiency peaks near λ ≈ 42°–45°')
D['md-wg-hp-agma'] = (mesh(('C',)) + rc(60, 345, 200, 34, W, M, 6) + sm(160, 367, 'worm ≤ 2000 rpm'), 'AGMA input rating from centre distance and VR')
D['md-wg-pf'] = (powerflow(), 'friction loss turns into heat in the mesh')
D['md-wg-pg'] = (powerflow(), 'output to the gear = input × efficiency')

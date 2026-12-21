from lib import *
D = {}
EQ = {
    'md-chn-hp-link': 'HP/strand = 0.004 T_1^{1.08} N_1^{0.9} p^{(3 − 0.07p)}',
    'md-chn-c-exact': 'C = (p/4)[L − (T_1+T_2)/2 + √((L − (T_1+T_2)/2)^2 − 8((T_2−T_1)/2π)^2)]',
}
# ============================== ROLLER CHAINS ==============================
def chain_drive(hl=(), r1=46, r2=82, c1=(150, 215), c2=(400, 215)):
    s = ''
    (x1, y1), (x2, y2) = c1, c2
    beta = math.asin((r2-r1)/(x2-x1))
    t1 = (x1 - r1*math.sin(beta), y1 - r1*math.cos(beta)); t2 = (x2 - r2*math.sin(beta), y2 - r2*math.cos(beta))
    b1 = (x1 - r1*math.sin(beta), y1 + r1*math.cos(beta)); b2 = (x2 - r2*math.sin(beta), y2 + r2*math.cos(beta))
    s += sprocket(x1, y1, r1, 14, H if 'T1' in hl else WELL) + sprocket(x2, y2, r2, 24, SAGE if 'T2' in hl else WELL)
    # chain as a thick band with roller dots along the straight spans
    for a, b in ((t1, t2), (b1, b2)):
        s += ln(*a, *b, K, 11) + ln(*a, *b, WELL, 7)
        L = math.dist(a, b); n_ = int(L//22)
        s += ''.join(ci(a[0]+(b[0]-a[0])*k/n_, a[1]+(b[1]-a[1])*k/n_, 4, STEEL, K, 1) for k in range(n_+1))
    s += p(f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 1 0 {fmt(b1[0])} {fmt(b1[1])}', K, w=11) + p(f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 1 0 {fmt(b1[0])} {fmt(b1[1])}', WELL, w=7)
    s += p(f'M{fmt(t2[0])} {fmt(t2[1])}A{r2} {r2} 0 1 1 {fmt(b2[0])} {fmt(b2[1])}', K, w=11) + p(f'M{fmt(t2[0])} {fmt(t2[1])}A{r2} {r2} 0 1 1 {fmt(b2[0])} {fmt(b2[1])}', WELL, w=7)
    s += sprocket(x1, y1, r1-10, 14, H if 'T1' in hl else WELL).replace('stroke-width="1.5"', 'stroke-width="0"') if False else ''
    s += ci(x1, y1, r1*0.32, WELL) + ci(x1, y1, 6, W) + ci(x2, y2, r2*0.32, WELL) + ci(x2, y2, 8, W)
    if 'C' in hl: s += dim(x1, x2, 340, 'C', G) + dash(f'M{x1} {y1}V331M{x2} {y2}V331', M)
    if 'T1' in hl: s += lb(x1, y1+r1+50, 'T_1, N_1', R)
    if 'T2' in hl: s += lb(x2, y2+r2+38, 'T_2, N_2', G)
    if 'v' in hl: s += ar(200, t1[1]-26, 320, t1[1]-26-0.25*(-120)*0, R, w=3) + lb(260, t1[1]-38, 'v', R)
    return s
def links_close(hl=()):
    """Close-up side view of roller chain: pitch p, roller, link plates."""
    y = 215; p_ = 78; x0 = 70
    s = ''
    for k in range(5):
        x = x0 + k*p_
        fill = WELL if k % 2 == 0 else SAGE
        s += rc(x-14, y-30, p_+28, 60, fill, K, 30)
    for k in range(6):
        x = x0 + k*p_
        s += ci(x, y, 20, STEEL) + ci(x, y, 9, W)
    if 'p' in hl: s += dim(x0+p_, x0+2*p_, y-58, 'p', R, off=-12) + dash(f'M{x0+p_} {y-49}V{y-20}M{x0+2*p_} {y-49}V{y-20}', M)
    if 'roll' in hl: s += leader(430, 330, x0+3*p_+12, y+16, 'roller (impact)', 'end', R)
    if 'plate' in hl: s += leader(130, 330, x0+p_*1.5, y+26, 'link plate (fatigue)', 'start', O)
    return s
def ansi():
    s = links_close(('p',)) + rc(150, 300, 260, 60, W, M, 8) + lb(280, 326, 'RC 80 → p = 8/8 = 1 in', K) + sm(280, 348, 'first digit(s) = pitch in eighths', M)
    return s
D['md-chn-ansi'] = (ansi(), None)
D['md-chn-dia'] = (sprocket(280, 215, 120, 18) + ci(280, 215, 120, 'none', M, 1).replace('/>', ' stroke-dasharray="6 4"/>') + ci(280, 215, 34, WELL) + ci(280, 215, 12, W)
                   + ln(280, 215, 280+120*math.cos(math.radians(-80)), 215+120*math.sin(math.radians(-80)), G, 2.5) + ln(280, 215, 280+120*math.cos(math.radians(-60)), 215+120*math.sin(math.radians(-60)), G, 2.5)
                   + ln(280+120*math.cos(math.radians(-80)), 215+120*math.sin(math.radians(-80)), 280+120*math.cos(math.radians(-60)), 215+120*math.sin(math.radians(-60)), R, 3)
                   + lb(330, 80, 'p (chord)', R, 'start') + dim(160, 400, 372, 'D (pitch circle)', G, off=-10) + adim(280, 215, 46, -80, -60, '', O), None)
D['md-chn-theta'] = (sprocket(280, 215, 120, 18) + ci(280, 215, 34, WELL) + ci(280, 215, 12, W) + ln(280, 215, 280+130*math.cos(math.radians(-90)), 215+130*math.sin(math.radians(-90)), O, 2) + ln(280, 215, 280+130*math.cos(math.radians(-70)), 215+130*math.sin(math.radians(-70)), O, 2) + adim(280, 215, 70, -90, -70, 'θ', O, 92) + sm(470, 352, 'T teeth round the circle', M, 'end'), None)
D['md-chn-tmin'] = (sprocket(280, 215, 80, 12) + ci(280, 215, 42, WELL) + ci(280, 215, 26, W) + dim(254, 306, 330, 'bore d', G) + sm(440, 120, 'hub must fit the bore', M), None)
D['md-chn-vr'] = (chain_drive(('T1', 'T2')), None)
D['md-chn-vel'] = (chain_drive(('T1', 'v')), None)
D['md-chn-c-est'] = (chain_drive(('C', 'T1', 'T2')), None)
D['md-chn-c-exact'] = (chain_drive(('C',)) + sm(280, 82, 'chain length L in pitches is fixed', M), None)
D['md-chn-len'] = (chain_drive(('C', 'T1', 'T2')) + sm(280, 82, 'count links all the way round', M), None)
D['md-chn-pitch-est'] = (links_close(('p',)) + sm(280, 330, 'faster sprocket N_1 → smaller pitch', M), None)
D['md-chn-fu'] = (links_close(('p',)) + ar(40, 215, 8, 215, R, w=3) + ar(450, 215, 540, 215, R, w=3) + lb(510, 200, 'F_u', R) + sm(280, 330, 'bigger pitch → thicker plates → stronger', M), None)
D['md-chn-hp-link'] = (links_close(('p', 'plate')), None)
D['md-chn-hp-roll'] = (links_close(('p', 'roll')), None)
def strands(n_=3, kind='roller'):
    s = ''
    for k in range(n_):
        y = 140 + k*60
        s += rc(110, y-16, 340, 32, WELL if k % 2 == 0 else SAGE, K, 16) + ''.join(ci(130+i*44, y, 9, STEEL) for i in range(8))
    s += vdim(480, 124, 140+(n_-1)*60+16, 'n_s' if kind == 'roller' else 'b', R)
    return s
D['md-chn-strands'] = (strands(3) + sm(280, 350, 'each strand carries an equal share', M), None)
D['md-chn-hprating'] = (strands(2) + sm(280, 330, 'rating × service factors K_1 K_2', M), None)
def silent():
    s = ''
    for i in range(8):
        x = 90 + i*48
        s += poly([(x, 200), (x+44, 200), (x+36, 240), (x+22, 222), (x+8, 240)], WELL if i % 2 == 0 else SAGE)
    s += vdim(476, 150, 250, 'b width', R) + rc(90, 150, 384, 50, 'rgba(43,122,87,.12)', M, 0, 1).replace('/>', ' stroke-dasharray="4 4"/>')
    s += sm(280, 300, 'inverted-tooth links, stacked across the width', M)
    return s
D['md-chn-silent-w'] = (silent(), None)
D['md-chn-silent-hp'] = (silent(), None)
def crane():
    s = ''
    for k in range(4):
        y = 90 + k*66
        if k % 2 == 0: s += rc(240, y, 80, 100, 'none', K, 40).replace('stroke-width="1.5"', 'stroke-width="12"') + rc(240, y, 80, 100, 'none', STEEL, 40).replace('stroke-width="1.5"', 'stroke-width="7"')
        else: s += rc(274, y, 12, 100, STEEL, K, 6)
    s += dim(234, 246, 380, 'd', R) + ar(280, 70, 280, 40, R, w=0) if False else dim(228, 252, 372, 'd', R, off=-12) + sm(420, 200, 'link-stock diameter d', M, 'start').replace('start', 'middle')
    return s
D['md-chn-crane'] = (crane(), None)

# ================================ BELTS ================================
def flat_drive(hl=(), r1=50, r2=88, c1=(140, 210), c2=(400, 210), crossed=False):
    (x1, y1), (x2, y2) = c1, c2
    s = pulley(x1, y1, r1, H if 'D1' in hl else WELL, 6) + pulley(x2, y2, r2, SAGE if 'D2' in hl else WELL, 6)
    if not crossed:
        s += belt_open(c1, r1, c2, r2, O, 6)
        beta = math.asin((r2-r1)/(x2-x1))
        t1 = (x1 - r1*math.sin(beta), y1 - r1*math.cos(beta)); t2 = (x2 - r2*math.sin(beta), y2 - r2*math.cos(beta))
        b1 = (x1 - r1*math.sin(beta), y1 + r1*math.cos(beta)); b2 = (x2 - r2*math.sin(beta), y2 + r2*math.cos(beta))
    else:
        D_ = x2 - x1; beta = math.asin((r1+r2)/D_)
        t1 = (x1 + r1*math.sin(beta), y1 - r1*math.cos(beta)); b2 = (x2 - r2*math.sin(beta), y2 + r2*math.cos(beta))
        b1 = (x1 + r1*math.sin(beta), y1 + r1*math.cos(beta)); t2 = (x2 - r2*math.sin(beta), y2 - r2*math.cos(beta))
        s += ln(*t1, *b2, O, 6) + ln(*b1, *t2, O, 6)
        s += p(f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 1 0 {fmt(b1[0])} {fmt(b1[1])}', O, w=6) + p(f'M{fmt(t2[0])} {fmt(t2[1])}A{r2} {r2} 0 1 1 {fmt(b2[0])} {fmt(b2[1])}', O, w=6)
    if 'D1' in hl: s += ln(x1-r1, y1, x1+r1, y1, R, 2) + lb(x1, y1+r1+30, 'D_1', R)
    if 'D2' in hl: s += lb(x2, y2+r2+26, 'D_2', G)
    if 'C' in hl: s += dim(x1, x2, 356, 'C', G) + dash(f'M{x1} {y1+8}V347M{x2} {y2+8}V347', M)
    if 'F' in hl and not crossed:
        s += ar((t1[0]+t2[0])/2+30, (t1[1]+t2[1])/2, (t1[0]+t2[0])/2-30, (t1[1]+t2[1])/2-(t2[1]-t1[1])*0.12, R, w=3) + lb((t1[0]+t2[0])/2, (t1[1]+t2[1])/2-22, 'F_1 tight', R)
        s += ar((b1[0]+b2[0])/2-30, (b1[1]+b2[1])/2, (b1[0]+b2[0])/2+30, (b1[1]+b2[1])/2+(b2[1]-b1[1])*0.12, G, w=3) + lb((b1[0]+b2[0])/2, (b1[1]+b2[1])/2+30, 'F_2 slack', G)
        s += arc_ar(x1, y1, r1+18, 130, 230, R, 2.5) + lb(x1-r1-26, y1-30, 'driver', R, 'end').replace('end', 'middle') if False else arc_ar(x1, y1, r1+20, 200, 300, R, 2.5)
    if 'th' in hl:
        a_start = math.degrees(math.atan2(t1[1]-y1, t1[0]-x1)); a_end = math.degrees(math.atan2(b1[1]-y1, b1[0]-x1))
        s += p(f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 1 0 {fmt(b1[0])} {fmt(b1[1])}', R, w=8, x='stroke-opacity="0.6"') + lb(x1-r1-22, y1+6, 'θ', R, 'end')
    if 'v' in hl: s += ar((t1[0]+t2[0])/2-40, (t1[1]+t2[1])/2-24, (t1[0]+t2[0])/2+40, (t1[1]+t2[1])/2-24-(t2[1]-t1[1])*0.3, R, w=3) + lb((t1[0]+t2[0])/2, (t1[1]+t2[1])/2-38, 'v', R) + arc_ar(x1, y1, r1+18, 200, 300, R, 2.5) + lb(x1-r1-20, y1+r1+10, 'N', R, 'end')
    return s
def belt_section(kind='flat', hl=()):
    if kind == 'flat':
        s = p('M100 270A400 400 0 0 1 460 270', K, w=1.5) + rc(160, 170, 240, 44, H, K, 4) + dim(160, 400, 150, 'b', G, off=-12) + vdim(424, 170, 214, 't', G)
        s += sm(280, 300, 'flat belt cross-section on the pulley face', M)
        if 'Fc' in hl: s += ar(340, 170, 340, 110, R, w=3) + lb(352, 120, 'F_c outward', R, 'start')
        if 'S' in hl: s += ar(140, 192, 90, 192, R, w=3) + ar(450, 192, 510, 192, R, w=3) + lb(500, 180, 'F_1', R)
        return s
    # V-belt in sheave groove
    s = poly([(150, 140), (410, 140), (360, 330), (200, 330)], WELL) + poly([(190, 150), (370, 150), (332, 280), (228, 280)], H)
    s += p('M150 140L200 330H360L410 140', K, w=0) + rc(230, 296, 100, 34, WELL)
    s += dim(190, 370, 122, 'b', G, off=-12) + vdim(420, 150, 280, 't', G)
    s += adim(280, 418, 140, -98, -82, 'β', O, 160) if False else ''
    s += dash('M228 280L280 420M332 280L280 420', M) if False else ''
    s += sm(280, 360, 'wedges into the groove: more grip', M)
    return s
def vbelts(n_=4):
    s = rc(90, 150, 380, 140, WELL, K, 8)
    for k in range(n_):
        x = 120 + k*86
        s += poly([(x, 150), (x+66, 150), (x+50, 240), (x+16, 240)], H)
    s += lb(280, 320, 'N belts in N grooves', K)
    return s
D['md-blt-open-len'] = (flat_drive(('D1', 'D2', 'C')), None)
D['md-blt-cross-len'] = (flat_drive(('D1', 'D2', 'C'), crossed=True), None)
D['md-blt-open-ang'] = (flat_drive(('th', 'C', 'D1', 'D2')), None)
D['md-blt-cross-ang'] = (flat_drive(('C',), crossed=True) + lb(280, 100, 'wraps more than 180° on both', R), None)
for k_ in ['md-blt-fnet', 'md-blt-ratio', 'md-blt-x', 'md-blt-diff', 'md-blt-fi-barth', 'md-blt-fi-emp', 'md-blt-power']:
    D[k_] = (flat_drive(('F', 'th') if k_ in ('md-blt-ratio', 'md-blt-x') else ('F',)), None)
D['md-blt-vel'] = (flat_drive(('v', 'D1')), None)
D['md-blt-slip'] = (flat_drive(('D1', 'D2')) + sm(280, 92, 'belt creeps: driven pulley turns slightly slower', M), None)
D['md-blt-rubber'] = (flat_drive(('F',)) + sm(280, 92, 'capacity from width b and number of plies N_p', M), None)
D['md-blt-fc-gen'] = (belt_section('flat', ('Fc',)), None)
D['md-blt-fc-en'] = (belt_section('flat', ('Fc',)), None)
D['md-blt-stress'] = (belt_section('flat', ('S',)), None)
D['md-blt-bt'] = (belt_section('flat'), None)
for k_ in ['md-blt-v-ratio', 'md-blt-v-diff', 'md-blt-v-hp', 'md-blt-v-adj', 'md-blt-v-dhp', 'md-blt-v-lp']:
    D[k_] = (belt_section('v'), None)
D['md-blt-v-num'] = (vbelts(), None)
D['md-blt-v-ratio'] = (belt_section('v') + lb(470, 240, 'groove β', O, 'start').replace('x="470"', 'x="432"'), None)
D['md-blt-v-diff'] = (flat_drive(('F', 'th')) + sm(280, 92, 'V-belt: x = e^{fθ/sin β};  F_c = centrifugal tension', M), None)
D['md-blt-v-lp'] = (flat_drive(('D1', 'D2', 'C')) + sm(280, 92, 'L_p = length along the pitch line = nominal L_n + x', M), None)

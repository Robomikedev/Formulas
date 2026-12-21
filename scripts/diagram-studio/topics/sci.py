from lib import *
D = {}
EQ = {
    'sci-banking': 'v²/(gR) = (tan θ + f)/(1 − f tan θ)',
    'sci-bernoulli': 'P_1/γ + v_1^2/2g + z_1 = P_2/γ + v_2^2/2g + z_2 + H_L',
    'sci-darcy': 'h_L = f L v^2/(2gD)',
    'sci-morse': 'h_L = 2 f L v^2/(gD)',
    'sci-proj-traj': 'y = x tan θ − g x^2/(2 v_o^2 cos^2θ)',
}
# ============================== STATICS ==============================
def force_comp(hl):
    O_ = (150, 310); L = 260; th = 36
    Fp = (O_[0]+L*math.cos(math.radians(th)), O_[1]-L*math.sin(math.radians(th)))
    s = ar(120, 310, 480, 310, K, w=1.4) + ar(150, 340, 150, 80, K, w=1.4) + t(478, 332, 'x', K, 16, a='end') + t(140, 92, 'y', K, 16, a='end')
    s += ar(*O_, *Fp, R, w=4) + lb(Fp[0]+10, Fp[1]-6, 'F', R, 'start') + adim(*O_, 60, -th, 0, 'θ', O, 80)
    cx = G if 'x' in hl else M; cy = G if 'y' in hl else M
    s += ar(*O_, Fp[0], O_[1], cx, w=3 if 'x' in hl else 1.5) + dash(f'M{fmt(Fp[0])} {fmt(Fp[1])}V310', M)
    s += ar(*O_, O_[0], Fp[1], cy, w=3 if 'y' in hl else 1.5) + dash(f'M150 {fmt(Fp[1])}H{fmt(Fp[0])}', M)
    s += lb((O_[0]+Fp[0])/2, 340, 'F_x = F cos θ', cx) + lb(140, (O_[1]+Fp[1])/2, 'F_y', cy, 'end')
    return s
D['sci-force-x'] = (force_comp('x'), 'horizontal shadow of the force')
D['sci-force-y'] = (force_comp('y'), 'vertical shadow of the force')
def resultant():
    O_ = (120, 300)
    F1 = (230, 300-120); F2 = (380, 300-40); Rr = (F1[0]+F2[0]-O_[0], F1[1]+F2[1]-O_[1])
    s = ar(*O_, *F1, G, w=3) + ar(*O_, *F2, O, w=3) + dash(f'M{F1[0]} {F1[1]}L{Rr[0]} {Rr[1]}M{F2[0]} {F2[1]}L{Rr[0]} {Rr[1]}', M) + ar(*O_, *Rr, R, w=4)
    s += lb(F1[0]-10, F1[1]-10, 'F_1', G, 'end') + lb(F2[0]+10, F2[1]+20, 'F_2', O, 'start') + lb(Rr[0]+10, Rr[1]-6, 'R', R, 'start')
    s += ar(*O_, Rr[0], 300, K, w=1.5) + ar(Rr[0], 300, *Rr, K, w=1.5) + lb((O_[0]+Rr[0])/2, 326, 'ΣF_x', K) + lb(Rr[0]+12, (300+Rr[1])/2+10, 'ΣF_y', K, 'start')
    return s
D['sci-force-res'] = (resultant(), 'add all x parts and all y parts, then Pythagoras')
def friction_block():
    s = ground(70, 490, 300) + rc(200, 220, 140, 80, H, K, 4) + lb(270, 266, 'W')
    s += ar(270, 300, 270, 370, K, w=2) + lb(286, 360, 'W', K, 'start') + ar(270, 220, 270, 160, G, w=3) + lb(286, 168, 'N', G, 'start')
    s += ar(342, 260, 450, 260, R, w=3) + lb(456, 266, 'P', R, 'start') + ar(200, 296, 110, 296, O, w=3) + lb(104, 286, 'F_r = fN', O, 'end')
    return s
D['sci-friction-block'] = (friction_block(), 'friction opposes sliding, in proportion to the normal force')
def belt_friction():
    s = pulley(260, 210, 80, WELL, 6)
    s += p('M180 210A80 80 0 0 1 340 210', O, w=5)
    s += ln(180, 210, 180, 360, O, 5) + ln(340, 210, 340, 340, O, 5) + ar(180, 330, 180, 372, R, w=3) + ar(340, 320, 340, 362, R, w=3)
    s += lb(168, 364, 'F_1 tight', R, 'end') + lb(352, 352, 'F_2 slack', R, 'start')
    s += arc_ar(260, 210, 104, 180, 360, G, 2) + lb(260, 92, 'contact angle θ (rad)', G)
    return s
D['sci-belt-friction'] = (belt_friction(), 'tension ratio grows exponentially with wrap angle')

# ============================== DYNAMICS ==============================
def proj(hl):
    g = 9.8; v = 30; th = math.radians(50)
    T_ = 2*v*math.sin(th)/g; Rn = v*v*math.sin(2*th)/g; Hn = (v*math.sin(th))**2/(2*g)
    X = lambda x: 90 + x*4.4; Y = lambda y: 320 - y*6.0
    s = ground(60, 500, 320) + ar(90, 330, 90, 80, K, w=1.4)
    pts = [(X(v*math.cos(th)*t_), Y(v*math.sin(th)*t_ - 0.5*g*t_*t_)) for t_ in [T_*i/60 for i in range(61)]]
    s += pl(pts, R, 3) + ar(90, 320, 90+60*math.cos(th), 320-60*math.sin(th), O, w=3) + lb(110, 250, 'v_o', O, 'start') + adim(90, 320, 34, -50, 0, 'θ', O, 52)
    if 'H' in hl: s += vdim(X(Rn/2), 320, Y(Hn), 'H', G) + dot(X(Rn/2), Y(Hn), G)
    if 'R' in hl: s += dim(90, X(Rn), 360, 'R', G, off=-10)
    if 'T' in hl: s += sm(X(Rn/2), Y(Hn)-18, 'up T/2, down T/2', G) + dot(X(Rn), 320, G)
    if 'traj' in hl:
        xx = Rn*0.3; yy = xx*math.tan(th) - g*xx*xx/(2*v*v*math.cos(th)**2)
        s += dot(X(xx), Y(yy), G) + dash(f'M{X(xx)} {Y(yy)}V320', G) + lb(X(xx)-12, Y(yy)-10, '(x, y)', G, 'end')
    return s
D['sci-proj-height'] = (proj('H'), 'peak height: vertical speed drops to zero')
D['sci-proj-range'] = (proj('R'), 'horizontal distance back to launch level')
D['sci-proj-time'] = (proj('T'), 'total time in the air on level ground')
D['sci-proj-traj'] = (proj('traj'), 'path is a parabola: height at any x')
def vt(kind):
    X = lambda t_: 90 + t_*40; Y = lambda v: 330 - v*24
    s = axes(90, 330, 510, 70, 't', 'v')
    s += ln(X(0), Y(3), X(9), Y(3+1.0*9), R, 3.5) + lb(X(0)-8, Y(3)+6, 'v_o', R, 'end') + lb(X(9)+8, Y(12)+6, 'v_f', R, 'start')
    if kind == 'vf': s += ln(X(5), Y(8), X(7), Y(8), G, 2) + ln(X(7), Y(8), X(7), Y(10), G, 2) + lb(X(7)+8, Y(9)+6, 'a', G, 'start') + sm(210, 110, 'slope of v–t = acceleration', M)
    if kind == 's': s += poly([(X(0), Y(0)), (X(0), Y(3)), (X(9), Y(12)), (X(9), Y(0))], 'rgba(212,84,50,.18)', 'none') + lb(X(4.5), Y(4), 'S = area', R) + sm(210, 110, 'distance = area under v–t', M)
    if kind == 'v2': s += sm(210, 110, 'eliminate t between', M) + sm(210, 130, 'v = v_o + at and S = …', M)
    return s
D['sci-rect-vf'] = (vt('vf'), 'speed changes by a every second')
D['sci-rect-s'] = (vt('s'), 'distance = area of the trapezoid under v–t')
D['sci-rect-v2'] = (vt('v2'), 'links speeds and distance without time')
def circ_motion(kind):
    cx, cy, r = 250, 215, 120
    s = ci(cx, cy, r, 'none', M, 1.5).replace('/>', ' stroke-dasharray="5 5"/>') + dot(cx, cy, K, 4)
    Pp = (cx + r*math.cos(math.radians(-40)), cy + r*math.sin(math.radians(-40)))
    s += ln(cx, cy, *Pp, M, 1.5) + ci(*Pp, 16, H) + lb((cx+Pp[0])/2+4, (cy+Pp[1])/2-14, 'r', K, 'end')
    tx, ty = math.cos(math.radians(50)), math.sin(math.radians(50))
    if kind in ('v', 'an', 'cf'): s += ar(*Pp, Pp[0]+90*tx, Pp[1]+90*ty*-1*-1 if False else Pp[1]+90*ty*1, G, w=3).replace('', '') if False else ar(*Pp, Pp[0]+70*0.64, Pp[1]+70*0.77, G, w=3) + lb(Pp[0]+56, Pp[1]+70, 'v', G, 'start')
    if kind == 'an': s += ar(*Pp, Pp[0]-(Pp[0]-cx)*0.55, Pp[1]-(Pp[1]-cy)*0.55, R, w=3.5) + lb(Pp[0]-50, Pp[1]+6, 'a_N', R, 'end')
    if kind == 'cf': s += ar(*Pp, Pp[0]+(Pp[0]-cx)*0.5, Pp[1]+(Pp[1]-cy)*0.5, R, w=3.5) + lb(Pp[0]+60, Pp[1]-38, 'F_c', R, 'start') + sm(440, 340, 'outward reaction of mass m', M)
    if kind == 'v': s += arc_ar(cx, cy, r+22, 110, 200, O) + lb(cx-r-30, cy+80, 'N rev/min', O, 'end') + dim(cx-r, cx+r, 370, 'D', K, off=-10)
    if kind == 'w': s += arc_ar(cx, cy, 50, -150, 30, R, 3) + lb(cx, cy-62, 'ω', R) + sm(420, 330, 'α = change in ω per second', M)
    return s
D['sci-circ-v'] = (circ_motion('v'), 'rim speed = circumference × revolutions per unit time')
D['sci-circ-an'] = (circ_motion('an'), 'acceleration points to the centre')
D['sci-centrifugal'] = (circ_motion('cf'), 'needed to keep mass m on the circle')
D['sci-circ-w'] = (circ_motion('w'), 'angular speed changes at a constant rate α')
def banking():
    s = poly([(80, 330), (480, 330), (480, 180)], WELL) + ground(60, 500, 330)
    th = math.degrees(math.atan2(150, 400))
    bx, by = 300, 330 - 150*(220/400)
    s += g(rc(-40, -50, 80, 48, H, K, 6) + ci(-24, -2, 9, STEEL) + ci(24, -2, 9, STEEL), f'translate({bx} {by}) rotate({-th:.1f})')
    s += ar(bx, by-26, bx, by+50, K, w=2.5) + lb(bx+10, by+48, 'W', K, 'start') + ar(bx, by-26, bx-110, by-26, R, w=3) + lb(bx-116, by-32, 'toward centre', R, 'end')
    s += ar(bx, by-26, bx-30, by-106, G, w=2.5) + lb(bx-36, by-110, 'N', G, 'end') + adim(80, 330, 70, -th, 0, 'θ', O, 90)
    s += sm(420, 110, 'friction f helps hold the car', M)
    return s
D['sci-banking'] = (banking(), 'banking plus friction supply the centripetal force')
def energy(kind):
    if kind == 'pe':
        s = ground(80, 480, 330) + rc(240, 110, 70, 60, H, K, 4) + lb(275, 146, 'm') + vdim(340, 330, 170, 'h', G) + ar(275, 172, 275, 240, K, w=2) + lb(290, 222, 'g', K, 'start')
        return s + sm(150, 200, 'stored by height', M)
    if kind == 'ke':
        s = ground(60, 500, 310) + rc(160, 240, 120, 60, H, K, 6) + ci(185, 310, 14, STEEL) + ci(255, 310, 14, STEEL) + lb(220, 276, 'm') + ar(290, 260, 400, 260, R, w=4) + lb(410, 266, 'v', R, 'start')
        return s + sm(280, 150, 'energy of motion ∝ v²', M)
    if kind == 'rot':
        s = ci(260, 215, 120, H) + ci(260, 215, 30, WELL) + arc_ar(260, 215, 140, -150, -30, R, 3) + lb(260, 60, 'ω', R) + lb(260, 222, 'I', K)
        return s + sm(440, 330, 'I: mass spread from axis', M)
    if kind == 'work':
        s = ground(60, 500, 310) + rc(140, 250, 100, 60, H, K, 4) + ar(190, 280, 300, 200, R, w=3.5) + lb(306, 196, 'F', R, 'start') + adim(190, 280, 50, -36, 0, 'θ', O, 70)
        s += ar(190, 280, 300, 280, G, w=2) + lb(250, 300, 'F cos θ', G) + dim(140, 400, 350, 'S', K, off=-10) + rc(300, 250, 100, 60, 'none', M, 4).replace('/>', ' stroke-dasharray="5 4"/>')
        return s
    if kind == 'power':
        s = shaft_h(80, 400, 215, 50) + ci(450, 215, 70, WELL) + ci(450, 215, 18, W) + arc_ar(450, 215, 86, -140, -40, R, 3) + lb(450, 112, 'T', R) + lb(450, 330, 'N rev/s', K)
        return s
D['sci-pe'] = (energy('pe'), 'work done lifting mass m through height h')
D['sci-ke'] = (energy('ke'), 'kinetic energy of a moving mass')
D['sci-ke-rot'] = (energy('rot'), 'rotating version: I replaces m, ω replaces v')
D['sci-work'] = (energy('work'), 'only the force component along the motion does work')
D['sci-power-rot'] = (energy('power'), 'torque × angular speed (2πN)')
def collide(kind):
    s = ground(40, 520, 300)
    s += ci(150, 260, 38, H) + lb(150, 266, 'm_1') + ci(380, 266, 32, SAGE) + lb(380, 272, 'm_2')
    s += ar(192, 250, 260, 250, R, w=3) + lb(226, 236, 'v_1', R) + ar(414, 256, 470, 256, G, w=3) + lb(442, 242, 'v_2', G)
    s += sm(280, 140, 'before' if kind == 'mom' else 'approach speed v_1 − v_2', M) + sm(280, 160, 'total momentum is the same after' if kind == 'mom' else 'separation speed v_1′ − v_2′ afterwards', M)
    if kind == 'e': s += sm(280, 350, 'e = 1 elastic,  e = 0 they stick', R)
    return s
D['sci-momentum'] = (collide('mom'), 'collisions conserve total momentum')
D['sci-restitution'] = (collide('e'), 'how bouncy the collision is')
def impulse():
    X = lambda t_: 100 + t_*40; Y = lambda f: 320 - f*24
    s = axes(100, 320, 500, 80, 't', 'F') + p(f'M{X(1)} 320C{X(2)} {Y(9)} {X(5)} {Y(9)} {X(7)} 320Z', R, 'rgba(212,84,50,.2)', 3)
    s += lb(X(4), Y(3), 'impulse F t', R) + sm(330, 110, 'area under F–t = change in momentum', M)
    return s
D['sci-impulse'] = (impulse(), 'force × time = change in momentum')
def gravity():
    s = ci(200, 220, 110, BLUE) + ci(200, 220, 110, 'none', K) + dot(200, 220, K, 4) + lb(200, 214, 'M', K) + ar(200, 220, 310, 220, O, w=2) + lb(255, 244, 'R', O)
    s += rc(330, 196, 50, 48, H, K, 4) + ar(355, 244, 355, 248, K, w=0) + ar(330, 220, 318, 220, R, w=3) + lb(410, 210, 'g = GM/R²', R, 'start') + sm(410, 234, 'weaker farther away', M, 'start')
    return s
D['sci-gravitation'] = (gravity(), 'surface gravity from planet mass and radius')
def ref():
    s = ground(60, 500, 300) + rc(200, 220, 140, 80, H, K, 4) + lb(270, 266, 'W/g')
    s += ar(342, 260, 460, 260, R, w=3.5) + lb(466, 266, 'F_R', R, 'start') + ar(198, 260, 90, 260, O, w=3) + lb(84, 250, 'REF = ma', O, 'end').replace('end', 'start').replace('x="84"', 'x="70"')
    s += sm(280, 150, 'add −ma and treat as statics', M)
    return s
D['sci-ref'] = (ref(), 'net force = mass (W/g) × acceleration')

# ============================ FLUIDS & SHOP ============================
WATER = 'rgba(76,143,176,.25)'
def tank_head(kind):
    s = p('M120 90V330H360V90', K, w=3) + rc(122, 130, 236, 198, WATER, 'none') + ln(122, 130, 358, 130, '#4C8FB0', 2)
    if kind == 'press':
        s += dot(240, 280, R, 6) + vdim(390, 130, 280, 'h', G) + dash('M240 280H390', M) + lb(252, 300, 'P = γh', R, 'start')
    if kind == 'jet':
        s += rc(358, 300, 30, 16, WELL) + p('M388 308Q440 310 480 360', '#4C8FB0', w=5) + vdim(410, 130, 308, 'h', G) + lb(470, 300, 'v = √(2gh)', R, 'start').replace('x="470"', 'x="420"')
    return s
D['sci-press-head'] = (tank_head('press'), 'pressure grows with depth below the surface')
D['sci-vel-head'] = (tank_head('jet'), 'jet speed equals free-fall speed from height h')
def plane_force(kind):
    s = rc(70, 80, 420, 260, WATER, 'none') + ln(70, 80, 490, 80, '#4C8FB0', 2)
    s += rc(200, 170, 160, 120, H) + dot(280, 230, K, 4) + vdim(150, 80, 230, 'h̄', G, -1) + dash('M160 230H280', M)
    if kind == 'F': s += ar(280, 230, 420, 230, R, w=4) + lb(426, 236, 'F', R, 'start')
    if kind == 'cp': s += dot(280, 246, R, 6) + vdim(420, 80, 246, 'h_p', R) + dash('M286 246H420', M) + sm(300, 270, 'centre of pressure (lower)', R, 'start')
    return s + sm(280, 330, 'submerged plate of area A', M)
D['sci-hydro-force'] = (plane_force('F'), 'force = pressure at the centroid × area')
D['sci-hydro-cp'] = (plane_force('cp'), 'force acts below the centroid by I_g/(A h̄)')
def curved(kind):
    s = rc(70, 80, 420, 260, WATER, 'none') + ln(70, 80, 490, 80, '#4C8FB0', 2) + p('M300 140A120 120 0 0 1 420 260', K, w=4)
    s += poly([(300, 80), (300, 140), (300, 140)], 'none')
    s += p('M300 80V140A120 120 0 0 1 420 260V80Z', 'none', 'rgba(184,123,20,.25)', 1) if kind == 'v' else ''
    s += ar(360, 220, 450, 220, G, w=3) + lb(456, 226, 'F_{cx}', G, 'start') + ar(360, 220, 360, 120, O, w=3) + lb(368, 116, 'F_{cy}', O, 'start')
    if kind == 'r': s += ar(360, 220, 450, 120, R, w=4) + lb(456, 116, 'F_c', R, 'start')
    if kind == 'v': s += sm(200, 120, 'weight of the water above', O)
    return s
D['sci-hydro-curved-v'] = (curved('v'), 'vertical force = weight of fluid above the surface')
D['sci-hydro-curved-r'] = (curved('r'), 'combine horizontal and vertical parts')
def buoy():
    s = rc(70, 140, 420, 200, WATER, 'none') + ln(70, 140, 490, 140, '#4C8FB0', 2) + rc(200, 100, 160, 110, H, K, 4) + rc(200, 140, 160, 70, 'rgba(76,143,176,.35)', 'none')
    s += ar(280, 210, 280, 290, K, w=0) + ar(280, 300, 280, 222, G, w=4) + lb(292, 290, 'F_b = γV_d', G, 'start') + leader(420, 180, 352, 186, 'displaced V_d', 'start', '#4C8FB0')
    return s
D['sci-buoyancy'] = (buoy(), 'upthrust = weight of fluid pushed aside')
def pipeflow(kind):
    s = ''
    if kind in ('cont', 'venturi', 'bern'):
        top = 'M60 150H200C240 150 250 185 290 185H360C400 185 410 150 500 150'
        bot = 'M60 290H200C240 290 250 255 290 255H360C400 255 410 290 500 290'
        s += p(top + 'V290' + bot[bot.index('H'):].replace('H', 'H', 1)[::-1][::-1] if False else top, K, w=2.5) + p(bot, K, w=2.5)
        s += p(top + 'L500 290' + 'H360C320 290 310 255 290 255' if False else 'M60 150H200C240 150 250 185 290 185H360C400 185 410 150 500 150V290H360C400 290 410 255 360 255' if False else '', K)
        s += rc(62, 152, 136, 136, WATER, 'none') + rc(290, 187, 70, 66, WATER, 'none')
        s += ar(90, 220, 160, 220, G, w=3) + lb(125, 206, 'v_1', G) + ar(295, 220, 355, 220, R, w=4) + lb(325, 248, 'v_2', R)
        s += lb(125, 320, 'A_1', K) + lb(325, 290, 'A_2', K)
        if kind == 'venturi':
            s += p('M118 150V80M138 150V80', K, w=1.5) + rc(119, 92, 18, 58, WATER, 'none') + p('M318 185V110M338 185V110', K, w=1.5) + rc(319, 140, 18, 45, WATER, 'none') + vdim(380, 92, 140, 'ΔP/γ', R) + dash('M138 92H380M338 140H380', M)
        if kind == 'bern':
            s += sm(125, 130, 'P_1, z_1', K) + sm(420, 130, 'P_2, z_2 at the throat', K) + sm(280, 370, 'pressure + velocity + elevation head = constant', M)
        return s
    if kind in ('darcy', 'morse'):
        s += pipe_h(70, 490, 240, 40) + p('M110 220V110h16v10', K) + p('M430 220V160h16v10', K) + dash('M118 120L438 170', R) + lb(290, 128, 'h_L energy lost', R)
        s += dim(118, 438, 300, 'L', G) + vdim(500, 220, 260, 'D', K) + ar(220, 240, 300, 240, '#4C8FB0' if False else G, w=3)
        return s
    if kind == 'pitot':
        s += pipe_h(70, 490, 260, 60) + p('M300 270H340V120', K, w=3) + rc(340, 150, 16, 110, WATER, 'none') + p('M200 230V170', K, w=3) + rc(194, 200, 12, 30, WATER, 'none')
        s += vdim(400, 150, 200, 'h = v²/2g', R) + ar(110, 260, 180, 260, G, w=3) + lb(145, 248, 'v', G)
        return s
    if kind == 'flow':
        s += pipe_h(70, 330, 220, 90) + rc(330, 175, 10, 90, WELL) + ar(350, 220, 470, 220, G, w=3) + lb(480, 226, 'v', G, 'start') + vdim(55, 175, 265, 'A', K, -1) + lb(200, 330, 'C_d < 1 for real orifices', M) .replace('fill="#181818"', f'fill="{M}"')
        return s
    if kind == 'jet':
        s = tank(80, 120, 140, 180, 0.8) + p('M220 280Q330 280 420 300', '#4C8FB0', w=6) + vdim(250, 156, 280, 'h', G) + ci(440, 310, 30, WELL) + lb(440, 362, 'turbine / nozzle', K) + lb(330, 250, 'Q', '#4C8FB0')
        return s
D['sci-continuity'] = (pipeflow('cont'), 'same volume per second through every section')
D['sci-venturi'] = (pipeflow('venturi'), 'throat speeds up, pressure drops')
D['sci-bernoulli'] = (pipeflow('bern'), 'total head is conserved (minus losses H_L)')
D['sci-darcy'] = (pipeflow('darcy'), 'friction loss along a pipe of length L')
D['sci-morse'] = (pipeflow('morse'), 'same loss written with the Fanning factor')
D['sci-pitot'] = (pipeflow('pitot'), 'stagnation tube rises by the velocity head')
D['sci-flow-rate'] = (pipeflow('flow'), 'discharge = coefficient × area × velocity')
D['sci-jet-power'] = (pipeflow('jet'), 'power carried by flow Q falling through head h')
def gas(kind):
    def cyl(x, h, lab, sub):
        return rc(x, 100, 120, 240, W, K, 6) + rc(x+2, 340-h, 116, h-2, 'rgba(76,143,176,.25)', 'none') + rc(x-6, 340-h-14, 132, 14, WELL) + ln(x+60, 340-h-14, x+60, 80, K, 4) + lb(x+60, 370, lab) + sm(x+60, 392-6, sub)
    s = cyl(100, 200, 'state 1', 'P_1, V_1' + (', T_1' if kind == 'comb' else '')) + cyl(340, 110, 'state 2', 'P_2, V_2' + (', T_2' if kind == 'comb' else ''))
    s += ar(240, 220, 320, 220, R, w=3) + lb(280, 206, 'squeeze', R)
    if kind == 'boyle': s += sm(280, 250, 'T constant', M)
    return s.replace('y="386"', 'y="386"')
D['sci-boyle'] = (gas('boyle'), 'at constant temperature, P × V stays fixed')
D['sci-combined-gas'] = (gas('comb'), 'PV/T stays fixed for a trapped gas')
def ig(kind):
    if kind == 'rect': s = rc(180, 110, 200, 220, H) + cl(150, 220, 410, 220) + dim(180, 380, 360, 'b', G, off=-10) + vdim(410, 110, 330, 'h', G)
    if kind == 'tri':
        s = poly([(170, 330), (390, 330), (240, 110)], H) + cl(140, 330-220/3, 420, 330-220/3) + dim(170, 390, 360, 'b', G, off=-10) + vdim(420, 330, 110, 'h', G) + sm(136, 330-220/3-8, 'h/3', M, 'end')
    if kind == 'circ': s = ci(280, 220, 110, H) + cl(150, 220, 410, 220) + cl(280, 90, 280, 350) + dim(170, 390, 365, 'D', G, off=-10)
    return s + sm(280, 92, 'dash-dot: axis through the centroid', M)
D['sci-ig-rect'] = (ig('rect'), 'second moment about the centroidal axis')
D['sci-ig-tri'] = (ig('tri'), 'triangle about its centroidal axis (h/3 up)')
D['sci-ig-circ'] = ('', '')
D.pop('sci-ig-circ')
D['sci-ig-circle'] = (ig('circ'), 'circle about a diameter')
def beam(kind):
    s = ''
    if kind == 'cant': s += wallv(100, 130, 290) + rc(100, 200, 340, 22, WELL)
    else: s += rc(90, 200, 360, 22, WELL) + pin_support(100, 222) + roller_support(440, 222)
    for i in range(9):
        x = 112 + i*39; s += ar(x, 140, x, 198, R, w=1.8)
    s += ln(112, 140, 424, 140, R, 1.5) + lb(268, 128, 'w per length', R)
    s += dim(100, 440, 320, 'L', G)
    if kind == 'cant': s += dot(102, 211, O, 7) + lb(120, 256, 'M_{max} at the wall', O, 'start')
    else: s += dot(270, 211, O, 7) + lb(270, 256, 'M_{max} at mid-span', O)
    return s
D['sci-beam-cant-udl'] = (beam('cant'), 'cantilever: biggest moment at the fixed end')
D['sci-beam-ss-udl'] = (beam('ss'), 'simple span: biggest moment at the middle')
def milling():
    s = rc(80, 260, 400, 50, H) + ci(220, 200, 56, WELL)
    for k in range(12):
        a = math.radians(k*30); s += poly([(220+56*math.cos(a), 200+56*math.sin(a)), (220+70*math.cos(a+0.12), 200+70*math.sin(a+0.12)), (220+56*math.cos(a+0.26), 200+56*math.sin(a+0.26))], STEEL)
    s += ci(220, 200, 14, W) + arc_ar(220, 200, 86, -150, -60, R, 2.5) + lb(176, 112, 'N rpm', R, 'end') + lb(290, 196, 'Z teeth', K, 'start')
    s += ar(330, 140, 450, 140, G, w=3) + lb(390, 128, 'table feed: f per tooth', G) + dim(80, 480, 340, 'L travel', K)
    return s
D['sci-milling-time'] = (milling(), 'table travel ÷ feed rate (Z × N × f)')

# ============================ THERMO & ELECTRIC ============================
def rod(kind):
    if kind == 'lin':
        s = rc(80, 180, 300, 40, WELL) + rc(80, 240, 340, 40, H) + dim(80, 380, 160, 'L_0 at t_1', G, off=-12) + dim(380, 420, 310, 'ΔL', R) + dash('M380 175V290M420 235V290', M) + flame(250, 360, 0.7)
    else:
        s = iso_cube_(90, 190, 130, WELL) + iso_cube_(320, 160, 160, H) + lb(155, 360, 'V_1 at t_1', G) + lb(400, 360, 'V_1 + ΔV at t_2', R) + ar(260, 250, 300, 250, R, w=3)
    return s
def iso_cube_(x, y, a, fill):
    dx, dy = a*0.45, a*0.3
    return poly([(x, y), (x+a, y), (x+a, y+a), (x, y+a)], fill) + poly([(x, y), (x+dx, y-dy), (x+a+dx, y-dy), (x+a, y)], WELL) + poly([(x+a, y), (x+a+dx, y-dy), (x+a+dx, y+a-dy), (x+a, y+a)], SAGE)
D['sci-thermal-lin'] = (rod('lin'), 'length grows in proportion to the temperature rise')
D['sci-thermal-vol'] = (rod('vol'), 'volume grows in proportion to the temperature rise')
def heat(kind):
    X = lambda q: 90 + q*4; Y = lambda T: 330 - T*1.8
    s = axes(90, 330, 510, 70, 'heat added Q', 't')
    s += pl([(X(0), Y(20)), (X(18), Y(60)), (X(70), Y(60)), (X(90), Y(130))], M, 2)
    if kind == 'sens': s += pl([(X(0), Y(20)), (X(18), Y(60))], R, 4) + lb(X(9)+12, Y(40), 'sensible: t changes', R, 'start') + lb(X(0)-8, Y(20)+6, 't_1', R, 'end') + lb(X(0)-8, Y(60)+6, 't_2', R, 'end') + dash(f'M{X(0)} {Y(60)}H{X(18)}', M) + sm(X(40), Y(20)+10, 'mass m, specific heat c_p', M, 'start')
    if kind == 'lat': s += pl([(X(18), Y(60)), (X(70), Y(60))], R, 4) + lb(X(44), Y(60)-14, 'latent: t constant', R) + sm(X(44), Y(60)+24, 'Q_L = mass m × latent heat L', M)
    return s
D['sci-specific-heat'] = (heat('sens'), 'heat that raises temperature')
D['sci-latent-heat'] = (heat('lat'), 'heat that changes phase at constant temperature')
def resistor(x, y, L=70, lab=None, vertical=False):
    pts = [(x, y)]
    for i in range(6): pts.append((x + L*(i+0.5)/6, y + (-10 if i % 2 == 0 else 10)))
    pts.append((x+L, y))
    s = pl(pts, K, 2.2)
    if vertical: s = g(s, f'rotate(90 {x} {y})')
    if lab: s += lb(x+L/2, y-18, lab, K, z=16)
    return s
def cap_sym(x, y, lab=None):
    return ln(x-6, y-18, x-6, y+18, K, 3) + ln(x+6, y-18, x+6, y+18, K, 3) + (lb(x, y-26, lab, K, z=16) if lab else '')
def circuit(kind):
    s = ''
    if kind in ('ohm', 'power'):
        s += p('M120 120H440V320H120Z', K, w=2) + rc(100, 190, 40, 60, W, 'none') + ci(120, 220, 24, W) + lb(120, 214, '+', K, z=16) + lb(120, 236, '−', K, z=16) + lb(86, 226, 'V', R, 'end')
        s += rc(240, 110, 90, 20, W, 'none') + resistor(250, 120, 70, 'R') + ar(400, 150, 400, 220, G, w=3) + lb(412, 190, 'I', G, 'start')
        if kind == 'power': s += sm(320, 290, 'P = VI = I²R = V²/R', R)
        return s
    if kind == 'series':
        s += p('M100 150H460M100 150V290H460V150', K, w=2) + rc(150, 140, 100, 20, W, 'none') + rc(300, 140, 100, 20, W, 'none') + resistor(160, 150, 80, 'R_1') + resistor(310, 150, 80, 'R_2')
        s += ar(200, 230, 360, 230, G, w=2) + sm(280, 220, 'same current through each', G)
        return s
    if kind == 'parallel':
        s += p('M150 160V270M410 160V270M150 160H200M360 160H410M150 270H200M360 270H410', K, w=2)
        s += resistor(200, 160, 160, 'R_1') + resistor(200, 270, 160, '') + lb(280, 304, 'R_2', K, z=16)
        s += p('M150 215H90V340H470V215H410', K, w=2) + ci(90, 290, 18, W) + lb(90, 286, '+', K, z=14) + lb(90, 302, '−', K, z=14) + lb(66, 296, 'V', R, 'end')
        s += sm(280, 222, 'same voltage across each', G)
        return s
    if kind == 'cser':
        s += p('M100 150H250M262 150H330M342 150H460M100 150V290H460V150', K, w=2) + cap_sym(256, 150, 'C_1') + cap_sym(336, 150, 'C_2') + sm(280, 230, 'same charge Q on each', G)
        return s
    if kind == 'cpar':
        s += p('M120 120V320M440 120V320M120 120H440M120 320H440M240 120V194M240 206V320M330 120V194M330 206V320', K, w=2) + g(cap_sym(240, 200), 'rotate(90 240 200)') + g(cap_sym(330, 200), 'rotate(90 330 200)')
        s += lb(270, 205, 'C_1', K, z=16) + lb(360, 205, 'C_2', K, z=16) + sm(280, 350, 'plate areas add up', G)
        return s
D['sci-ohms-law'] = (circuit('ohm'), 'voltage = current × resistance')
D['sci-elec-power'] = (circuit('power'), 'power delivered to the resistor')
D['sci-res-series'] = (circuit('series'), 'in series, resistances add')
D['sci-res-parallel'] = (circuit('parallel'), 'in parallel, conductances (1/R) add')
D['sci-cap-series'] = (circuit('cser'), 'capacitors in series: reciprocals add')
D['sci-cap-parallel'] = (circuit('cpar'), 'capacitors in parallel: capacitances add')
def capdef():
    s = rc(180, 120, 24, 200, H) + rc(330, 120, 24, 200, SAGE) + ''.join(lb(192, 140+k*40, '+', R, z=16) + lb(342, 140+k*40, '−', G, z=16) for k in range(5))
    s += ''.join(ar(210, 140+k*40, 324, 140+k*40, M, w=1.2) for k in range(5)) + lb(192, 350, '+Q', R) + lb(342, 350, '−Q', G) + vdim(400, 120, 320, 'V across', K)
    return s
D['sci-capacitance'] = (capdef(), 'charge stored per volt')
def charge():
    s = pipe_h(80, 480, 210, 60, 'rgba(184,123,20,.15)') + ''.join(ci(120+k*44, 210, 7, O, K, 1) for k in range(9)) + ar(150, 270, 400, 270, G, w=3) + lb(275, 296, 'current I for time t', G)
    s += dash('M300 170V250', R) + lb(300, 160, 'count charge Q passing', R)
    return s
D['sci-charge'] = (charge(), 'charge = current × time')
def wire(kind):
    s = rc(120, 180, 300, 60, WELL, K, 30) + el(420, 210, 16, 30, H)
    s += dim(120, 420, 290, 'L', G) + lb(450, 214, 'A', R, 'start')
    if kind == 'res': s += sm(270, 140, 'ρ: material resistivity', M)
    if kind == 'cm':
        s = ci(260, 220, 110, H) + dim(150, 370, 360, 'd = 1000 × d_{in} mils', G, off=-10) + sm(260, 226, 'area in circular mils = d²', K) + sm(450, 110, '1 mil = 0.001 in', M)
    return s
D['sci-wire-res'] = (wire('res'), 'longer and thinner wire → more resistance')
D['sci-circ-mils'] = (wire('cm'), 'wire area in circular mils: diameter in mils, squared')
def tri_ac(kind):
    A, B, C = (120, 320), (430, 320), (430, 140)
    labs = {'z': ('R', 'X', 'Z'), 's': ('P (W)', 'Q (var)', 'S (VA)'), 'pf': ('P', 'Q', 'S')}[kind]
    s = poly([A, B, C], 'rgba(43,122,87,.10)') + right_mark(430, 320, -1, -1, 16)
    s += ln(*A, *B, G, 4) + ln(*B, *C, O, 4) + ln(*A, *C, R, 4) + adim(*A, 70, -30, 0, 'θ', K, 92)
    s += lb(275, 350, labs[0], G) + lb(442, 236, labs[1], O, 'start') + lb(260, 210, labs[2], R, 'end')
    if kind == 'pf': s += sm(200, 120, 'PF = cos θ = P/S', K)
    return s
def right_mark(x, y, dx=1, dy=-1, s_=14): return pl([(x+dx*s_, y), (x+dx*s_, y+dy*s_), (x, y+dy*s_)], K, 1.2)
D['sci-ac-impedance'] = (tri_ac('z'), 'resistance and reactance at right angles')
D['sci-ac-power'] = (tri_ac('s'), 'real and reactive power at right angles')
D['sci-ac-pf'] = (tri_ac('pf'), 'share of apparent power that does real work')
def rms():
    X = lambda t_: 90 + t_*60; Y = lambda i: 215 - i*110
    s = ar(80, 215, 510, 215, K, w=1.4) + ar(90, 340, 90, 80, K, w=1.4) + t(505, 238, 't', K, 16, a='end')
    s += curve(lambda t_: math.sin(t_*1.4), 0, 6.8, X, Y, 160, R, 3.5) + dash(f'M90 {Y(1)}H500', R) + dash(f'M90 {Y(0.707)}H500', G)
    s += lb(82, Y(1)+6, 'I_{max}', R, 'end') + lb(82, Y(0.707)+12, 'I_{rms}', G, 'end') + sm(300, 370, 'I_{rms} = 0.707 I_{max}', G)
    return s
D['sci-ac-rms'] = (rms(), 'the steady DC current with the same heating effect')
def transformer():
    s = rc(200, 110, 160, 220, 'none', K, 6, 14).replace('stroke-width="14"', 'stroke-width="14" stroke-opacity="0.35"')
    s += ''.join(el(200, 140+k*22, 18, 9, 'none', R, 3) for k in range(8)) + ''.join(el(360, 160+k*28, 18, 9, 'none', G, 3) for k in range(5))
    s += lb(150, 110, 'N_p', R) + lb(410, 140, 'N_s', G) + p('M378 180H470V290H378', K, w=2) + rc(455, 205, 30, 60, H) + lb(495, 240, 'Z_L', K, 'start')
    s += ar(80, 235, 170, 235, R, w=2.5) + lb(80, 222, 'Z_{in}', R, 'start')
    return s
D['sci-transformer-impedance'] = (transformer(), 'load seen from the primary scales with turns ratio squared')

"""Machine Design repairs, part 4: clutch discs and cones, drum brakes, punching, a few single drawings, plus the belts in Mathematics."""
from cs_zfix3 import *
from cs_zfix3 import Z, _solo, pol, al, red, rrc, rad, thin, drive
if _solo and 'cs_zfix' not in sys.argv: cs.REDRAW.clear()
def disk(lab, tg=None):
    s = A2.disk([k for k in lab if k not in ('Rm', 'r', 'F')]); x, y = 200, 205
    if 'F' in lab: s += ar(346, 125, 386, 125, R, w=3)+ar(346, 285, 386, 285, R, w=3)+lb(336, 131, 'F', R, 'end')+lb(336, 291, 'F', R, 'end')
    if 'Rm' in lab or 'r' in lab: s += (thin(ci(x, y, 80, 'none', O, 1.6)) if 'Rm' in lab else ci(x, y, 80, 'none', O, 2))+ar(x, y, *pol(x, y, 80, 90), O, w=2.2)+leader(316, 340, *pol(x, y, 66, 90), 'R_m' if 'Rm' in lab else 'r , P_r', 'start', O, 18)
    return s+(tags(tg, 372) if tg else '')
fr = [('f', 'friction')]
Z('clt-up-t clt-uw-t', disk(['F', 'Rm', 'T'], fr)); Z('clt-up-rm clt-uw-rm', disk(['ro', 'ri', 'Rm'])); Z('clt-uw-pr', disk(['ri', 'r'], [('P_{max}', 'at r_i')])); Z('clt-diskbrk-t', disk(['F', 'Rm', 'T'], [('n_s', 'pad faces')]+fr))
def cone2(lab, tg=None):
    s = cone({k: v for k, v in lab.items() if k in ('a', 'b', 'Fn')}).replace('M100 185', 'M100 185'); a = 'x="100" y="185" width="90"'; assert a in s; s = s.replace(a, 'x="140" y="185" width="50"')
    s += ar(92, 210, 138, 210, R, w=3.4)*(1 if 'F' in lab else 0)+(lb(110, 196, lab['F'], R) if 'F' in lab else '')
    return s+vdim(62, 110, 310, lab['D'], K, -1)+dash('M54 110H190M54 310H190')+vdim(478, 160, 260, lab['d'], K)+dash('M356 160H486M356 260H486')+(tags(tg, 366) if tg else '')
Z('clt-cone-pn', cone2(dict(F='F', D='2r_o', d='2r_i'))); Z('clt-cone-sin', cone2(dict(F='F', Fn='F_n', a='α', D='2r_o', d='2r_i', b='b'))); Z('clt-cone-b', cone2(dict(D='D', d='d', b='b', a='α')))
Z('brk-shoe-fr', drum(dict(F='F', c='c'), [('M_n', 'normal moment'), ('M_f', 'friction moment')])); Z('brk-shoe-fl', drum(dict(F='F', c='c'), [("M_n'", 'normal moment'), ("M_f'", 'friction moment')])); Z('brk-shoe-pl', drum(dict(F='F', c='c', PR='P_R', PL='P_L'), [('M_n', 'normal'), ('M_f', 'friction')]))
Z('brg-roll-speed', A2.bb('dDN')); Z('clt-cent-fc', A2.cent(dict(Fc=1, w='ω', r=1))+tag(470, 150, 'm', 'shoe mass', w=112)); Z('clt-cent-fs', A2.cent(dict(Fs=1, w='ω_1', r=1))+tag(470, 150, 'm', 'shoe mass', w=112))
def punch(lab, tg=None):
    s = rc(110, 230, 120, 54, H)+rc(330, 230, 120, 54, H)+rc(230, 252, 100, 54, PEACH)+rc(110, 284, 112, 34, WELL)+rc(338, 284, 112, 34, WELL)+rc(230, 130, 100, 122, STEEL)+ln(230, 230, 230, 284, R, 3)+ln(330, 230, 330, 284, R, 3)
    s += ar(280, 74, 280, 126, R, w=3.4)+lb(294, 98, lab.get('F', 'F'), R, 'start')+dim(230, 330, 344, 'd', G)+dash('M230 306V350M330 306V350')+vdim(476, 230, 284, 't', K)+dash('M450 230H484M450 284H484')
    return s+(leader(130, 180, 230, 246, 'A', 'end', R, 18) if 'A' in lab else '')+(tag(120, 110, *lab['x']) if 'x' in lab else '')
Z('str-punching-area', punch(dict(A=1))); Z('fw-punch-e', punch({})); Z('fw-punch-f', punch(dict(x=('S_u', 'shear strength')))) ; Z('fw-punch-ton-c', punch(dict(F='P_{ton}', x=('x', 'metal constant'))))
Z('fw-punch-ton-nc', box3(120, 170, 250, 70, 90, H).replace('zz', '')+poly([(236, 154), (320, 154), (346, 138), (262, 138)], W, R, 3)+leader(300, 88, 304, 138, 'P_{hole}', 'start', R, 18)+vdim(104, 170, 240, 't', G, -1)+tags([('x', '80 steel, 65 brass')], 310))
Z('wld-long-tors', rc(150, 90, 220, 230, SAGE)+rc(200, 110, 120, 190, WELL)+rrc(192, 110, 8, 190)+rrc(320, 110, 8, 190)+arc_ar(260, 205, 46, 200, 330, R)+lb(260, 210, 'T', R)+vdim(130, 110, 300, 'L', O, -1)+dash('M122 110H192M122 300H192')+poly([(430, 240), (480, 240), (430, 190)], PEACH)+ln(430, 240, 455, 215, G, 2.6)+lb(464, 210, 't', G, 'start')+sm(455, 264, 'weld'))
M_ = lambda i, sv: cs.REDRAW.__setitem__(i, (sv, None))
M_('st-belt-p', drive(dict(F1='F_1', F2='F_2'), tg=[('v', 'belt speed')])); M_('el-belt-p', drive(dict(F1='F_1', F2='F_2', th='θ'), tg=[('v', 'belt speed'), ('f', 'friction')])); M_('el-belt-l', drive(dict(D1='D_1', D2='D_2', C='C'), tg=[('L', 'belt length')])); M_('el-belt-n', drive(dict(D1='D_1', D2='D_2', N1='N_1', N2='N_2', v='v')))
from cs_zfix import spl
Ln, Nt = ('L', 'length'), ('n_t', 'splines')
Z('spl-torque-f', spl({'F': 'F', 'Rm': 1, 'T': 1})); Z('spl-torque-p', spl({'F': 'p A', 'Rm': 1, 'T': 1})); Z('spl-pressure', spl({'F': 'F'}, [('A', 'side area')])); Z('spl-crush', spl({'F': 'F_c', 'h': 1}, [Ln, Nt]))

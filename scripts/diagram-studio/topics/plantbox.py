from lib import *
D = {}
WATERF = 'rgba(76,143,176,.25)'

# ============================ COMBINED CYCLE ============================
def comp_turb(x, y, kind, lab, fill=WELL):
    if kind == 'c': pts = [(x, y-40), (x+60, y-22), (x+60, y+22), (x, y+40)]
    else: pts = [(x, y-22), (x+60, y-40), (x+60, y+40), (x, y+22)]
    return poly(pts, fill) + sm(x+30, y+60, lab, K)
def hrsg(x, y, w=100, h=150, fill=WELL):
    s = rc(x, y, w, h, fill, K, 4)
    for k in range(4):
        yy = y + 24 + k*30
        s += p(f'M{x+14} {yy}h{w-28}' + f'a6 6 0 0 1 0 12h-{w-28}', G, w=2)
    return s + sm(x+w/2, y+h+20, 'HRSG', K)
def cc(hl=()):
    s = comp_turb(40, 140, 'c', 'comp') + ln(100, 140, 160, 140, K, 5) + comp_turb(160, 140, 't', 'gas turbine', H if 'gt' in hl else WELL)
    s += rc(100, 66, 60, 34, PEACH, K, 6) + sm(130, 88, 'burner', K) + ln(80, 100, 100, 100, K, 2) if False else rc(105, 62, 50, 30, PEACH, K, 6) + flame(130, 88, 0.35)
    s += p('M70 100V77H105M155 77H190V100', K, w=2) + ar(10, 140, 38, 140, G) + lb(14, 128, '1', G, 'start')
    s += p('M222 140H300V110', R, w=3, x='marker-end="url(#r)"') + lb(262, 130, 'T_4', R)
    s += hrsg(300, 100, 100, 150, H if 'hrsg' in hl else WELL)
    s += ar(350, 100, 350, 60, M, w=2) + lb(362, 70, 'stack T_5', M, 'start')
    s += p('M400 130H440V160', R, w=2.5, x='marker-end="url(#r)"') + lb(445, 128, 'steam', R, 'start')
    s += comp_turb(420, 200, 't', '', H if 'st' in hl else WELL) + sm(488, 192, 'steam', K, 'start') + sm(488, 210, 'turbine', K, 'start')
    s += rc(420, 280, 70, 50, BLUE, K, 6) + sm(455, 310, 'condenser', K) + ln(455, 240, 455, 280, K, 2)
    s += p('M420 320H380V250', G, w=2.5, x='marker-end="url(#g)"') + lb(372, 300, 'feed', G, 'end')
    return s
D['pp-cc-ecc'] = (cc(('gt', 'hrsg', 'st')), None)
D['pp-cc-ecc-ideal'] = (cc(('gt', 'st')), None)
D['pp-cc-est'] = (cc(('st',)), None)
D['pp-cc-hrsg-bal'] = (cc(('hrsg',)), None)
D['pp-cc-hrsg-eff'] = (cc(('hrsg',)), None)
D['pp-cc-hrsg-eps'] = (cc(('hrsg',)), None)
D['pp-cc-qexh'] = (cc(('gt',)), None)
D['pp-cc-wgt'] = (cc(('gt',)), None)
D['pp-cc-wst'] = (cc(('st',)), None)

# =============================== DRYERS ===============================
def dryer(hl=()):
    s = rc(70, 210, 90, 60, PEACH if 'heat' in hl else WELL, K, 6) + sm(115, 292, 'air heater', K) + ''.join(p(f'M{82+i*16} 228q6 12 0 24', R, w=1.6) for i in range(5))
    s += ar(20, 240, 68, 240, G) + lb(22, 226, '1', G, 'start') + ar(162, 240, 200, 240, R) + lb(182, 226, '2', R)
    s += p('M200 180H440L470 220V300H200Z', K, H if 'dryer' in hl else WELL) + sm(320, 200, 'dryer', K)
    for k in range(7): s += ci(240 + k*28, 290 - (k % 2)*6, 7, SAND, O, 1)
    s += ar(472, 250, 540, 250, G) + lb(506, 238, '3', G) + sm(508, 274, 'humid air', G)
    s += ar(200, 150, 240, 178, O) + lb(196, 142, 'wet feed m_{GW4}', O, 'end').replace('end', 'middle').replace('x="196"', 'x="180"')
    s += ar(440, 300, 470, 340, O) + lb(470, 360, 'dried product m_{GW5}', O)
    return s
def moisture(kind):
    s = rc(90, 170, 260, 70, WATERF, K) + rc(350, 170, 140, 70, SAND, K) + lb(220, 212, 'water m_M', '#4C8FB0') + lb(420, 212, 'bone dry m_{BD}', O)
    s += dim(90, 490, 150, 'gross wet m_{GW}', K, off=-12)
    if kind == 'M': s += sm(290, 290, 'M = water ÷ whole wet mass', M)
    if kind == 'R': s += sm(290, 290, 'R = water ÷ dry solid only', M)
    if kind == 'bd': s += rc(350, 170, 140, 70, 'none', R, 0, 3) + sm(420, 290, 'never changes in drying', R)
    return s
D['pp-dr-m'] = (moisture('M'), None)
D['pp-dr-r'] = (moisture('R'), None)
D['pp-dr-bd'] = (moisture('bd'), None)
D['pp-dr-gw'] = (moisture('gw'), None)
D['pp-dr-mr'] = (dryer(('dryer',)), None)
D['pp-dr-qsup'] = (dryer(('heat',)), None)
D['pp-dr-eff'] = (dryer(('heat', 'dryer')), None)

# ============================= EVAPORATORS =============================
def evap(hl=()):
    s = p('M190 80H370V150L390 170V300L330 360H230L170 300V170L190 150Z', K, WELL)
    s += rc(200, 180, 160, 100, PEACH if 'cal' in hl else W, K, 4) + ''.join(ln(214 + i*22, 180, 214 + i*22, 280, K, 2) for i in range(7)) + sm(280, 172, 'calandria tubes', K)
    s += rc(194, 100, 172, 60, 'rgba(184,123,20,.10)', 'none') + p('M196 150q14-8 28 0t28 0t28 0t28 0t28 0t28 0', '#4C8FB0', w=1.5)
    s += ar(280, 80, 280, 40, R) if False else p('M280 80V64H400', R, w=3, x='marker-end="url(#r)"') + lb(410, 70, 'vapor m_v', R, 'start')
    s += ar(60, 220, 168, 220, G, w=3) + lb(60, 206, 'feed m_1, x_1', G, 'start')
    s += ar(450, 230, 362, 230, R, w=3) + lb(452, 222, 'steam m_s', R, 'start') + ar(362, 268, 450, 268, M, w=2) + lb(452, 276, 'condensate', M, 'start')
    s += p('M280 360V390H380', O, w=3, x='marker-end="url(#o)"') if False else ar(280, 362, 280, 388, O, w=3) + lb(300, 382, 'thick liquor m_2, x_2', O, 'start')
    return s
D['pp-ev-mass'] = (evap(), None)
D['pp-ev-enth'] = (evap(('cal',)), None)
D['pp-ev-solids'] = (evap(), None)
D['pp-ev-se'] = (evap(), None)
D['pp-ev-cal'] = (evap(('cal',)), None)

# =============================== ELEVATORS ===============================
def elevator(kind):
    s = rc(150, 70, 260, 260, 'none', K, 0, 3) + rc(190, 120, 180, 190, W, K, 4) + ln(280, 70, 280, 120, K, 3)
    s += poly([(190, 340), (370, 340), (400, 360), (220, 360)], SAND) if False else ''
    for i in range(4):
        x = 215 + i*42
        s += ci(x, 235, 11, H, K) + rc(x-12, 248, 24, 56, H, K, 8)
    if kind == 'cap': s += lb(470, 220, 'W rated load', R, 'start').replace('x="470"', 'x="420"') + sm(470, 246, '÷ 150 lb each', M, 'start').replace('x="470"', 'x="420"')
    else: s += dim(190, 370, 352, 'platform area A', G, off=22) + sm(470, 200, 'rated load W', R, 'start').replace('x="470"', 'x="420"')
    return s
D['md-wr-el-cap'] = (elevator('cap'), None)
D['md-wr-el-si1'] = (elevator('si'), None)
D['md-wr-el-us1'] = (elevator('us'), None)

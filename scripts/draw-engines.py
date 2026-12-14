import re
fl=open('scripts/draw-flow.py').read();exec(fl.split('\nP={')[0]);exec('def save'+fl.split('def save')[1].split('for F,d in [(P')[0])
def st(x,y,l): return ci(x,y,11,W,K)+t(x,y+5,l,K,14)
def box(x,y,w,h,l,on=False,f=W): return rc(x,y,w,h,f,K,8)+(rc(x,y,w,h,H,K,8) if on else '')+t(x+w/2,y+h/2+6,l,K,16)
def eng(a,b,c,cap): return box(200,160,160,110,'diesel engine',True)+ar(60,215,198,215,G)+t(60,200,a,G,18,a='start')+ar(362,215,500,215,R)+t(500,200,b,R,18,a='end')+(ar(280,272,280,340,O)+t(295,315,c,O,17,a='start') if c else '')+n(280,405,cap)
def hx(a,b,c,d,l,cap): return box(160,160,240,100,l,False,'#E3EEF2')+ar(60,190,158,190,R)+t(20,175,a,R,17,a='start')+ar(402,190,500,190,R)+t(540,175,b,R,17,a='end')+ar(60,235,158,235,G)+t(20,262,c,G,17,a='start')+ar(402,235,500,235,G)+t(540,262,d,G,17,a='end')+n(280,405,cap)
def gt(hl,cap,extra=''):
    return (p('M90 180L190 215V285L90 320Z',K,W,2)+(p('M90 180L190 215V285L90 320Z',K,H,2) if 'c' in hl else '')+p('M370 215L470 180V320L370 285Z',K,W,2)+(p('M370 215L470 180V320L370 285Z',K,H,2) if 't' in hl else '')
      +t(140,256,'comp',K,16)+t(420,256,'turbine',K,16)+p('M190 250H370',K,w=6)+box(220,90,120,60,'combustor','b' in hl)+p('M165 207V120H220M340 120H395V207',K,w=2)
      +ar(30,300,88,300,G)+st(55,300,'1')+st(165,165,'2')+st(395,165,'3')+ar(472,300,530,300,R)+st(505,300,'4')+extra+n(280,405,cap))
def ts(cap,extra): return axes('s','T')+extra+n(280,405,cap)
def cyc(kind,cap,mark=''):
    A,B,C,D=(160,290),(160,190),(160,90),(450,330)
    if kind=='otto': d='M450 310C330 300 220 260 170 200V90C220 160 330 230 450 250Z';q=[('1',450,310),('2',170,200),('3',170,90),('4',450,250)]
    elif kind=='diesel': d='M450 310C330 300 220 240 170 110H260C300 180 360 230 450 250Z';q=[('1',450,310),('2',170,110),('3',260,110),('4',450,250)]
    elif kind=='dual': d='M450 310C330 300 220 260 170 180V100H260C300 170 360 220 450 250Z';q=[('1',450,310),('2',170,180),('3',170,100),('4',260,100),('5',450,250)]
    elif kind=='stirling': d='M430 300C330 290 240 260 170 200V90C240 170 330 210 430 220Z';q=[('1',430,300),('2',170,200),('3',170,90),('4',430,220)]
    else: d='M450 300C340 290 220 230 170 110H300C330 170 380 200 500 215V300Z';q=[('1',450,300),('2',170,110),('3',300,110),('4',500,215)]
    return p(d,'none',H)+axes('V','P')+p(d,R,w=3)+''.join(ci(x,y,5,R)+t(x+(-16 if x<200 else 16),y+(-6 if y<250 else 18),l) for l,x,y in q)+mark+n(280,405,cap)
def piston(l,cap,note=''): return cylh(cap,l).replace('N rpm',note)
D={
'vd':('V_D = (π/4) D^2 L N n_c n_p',cylh('times n_c cylinders, n_p power faces','stroke L')),
'piston-v':('v = 2LN',piston('L','piston travels 2L per revolution','N rpm')+ar(180,120,340,120,G,True)),
'pind':('P_{ind} = P_{mi} V_D',card('mean pressure acting over the swept volume',dim(170,450,330,'')+t(330,322,'V_D',G)+p('M170 210H450',O,w=2)+t(480,215,'P_{mi}',O))),
'pmi':('P_{mi} = A_c S_c / L_c',card('A_c: card area; S_c: spring scale',dim(170,450,330,'')+t(330,322,'L_c',G)+t(262,285,'A_c',R))),
'pb-torque':('P_b = 2πTN',disc(280,210,90,'brake / dynamometer',True)+p('M280 210H480',K,w=8)+ar(470,220,470,290,R)+t(470,315,'F',R)+t(440,190,'T = F × arm',G,17)+n(280,385,'N in rev/s')),
'pb-mep':('P_b = P_{mb} V_D',eng('P_{mb} V_D','P_b','','brake mean effective pressure')),
'fp':('FP = P_{ind} - P_b',bar([('brake P_b',350,H),('friction FP',120,'#ECEAE2')],180,70,50)+dim(50,520,140,'P_{ind}',R)+n(280,320,'power lost between cylinder and shaft')),
'em':('e_m = P_b/P_{ind} = P_{mb}/P_{mi}',chain([1],['cylinder','engine','shaft'],'shaft power over indicated power',['P_{ind}','P_b'])),
'ev':('e_v = V_a / V_D',tank(90,130,150,170,12,'air drawn V_a')+t(280,225,'÷',K,40)+rc(320,130,150,170,W,K,12)+t(395,332,'swept V_D')),
'eth':('e_{tb} = P_b / (m_f Q_h)',eng('m_f Q_h','P_b','losses','brake thermal efficiency')),
'eeng':('e_{eb} = e_{tb} / e',bar([('actual e_{tb}',260,H)],140,60,70)+bar([('ideal cycle e',420,'#E3EEF2')],240,60,70)+n(280,345,'engine efficiency: actual over ideal')),
'sfc':('SFC = m_f/P × 3600',eng('fuel m_f','power P','','fuel burned per kWh')),
'hr':('HR = m_f Q_h/P × 3600',eng('heat m_f Q_h','power P','','heat supplied per kWh')),
'whb':('m_s(h_s - h_f) = m_g C_{pg}(t_{g,in} - t_{g,out})',hx('gas t_{g,in}','t_{g,out}','water h_f','steam h_s','waste heat boiler','heat lost by exhaust = heat gained by steam')),
'jw':('m_{jw} ΔT_{jw} = m_w ΔT_w',hx('jacket water m_{jw}','cooled','raw water m_w','warmed','heat exchanger','same C_p on both sides cancels')),
'alt-p':('P_h = P_s (P/29.92) √(T/520)',p('M40 340L210 130L300 260L380 180L520 340Z',K,H)+box(175,95,80,36,'engine')+t(215,80,'P_h at site',R,17)+box(60,300,80,36,'engine')+t(100,365,'P_s standard',G,17)+n(280,405,'P in inHg, T in °R')),
'alt-std':('P = 29.92 - h/1000',p('M80 340L320 110L520 340Z',K,H)+dim(80,320,362,'')+ar(320,340,320,112,G,True)+t(340,230,'h, ft',G,17,a='start')+t(150,100,'P drops 1 inHg per 1000 ft',R,17)),
}
G_={
'wc':('W_c = m_a(h_2 - h_1)',gt('c','work to compress 1 to 2')),
'wt':('W_t = m_g(h_3 - h_4)',gt('t','turbine work from 3 to 4')),
'qa':('Q_A = m_g(h_3 - h_2)',gt('b','fuel heat added 2 to 3')),
'wnet':('W_{net} = W_t - W_c - W_{aux}',bar([('W_c',220,'#DCEBE3'),('aux',60,'#ECEAE2'),('W_{net}',190,H)],180,70,45)+dim(45,515,140,'W_t',R)),
'ecomp':('e_{comp} = (T_{2s}-T_1)/(T_{2a}-T_1)',ts('ideal rise over actual rise',p('M160 300V140',G,w=3)+p('M160 300L320 100',R,w=3,x='stroke-dasharray="7 4"')+pt(160,300,'1',-18,8)+pt(160,140,'2s',-22,0)+pt(320,100,'2a',24,0))),
'eturb':('e_{turb} = (T_3-T_{4a})/(T_3-T_{4s})',ts('actual drop over ideal drop',p('M160 100V300',G,w=3)+p('M160 100L320 250',R,w=3,x='stroke-dasharray="7 4"')+pt(160,100,'3',-18,0)+pt(160,300,'4s',-22,0)+pt(320,250,'4a',26,8))),
'eth':('e_{th} = (W_{ta}-W_{ca}-W_{aux})/(m_f Q_h)',gt('tb','actual net work over fuel heat',t(280,75,'m_f Q_h',R,17))),
'regen-eff':('ε = (h_5 - h_2)/(h_4 - h_2)',hx('exhaust h_4','out','air h_2','heated h_5','regenerator','heat recovered over maximum possible')),
'regen-e':('e_{regen} = 1 - (T_1/T_3) r_p^{(k-1)/k}',gt('b','exhaust preheats the air before the combustor',p('M500 290V70H165V115',O,w=3,x='stroke-dasharray="6 4"')+t(330,62,'regenerator loop',O,15))),
'intercool':('P_2/P_1 = P_4/P_3 = √r_p',re.sub(r'>(P|T)<tspan[^>]*>[1xd]</tspan>',lambda m,c=iter('1234'):'>P<tspan baseline-shift="sub" font-size="70%">'+next(c)+'</tspan>',stages('i','equal pressure ratio in both stages'))),
'thrust':('F = m(v_{exit} - v_{inlet})',p('M150 160H380L430 190V250L380 280H150Z',K,H)+t(280,227,'jet engine')+ar(40,220,148,220,G)+t(80,205,'v_{inlet}',G)+ar(432,220,540,220,R)+t(490,205,'v_{exit}',R)+ar(260,120,140,120,O)+t(285,126,'F',O)),
'jet-p':('W_p = F v_{aircraft}',p('M120 210Q180 180 420 195L470 210L420 225Q180 240 120 210ZM260 200L210 130H250L330 196M260 222L210 290H250L330 224',K,H)+ar(470,210,540,210,G)+t(500,190,'v',G)+ar(300,330,200,330,R)+t(325,336,'F',R)),
'nhr':('NHR = 3600 / e_{tc}',bar([('heat in: 3600/e_{tc} kJ',420,H)],120,70,70)+ar(280,195,280,245,K)+bar([('1 kWh out',200,'#E3EEF2')],250,70,180)),
}
dc=lambda k,cap,m='':cyc(k,cap,m)
C={
'vd':('V_d = (π/4) D^2 L',piston('stroke L','swept volume of one cylinder')),
'rk':('r_k = (V_d+V_c)/V_c = (1+c)/c',card('compression ratio from clearance c',dim(220,450,330,'')+t(335,322,'V_d',G)+dim(90,220,330,'')+t(155,322,'V_c',R),False)),
'mep':('MEP = W_{net}/V_d',dc('otto','same work as a flat pressure over V_d',p('M170 215H450',O,w=3)+t(485,220,'MEP',O,17))),
't2':('T_2 = T_1 r_k^{k-1}',dc('otto','isentropic compression 1 to 2')),
'otto-e':('e_{Otto} = 1 - 1/r_k^{k-1}',dc('otto','Otto: heat added and rejected at constant V')),
'otto-qa':('Q_A = mC_v(T_3 - T_2)',dc('otto','constant-volume heat addition',ar(80,145,162,145,R)+t(120,130,'Q_A',R,17))),
'diesel-rc':('r_k = r_e r_c',dc('diesel','r_c: cutoff 2 to 3; r_e: expansion 3 to 4')),
'diesel-e':('e_{Diesel} = 1 - (1/r_k^{k-1}) (r_c^k-1)/[k(r_c-1)]',dc('diesel','Diesel: heat added at constant P, 2 to 3')),
'dual-e':('e_{Dual}: uses r_k, r_p, r_c, k',dc('dual','Dual: heat at constant V, then constant P')),
'dual-qa':('Q_{AT} = mC_v(T_3-T_2) + mC_p(T_4-T_3)',dc('dual','2 to 3 at constant V, 3 to 4 at constant P')),
'stirling-e':('e = 1 - T_L/T_H = e_{Carnot}',dc('stirling','two isotherms, two constant-volume legs',t(330,180,'T_H',R)+t(280,310,'T_L',G))),
'brayton-tp':('T_2/T_1 = T_3/T_4 = r_p^{(k-1)/k}',dc('brayton','two isentropes between the same pressures')),
'brayton-e':('e_{Brayton} = 1 - 1/r_p^{(k-1)/k}',dc('brayton','Brayton: heat in and out at constant P')),
'brayton-opt':('T_2 = T_4 = √(T_1 T_3)',dc('brayton','condition for maximum net work')),
'bwr':('BWR = W_c / W_t',gt('ct','share of turbine work used by the compressor')),
}
import os
for F,d in [(D,'pp-diesel'),(G_,'pp-gas-turbine'),(C,'pp-gas-cycles')]:
    fs=sorted(os.listdir('diagrams/formulas/power-plant/'+d));pre=fs[0][:6]
    print(d,pre,len(F),len(fs),[f for f in fs if f[6:-4] not in F]);save(F,d,pre)

import re,os
fl=open('scripts/draw-flow.py').read();exec(fl.split('\nP={')[0]);exec('def save'+fl.split('def save')[1].split('for F,d in [(P')[0])
WA='#E3EEF2'
def lb(x,y,s,c=K,a='middle'): return t(x,y,s,c,18,a=a)
def psy(cap,extra): return ar(70,340,490,340,K)+ar(490,340,490,70,K)+lb(470,368,'t_{db}')+lb(522,85,'W')+p('M80 320Q300 280 440 80',G,w=3)+lb(295,200,'RH 100%',G,'end')+extra+n(280,405,cap)
def dot(x,y,l,c=R,dx=14,dy=18): return ci(x,y,6,c)+lb(x+dx,y+dy,l,c)
A=dot(410,230,'a');B=dot(250,292,'b')
def ahu(hl,cap):
    c=lambda k:R if k in hl else K
    return rc(230,170,90,90,H,K,8)+lb(275,222,'coil')+rc(390,150,110,130,WA,K,8)+lb(445,222,'room')+ar(70,215,228,215,c('o'))+lb(90,195,'3 outdoor',c('o'),'start')+ar(322,215,388,215,c('s'))+lb(355,195,'1',c('s'))+p('M445 150V90H180V210',c('r'),w=3,x='marker-end="url(#r)"' if 'r' in hl else 'marker-end="url(#k)"')+lb(330,78,'2 return',c('r'))+lb(195,248,'4 mixed',c('m'))+n(280,405,cap)
def chim(cap,extra): return p('M230 340L250 90H320L340 340Z',K,H)+rc(110,260,110,80,W)+flame(165,335,.9)+p('M220 320H260',O,w=6)+p('M285 80c-30-20 25-25 0-35',M,w=2)+extra+n(280,405,cap)
def dam(hl,cap,extra=''):
    return rc(40,100,120,110,WA,'none')+p('M40 210H160V90L200 340H40Z',K,'#ECEAE2',2)+p('M40 100H160',G,w=2)+p('M165 180L330 300',R if 'p' in hl else K,w=10)+disc(360,305,34,'turbine',True)+rc(420,270,90,65,H if 'g' in hl else W,K,8)+lb(465,310,'gen')+p('M394 305H420',K,w=5)+rc(300,378,230,12,WA,'none')+extra+n(280,405,cap)
def heads(k): return p('M160 100H300M330 378H240',M,x='stroke-dasharray="4 4"')+ar(270,104,270,374,R,True)+lb(285,190,k,R,'start')
def load(cap,extra): return axes('time','kW')+p('M90 290Q140 280 170 220T260 190T330 120T400 230T470 260',R,w=3)+extra+n(280,405,cap)
def hl_(y,l,c): return p(f'M90 {y}H470',c,x='stroke-dasharray="7 4"')+lb(505,y+5,l,c)
PL=hl_(120,'PL',R);AL=hl_(215,'AL',G);PC=hl_(80,'PC',O)
def wind(cap,extra): return p('M192 215L185 345H205L198 215',K,'#ECEAE2')+''.join(f'<g transform="rotate({a} 195 210)">'+p('M195 210Q180 150 195 80Q210 150 195 210Z',K,W)+'</g>' for a in(0,120,240))+ci(195,210,10,'#8a867c')+''.join(ar(30,y,110,y,G) for y in(150,210,270))+lb(50,130,'v_a',G)+extra+n(280,405,cap)
sw=ci(195,210,132,'none',R)+dim(63,327,370,'').replace('></text>','></text>')
AC={
'w':('W = 0.622 P_v/(P_t - P_v)',psy('kg water vapor per kg dry air',A+p('M416 230H488',R,x='stroke-dasharray="5 5"')+lb(515,235,'W',R))),
'rh':('RH = P_v/P_{sat}',bar([('actual P_v',250,H)],140,60,80)+bar([('saturation P_{sat}, same t',400,WA)],240,60,80)+n(280,345,'how full the air is of vapor')),
'v':('v = R_a(t_{db}+273)/(P_t - P_v)',tank(180,100,200,200,16,'moist air holding 1 kg dry air')+n(280,385,'v: volume per kg of dry air')),
'h':('h = C_p t_{db} + W h_g',bar([('dry air C_p t',270,H),('vapor W h_g',180,WA)],180,70,55)+dim(55,505,140,'h',R)+n(280,320,'sensible part plus the vapor part')),
'mix':('m_1h_1 + m_2h_2 = (m_1+m_2)h_3',psy('mixed state 3 lies on the line from 1 to 2',p('M200 320L430 200',K,w=2)+dot(200,320,'1',R,-16,-6)+dot(430,200,'2')+dot(323,256,'3',G,0,-12))),
'bfc':('BF = (t_b - t_{coil})/(t_a - t_{coil})',psy('share of air that bypasses the coil surface',p('M180 312L410 230',K,w=2)+A+B+dot(180,312,'coil',G,-4,-16))),
'cf':('CF = 1 - BF',bar([('contacted: CF',330,H),('bypass: BF',120,'#ECEAE2')],180,70,55)+dim(55,505,140,'all air = 1',R)),
'qt':('Q_t = m_a(h_a - h_b)',psy('total cooling: enthalpy drop from a to b',p('M410 230L250 292',R,w=3)+A+B)),
'qs':('Q_s = m_s C_{pa}(t_2 - t_1)',psy('sensible: temperature changes, W stays',ar(230,270,420,270,R)+dot(230,270,'1')+dot(420,270,'2'))),
'ql':('Q_L = m_s h_v(W_2 - W_1)',psy('latent: moisture changes, temperature stays',ar(400,310,400,170,R)+dot(400,310,'1')+dot(400,170,'2',R,18,0))),
'shr':('SHR = Q_s/(Q_s + Q_L)',psy('slope of the process line',p('M220 300H410V180Z',K,H)+lb(315,325,'Q_s',G)+lb(440,250,'Q_L',O))),
'recirc-mix':('m_o h_3 + m_r h_2 = m_s h_4',ahu('orm','outdoor plus return air makes mixed air 4')),
'recirc-qre':('Q_{RE} = m_s(h_4 - h_1)',ahu('sm','coil load: mixed air 4 cooled to 1')),
'qv':('Q_v = m_o(h_3 - h_1)',ahu('os','ventilation load from the outdoor air')),
}
CH={
'rho':('ρ_g = P/(R_g T_g)',chim('hot gas is lighter than outside air',lb(440,160,'ρ_g, T_g, P'))),
'q':('Q = m_gR_gT_g/P = (π/4)D^2 v',chim('gas volume flow sets the diameter',dim(250,320,60,'').replace('></text>','></text>')+lb(355,70,'D')+ar(285,230,285,130,R)+lb(305,185,'v',R))),
'tga':('T_{ga} = (T_1 + T_2)/2',chim('average gas temperature over the height',lb(365,325,'T_1 base',R,'start')+lb(345,100,'T_2 top',G,'start'))),
'hw':('h_w = (ρ_a - ρ_g)H',chim('density difference times height gives draft',ar(380,338,380,94,K,True)+lb(400,220,'H')+lb(465,150,'ρ_a outside',G)+lb(285,200,'ρ_g',R))),
'hse':('h_{SE} = h_w/γ_{ga}',chim('draft as a column of the gas itself',lb(440,200,'h_w → h_{SE}',R))),
'ha':('h_a = h_w - h_f',bar([('available h_a',310,H),('friction h_f',130,'#ECEAE2')],180,70,60)+dim(60,500,140,'theoretical h_w',R)),
'vt':('v_t = √(2g h_{SE})',chim('ideal gas velocity, no losses',ar(285,230,285,110,R)+lb(385,130,'v_t',R))),
'va':('v_a = C_v v_t',bar([('actual v_a',300,H)],150,60,60)+bar([('theoretical v_t',420,WA)],240,60,60)+n(280,350,'C_v: velocity coefficient')),
'hf':('h_f = Kv^2/2g',chim('gas rubbing on the wall loses head',ar(285,250,285,130,G)+lb(305,190,'v',G)+lb(410,160,'h_f, K',O))),
}
HY={
'hg':('h_g = h_{hw} - h_{tw}',dam('','gross head: headwater minus tailwater',heads('h_g'))),
'hnet':('h_{net} = h_g - h_f',dam('p','penstock friction h_f reduces the head',heads('h_g')+lb(225,285,'h_f',R))),
'pw':('P_w = Qγ h_{net}',dam('p','water power from flow and net head',heads('h_{net}')+lb(215,200,'Q'))),
'pgen':('P_{gen} = Qγ h_{net}(e_t e_{gen})',dam('g','water power less turbine and generator losses',lb(360,250,'e_t',G)+lb(465,250,'e_{gen}',G))),
'ns-eng':('N_s = N√HP/h_{net}^{5/4}',disc(280,200,100,'turbine runner: N, HP',True)+n(280,385,'specific speed, English units')),
'ns-si':('N_s = 0.2623 N√kW/h_{net}^{5/4}',disc(280,200,100,'turbine runner: N, kW',True)+n(280,385,'specific speed, SI input')),
'sync':('N = 120f/P_o',rc(180,110,200,200,H,K,100)+ci(280,210,55,W)+lb(280,135,'N')+lb(280,295,'S')+lb(205,217,'S')+lb(355,217,'N')+lb(280,217,'rotor')+n(280,385,'P_o poles, f in Hz, N in rpm')),
'heff':('h_{eff} = P/γ + v^2/2g',dam('p','head measured at the turbine inlet',ci(300,278,7,R)+lb(345,250,'P, v',R))),
'phi':('Φ = v_p/v_j = πDN/√(2gh)',disc(330,215,85,'runner, D, N',True)+ar(60,130,325,130,G)+lb(120,115,'jet v_j',G)+ar(420,180,420,290,R)+lb(455,240,'v_p',R)),
'eh':('e_h = h_w/h_{net}',bar([('used by runner h_w',330,H),('lost',110,'#ECEAE2')],180,70,60)+dim(60,500,140,'h_{net}',R)),
}
VL={
'al':('AL = kWh/hrs',load('flat load giving the same energy',AL)),
'lf':('LF = AL/PL',load('average load over peak load',AL+PL)),
'cf':('CF = AL/PC',load('average load over plant capacity',AL+PC)),
'uf':('UF = Annual kWh/(PC·n_o)',load('energy made over capacity times hours run',PC+p('M90 290Q140 280 170 220T260 190T330 120T400 230T470 260V340H90Z','none',H))),
'rop':('ROP = PC - PL',load('spare capacity above the peak',PC+PL+ar(200,84,200,116,K,True))),
'utf':('UTF = PL/PC',load('how much of the capacity the peak uses',PL+PC)),
'df':('DF = kW_{max}/kW_{connected}',bar([('max demand',270,H)],150,60,60)+bar([('total connected load',440,WA)],240,60,60)+n(280,350,'not everything runs at once')),
'dif':('DiF = Σ kW_{max,i}/kW_{max,sim}',bar([('max A',150,H),('max B',150,WA),('max C',140,'#ECEAE2')],140,60,60)+bar([('simultaneous max',320,H)],240,60,60)+n(280,350,'individual peaks do not coincide')),
}
WI={
'area':('A = (π/4)D^2',wind('area swept by the blades',ci(195,210,132,'none',R)+ar(328,210,328,80,R)+lb(400,150,'A, D',R))),
'mdot':('m = ρ_a A v_a',wind('air mass crossing the rotor each second',ci(195,210,132,'none',R)+lb(410,215,'ρ_a, A',R))),
'pw':('P_w = ρ_a A v_a^3/2',wind('power in the wind: cube of speed',ar(340,210,460,210,R)+lb(440,190,'P_w',R))),
'betz':('P_{w,max} = C_{p,max} ρ_a A v_a^3/2',wind('Betz limit: C_{p,max} = 16/27',ar(340,210,460,210,R)+lb(420,185,'at most 59%',R))),
'rho':('ρ_a = P/(RT)',wind('air density from site pressure and temperature',lb(440,215,'P, T, R'))),
'pout':('P_{out} = C_p (ρ_a A v_a^3/2)',wind('rotor captures only the fraction C_p',ar(340,210,460,210,R)+lb(435,190,'P_{out}',R))),
}
for F,d in [(AC,'pp-aircon'),(CH,'pp-chimney'),(HY,'pp-hydro'),(VL,'pp-var-load'),(WI,'pp-wind')]:
    fs=sorted(os.listdir('diagrams/formulas/power-plant/'+d));pre=fs[0][:6]
    print(d,len(F),len(fs),[f for f in fs if f[6:-4] not in F]);save(F,d,pre)

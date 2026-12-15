import re,os
fl=open('scripts/draw-flow.py').read();exec(fl.split('\nP={')[0]);exec('def save'+fl.split('def save')[1].split('for F,d in [(P')[0])
WA='#E3EEF2'
def lb(x,y,s,c=K,a='middle'): return t(x,y,s,c,18,a=a)
def io(name,cap,L='',R_='',T='',B='',L2='',R2=''):
    s=rc(200,150,160,130,H,K,14)+lb(280,222,name)
    for l,y in((L,190),(L2,245)):
        if l: s+=ar(60,y,198,y,G)+lb(30,y-12,l,G,'start')
    for l,y in((R_,190),(R2,245)):
        if l: s+=ar(362,y,500,y,R)+lb(530,y-12,l,R,'end')
    if T: s+=ar(280,75,280,148,O)+lb(295,100,T,O,'start')
    if B: s+=ar(280,282,280,355,O)+lb(295,335,B,O,'start')
    return s+n(280,405,cap)
def parts(a,al,b,bl,total,cap): return bar([(al,a,H),(bl,450-a,WA)],180,70,55)+dim(55,505,140,total,R)+n(280,320,cap)
def ratio(a,b,cap): return bar([(a,a and 260,H)],130,65,150)+p('M120 230H440',K,w=3)+bar([(b,400,WA)],265,65,80)+n(280,375,cap)
def dc(cap,hl='',sh=False,se=False):
    c=lambda k:R if k in hl else K
    s=p('M130 120H450V310H130Z',K,w=2)+ci(130,215,42,W)+(ci(130,215,42,H) if 'a' in hl else '')+lb(130,222,'E',c('a'))
    s+=rc(230,105,90,30,W,c('r'),4)+lb(275,90,'R_a',c('r'))+rc(428,170,44,90,H if 'l' in hl else W,c('l'),6)+lb(505,222,'load')+lb(398,222,'V_L',G)+ar(345,120,385,120,R)+lb(365,105,'I_a',R)
    if sh: s+=p('M350 120V170M350 260V310',K,w=2)+rc(333,170,34,90,W,c('s'),4)+lb(305,222,'R_{sh}',c('s'))
    if se: s+=rc(160,105,56,30,W,c('e'),4)+lb(188,160,'R_{se}',c('e'))
    return s+n(280,405,cap)
def mach(cap,l): return ci(280,215,125,'#ECEAE2')+ci(280,215,88,H)+''.join(ci(280+x,215+y,9,W) for x,y in[(62,0),(44,44),(0,62),(-44,44),(-62,0),(-44,-44),(0,-62),(44,-44)])+lb(280,222,'armature')+rc(235,60,90,28,WA,K,4)+lb(280,81,'N pole')+rc(235,344,90,28,WA,K,4)+lb(280,365,'S pole')+lb(470,222,l,R)+n(280,405,cap)
def droop(cap,l): return axes('I','V')+p('M90 130L440 200',R,w=3)+pt(90,130,'no load',60,-4)+pt(440,200,'full load',0,28)+lb(280,260,l,G)+n(280,405,cap)
def sun(cap,extra): return ci(90,110,45,'#F6DFA0',O)+lb(90,180,'T_s',O)+''.join(ar(140,y,255,y+55,O) for y in(95,130,165))+p('M250 280L330 140L370 160L290 300Z',K,H)+extra+n(280,405,cap)
def found(cap,hl,extra=''):
    return rc(210,110,140,60,'#ECEAE2',K,4)+lb(280,148,'machine')+p('M185 170H375L440 320H120Z',K,H)+p('M235 150V285M325 150V285',R if hl=='b' else K,w=4)+extra+n(280,405,cap)
def geo(cap,hl):
    s=''
    for i,(x,y,l) in enumerate([(40,260,'well'),(170,140,'separator'),(310,140,'turbine'),(430,260,'condenser')]):
        s+=rc(x,y,100,70,H if str(i) in hl else W,K,10)+lb(x+50,y+42,l)
    s+=ar(90,258,168,190,G)+ar(272,175,308,175,G)+ar(412,190,480,258,G)+ar(220,212,220,340,O)+lb(235,335,'hot water',O,'start')
    return s+st(128,225,'1')+st(290,175,'3')+st(450,225,'4')+st(220,260,'2')+n(280,405,cap)
def st(x,y,l): return ci(x,y,11,W,K)+t(x,y+5,l,K,14)
AD={
'ohm':('E = IR',dc('voltage drives current through resistance','ar')),
'pow':('P = IE = I^2R = E^2/R',dc('power delivered to the load','l')),
'res':('R = ρL/A',rc(100,170,340,80,H,K,40)+ci(440,210,40,WA)+dim(100,440,290,'L')+lb(440,218,'A')+lb(270,145,'conductor, ρ')+n(280,405,'longer: more R; thicker: less R')),
'cm':('CM = d^2',ci(280,215,100,H)+dim(180,380,345,'d in mils')+n(280,405,'circular mil area of a round wire')),
'temp':('R_2 = R_1[1 + α(t_2 - t_1)]',axes('t','R')+p('M110 280L450 130',R,w=3)+pt(180,249,'R_1 at t_1',20,28)+pt(380,161,'R_2 at t_2',-40,-14)+n(280,405,'resistance rises with temperature')),
'emf':('E = PNZΦ/60a',mach('generator: P poles, Z conductors, a paths','E out')),
'eb':('E_b = PNZΦ/60a',mach('motor: rotation induces a back emf','E_b')),
'paths':('a_{lap} = mP',mach('lap winding: paths grow with poles','a paths')),
'wave':('a_{wave} = 2m',mach('wave winding: paths independent of poles','a paths')),
'torque':('T = PZΦI_a/2πa',mach('current in conductors makes torque','T')),
'shunt-e':("E = V_L + I_aR_a'",dc('generated voltage covers load plus armature drop','ar',True)),
'shunt-i':('I_a = I_L + I_{sh}',dc('armature current splits to field and load','s',True)),
'lshunt':("E = V_L + I_a(R_a' + R_{se})",dc('compound machine adds a series field drop','re',True,True)),
'mvolt':("E_b = V_s - I_aR_a'",dc('motor: supply minus armature drop','ar')),
'start':("R = V_s/I_{as} - R_a'",dc('extra resistance limits starting current','r')),
'eff':('e = P_L/(P_L + P_{losses})',parts(350,'P_L',0,'losses','input','output over input')),
'emax':('e_{max} = P_L/(P_L + 2P_k)',parts(330,'P_L',0,'2 P_k','input','variable loss equals constant loss P_k')),
'vr':('%VR = (V_{NL}-V_{FL})/V_{FL} × 100',droop('generator: voltage falls with load','V_{NL} to V_{FL}')),
'droop':('ΔV/ΔI = %VR·V_{FL}/(100 I_{FL})',droop('slope of the load line','ΔV / ΔI')),
'nr':('%NR = (N_{NL}-N_{FL})/N_{FL} × 100',droop('motor: speed (vertical) falls with load','N_{NL} to N_{FL}').replace('>V<','>N<')),
'hp':('HP = 2πTN/33,000',disc(280,210,90,'shaft, N',True)+ar(280,210,460,210,R)+lb(430,190,'T',R)+n(280,385,'T in lb-ft, N in rpm')),
}
CB={
'wgt':('W_{gt} = m_gC_{pg}(T_3-T_4) - m_aC_{pa}(T_2-T_1)',parts(150,'compressor',0,'net W_{gt}','turbine work','turbine output minus compressor input')),
'qexh':('Q_{exh} = m_gC_{pg}(T_4-T_0)',io('gas turbine','heat still in the exhaust above ambient T_0','air T_0','T_4')),
'hrsg-bal':('m_gC_{pg}(T_4-T_5) = m_s(h_s-h_b)',io('HRSG','gas gives up what the steam gains','gas T_4','gas T_5',L2='water h_b',R2='steam h_s')),
'hrsg-eff':('e_{HRSG} = Q_{HRSG}/Q_{exh}',parts(330,'recovered',0,'to stack','Q_{exh}','share of exhaust heat recovered')),
'hrsg-eps':('ε = (T_4-T_5)/(T_4-T_0)',io('HRSG','actual gas cooling over the most possible','T_4','T_5')),
'wst':('W_{st} = m_s(h_s-h_b)e_t - W_p',io('steam turbine','turbine output minus pump work','steam h_s','h_b',B='W_{st}')),
'est':('e_{st} = W_{st}/Q_{HRSG}',parts(180,'W_{st}',0,'rejected','Q_{HRSG}','bottoming cycle efficiency')),
'ecc':('e_{cc} = e_{gt} + (1-e_{gt})e_{HRSG}e_{st}',parts(200,'gas e_{gt}',0,'left for steam','fuel heat = 1','the steam cycle works on the remainder')),
'ecc-ideal':('e_{cc,ideal} = e_{gt} + e_{st} - e_{gt}e_{st}',parts(200,'e_{gt}',0,'(1-e_{gt}) e_{st}','combined','all exhaust heat recovered')),
}
DR={
'gw':('m_{GW} = m_M + m_{BD}',parts(160,'water m_M',0,'bone dry m_{BD}','gross weight m_{GW}','wet material is water plus solids')),
'm':('M = m_M/m_{GW} = R/(1+R)',parts(160,'m_M',0,'m_{BD}','m_{GW}','M: moisture, wet basis')),
'r':('R = m_M/m_{BD} = M/(1-M)',ratio('m_M','m_{BD}','R: regain, dry basis')),
'bd':('m_{BD} = m_{GW}(1-M)',parts(160,'M',0,'1 - M','m_{GW}','bone dry mass stays constant')),
'mr':('m_R = m_{GW4} - m_{GW5} = m_a(W_3-W_2)',io('dryer','water lost by product is gained by air','air W_2','air W_3',T='feed m_{GW4}',B='product m_{GW5}')),
'qsup':('Q_{sup} = m_a(h_2-h_1)',io('air heater','heat added to the drying air','air h_1','air h_2',B='Q_{sup}')),
'eff':('e = Q_{material}/Q_{sup} × 100',parts(280,'used by material',0,'lost','Q_{sup}','useful share of heat supplied')),
}
EV={
'mass':('m_1 = m_2 + m_v',io('evaporator','mass in equals mass out','feed m_1','vapor m_v',R2='thick m_2')),
'solids':('m_1x_1 = m_2x_2 + m_vx_v',io('evaporator','dissolved solids are conserved','m_1, x_1','m_v, x_v',R2='m_2, x_2')),
'enth':('m_1h_1 + m_sh_g = m_vh_v + m_sh_f + m_2h_2',io('evaporator','energy in equals energy out','m_1h_1','m_vh_v',L2='m_sh_g',R2='m_2h_2',B='m_sh_f')),
'cal':('Q = UA(T_s - T) = m_sh_{fg}',io('calandria','condensing steam heats the boiling liquid','steam T_s','condensate',T='liquid at T')),
'se':('SE = m_v/m_s',ratio('vapor m_v','steam m_s','steam economy')),
}
FD={
'len':('L = L_b + 2c',found('clearance c on both ends of the bedplate','',dim(210,350,70,'L_b')+lb(150,190,'c',R)+lb(410,190,'c',R))),
'htrap':('h = 2V_f/((a+b)L)',found('trapezoid block: top a, bottom b','',lb(280,192,'a',R)+lb(280,345,'b',R)+ar(470,172,470,318,K,True)+lb(490,250,'h'))),
'hblock':('h = V_f/(aL)',rc(170,130,220,180,H)+lb(280,340,'a')+ar(420,132,420,308,K,True)+lb(440,225,'h')+n(280,405,'rectangular block, length L into page')),
'vf':('V_f = W_f/ρ',found('volume of concrete from its weight','',lb(280,260,'V_f, W_f, ρ'))),
'wf':('W_f = e W_e√N',found('foundation weight from engine weight and speed','',lb(440,130,'W_e at N',R))),
'sb':('S_b = FS (W_m + W_f)/(bL)',found('soil pressure under the base','',''.join(ar(x,375,x,325,R) for x in range(150,430,45))+lb(470,360,'S_b',R))),
'bolt':('h_d ≥ 30d',found('minimum anchor bolt embedment','b',ar(350,172,350,285,G,True)+lb(385,240,'h_d',G)+lb(205,260,'d',R))),
}
GE={
'-x2':('x_2 = (h_2 - h_{f2})/h_{fg2}',geo('quality after flashing in the separator','1')),
'-ms':('m_s = x_2 m_g',geo('steam fraction of the ground water','1')),
'-x4':('x_4 = (s_3 - s_{f4})/s_{fg4}',geo('turbine exhaust quality, isentropic 3 to 4','2')),
'-wgen':('W_{gen} = m_s(h_3-h_4)e_te_{gen}',geo('turbine generator output','2')),
'-eo':('e_o = W_{gen}/(m_gh_1)',geo('output over heat from the well','02')),
'-wells':('n = m_g/m_d',ratio('total flow m_g','one well m_d','number of wells')),
'-double':("m_{s2} = x_{2'}(m_g - m_{s1})",io('flash 2','second flash of the leftover water','m_g - m_{s1}','m_{s2}')),
'-binary':('m_g(h_{in}-h_{out}) = m_{wf}(h_3-h_2)',io('heat exchanger','brine heats a separate working fluid','brine h_{in}','h_{out}',L2='fluid h_2',R2='h_3')),
}
MH={
'pneu':('v_{fpm} = 15,000 SG/(SG+1) d^{0.4}',p('M60 170H500M60 260H500',K,w=4)+''.join(ci(x,y,9,H) for x,y in[(150,230),(230,200),(310,240),(400,215)])+ar(80,215,130,215,G)+lb(280,145,'air carries particles, size d')+n(280,405,'minimum conveying velocity')),
'belt':('HP = 0.4 + (m/2000)(L/3) + 0.01 m Z',p('M90 320L450 150',K,w=6)+ci(90,335,18,W)+ci(450,165,18,W)+rc(200,215,60,40,H)+lb(300,345,'length L')+ar(480,335,480,155,K,True)+lb(505,250,'Z')+n(280,405,'belt conveyor power')),
'ca':('CA = V_B v/b',p('M120 90V330H440V90',K,w=2)+''.join(p(f'M{x} 250h60l-10 45h-40Z',K,H) for x in(150,250,350))+ar(130,130,260,130,R)+lb(200,115,'v',R)+lb(180,230,'V_B')+dim(180,280,350,'b')+n(280,405,'buckets passing times volume of each')),
'pow':('P = W v_e = m h',ci(280,90,30,W)+p('M250 90V300M310 90V220',K,w=3)+rc(220,300,60,50,H)+ar(360,300,360,120,R)+lb(385,215,'h',R)+n(280,405,'power to lift the load')),
}
NU={
'-emc2':('ΔE = Δm c^2',ratio('mass lost Δm','energy ΔE','multiply by c²').replace('M120 230H440','M280 205V255')),
'-defect':('Δm = Z m_H + (A-Z)m_n - M_{atom}',parts(380,'actual M_{atom}',0,'Δm','separate nucleons','mass missing from the bound atom')),
'-ke-rel':('KE = mc^2(γ - 1)',parts(160,'rest mc^2',0,'KE','total γmc^2','kinetic energy is the extra')),
'-lorentz':('γ = 1/√(1 - (v/c)^2)',axes('v/c','γ')+p('M90 300C300 295 400 260 440 90',R,w=3)+p('M450 340V80',M,x='stroke-dasharray="5 5"')+lb(470,110,'c')+n(280,405,'grows without limit as v nears c')),
'-en':('E_n = m_nv^2/2',ci(150,215,35,H)+lb(150,222,'n')+ar(190,215,380,215,R)+lb(290,195,'v',R)+n(280,405,'kinetic energy of a neutron')),
'-photon':('E_p = hc/λ = hf',p('M80 215q30-70 60 0t60 0t60 0t60 0t60 0t60 0',R,w=3,x='marker-end="url(#r)"')+dim(80,200,290,'λ')+n(280,405,'shorter wavelength, more energy')),
'-na':('n_a = (1 g)(N_A/atomic weight)',tank(180,100,200,200,28,'1 gram of fuel')+n(280,385,'count of atoms in one gram')),
'-er':('E_r = n_a/(2.68 × 10^{15}) kJ',ci(160,215,55,H)+lb(160,222,'U')+ar(220,215,340,215,R)+ci(400,160,35,WA)+ci(400,270,35,WA)+n(280,405,'fission energy from all atoms in 1 g')),
}
SO={
'ea':('e_a = 1 - (T_h/T_s)^4',sun('absorber at T_h loses some by re-radiation',lb(400,200,'T_h',R,'start'))),
'ee':('e_e = 1 - T_c/T_h',engine('W','Q_h','Q_c','Carnot engine fed by the collector').replace('>L<','>c<').replace('>H<','>h<')),
'eo':('e_o = e_a · e_e',chain([1,2],['sun','absorber','engine'],'two stages multiply',['e_a','e_e'])),
'pv-p':('P = VI',sun('panel output is voltage times current',ar(330,230,460,230,R)+lb(425,215,'V, I',R))),
'pv-eff':('η_{pv} = P_{max}/(GA)',sun('output over sunlight falling on area A',lb(120,240,'G',O)+lb(390,200,'P_{max}, A',R,'start'))),
}
for F,d in zip([AD,CB,DR,EV,FD,GE,MH,NU,SO],'ac-dc combined dryers evaporators foundation geothermal mat-handling nuclear solar'.split()):
    d='pp-'+d;fs=sorted(os.listdir('diagrams/formulas/power-plant/'+d));pre=os.path.commonprefix(fs) if d in('pp-geothermal','pp-nuclear') else fs[0][:6];pre=pre.rstrip('-')
    if d not in('pp-geothermal','pp-nuclear'): pre=fs[0][:6]
    miss=[f for f in fs if f[len(pre):-4] not in F];print(d,pre,len(fs),miss);save({k:v for k,v in F.items() if pre+k+'.svg' in fs},d,pre)

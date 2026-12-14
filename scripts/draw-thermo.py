import re
exec(open('scripts/draw-fuels.py').read().split('F={}')[0])
W='#FFFDF8';H='url(#H)';BL='#DCEBE3'
def mol(x,y,w,h,N=14): return ''.join(ci(x+12+(i*53)%(w-24),y+12+(i*37)%(h-24),6,BL,G) for i in range(N))
def cyl(cap,q=True,move=True,x=180):
    s=p(f'M{x} 90V320H{x+200}V90',K,w=4)+rc(x+2,190,196,128,H,'none')+mol(x,190,200,128)+rc(x+2,165,196,24,'#8a867c')+rc(x+90,100,20,65,'#ECEAE2')
    s+=lab('piston',x-50,150,x+10,175,'end')+lab('gas',x-50,260,x+30,260,'end')
    if move: s+=ar(x+150,155,x+150,95,G)+t(x+160,115,'W',G,a='start')
    else: s+=p(f'M{x} 160h25M{x+175} 160h25',R,w=6)+n(x+250,165,'pin: V fixed')
    if q: s+=flame(x+100,375,.8)+t(x+150,362,'Q',R,a='start')
    return s+n(280,405,cap)
def axes(X,Y): return ar(90,340,90,80,K)+ar(90,340,490,340,K)+t(70,95,Y)+t(490,368,X)
def pt(x,y,l,dx=14,dy=-8): return ci(x,y,5,R)+t(x+dx,y+dy,l)
def pv(curve,area,cap,Y='P',X='V'):
    s=p(area,'none',H) if area else ''
    return s+axes(X,Y)+p(curve,R,w=3)+pt(160,130,'1')+n(280,402,cap)
C='M160 130C200 230 290 270 420 280';A=C+'V340H160Z';AP=C+'H90V130Z'
def temps(l,v,cap):
    s=''
    for x,lbl,val in zip((150,360),l,v):
        s+=rc(x,80,22,240,W,K,11)+p(f'M{x+11} 318V170',R,w=8)+ci(x+11,325,22,R)+t(x+11,380,lbl,K)+p(f'M{x+22} 170h20',R)+t(x+50,177,val,R,a='start')
    return s+ar(230,220,320,220,G)+n(280,405,cap)
def engine(w,qh,ql,cap,rev=False):
    a=lambda y1,y2,c:ar(280,y2,280,y1,c) if rev else ar(280,y1,280,y2,c)
    return rc(160,65,240,50,'#F4C7A8')+t(280,97,'hot  T_H')+rc(160,325,240,50,'#E3EEF2')+t(280,357,'cold  T_L')+a(118,178,R)+a(262,322,G)+ci(280,220,40,H)+t(280,227,'cycle')+t(295,155,qh,R,a='start')+t(295,300,ql,G,a='start')+(ar(425,220,325,220,O) if rev else ar(325,220,425,220,O))+t(440,227,w,O,a='start')+n(280,405,cap)
def dome(x,y,l,cap,extra=''):
    return axes('v','T')+p('M130 330C190 90 300 90 430 330',K,H)+t(150,290,'f',G)+t(415,290,'g',G)+n(280,300,'liquid + vapor')+n(140,120,'liquid')+n(440,100,'vapor')+p(f'M90 {y}H470',M,x='stroke-dasharray="5 5"')+pt(x,y,l,0,-14)+extra+n(280,402,cap)
def machine(exp,cap):
    d='M110 165L220 105V315L110 255Z' if exp else 'M110 105L220 165V255L110 315Z'
    s=p(d,K,H,2)+ar(60,190,108,190,G)+t(65,175,'1',G)+ar(222,230,268,230,R)+t(262,215,"2",R)+t(165,215,'W',O)+n(165,360,'turbine' if exp else 'compressor',K)
    y1,y2=(120,290) if exp else (290,120)
    s+=ar(320,330,320,80,K)+ar(320,330,520,330,K)+t(305,90,'T')+t(520,358,'s')+p(f'M370 {y1}V{y2}',G,w=3)+p(f'M370 {y1}L440 {y2}',R,w=3,x='stroke-dasharray="7 4"')+pt(370,y1,'1',-18,5)+pt(370,y2,'2',-18,5)+pt(440,y2,"2'",18,5)
    return s+n(280,402,cap)
def tank(x,y,w,h,N,l): return rc(x,y,w,h,W,K,12)+mol(x,y,w,h,N)+t(x+w/2,y+h+32,l)
def beaker(x,fill,l): return p(f'M{x} 130v190h120v-190',K,w=3)+rc(x+2,180,116,138,fill,'none')+t(x+60,355,l)
def gauge(x,y,l): return ci(x,y,42,W)+p(f'M{x} {y}l22-22',R,w=3)+ci(x,y,4,K)+t(x,y+68,l)
F={
'pabs':('P_{abs} = P_{atm} ± P_{gage}',dim(0,0,0,'') if False else p('M120 80V340',K,w=3)+''.join(p(f'M105 {y}h30',c,w=3)+t(145,y+6,l,c,a='start') for y,l,c in[(110,'gage point',R),(210,'atmosphere',K),(330,'absolute zero',M),(270,'vacuum point',G)])+ar(330,208,330,112,R,True)+t(345,165,'+P_{gage}',R,a='start')+ar(330,212,330,268,G,True)+t(345,247,'−P_{gage}',G,a='start')+ar(490,328,490,112,K,True)+t(478,225,'P_{abs}',a='end')),
'temp-f':('°F = (9/5) °C + 32',temps(('°C','°F'),('100','212'),'water boils; freezes at 0 °C = 32 °F')),
'temp-k':('K = °C + 273',temps(('°C','K'),('0','273'),'same step size, shifted zero')),
'temp-r':('°R = °F + 460',temps(('°F','°R'),('32','492'),'absolute scale in English units')),
'spec-vol':('v = V/m = 1/ρ',tank(180,100,200,200,20,'volume V, mass m')+n(280,385,'v: volume per kg')),
'sg':('SG = ρ_{sub} / ρ_{std}',beaker(100,H,'substance')+beaker(340,'#E3EEF2','water')+t(280,230,'÷',K,40)+n(280,400,'same volume and reference temperature')),
'enthalpy':('H = U + PV = mh',cyl('U: stored in gas; PV: flow work to make room',False)),
'entropy':('ΔS = (ΔQ/T)_{rev}',axes('S','T')+rc(180,180,200,160,H,'none')+p('M180 180H380',R,w=3)+pt(180,180,'1')+pt(380,180,'2')+t(280,265,'Q = TΔS',R)+dim(180,380,362,'ΔS')),
'spec-heat-q':('c = Q / (mΔT)',beaker(220,'#E3EEF2','')+lab('mass m',150,240,230,240,'end')+flame(280,400,.8)+t(330,390,'Q',R)+rc(300,95,8,170,W,K,4)+p('M304 262V190',R,w=4)+lab('ΔT',390,150,310,190,'start')),
'ideal-gas':('PV = mRT = nR̄T',tank(180,100,200,200,16,'V, m')+gauge(460,140,'P')+gauge(95,140,'T')+p('M138 140H180M380 140H418',K,w=3)),
'combined-gas':('P_1V_1/T_1 = P_2V_2/T_2',tank(70,90,180,220,14,'P_1  V_1  T_1')+tank(350,160,120,150,14,'P_2  V_2  T_2')+ar(265,230,335,230,G)+n(280,400,'same mass of gas')),
'dalton':('P_T = P_1 + P_2 + ... + P_n',tank(50,130,110,150,6,'P_1')+tank(210,130,110,150,9,'P_2')+t(185,210,'+',K,32)+t(350,210,'=',K,32)+tank(385,130,120,150,15,'P_T')+n(280,400,'same V and T')),
'r-cp-cv':('R = C_p − C_v',bar([('C_v',300,H),('R',130,BL)],170)+dim(50,480,120,'C_p',R)+n(280,320,'R: extra heat that does expansion work')),
'k-ratio':('k = C_p / C_v',bar([('C_p',420,H)],110,70)+bar([('C_v',300,BL)],230,70)+n(280,355,'air: k = 1.4')),
'cv':('C_v = R/(k−1) = ΔU/(mΔT)',cyl('constant volume: all heat raises U',True,False)),
'cp':('C_p = kR/(k−1) = ΔH/(mΔT)',cyl('constant pressure: heat raises U and does work')),
'sfee':('PE_1 + KE_1 + H_1 + Q = W + PE_2 + KE_2 + H_2',rc(190,150,180,140,H,K,10)+t(280,227,'control volume')+ar(60,190,188,190,G)+t(65,175,'PE_1 KE_1 H_1',G,17,a='start')+ar(372,250,500,250,R)+t(500,278,'PE_2 KE_2 H_2',R,17,a='end')+ar(280,360,280,292,R)+t(295,345,'Q',R)+ar(280,148,280,80,O)+t(295,105,'W',O)),
'wnf':('W_{nf} = ∫ P dV',pv(C,A,'area under curve, down to V axis')+pt(420,280,'2')),
'wsf':('W_{sf} = −∫ V dP',pv(C,AP,'area beside curve, across to P axis')+pt(420,280,'2')),
'carnot-e':('e = (T_H − T_L) / T_H',engine('W_{net}','Q_A','Q_R','e = W_net / Q_A')),
'cop-r':('COP_R = T_L / (T_H − T_L)',engine('W','Q_H','Q_L','wanted: Q_L from the cold side',True)),
'cop-hp':('COP_{HP} = T_H / (T_H − T_L)',engine('W','Q_H','Q_L','wanted: Q_H to the hot side; COP_R + 1',True)),
'isometric':('Q = ΔU = mC_vΔT',cyl('V constant, so W = 0',True,False)),
'isobaric':('Q = ΔH = mC_pΔT',cyl('weight on piston keeps P constant')),
'isothermal':('W = Q = mRT ln(V_2/V_1)',pv(C,A,'PV = constant, T constant')+pt(420,280,'2')+t(330,230,'W = Q',R)),
'isentropic-tpv':('T_2/T_1 = (V_1/V_2)^(k−1)',pv(C,'','PV^k = constant, no heat transfer')+pt(420,280,'2')+t(195,128,'P_1 V_1 T_1',a='start')+t(420,235,'P_2 V_2 T_2')),
'isentropic-w':('W_{nf} = mR(T_2 − T_1)/(1 − k)',pv(C,A,'insulated: work comes from internal energy')+pt(420,280,'2')+t(330,230,'Q = 0',R)),
'polytropic-w':('W_{nf} = mR(T_2 − T_1)/(1 − n)',pv(C,A,'PV^n = constant')+pt(420,280,'2')+t(330,230,'W',R)),
'polytropic-cn':('C_n = C_v (k − n)/(1 − n)',axes('V','P')+''.join(p(f'M130 110Q{a} {b}',c,w=2.5)+t(x,y,l,c,a='start') for a,b,c,l,x,y in[('290 110 450 110','',R,'n = 0',455,115),('230 240 440 250','',G,'n = 1',445,255),('180 300 360 315','',O,'n = k',365,320)])+n(280,402,'n sets the path')),
'wet-steam':('h = h_f + x h_{fg}',dome(300,210,'x','h_fg spans f to g')),
'steam-quality':('x = m_g / (m_f + m_g)',rc(190,90,180,240,W,K,20)+rc(192,230,176,98,'#E3EEF2','none')+mol(190,100,180,120,16)+lab('vapor m_g',120,140,210,150,'end')+lab('liquid m_f',120,290,210,285,'end')),
'subcool':('°SC = t_{sat} − t_a',dome(125,265,'a','liquid colder than saturation',p('M90 185H470',R,x='stroke-dasharray="5 5"')+t(495,190,'t_{sat}',R)+ar(100,260,100,190,R)+t(72,232,'SC',R))),
'superheat':('°SH = t_a − t_{sat}',dome(445,150,'a','vapor hotter than saturation',p('M90 240H470',R,x='stroke-dasharray="5 5"')+t(495,245,'t_{sat}',R)+ar(445,235,445,160,R)+t(470,205,'SH',R))),
'eta-exp':("η = (h_1 − h_{2'}) / (h_1 − h_2)",machine(True,"actual drop 1–2' over ideal drop 1–2")),
'eta-comp':("η = (h_2 − h_1) / (h_{2'} − h_1)",machine(False,"ideal rise 1–2 over actual rise 1–2'")),
'tsat-approx':('t_{sat} from P_{sat}',dome(214,185,'','enter P in kPa; read t_sat',ar(100,185,195,185,R)+t(130,170,'P_{sat}',R))),
'hg-approx':('h_g = 2500.9 + 1.82 t_{sat}',dome(352,190,'','saturated vapor enthalpy from t_sat')),
'water-rho':('ρ = 1000 − (t − 4)²/180',axes('t, °C','ρ')+p('M130 160Q180 100 230 130T450 310',R,w=3)+pt(180,128,'max at 4 °C',80,-8)+n(280,402,'water gets lighter away from 4 °C'))}
for k,(eq,body) in F.items():
    d=f'<pattern id="H-{k}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="rgba(212,84,50,.08)"/><line y2="10" stroke="rgba(212,84,50,.22)" stroke-width="1.6"/></pattern>'
    d+=''.join(f'<marker id="{i}-{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="{c}"/></marker>' for i,c in zip('rgok',[R,G,O,K]))
    body=re.sub(r'url\(#([Hrgok])\)',lambda m:f'url(#{m[1]}-{k})',body);w=len(re.sub(r'[_{}]','',eq))*7.8+36
    open(f'diagrams/formulas/power-plant/pp-thermo/pp-th-{k}.svg','w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420" role="img" aria-label="pp-th-{k} diagram"><defs>{d}</defs>{rc(280-w/2,12,w,30,"#ECEAE2","#D8D5CA",6)+n(280,32,eq,K)}{body}</svg>\n')
print(len(F))

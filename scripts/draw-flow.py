import re
t_=open('scripts/draw-thermo.py').read();exec(t_.split('\nF={')[0])
def disc(x,y,r,l,hl=False):
    s=ci(x,y,r,W)+(ci(x,y,r,H) if hl else '')+''.join(f'<g transform="rotate({a} {x} {y})">'+p(f'M{x} {y}q{r*.5} {-r*.15} {r*.7} {-r*.65}',K,w=3)+'</g>' for a in range(0,360,60))+ci(x,y,7,'#8a867c')
    return s+t(x,y+r+26,l,K,18)
def system(hl,cap):
    c=lambda k:R if k in hl else K
    s=p('M60 270V360H180V270',K,w=3)+rc(62,295,116,63,'#E3EEF2','none')+p('M380 90V180H500V90',K,w=3)+rc(382,115,116,63,'#E3EEF2','none')
    s+=p('M130 340H260',c('s'),w=6 if 's' in hl else 3)+p('M290 340H340V160H380',c('d'),w=6 if 'd' in hl else 3)+ci(275,340,22,H if 'p' in hl else W)+t(275,375,'pump',K,15)
    s+=t(120,285,'z_s  P_s',G,17)+t(440,105,'z_d  P_d',G,17)
    if 'z' in hl: s+=ar(230,295,230,115,R,True)+p('M180 295H245M230 115H380',M,x='stroke-dasharray="4 4"')+t(218,210,'z_d − z_s',R,17,a='end')
    return s+n(280,405,cap)
def chain(hl,names,cap,eff):
    s=''
    for i,l in enumerate(names):
        x=40+i*180
        s+=rc(x,170,120,80,W,K,10)+(rc(x,170,120,80,H,K,10) if i in hl else '')+t(x+60,217,l,K,18)
        if i: s+=ar(x-58,210,x-4,210,R)+t(x-30,155,eff[i-1],G,18)
    return s+n(280,330,cap)
def aff(hl,cap): return disc(150,180,60,'N_1, D_1')+disc(400,180,90,'N_2, D_2',True)+ar(230,180,290,180,R)+t(280,345,hl,R,24)+n(280,405,cap)
def card(cap,extra='',work=True):
    path='M170 100H230C250 180 310 270 450 290V300H220C200 220 185 160 170 140Z'
    return (p(path,'none',H) if work else '')+axes('V','P')+p(path,R,w=3)+pt(450,290,'1',14,-6)+pt(230,100,'2')+pt(170,100,'3',-18,0)+pt(220,300,'4',-18,12)+extra+n(280,405,cap)
vdim=dim(170,450,330,'')+t(330,322,'V_D',G)
def stages(hl,cap):
    s=''
    for x,l,k in[(70,'LP stage','a'),(390,'HP stage','b')]: s+=rc(x,160,100,90,W,K,8)+(rc(x,160,100,90,H,K,8) if k in hl else '')+t(x+50,211,l,K,16)
    s+=rc(230,170,100,70,'#E3EEF2',K,30)+(rc(230,170,100,70,H,K,30) if 'i' in hl else '')+t(280,210,'intercooler',K,14)
    s+=ar(20,205,68,205,G)+ar(172,205,228,205,R)+ar(332,205,388,205,G)+ar(492,205,540,205,R)+t(40,190,'P_1',G)+t(200,190,'P_x',R)+t(360,190,'T_1',G)+t(520,190,'P_d',R)
    return s+n(280,330,cap)
def duct(hl,cap):
    s=p('M60 150H500M60 270H500',K,w=3)+disc(200,210,52,'fan','f' in hl)+ar(80,210,135,210,G)+ar(385,210,470,210,R)
    s+=p('M105 150V85h30v25',K,w=2)+p('M330 150V85h30v25',K,w=2)+t(150,125,'h_{ws}',G if 'v' not in hl else M,17,a='start')+t(375,125,'h_{wd}',R,17,a='start')
    return s+n(280,405,cap)
def cylh(cap,l): return rc(110,140,290,140,W,K,8)+rc(230,142,26,136,'#8a867c')+rc(256,198,210,22,'#ECEAE2')+rc(112,142,116,136,H,'none')+dim(110,400,320,l)+p('M88 140V280',G)+t(66,218,'D',G)+t(450,185,'N rpm',R)+n(280,405,cap)
def sets(sub,f):
    return {
 sub+'aff-q':('Q_2/Q_1 = (N_2/N_1)(D_2/D_1)^3',aff('flow: N¹ D³',f+': capacity')),
 sub+'aff-h':('H_2/H_1 = (N_2/N_1)^2 (D_2/D_1)^2',aff('head: N² D²',f+': head')),
 sub+'aff-p':('P_2/P_1 = (N_2/N_1)^3 (D_2/D_1)^5',aff('power: N³ D⁵',f+': power'))}
P={
'tdh':('H = (z_d-z_s) + (P_d-P_s)/γ + (v_d^2-v_s^2)/2g + h_f',system('zsd','elevation + pressure + velocity + friction')),
'fanning':('h_f = 4f_f (L/D)(v^2/2g)',p('M60 150H500M60 260H500',K,w=4)+ar(80,205,200,205,G)+t(140,190,'v',G)+dim(60,500,290,'L')+ar(470,154,470,256,R,True)+t(450,215,'D',R)+p('M70 120L490 138',O,w=2)+t(280,110,'pressure drops by h_f',O,17)+n(280,405,'f_f: Fanning friction factor')),
'npsha':('NPSHA = (P_{atm}-P_{va})/γ + z_s - h_f',system('s','suction side only: what pushes liquid in')),
'pw':('P_w = γQH',system('pd','power given to the water: flow Q raised through H')),
'ep':('e_p = γQH/(2πTN)',chain([1],['shaft','pump','water'],'water power over shaft power',['2πTN','γQH'])),
'eo':('e_o = P_{liquid}/P_{input} = e_M e_p',chain([0,1,2],['motor','pump','water'],'input to water',['e_M','e_p'])),
'ns':('N_s = N √(Q/n) / H^{0.75}',disc(280,200,100,'impeller: N, Q, H',True)+n(280,385,'n: number of suctions; shape index of the impeller')),
'nss':('N_{ss} = N √(Q/n) / NPSHR^{0.75}',disc(280,200,100,'impeller eye',True)+ar(80,200,176,200,G)+t(110,185,'NPSHR',G)+n(280,385,'suction specific speed')),
**sets('','pump affinity law'),
'recip-vd':('V_d = (π/4) D^2 L N',cylh('swept volume per unit time','stroke L')),
'recip-q':('Q = e_v V_d = V_d(1 - slip)',bar([('delivered Q',360,H),('slip',80,'#ECEAE2')],180,70,60)+dim(60,500,140,'V_d',R)+n(280,320,'leakage and backflow reduce delivery')),
'slip':('% slip = (V_d - Q)/V_d x 100',bar([('delivered Q',360,'#E3EEF2'),('slip',80,H)],180,70,60)+dim(60,500,140,'V_d',R)+dim(420,500,290,'V_d − Q')),
}
Fn={
'ha':('h_a = γ_w (h_{wd} - h_{ws}) / γ_a',duct('s','water column reading converted to metres of air')),
'h':('H = h_a + v^2/2g',duct('v','total head = static head + velocity head')),
'pair':('P_{air} = γ_a Q H',duct('vf','total air power uses total head H')),
'ps':('P_s = γ_a Q h_a',duct('sf','static air power uses static head h_a')),
'em':('e_m = P_{air}/P_{brake}',chain([1],['shaft','fan','air'],'total air power over brake power',['P_{brake}','P_{air}'])),
'es':('e_s = e_m (h_a/H)',bar([('static h_a',320,H),('v^2/2g',100,'#E3EEF2')],180,70,70)+dim(70,490,140,'H',R)+n(280,320,'static share of the total efficiency')),
**sets('','fan affinity law'),
}
C_={
'vd':('V_D = (π/4) D^2 L N n_c n_p',cylh('times n_c cylinders, n_p acting faces','stroke L')),
'c':('c = V_c / V_D',card('clearance volume as a fraction of swept volume',vdim+dim(90,170,330,'')+t(130,322,'V_c',R))),
'fad':("V_0 = V (P/P_0)(T_0/T)",tank(60,120,110,120,10,'V at P, T')+ar(195,180,285,180,R)+tank(310,80,200,210,10,'V_0 at P_0, T_0')+n(280,405,'free air: same mass at intake conditions')),
'ev':('e_v = 1 + c - c (P_2/P_1)^{1/n}',card('clearance gas re-expands (3 to 4), cutting intake',dim(220,450,330,'')+t(335,322,'actual intake',G),False)),
'epoly':('e_{poly} = n(k-1) / [k(n-1)]',axes('s','T')+p('M150 300V100',G,w=3)+p('M150 300L330 100',R,w=3)+t(120,200,'ideal',G)+t(300,200,'polytropic n',R)+pt(150,300,'1',-16,14)+n(280,405,'compares the real path with isentropic k')),
'eo':('e_o = W_c / P_{im} = e_m e_c e_{co}',chain([0,1,2],['motor','drive','air'],'motor input to air',['e_m','e_c e_{co}'])),
'w-isen':('W = [k/(k-1)] P_1V_1 [(P_2/P_1)^{(k-1)/k} - 1]',card('isentropic: PV^k = C')),
'w-poly':('W = [n/(n-1)] P_1V_1 [(P_2/P_1)^{(n-1)/n} - 1]',card('polytropic: PV^n = C')),
'w-iso':("W = P_1V_1' ln(P_2/P_1)",card('isothermal: PV = C, least work')),
'px':('P_x = √(P_1 P_d)',stages('i','best intermediate pressure for two stages')),
'w-multi':('W = [skP_1V_1/(k-1)][(P_x/P_1)^{(k-1)/k} - 1]',stages('ab','s equal stages share the work')),
'qr':('Q_R = (s-1) mC_p (T_x - T_1)',stages('i','each intercooler cools from T_x back to T_1')),
'dyn-w':('W = m(h_2 - h_1)',disc(280,200,90,'rotor',True)+ar(80,200,186,200,G)+t(110,185,'h_1',G)+ar(374,200,480,200,R)+t(450,185,'h_2',R)+n(280,385,'dynamic compressor: work equals enthalpy rise')),
}
def save(F,folder,pre):
    for k,(eq,body) in F.items():
        body=body.replace('url(#H)','url(#H)')
        d=f'<pattern id="H-{k}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="rgba(212,84,50,.08)"/><line y2="10" stroke="rgba(212,84,50,.22)" stroke-width="1.6"/></pattern>'
        d+=''.join(f'<marker id="{i}-{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="{c}"/></marker>' for i,c in zip('rgok',[R,G,O,K]))
        body=re.sub(r'url\(#([Hrgok])\)',lambda m:f'url(#{m[1]}-{k})',body);w=len(re.sub(r'[_{}^]','',eq))*7.8+36
        open(f'diagrams/formulas/power-plant/{folder}/{pre}{k}.svg','w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420" role="img" aria-label="{pre}{k} diagram"><defs>{d}</defs>{rc(280-w/2,12,w,30,"#ECEAE2","#D8D5CA",6)+n(280,32,eq,K)}{body}</svg>\n')
for F,d in [(P,'pp-pumps'),(Fn,'pp-fans'),(C_,'pp-compressors')]:
    fs=sorted(__import__('os').listdir('diagrams/formulas/power-plant/'+d));pre=fs[0][:6]
    miss=[f for f in fs if f[6:-4] not in F];print(d,pre,len(F),len(fs),miss);save(F,d,pre)

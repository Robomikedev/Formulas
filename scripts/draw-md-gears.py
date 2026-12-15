import re,os,math
src=open('scripts/draw-md-strength.py').read();exec(src.split('\nF={}')[0])
def gear(cx,cy,r,N,rot=0,fill=H):
    a=r*.14;pts=[]
    for i in range(N):
        b=2*math.pi*i/N+rot;w=math.pi/N
        for da,rr in((-.5,r-a),(-.28,r+a),(.28,r+a),(.5,r-a)): pts.append((cx+rr*math.cos(b+da*w*2*.5+ (da*w*.0)),cy+rr*math.sin(b+da*w*2*.5)))
    d='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z'
    return p(d,K,fill,1.5)+ci(cx,cy,r*.82,'none',M)+ci(cx,cy,5,K)
def pair(cap,extra='',n1=14,n2=22,r1=60):
    r2=r1*n2/n1;cx1=70+r1+10;cx2=cx1+r1+r2+2
    s=gear(cx1,215,r1,n1)+gear(cx2,215,r2,n2,math.pi/n2,'#DCEBE3')+ci(cx1,215,r1,'none',R)+ci(cx2,215,r2,'none',R)
    return s.replace('<circle cx="%s" cy="215" r="%s" fill="none" stroke="%s" stroke-width="1.5"'%(cx1,r1,R),'<circle cx="%s" cy="215" r="%s" fill="none" stroke="%s" stroke-width="1.5" stroke-dasharray="6 4"'%(cx1,r1,R))+extra+n(280,405,cap)
def teeth(cap,extra=''):
    s=''
    for i in range(3):
        x=120+i*130;s+=p(f'M{x} 280L{x+18} 170L{x+62} 170L{x+80} 280',K,H)
    s+=p('M90 280H480',K,w=2)+p('M90 170H480',R,x='stroke-dasharray="6 4"')+p('M90 226H480',O,x='stroke-dasharray="3 3"')+lb(500,175,'tip',R,'start')+lb(500,230,'pitch',O,'start')+lb(500,285,'root',K,'start')
    return s+extra+n(280,405,cap)
def two(cap,l):
    return pair(cap,lb(135,365,'D_p, T_p',R)+lb(430,365,'D_g, T_g',G)+ar(135,215,251,215,R)+lb(470,100,l))
S={}
def add(k,eq,b): S[k]=(eq,b)
add('pc','P_c = πD/T = 2πC/(T_1+T_2)',teeth('circular pitch: arc distance between like points',dim(120,250,330,'P_c')))
add('pd','P_d = T/D = π/P_c',pair('teeth per inch of pitch diameter',ar(70,215,198,215,G,True)+lb(135,250,'D',G)+lb(135,330,'T teeth')))
add('module','m = D/T',pair('module: pitch diameter per tooth, in mm',ar(70,215,198,215,G,True)+lb(135,250,'D',G)+lb(135,330,'T teeth')))
add('pc-ts','P_c = t_s + t_t',teeth('space width plus tooth thickness',dim(138,184,320,'t_t')+dim(198,252,320,'t_s',O)))
add('backlash','BL = t_s - t_t',teeth('free play: space wider than the tooth',dim(138,184,320,'t_t')+dim(198,252,320,'t_s',O)))
add('clearance','c = d - a',teeth('gap between tip and mating root',ar(210,170,210,200,G,True)+lb(245,190,'a',G)+ar(260,226,260,280,O,True)+lb(285,258,'d',O)))
add('center','C = (D_g ± D_p)/2',two('centers: sum for external, difference for internal','C'))
add('ratio','N_p/N_g = T_g/T_p = D_g/D_p',two('speed ratio: smaller gear turns faster','ratio'))
add('add','a = 1/P_d',teeth('addendum: pitch line to the tip',ar(210,170,210,226,R,True)+lb(238,205,'a',R)))
add('ded','d = 1.157/P_d (14.5° FD)',teeth('dedendum: pitch line down to the root',ar(210,226,210,280,R,True)+lb(238,260,'d',R)))
add('wk','W_k = 2/P_d',teeth('working depth: both addenda',ar(330,170,330,280,R,True)+lb(360,252,'W_k',R)))
add('wh','W_h = 2.157/P_d (14.5° FD)',teeth('whole depth: addendum + dedendum',ar(330,170,330,280,R,True)+lb(360,252,'W_h',R)))
add('tt-std','t_t = 1.5708/P_d = π/(2P_d)',teeth('standard tooth thickness is half the pitch',dim(138,184,320,'t_t')+lb(300,350,'P_c/2')))
add('cr-aoc','CR = AoC/P_c',pair('teeth in contact: arc of contact over pitch',p('M240 130A80 80 0 0 1 340 120',R,w=6)+lb(300,72,'arc of contact',R)))
add('cr-dia','CR = [√(D_o^2-D_b^2)+...]/(...)',pair('contact ratio from outside and base circles',lb(300,88,'D_o, D_b',R)))
add('db','D_b = D cosθ',pair('base circle sits inside the pitch circle',ci(131,215,55,'none',G)+lb(131,125,'D_b',G)+lb(110,300,'D')))
add('do','D_o = D + 2a',pair('outside diameter adds both addenda',ci(131,215,67,'none',G)+lb(131,115,'D_o',G)+lb(110,300,'D')))
add('angle-act','δ = α + β',pair('angle of action: approach plus recess',p('M240 215L295 170M240 215L295 260',R,w=2)+lb(300,170,'α',R)+lb(300,262,'β',R)))
add('tp-min','T_{p,min} = 2a_c/(G[√(1+...)-1])',pair('fewest pinion teeth without undercut',lb(131,330,'T_p min')))
add('lewis','F_t = S_abY/P_d',p('M210 300L230 130H300L320 300Z',K,H)+ar(160,150,232,150,R)+lb(150,135,'F_t',R)+dim(230,300,340,'t')+lb(345,215,'b, Y')+n(280,405,'tooth as a cantilever, load at the tip'))
add('tooth-stress','S_a = Mc/I = 6F_tL/(bt^2)',p('M210 300L230 130H300L320 300Z',K,H)+ar(160,150,232,150,R)+lb(150,135,'F_t',R)+dim(230,300,340,'t')+ar(180,150,180,298,G,True)+lb(165,225,'L',G)+n(280,405,'bending stress at the root'))
add('y-145','Y = 0.39 - 2.15/T',axes('T','Y')+p('M110 260C200 160 300 130 450 115',R,w=3)+n(280,405,'Lewis form factor, 14½° full depth'))
add('y-20','Y = 0.484 - 2.87/T',axes('T','Y')+p('M110 250C200 150 300 110 450 95',R,w=3)+n(280,405,'Lewis form factor, 20° full depth'))
add('fr','F_r = F_t tanθ',p('M90 320H400V150Z',K,H)+ar(90,320,400,320,R)+lb(250,355,'F_t',R)+ar(400,320,400,150,G)+lb(425,240,'F_r',G)+lb(170,312,'θ')+n(280,405,'radial part separates the gears'))
add('fn','F_n = √(F_t^2+F_r^2) = F_t/cosθ',p('M90 320H400V150Z',K,H)+ar(90,320,400,150,O)+lb(220,215,'F_n',O)+lb(250,345,'F_t',R)+lb(425,240,'F_r',G)+n(280,405,'resultant force along the line of action'))
add('sa-barth','S_a = S_{as}C_v',pair('speed factor cuts the allowable stress',lb(330,100,'C_v',R)))
for k,e,c in [('cv-ord','C_v = 600/(600+v)','ordinary cut teeth'),('cv-acc','C_v = 1200/(1200+v)','accurately hobbed teeth'),('cv-prec','C_v = 78/(78+√v)','precision ground teeth')]: add(k,e,axes('v','C_v')+p('M100 110C200 140 320 200 450 250',R,w=3)+n(280,405,'Barth factor, '+c))
add('power','P = 2πTN/33000, T = F_tD/2',pair('power from torque and speed',p('M70 150q-30 60 0 120',R,w=3,x='marker-end="url(#r)"')+lb(40,215,'T',R)+lb(131,350,'N rpm')))
add('ft-torque','F_t = 2T/D',pair('tangential force at the pitch radius',ar(131,215,131,300,R)+lb(160,322,'F_t',R)))
add('buckingham','F_d = F_t + 0.05v(bC+F_t)/...',pair('dynamic load adds to the steady tooth load',lb(330,100,'F_d > F_t',R)))
add('emesh','e_{mesh} = P_{gear}/P_{pinion}',pair('mesh efficiency: power out over power in',ar(40,215,60,215,G)+ar(500,215,530,215,R)))
add('tt-mod','t_t = P_c/2 ± e tanθ',teeth('tooth thickness changed by profile shift e',lb(300,350,'± e tanθ')))
add('tc-std','t_c = D sin(90°/T)',teeth('chordal thickness across the tooth',p('M138 226H252',R,w=3)+lb(195,196,'t_c',R)))
add('tc-spec','t_c = t_t - t_t^3/(6D^2)',teeth('arc thickness reduced to chord',p('M138 226H252',R,w=3)+lb(195,215,'t_c',R)))
add('ac','a_c = a + t_t^2/(4D)',teeth('chordal addendum for measuring',ar(195,170,195,226,R,True)+lb(222,205,'a_c',R)))
def coil(cap,extra='',nc=7):
    s=''
    for i in range(nc): x=130+i*45;s+=p(f'M{x} 190Q{x+10} 120 {x+22} 190T{x+45} 190',K,w=10)+p(f'M{x} 190Q{x+10} 120 {x+22} 190T{x+45} 190',W,w=4)
    return s+rc(80,205,40,10,'none','none')+p('M100 190H130M{0} 190H{1}'.format(130+nc*45,150+nc*45),K,w=8)+extra+n(280,405,cap)
def spr(cap,extra=''): return coil(cap,dim(130,445,300,'free length')+extra)
add('index','C = D_m/d = (D_o-d)/d',coil('spring index: coil diameter over wire diameter',ar(162,105,162,205,G,True)+lb(150,160,'D_m',G,'end')+ci(240,190,5,R)+lb(262,278,'d',R)))
add('pitch-fl','p = FL/(n_t-1)',spr('pitch: free length over the gaps',dim(130,175,335,'p')))
add('pitch-sl','p = (FL-SL)/n + d',spr('pitch with the solid length removed',dim(130,175,335,'p')))
add('wirelen','L = L_1n = (πD_m)n',coil('wire length: one turn × number of turns',lb(280,100,'L_1 = πD_m',G)))
add('sl','SL = n_t d',spr('solid length: all coils touching',lb(280,100,'n_t coils × d',G)))
add('fl','FL = SL + δ_{solid}',spr('free length: solid length plus travel to solid'))
add('rate','k = F/δ = (F_2-F_1)/(δ_2-δ_1)',axes('δ','F')+p('M100 300L440 110',R,w=3)+pt(180,255,'1',-14,-6)+pt(380,144,'2',-20,-8)+lb(300,230,'slope = k',O,'start')+n(280,405,'rate: force per unit deflection'))
add('series','δ_t = δ_1 + δ_2','<g transform="translate(28 34) scale(.9)">'+rc(240,70,80,20,H)+p('M280 90l-25 15 50 30-50 30 50 30-25 15M280 210v10',K,w=3)+rc(240,240,80,20,H)+p('M280 260l-25 15 50 30-50 30 25 15',K,w=3)+rc(220,380,120,16,H)+'</g>'+ar(280,46,280,96,R)+lb(305,70,'F',R)+n(280,405,'same force, deflections add'))
add('parallel','F_t = F_1 + F_2',rc(170,90,220,20,H)+p('M220 110l-20 14 40 28-40 28 40 28-20 14M340 110l-20 14 40 28-40 28 40 28-20 14',K,w=3)+rc(170,290,220,20,H)+ar(280,50,280,88,R)+lb(300,70,'F_t',R)+n(280,405,'same deflection, forces add'))
for k,e,c in [('wahl','K = (4C-1)/(4C-4) + 0.615/C','Wahl factor: shear plus curvature'),('ks','K_s = (2C+1)/2C','direct-shear factor'),('kb','K_b = (4C+2)/(4C-3)','bending factor, torsion-free'),('kc','K_c = K/K_s','curvature factor')]:
    add(k,e,coil(c,lb(280,100,'C = D_m/d',G)))
add('stress-rnd','S_s = 8KFD_m/(πd^3)',coil('round wire: torsion + shear + curvature',ar(60,50,60,100,R)+lb(85,80,'F',R)))
add('def-rnd','δ = 8FC^3n/(Gd)',coil('deflection of a round-wire spring',dim(130,445,300,'δ',R)))
sq=lambda c,x='':rc(280,55,40,40,H)+lb(375,82,'b square')+coil(c,x)
add('stress-sq','S_s = K_q(2.4FD_m/b^3)',sq('square wire: b on a side'))
add('def-sq','δ = 5.575FD_m^3n/(Gb^4)',sq('deflection, square wire'))
add('stress-rec','S_s = K_q FD_m(3b+1.8t)/(2b^2t^2)',rc(250,55,80,40,H)+lb(360,80,'b × t')+coil('rectangular wire: b × t'))
add('def-rec','δ = 2.45FD_m^3n/(Gt^3 ...)',rc(250,120,80,40,H)+lb(360,135,'b')+lb(360,160,'t')+coil('deflection, rectangular wire'))
def leaf(cap,n_=4,extra=''):
    s=''
    for i in range(n_): w=120+(n_-1-i)*0*0;L=420-i*70;s+=p(f'M{280-L/2} {180+i*16}Q280 {150+i*16} {280+L/2} {180+i*16}',K,w=12 if i else 12)
    return s+ar(280,70,280,145,R)+lb(305,95,'F',R)+dim(70,490,330,'L')+extra+n(280,405,cap)
add('leaf-se','S_e = 18FL/[bt^2(3n_e+2n_g)]',leaf('stress in extra full-length leaves',4,lb(280,250,'n_e extra leaves',G)))
add('leaf-sg','S_g = 12FL/[bt^2(3n_e+2n_g)]',leaf('stress in graduated leaves',4,lb(280,250,'n_g graduated leaves',G)))
add('leaf-def','δ = 12FL^3/[bt^3E(3n_e+2n_g)]',leaf('deflection of the leaf stack',4,ar(280,236,280,262,O,True)+lb(310,258,'δ',O)))
add('leaf-pre-s','S = 6FL/(nbt^2)',leaf('equal leaves: stress',3,lb(280,250,'n leaves',G)))
add('leaf-pre-d','δ = 6FL^3/(nbt^3E)',leaf('equal leaves: deflection',3,lb(280,250,'n leaves',G)))
def drop(cap,l): return rc(230,70,100,40,H)+lb(280,95,'W')+ar(280,112,280,175,R)+lb(345,150,l,R)+coil(cap).replace('M80','M80')
def dropv(cap,l): return rc(220,60,120,34,H)+lb(280,84,'W')+ar(280,96,280,176,R)+lb(350,140,l,R)+p('M280 180l-26 12 52 24-52 24 52 24-26 12',K,w=3)+rc(200,300,160,18,H)+ar(400,176,400,274,O,True)+lb(425,232,'δ',O)+n(280,405,cap)
add('impact-fall','W(h+δ) = Fδ/2',dropv('weight falls h, then compresses the spring by δ','h')+lb(450,130,'h',G).replace('450','130'))
add('impact-ke','(1/2)(W/g)v^2 = Fδ/2',dropv('moving weight stopped by the spring','v'))
for d,pre in [('md-spur-gears',None),('md-springs',None)]:
    fs=sorted(os.listdir('diagrams/formulas/machine-design/'+d));pre=os.path.commonprefix(fs);pre=pre[:pre.rfind('-')+1] if not pre.endswith('-') else pre
    keys=[f[len(pre):-4] for f in fs];print(d,pre,len(fs),[k for k in keys if k not in S]);save({k:S[k] for k in keys if k in S},d,pre)

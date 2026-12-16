import re,os,math
src=open('scripts/draw-md-strength.py').read();exec(src.split('\nF={}')[0])
S={}
def add(k,eq,b): S[k]=(eq,b)
def sig(cap,ex=''):
    return ar(95,215,205,215,R)+ar(465,215,355,215,R)+ar(280,60,280,150,G)+ar(280,370,280,280,G)+rc(205,150,150,130,H)+lb(480,200,'σ_x',R,'end')+lb(310,80,'σ_y',G,'start')+ex+n(280,405,cap)
def mohr(cap,ex=''):
    return ar(90,250,500,250,K)+ar(130,340,130,70,K)+lb(500,275,'σ')+lb(115,80,'τ',K,'end')+ci(330,250,90,'none',R)+ci(330,250,5,R)+''.join(ci(x,250,5,G) for x in(240,420))+lb(215,272,'σ_2',G,'end')+lb(445,272,'σ_1',G,'start')+p('M330 250V160',O,w=3)+lb(345,200,'τ_{max}',O,'start')+ex+n(280,405,cap)
def env(kind,cap,ex=''):
    base=ar(80,250,500,250,K)+ar(290,370,290,70,K)+lb(510,275,'σ_1')+lb(310,80,'σ_2',K,'start')
    sh={'sq':p('M200 330H380V150H200Z',R,H,3),'hex':p('M210 250L290 150H380V250L290 330H210Z',R,H,3),'ell':f'<ellipse cx="290" cy="250" rx="115" ry="100" transform="rotate(-45 290 250)" fill="url(#H)" stroke="{R}" stroke-width="3"/>'}[kind]
    return base+sh+ex+n(280,405,cap)
def ss(cap,ex=''):
    return ar(90,330,500,330,K)+ar(110,350,110,70,K)+lb(500,355,'ε')+lb(95,85,'σ',K,'end')+p('M110 330L250 140C300 110 380 100 460 110',R,w=3)+p('M250 140H110',M,x='stroke-dasharray="5 4"')+lb(105,142,'S_y',O,'end')+ci(250,140,5,O)+ex+n(280,405,cap)
def cyc(cap,ex=''):
    pts=' '.join(('M' if i==0 else 'L')+f'{90+i*6:.0f} {210-70*math.sin(i*.2)-20:.1f}' for i in range(66))
    return ar(80,360,500,360,K)+ar(90,370,90,60,K)+lb(505,385,'t')+lb(75,75,'S',K,'end')+p(pts,R,w=3)+p('M90 190H490',M,x='stroke-dasharray="5 4"')+lb(495,185,'S_m',O,'start')+ex+n(280,405,cap)
def goodman(cap,ex='',curve='line'):
    base=ar(90,340,500,340,K)+ar(110,350,110,70,K)+lb(500,365,'S_m')+lb(95,85,'S_a',K,'end')
    c={'line':p('M110 120L400 340',R,w=3),'par':p('M110 120Q300 130 400 340',R,w=3),'ell':p('M110 120A290 220 0 0 1 400 340',R,w=3),'sod':p('M110 120L330 340',R,w=3)}[curve]
    return base+c+lb(122,108,'S_e',G,'start')+lb(400,365,'S_u' if curve!='sod' else 'S_y',G)+ex+n(280,405,cap)
def bolt_(): return ''
def keyend(cap,ex='',ke='sq'):
    s=ci(250,215,100,'#ECEAE2')
    k={'sq':rc(235,105,30,40,H),'rect':rc(235,108,30,28,H),'wood':f'<path d="M225 110h50a25 25 0 0 1 -50 0Z" fill="url(#H)" stroke="{K}" stroke-width="1.5"/>','saddle':p('M215 120Q250 95 285 120H215Z',K,H)}[ke]
    return s+ci(250,215,60,'#ECEAE2')+k+rc(200,100,100,6,'none','none')+dim(150,350,345,'D').replace('y="345"','y="345"')+ex+n(280,405,cap)
def keyside(cap,ex=''):
    return rc(60,160,440,100,'#ECEAE2')+rc(150,130,260,34,H)+dim(150,410,320,'L')+ar(480,205,480,160,R)+lb(500,190,'T',R,'start')+ex+n(280,405,cap)
def ksplit(cap,ex=''):
    return rc(60,170,200,100,'#ECEAE2')+rc(170,150,150,140,H)+p('M260 220H320',R,w=0)+ar(280,130,280,150,O)+ex+n(280,405,cap)
def spline(cap,ex='',n_=6):
    s=ci(250,215,100,'#ECEAE2')+ci(250,215,70,H)
    for a in range(0,360,360//n_): s+=f'<g transform="rotate({a} 250 215)">'+rc(236,115,28,30,'#8a867c')+'</g>'
    return s+ci(250,215,38,W)+ex+n(280,405,cap)
# failure
add('tresca-yield','τ_{max} = S_y/2 = 0.5S_y',mohr('yield when max shear reaches half the yield strength'))
add('de-shear-yield','S_{sy} = 0.577S_{yt}',mohr('distortion energy: shear yield from tensile yield'))
add('rankine','σ_1, σ_2 = S_{ut}/FS',env('sq','max normal stress theory: a square limit'))
add('cm-opp','σ_1/S_{ut} - σ_2/S_{uc} = 1/FS',env('sq','Coulomb-Mohr, opposite signs: a sloped line',p('M290 250L380 150',O,w=4)))
add('cm-tens','σ_1 = S_{ut}/FS',env('sq','both tensile: max normal stress governs',lb(430,200,'σ_1',R)))
add('cm-comp','|σ_2| = S_{uc}/FS',env('sq','both compressive: max compressive governs',lb(240,350,'σ_2',R)))
add('principal','σ_{1,2} = (σ_x+σ_y)/2 ± √[...]',sig('principal stresses from the element',p('M205 150L355 280',M,x='stroke-dasharray="5 4"')))
add('shear12','τ_{1,2} = ±√[((σ_x-σ_y)/2)^2 + τ_{xy}^2]',mohr('principal shear = radius of the Mohr circle'))
add('vm-design','σ_e = S_{yt}/FS',env('ell','von Mises: elliptical yield limit'))
add('tresca-design','σ_1 - σ_2 = S_{yt}/FS',env('hex','Tresca: hexagon limit; slope line in quadrants 2 and 4',p('M210 250L290 150',O,w=4)))
add('vm-comp','σ_e = √(σ_x^2+σ_y^2-σ_xσ_y+3τ_{xy}^2)',sig('equivalent stress from the stress components'))
add('vm-princ','σ_e = √(σ_1^2+σ_2^2-σ_1σ_2)',env('ell','equivalent stress from principal stresses',p('M290 250L355 180',O,w=3)+lb(335,175,'σ_e',O,'end')))
add('design-stress','S_d = S_y/FS',ss('allowable stress: yield strength over factor of safety',p('M110 330L170 215',G,w=3)+lb(130,235,'S_d',G,'start')))
add('fs','FS = S_y/S_{all}',ss('factor of safety: yield over allowable stress',p('M250 140H110',O)+lb(160,220,'S_{all}',G,'start')))
add('ms','MS = FS - 1',ss('margin of safety: the extra strength beyond the load',lb(290,170,'margin',G,'start')))
add('fs-shear','FS = S_{ys}/S_{s,max}',mohr('shear yield over maximum shear'))
add('haigh-u','U = S_y^2/2E',ss('elastic energy at yield: triangle under the curve',p('M110 330L250 330V140Z','none',H)))
add('haigh-up','U_p = (σ_1ε_1+σ_2ε_2+σ_3ε_3)/2',ss('strain energy from principal stresses and strains',p('M110 330L250 330V140Z','none',H)))
add('hooke-3d','ε_1 = σ_1/E - ν(σ_2+σ_3)/E',rc(200,160,140,110,H)+ar(120,215,200,215,R)+ar(420,215,342,215,R)+ar(270,110,270,158,G)+ar(270,320,270,272,G)+lb(130,195,'σ_1',R)+lb(295,125,'σ_2',G,'start')+n(280,405,'other stresses shrink the strain: Poisson effect'))
add('st-venant','ε = S_{yt}/E',ss('St. Venant: failure when strain reaches yield strain',dim(110,250,345,'ε_y',O)))
add('fat-rev','S_a = S_e/FS',cyc('fully reversed stress: mean = 0, amplitude S_a',ar(300,190,300,120,G,True)+lb(325,155,'S_a',G,'start')))
add('fat-sm','S_m = (S_{max}+S_{min})/2',cyc('mean stress is the center of the cycle',lb(505,130,'S_{max}',R,'start')+lb(505,255,'S_{min}',R,'start')))
add('fat-sa','S_a = (S_{max}-S_{min})/2',cyc('alternating stress is half the range',ar(300,190,300,120,G,True)+lb(325,155,'S_a',G,'start')))
add('fat-r','R = S_{min}/S_{max}',cyc('stress ratio of the cycle',lb(505,130,'S_{max}',R,'start')+lb(505,255,'S_{min}',R,'start')))
add('fat-a','A = S_a/S_m',cyc('amplitude ratio: alternating over mean',ar(300,190,300,120,G,True)+lb(325,155,'S_a',G,'start')+lb(430,210,'S_m',O,'start')))
add('gerber','1/FS = FS(S_m/S_u)^2 + K_fS_a/S_e',goodman('parabola: least conservative for ductile steel',curve='par'))
add('goodman','1/FS = S_m/S_u + K_fS_a/S_e',goodman('straight line from S_e to S_u'))
add('soderberg','1/FS = S_m/S_y + K_fS_a/S_e',goodman('straight line to S_y: most conservative',curve='sod'))
add('asme-ell','1/FS^2 = (S_m/S_y)^2 + (K_fS_a/S_e)^2',goodman('elliptic quarter, tied to S_y and S_e',curve='ell'))
add('smax','S_{max} = S_m + S_a',cyc('top of the cycle',ar(300,190,300,120,G,True)+lb(325,155,'S_a',G,'start')))
add('smin','S_{min} = S_m - S_a',cyc('bottom of the cycle',ar(300,190,300,260,G,True)+lb(325,235,'S_a',G,'start')))
# keys
add('key-saddle-t','t = D/12',keyend('saddle key: depth from the shaft diameter',ke='saddle'))
add('key-square-prop','b = t = D/4',keyend('square key: width and thickness equal',dim(235,265,70,'b')+lb(300,100,'t',G)))
add('key-rect-t','t = D/6',keyend('rectangular key: thickness t, width D/4',dim(235,265,70,'b')+lb(300,100,'t',G),ke='rect'))
add('key-gib-h','h = 1.75t',keyside('gib-head key: head height h over thickness t',rc(400,110,25,54,'#8a867c')+ar(445,110,445,164,G,True)+lb(465,140,'h',G,'start')))
add('key-woodruff-b','b = 0.16D',keyend('Woodruff key: half-moon seated in the shaft',dim(225,275,70,'b'),ke='wood'))
add('key-len-std','L = 1.5D',keyside('standard key length',lb(280,115,'L = 1.5D',O)))
add('key-torque','T = F(D/2)',keyend('force on the key acts at the shaft radius',ar(240,120,330,120,R)+lb(285,100,'F',R)+ar(250,215,250,125,G,True)+lb(262,192,'D/2',G,'start')))
add('key-shear','S_s = F/(bL)',keyside('shear over width b × length L',p('M150 148H410',R,w=3,x='stroke-dasharray="6 4"')+lb(280,125,'shear plane b × L',R)))
add('key-crush','S_c = F/(tL/2)',keyside('crushing over half the thickness',p('M150 130V164',R,w=4)+lb(430,125,'t/2 bears',R)))
add('key-moore','e = 1 - 0.2(b/D) - 1.1(h/D)',keyend('keyway lowers shaft strength: factor e',dim(235,265,70,'b')+lb(300,100,'h',G)))
add('key-same-mat','L = 1.18D',keyside('same-material key and shaft: L = 1.18D',lb(280,115,'L = 1.18D',O)))
add('key-allow-ss','S_s = S_{ys}/FS',keyside('allowable key shear stress',p('M150 148H410',R,w=3,x='stroke-dasharray="6 4"')))
add('key-allow-sc','S_c = S_{yc}/FS',keyside('allowable key crushing stress',p('M150 130V164',R,w=4)))
add('key-pulley-force','F_pR_p = FR_s',keyend('moment balance: pulley force × radius = key force × shaft radius',ar(250,215,330,215,G,True)+lb(290,200,'R_s',G)+ar(420,300,420,150,R)+lb(445,225,'F_p',R,'start')+lb(380,330,'R_p')))
add('key-fric','F_f = 2fF',keyend('friction from wedging on both faces',ar(240,120,330,120,R)+lb(285,100,'F',R)+lb(380,160,'f F each face',O,'start')))
add('key-shaft-75','S_{s,shaft} = 0.75S_{s,key}',keyend('shaft shear strength is about 3/4 of the key material',lb(380,150,'0.75 ratio',O,'start')))
add('spl-torque-f','T = F(D_m/2) = FR_m',spline('force acts at the mean radius R_m',ar(250,215,330,145,G,True)+lb(300,195,'R_m',G)+ar(335,145,380,190,R)+lb(395,160,'F',R,'start')))
add('spl-torque-p','T = pAR_m',spline('torque from pressure over the contact area',ar(250,215,330,145,G,True)+lb(300,195,'R_m',G)+lb(390,150,'p on A',R,'start')))
add('spl-pressure','p = F/A',spline('average pressure on the spline flanks',lb(390,150,'p',R,'start')))
add('spl-area','A = (D-d)Ln_t/2',keyside('contact area: depth × length × teeth',lb(450,100,'(D−d)/2 deep',O,'end')).replace(rc(150,130,260,34,H),rc(150,130,260,34,H)))
add('spl-root','d = D - 2h',spline('root diameter: remove tooth depth on both sides',dim(150,350,345,'D')+ar(250,215,250,125,G,True)+lb(222,170,'h',G,'end')))
add('spl-rm','R_m = (D-h)/2',spline('mean radius sits half a tooth below the tip',ar(250,215,250,125,G,True)+lb(258,205,'R_m',G,'start')))
add('spl-shear','S_s = F/(wLn_t)',keyside('shear across tooth width w over length L',p('M150 148H410',R,w=3,x='stroke-dasharray="6 4"')+lb(280,112,'w × L × n_t',R)))
add('spl-crush','S_c = F_c/(n_thL)',keyside('flank crushing over tooth height h',p('M150 130V164',R,w=4)+lb(430,125,'h bears',R)))
add('spl-sae-k','T = kD^2L',spline('SAE spline: torque from size and length',dim(150,350,345,'D')+lb(420,190,'k D² L',O,'start')))
add('spl-ts','T_s = 1.1T/n_t',spline('design torque per spline with 10% allowance',lb(400,160,'1.1 T / n_t',O,'start')))
for d in ('md-failure','md-keys-splines'):
    fs=sorted(os.listdir('diagrams/formulas/machine-design/'+d));D={}
    for f in fs:
        k=f.split('-',2)[2][:-4] if d=='md-failure' else f[3:-4]
        kk=k if d=='md-failure' else k
        if kk in S: D[f[3:-4]]=S[kk]
        elif f[3:-4] in S: D[f[3:-4]]=S[f[3:-4]]
    print(d,len(fs),len(D),[f for f in fs if f[3:-4] not in D]);save(D,d,'md-')

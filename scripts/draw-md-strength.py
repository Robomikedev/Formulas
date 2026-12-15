import re,os,math
fl=open('scripts/draw-flow.py').read();exec(fl.split('\nP={')[0]);exec(('def save'+fl.split('def save')[1].split('for F,d in [(P')[0]).replace('formulas/power-plant/','formulas/machine-design/'))
def lb(x,y,s,c=K,a='middle'): return t(x,y,s,c,18,a=a)
def wall(x,y,h): return rc(x,y,20,h,H)
def supp(x,y): return p(f'M{x} {y}l-18 30h36Z',K,'#ECEAE2')
def beam(kind,load,want):
    y=190;x1,x2=100,460;s=rc(x1,y-9,360,18,H)
    if kind=='cant': s+=wall(80,120,140)
    if kind=='fix': s+=wall(80,130,120)+wall(460,130,120)
    if kind=='ss': s+=supp(x1,y+9)+supp(x2,y+9)
    if load=='c':
        x=x2 if kind=='cant' else 280;s+=ar(x,80,x,y-11,R)+lb(x+22,100,'F',R)
    else:
        for i in range(10):
            x=x1+8+i*38;h=80 if load=='d' else max(10,85*((1-i/9) if kind=='cant' else i/9))
            s+=ar(x,y-11-h,x,y-11,R) if h>12 else ''
        s+=p(f'M108 {y-91}H450' if load=='d' else (f'M108 {y-96}L450 {y-21}' if kind=='cant' else f'M108 {y-21}L450 {y-96}'),R)+lb(470 if load=='v' and kind!='cant' else 90,95,'w',R)
    curve={'cant':'M100 190Q300 195 460 270','ss':'M100 190Q280 330 460 190','fix':'M100 190C190 190 200 260 280 260S370 190 460 190'}[kind]
    s+=p(curve,G,w=2.5,x='stroke-dasharray="7 4"')+dim(x1,x2,340,'L')
    names={'cant':'cantilever','ss':'simply supported','fix':'both ends fixed'}
    lc={'c':'point load','d':'uniform load','v':'varying load'}
    if want=='d':
        dx,dy=(460,270) if kind=='cant' else (280,260)
        s+=ar(dx,193,dx,dy-(0 if kind!='ss' else 0),O,True)+lb(dx+28 if dx<400 else dx+32,235,'δ',O)
    else:
        mx=100 if kind in('cant','fix') else (320 if load=='v' else 280)
        if kind=='fix' and load=='v': mx=460
        s+=ci(mx,y,13,'none',O)+lb(mx+(30 if mx<400 else -30),y+38,'M_{max}',O)
    return s+n(280,405,f'{names[kind]}, {lc[load]}: '+('max deflection' if want=='d' else 'max moment'))
F={}
def add(k,eq,body): F[k]=(eq,body)
for kd,q in [('cant',{'c':('FL','FL^3/3EI'),'d':('wL^2/2','wL^4/8EI'),'v':('wL^2/6','wL^4/30EI')}),('ss',{'c':('FL/4','FL^3/48EI'),'d':('wL^2/8','5wL^4/384EI'),'v':('wL^2/9√3','2.5wL^4/384EI')}),('fix',{'c':('FL/8','FL^3/192EI'),'d':('wL^2/12','wL^4/384EI'),'v':('wL^2/20','wL^4/768EI')})]:
    for l,(m,d) in q.items():
        add(f'beam-{kd}-{l}-m','M_{max} = '+m,beam(kd,l,'m'));add(f'beam-{kd}-{l}-d','δ_{max} = '+d,beam(kd,l,'d'))
def bar_(cap,extra='',stretch=True):
    return wall(80,140,150)+rc(100,180,280,70,H)+(p('M380 180H430V250H380',R,x='stroke-dasharray="5 5"')+dim(380,430,285,'δ',R) if stretch else '')+ar(432,215,515,215,R)+lb(490,200,'F',R)+dim(100,380,285,'L')+extra+n(280,405,cap)
add('normal-stress','σ = P/A',bar_('axial force spread over the cross-section',lb(240,222,'area A')+lb(490,200,'',R).replace('></text>','></text>'),False).replace('>F<','>P<'))
add('normal-strain','ε = δ/L',bar_('stretch per unit length'))
add('axial-def','δ = FL/AE',bar_('stretch of a bar in tension',lb(240,222,'A, E')))
def shr(cap,lab): return wall(80,90,250)+p('M100 120H360L420 300H100',M,x='stroke-dasharray="5 5"')+rc(100,120,260,180,H)+ar(360,100,450,100,R)+lb(455,90,'F',R)+dim(360,420,325,'δ',R)+dim(100,360,355,'L')+lb(230,215,lab)+n(280,405,cap)
add('shear-def','δ = FL/AG',shr('top face slides sideways','A, G'))
add('shear-modulus','G = E/2(1+ν)',shr('shear stiffness from E and Poisson ratio','G, E, ν'))
def lap(cap,two,extra):
    s=rc(70,190,260,34,H)+rc(220,224,260,34,'#DCEBE3')+(rc(220,156,260,34,'#DCEBE3') if two else '')
    top=140 if two else 172
    s+=rc(262,top,36,276-top,'#8a867c')+ar(68,207,20,207,R)+lb(40,190,'F',R)+ar(482,241,535,241,R)+lb(515,285,'F',R)
    for y in([190,224] if two else [224]): s+=p(f'M240 {y}H320',R,w=4,x='stroke-dasharray="6 4"')
    return s+extra+n(280,405,cap)
add('single-shear','τ = F/A',lap('one plane of the pin carries the load',False,lb(280,310,'1 shear plane',R)))
add('double-shear-area','A = 2(π/4)d^2',lap('two planes share the load',True,dim(262,298,305,'d')+lb(280,115,'2 shear planes',R)))
add('bolt-shear','S_s = F_s/(n n_s A_s)',lap('n bolts, n_s shear planes each',False,lb(280,310,'n bolts of area A_s')))
add('punching-area','A = πdt',rc(90,220,150,60,H)+rc(320,220,150,60,H)+rc(240,120,80,130,'#8a867c')+ar(280,55,280,118,R)+lb(300,80,'F',R)+dim(240,320,320,'d')+ar(495,222,495,278,K,True)+lb(520,255,'t')+n(280,405,'sheared area is the rim of the punched slug'))
add('bearing-stress','σ_b = F/(dt)',rc(150,110,260,210,H)+ci(280,215,60,W)+p('M220 215A60 60 0 0 0 340 215',R,w=8)+ar(280,215,280,370,R)+lb(305,360,'F',R)+dim(220,340,70,'d')+n(280,405,'pin presses on projected area d × thickness t'))
def shaft(cap,hollow=False,extra=''):
    s=rc(90,160,250,110,H)+f'<ellipse cx="340" cy="215" rx="30" ry="55" fill="{W}" stroke="{K}" stroke-width="1.5"/>'+(f'<ellipse cx="340" cy="215" rx="16" ry="30" fill="#ECEAE2" stroke="{K}"/>' if hollow else '')+wall(70,130,170)
    s+=p('M410 150C460 180 460 250 410 280',R,w=3,x='marker-end="url(#r)"')+lb(470,222,'T',R)+ar(340,215,340,162,G)+lb(358,200,'c',G)+dim(90,340,320,'L')
    return s+(dim(310,370,120,'D')+(lb(340,95,'d inside',G) if False else '') if True else '')+extra+n(280,405,cap)
add('torsion-general','τ = Tc/J',shaft('shear stress grows with radius c'))
add('torsion-solid','τ = 16T/(πD^3)',shaft('solid round shaft'))
add('torsion-hollow','τ = 16TD/[π(D^4-d^4)]',shaft('hollow shaft: outside D, inside d',True))
add('angle-twist','θ = TL/JG',shaft('one end turns by θ relative to the other',False,p('M100 215L340 180',O,w=3)+lb(215,185,'θ',O)))
def sec(cap,d=False,extra=''): return ci(280,215,100,H)+(ci(280,215,55,W) if d else '')+dim(180,380,345,'D')+(ar(280,215,319,176,G)+lb(345,170,'d/2',G) if d else '')+extra+n(280,405,cap)
add('polar-solid','J = πD^4/32',sec('polar moment of a solid circle'))
add('polar-hollow','J = π(D^4-d^4)/32',sec('subtract the bore',True))
add('shaft-power','P = 2πTN',shaft('power from torque and speed (N in rev/s)',False,lb(215,222,'N')))
def bend(cap,sect):
    s=p('M70 180Q200 240 330 180L330 240Q200 300 70 240Z',K,H)+ar(72,150,72,152,K)+p('M50 250C20 225 25 190 55 172',R,w=3,x='marker-end="url(#r)"')+p('M350 250C380 225 375 190 345 172',R,w=3,x='marker-end="url(#r)"')+lb(30,155,'M',R)+lb(375,155,'M',R)+lb(200,195,'compression',G)+lb(200,305,'tension',O)
    return s+sect+n(280,405,cap)
circ=lambda h:ci(465,230,50,H)+(ci(465,230,27,W) if h else '')+lb(465,305,'D, d' if h else 'D')
rect=rc(435,160,60,120,H)+lb(465,305,'b')+lb(515,225,'h')
add('flexure','σ = Mc/I',bend('stress grows with distance c from neutral axis',p('M70 210Q200 270 330 210',M,x='stroke-dasharray="5 5"')+rect+ar(465,220,465,162,G)+lb(480,195,'c',G)))
add('bending-solid','σ = 32M/(πD^3)',bend('solid round section',circ(False)))
add('bending-hollow','σ = 32MD/[π(D^4-d^4)]',bend('hollow round section',circ(True)))
add('bending-rect','σ = M/Z = 6M/(bh^2)',bend('rectangular section, Z = bh²/6',rect))
def col(cap,extra='',bow=60): return rc(130,340,160,20,H)+rc(130,70,160,20,H)+p(f'M210 90Q{210+bow*2} 215 210 340',K,w=16)+p('M210 90V340',M,x='stroke-dasharray="5 5"')+ar(210,45,210,68,R)+lb(232,62,'F',R)+dim(0,0,0,'').replace(dim(0,0,0,''),'')+ar(100,92,100,338,K,True)+lb(80,222,'L')+extra+n(280,405,cap)
eq=lambda *a:''.join(lb(420,160+i*40,s,G) for i,s in enumerate(a))
for k,e,cap,ex in [('col-eff-len','L_e = KL','K depends on how the ends are held',('K: end factor','L_e: half-sine')),('col-euler','F_c = π^2EA/(L_e/k)^2','long slender column buckles elastically',('slender','E, A')),('col-cc','C_c = √(2π^2E/S_y)','slenderness dividing Johnson from Euler',('L_e/k < C_c: Johnson','L_e/k > C_c: Euler')),('col-johnson','F_c = S_yA[1 - S_y(L_e/k)^2/(4π^2E)]','intermediate column: yield and buckling',('S_y, E, A',)),('col-eq-stress','S_c = Fα/A','direct stress magnified by column action',('α: column factor',)),('col-alpha-euler','α = S_y(L_e/k)^2/(π^2E)','column factor, long columns',('Euler range',)),('col-alpha-john','α = 1/[1 - S_y(L_e/k)^2/(4π^2E)]','column factor, intermediate columns',('Johnson range',)),('col-fs','FS = F_c/F = S_y/S_c','margin against the critical load',('F_c: critical','F: applied'))]:
    add(k,e,col(cap,eq(*ex)))
add('col-secant-def','δ_{max} = e[sec((L/2)√(F/EI)) - 1]',col('load off-center by e',ar(210,215,270,215,O,True)+lb(295,222,'δ',O)+lb(270,62,'e offset',O)))
add('col-secant-stress','S_{max} = (F/A)[1 + (ec/k^2) sec(...)]',col('eccentric load adds bending stress',lb(270,62,'e offset',O)+eq('c: outer fiber','k: gyration')))
add('col-gyration','k = √(I/A)',rc(150,130,180,160,H)+ar(240,210,330,130,G)+ci(240,210,70,'none',R)+lb(410,215,'k, I, A')+n(280,405,'radius at which all the area would give I'))
add('col-gyr-circ','k = D/4',sec('solid circle',False,ci(280,215,50,'none',R)+lb(440,215,'k = D/4',R)))
add('col-gyr-rect','k = h√3/6',rc(210,100,140,220,H)+p('M210 210H350',R,x='stroke-dasharray="6 4"')+ar(370,103,370,317,K,True)+lb(392,215,'h')+lb(280,345,'b')+n(280,405,'rectangle, about the axis parallel to b'))
def therm(cap,l,a,extra=''): return rc(130,150,230,130,H)+p('M130 150V120H400V280H360',R,x='stroke-dasharray="6 4"')+flame(245,360,.8)+lb(245,222,l)+lb(470,200,a,R)+extra+n(280,405,cap)
add('thermal-lin','δ = α_T L(T_2 - T_1)',therm('free bar grows when heated','L, α_T','ΔL = δ'))
add('thermal-area','ΔA = ±γA_o(T_2 - T_1)',therm('area grows (+) or shrinks (-)','A_o, γ','ΔA'))
add('thermal-vol','ΔV = ±βV_o(T_2 - T_1)',therm('volume grows or shrinks','V_o, β','ΔV'))
add('thermal-stress','σ = α_TE(T_2 - T_1)',wall(100,120,190)+wall(440,120,190)+rc(120,180,320,70,H)+ar(120,215,200,215,R)+ar(440,215,360,215,R)+lb(280,222,'α_T, E')+flame(280,340,.8)+n(280,405,'walls block growth, so stress builds'))
add('bulk-modulus','E = 3K(1-2ν)',rc(200,140,160,150,H)+''.join(ar(a,b,c,d,R) for a,b,c,d in[(280,60,280,136),(280,370,280,294),(110,215,196,215),(450,215,364,215)])+lb(280,222,'K, E, ν')+n(280,405,'equal pressure on every face'))
add('poisson-eg','ν = E/2G - 1',p('M230 130H330V310H230Z',M,x='stroke-dasharray="5 5"')+rc(245,90,70,260,H)+ar(280,88,280,50,R)+ar(280,352,280,385,R)+lb(410,215,'gets thinner')+lb(150,215,'E, G, ν')+n(280,405,'pull one way, contract the other').replace('y="405"','y="412"'))
def elem(cap,extra): return rc(210,150,140,140,H)+ar(352,220,450,220,R)+ar(208,220,110,220,R)+ar(280,148,280,70,G)+ar(280,292,280,370,G)+lb(445,200,'σ_x',R)+lb(310,85,'σ_y',G)+ar(230,135,330,135,O)+ar(365,270,365,170,O)+lb(395,170,'τ_{xy}',O)+extra+n(280,405,cap)
add('principal-stress','σ_{1,2} = (σ_x+σ_y)/2 ± √[((σ_x-σ_y)/2)^2 + τ_{xy}^2]',elem('largest and smallest normal stress',''))
add('max-shear','τ_{max} = ±√[((σ_x-σ_y)/2)^2 + τ_{xy}^2]',elem('largest shear on any rotated plane',''))
add('principal-angle','tan 2θ_p = 2τ_{xy}/(σ_x-σ_y)',elem('rotate by θ_p to remove shear',p('M280 220L360 180M280 220H360',K)+lb(338,242,'θ_p')))
add('kt','K_t = S_{max}/S_{ave}',rc(80,130,400,170,H)+ci(280,215,35,W)+''.join(p(f'M80 {y}C200 {y} 220 {y2} 280 {y2}S360 {y} 480 {y}',G) for y,y2 in((190,160),(240,270)))+ci(280,180,6,R)+lb(280,115,'S_{max} at hole edge',R)+ar(482,215,535,215,R)+lb(520,200,'S',R)+n(280,405,'stress crowds around a notch or hole'))
fs=os.listdir('diagrams/formulas/machine-design/md-strength');print(len(F),len(fs),[f for f in fs if f[7:-4] not in F]);save(F,'md-strength','md-str-')

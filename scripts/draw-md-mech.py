import re,os,math
src=open('scripts/draw-md-strength.py').read();exec(src.split('\nF={}')[0])
S={}
def add(k,eq,b): S[k]=(eq,b)
def jt(x,y,c=K,fill=W,l=''): return ci(x,y,9,fill,c)+(lb(x+14,y-12,l,c,'start') if l else '')
def link(a,b,c=K,w=10): return p(f'M{a[0]} {a[1]}L{b[0]} {b[1]}',c,w=w)+p(f'M{a[0]} {a[1]}L{b[0]} {b[1]}',W,w=w-6)
def fourbar(cap,hl='',lab=True):
    A,B,C,D=(150,300),(210,150),(400,190),(430,300)
    s=p('M110 320H480',K,w=2)+''.join(p(f'M{x} 320l-12 18M{x+14} 320l-12 18',K) for x in(130,160,410,440))
    s+=link(A,B,R if 'a' in hl else K)+link(B,C,O if 'c' in hl else K)+link(D,C,G if 'd' in hl else K)+p(f'M{A[0]} {A[1]}H{D[0]}',M,x='stroke-dasharray="6 4"')
    s+=''.join(jt(*q) for q in (A,B,C,D))
    if lab: s+=lb(160,230,'link 2',R,'end')+lb(310,150,'coupler 3',O)+lb(430,250,'link 4',G,'start')+lb(300,345,'frame 1',K)
    return s+n(280,405,cap)
def sc(cap,ex='',th=40):
    O_=(130,250);r=80;L=230;t=math.radians(th);A=(O_[0]+r*math.cos(t),O_[1]-r*math.sin(t));ph=math.asin(r*math.sin(t)/L);P=(A[0]+L*math.cos(ph),250)
    return p('M60 250H520',M,x='stroke-dasharray="6 4"')+rc(P[0]-8,232,70,36,H)+link(O_,A,R)+link(A,P,K)+jt(*O_)+jt(*A)+jt(P[0],250)+lb(160,277,'θ',R,'start')+lb(A[0]+60,175,'r',R)+lb((A[0]+P[0])/2,195,'L')+dim(O_[0],P[0],320,'x_p',G)+ex+n(280,405,cap)
def cam(cap,ex=''):
    return ci(220,240,70,H)+p('M290 240C290 150 220 140 220 140',R,w=4)+ci(220,240,6,K)+rc(205,50,30,60,'#8a867c')+p('M220 112V140',K,w=6)+ar(280,240,340,240,G)+lb(310,225,'ω',G)+ex+n(280,405,cap)
def curve(kind,which,cap):
    t_=[i/60 for i in range(61) if (kind!='par1' or i<=30) and (kind!='par2' or i>=30)];L=1
    f={'par1':lambda u:2*u*u if u<.5 else 1-2*(1-u)**2,'harm':lambda u:(1-math.cos(math.pi*u))/2,'cyc':lambda u:u-math.sin(2*math.pi*u)/(2*math.pi)}[kind] if kind!='par2' else (lambda u:1-2*(1-u)**2 if False else 1-2*(1-u)**2)
    def R_(u):
        if kind=='par1': return 2*u*u if u<=.5 else 1-2*(1-u)**2
        if kind=='par2': return 1-2*(1-u)**2 if u>.5 else 2*u*u
        return f(u)
    def d1(u): h=1e-4;return (R_(min(u+h,1))-R_(max(u-h,0)))/(2*h)
    def d2(u): h=2e-3;return (d1(min(u+h,1))-d1(max(u-h,0)))/(2*h)
    g={'R':R_,'v':d1,'a':d2}[which]
    if which=='a': t_=t_[2:-2] if kind in('par1','par2') else t_
    ys=[g(u) for u in t_];m=max(abs(min(ys)),abs(max(ys)),1e-6)
    z=250 if which!='R' else 330;sc_=170/m if which!='R' else 220
    pts=' '.join(('M' if i==0 else 'L')+f'{110+u*340:.1f} {z-y*sc_/(1 if which=="R" else 1) if which=="R" else z-y*sc_*.65:.1f}' for i,(u,y) in enumerate(zip(t_,ys)))
    nm={'R':'displacement R','v':'velocity','a':'acceleration'}[which]
    return axes('θ',{'R':'R','v':'Ṙ','a':'R̈'}[which])+p(pts,R,w=3)+p(f'M90 {z}H470',M,w=1)+lb(300,108,nm,G)+n(280,405,cap)
def dofm(cap,ex=''): return fourbar(cap,'',False)+ex
add('chain-pairs','L = 2p - 4',fourbar('4 links need 4 pairs: the smallest closed chain'))
add('chain-joints','2J = 3L - 4',fourbar('each link has joints at both ends'))
add('klein','J + H/2 = 3L/2 - 2',fourbar('H: higher pairs count as half a joint'))
add('dof-3d','DOF = 6(L-1) - 5P_1 - 4P_2 - 3P_3...',rc(200,260,160,50,H)+rc(240,180,80,60,'#DCEBE3')+ci(280,150,24,W)+ar(280,120,280,60,G)+lb(310,90,'6 free motions per link',G,'start')+n(280,405,'in space each free link has six degrees of freedom'))
add('dof-gruebler','DOF = 3(L-1) - 2P_1 - P_2',fourbar('planar: 3 per link, minus joint constraints',lab=False))
add('dof-kutzbach','DOF = 3(L-1) - 2J - H_j',fourbar('Kutzbach: higher pairs H_j remove one each'))
add('gruebler-eq','3L - 2J - 4 = 0',fourbar('a constrained chain: DOF = 1'))
add('grashof','S + L ≤ P + Q',fourbar('shortest + longest ≤ the other two: one link can rotate fully','a')+lb(320,125,'S + L ≤ P + Q',R))
add('4bar-power','T_2ω_2 = T_4ω_4',fourbar('no losses: input power = output power','ad')+p('M135 300a28 28 0 0 1 20-28',R,w=3,x='marker-end="url(#r)"')+lb(100,265,'T_2',R)+lb(500,285,'T_4',G))
add('4bar-ma','M.A. = T_2/T_4 = ω_4/ω_2',fourbar('mechanical advantage of the linkage','ad'))
add('sc-ratio','n = L/r',sc('connecting rod over crank radius'))
add('sc-angle','sinφ = sinθ/n',sc('rod angle φ follows crank angle θ',lb(270,245,'φ',O)))
for k,e,c in [('sc-pos-exact','x_p = (L+r) - L cosφ - r cosθ','piston position, exact'),('sc-pos-approx','x_p ≈ r[(1-cosθ) + sin²θ/2n]','piston position, approximate'),('sc-vel','v_p = rω(sinθ + sin2θ/2n)','piston velocity'),('sc-acc','a_p = rω²(cosθ + cos2θ/n)','piston acceleration'),('sc-inertia','F = mrω²(cosθ + cos2θ/n)','inertia force of the piston')]:
    add(k,e,sc(c,p('M330 250V150',O,w=0)+ar(60,275,100,275,G)+lb(80,300,'ω',G)))
add('cr-omega','ω_cr = (ω/n)cosθ/cosφ',sc('connecting rod angular velocity',lb(270,245,'φ',O)))
add('cr-alpha','α_cr = ω²(sinθ/n)(1-1/n²)/cos³φ',sc('connecting rod angular acceleration',lb(270,245,'φ',O)))
add('cam-phi-off','tanφ = (v/ω - x)/(y_b + R)',cam('pressure angle with an offset follower',dim(205,220,45,'x')+lb(300,125,'φ',O)))
add('cam-phi-rad','tanφ = v/[ω(y_b+R)]',cam('pressure angle, radial follower',lb(300,125,'φ',O)))
add('cam-geom','r_b^2 = y_b^2 + x^2',cam('base circle, follower offset x',ar(220,240,220,140,G)+lb(190,195,'y_b',G)+dim(205,220,45,'x')))
for kind,nm,full in [('par1','par1','first half of a parabolic rise'),('par2','par2','second half of a parabolic rise'),('harm','harm','simple harmonic rise'),('cyc','cyc','cycloidal rise')]:
    for w,lbl in [('r','R'),('v','v'),('a','a')]:
        eqs={'par1':{'r':'R = 2L(θ/θ_o)²','v':'Ṙ = 4Lωθ/θ_o²','a':'R̈ = 4Lω²/θ_o²'},'par2':{'r':'R = L[1 - 2(1-θ/θ_o)²]','v':'Ṙ = 4Lω(θ_o-θ)/θ_o²','a':'R̈ = -4Lω²/θ_o²'},'harm':{'r':'R = (L/2)(1-cos(πθ/θ_o))','v':'Ṙ = (πLω/2θ_o) sin(πθ/θ_o)','a':'R̈ = (π²Lω²/2θ_o²) cos(πθ/θ_o)'},'cyc':{'r':'R = (L/π)[πθ/θ_o - sin(2πθ/θ_o)/2]','v':'Ṙ = (Lω/θ_o)(1 - cos(2πθ/θ_o))','a':'R̈ = (2πLω²/θ_o²) sin(2πθ/θ_o)'}}[kind][w]
        add(f'cam-{nm}-{w}',eqs,curve(kind,'R' if w=='r' else w,full))
def shaftc(cap,ex=''): return rc(60,170,420,80,'#ECEAE2')+rc(150,150,240,120,H)+ex+n(280,405,cap)
add('comp-t','T = F_f(d/2)',shaftc('clamp friction carries the torque',lb(280,215,'shaft d')+p('M90 190C60 210 60 230 90 250',R,w=3,x='marker-end="url(#r)"')+lb(38,225,'T',R)+ar(270,150,270,120,O)+lb(295,125,'F_f',O,'start')))
add('comp-p','P = F/(Ld/2)',shaftc('pressure over the projected area',''.join(ar(x,100,x,150,R) for x in range(170,380,40))+lb(430,120,'P',R)))
add('comp-ff','F_f = μPA',shaftc('friction force on the contact area',ar(180,225,330,225,O)+lb(255,264,'F_f',O)))
add('comp-a','A = πdL/2',shaftc('half the shaft surface is clamped',dim(150,390,330,'L')+lb(280,222,'A = πdL/2')))
add('comp-fb','F_b = (π/4)d_b^2S_t',rc(250,90,60,40,'#8a867c')+rc(262,130,36,170,'#8a867c')+ar(280,70,280,45,R)+lb(305,60,'S_t',R)+dim(262,298,330,'d_b')+n(280,405,'bolt tension capacity'))
add('comp-f','F = F_b(n/2)',shaftc('n bolts, half on each side',''.join(rc(x,100,24,50,'#8a867c') for x in(170,330))+lb(280,95,'F_b each',O)))
def muff(cap,ex=''): return rc(60,180,440,70,'#ECEAE2')+rc(160,150,240,130,H)+p('M160 215H400',M,x='stroke-dasharray="4 4"')+lb(100,215,'shaft')+ex+n(280,405,cap)
add('muff-ts','T = bS_s(L/2)(d/2)',muff('key shear in a sleeve coupling',rc(230,180,100,16,'#8a867c')+dim(160,400,330,'L')+lb(280,125,'key b')))
add('muff-tc','T = S_c(L/2)(t/2)(d/2)',muff('key crushing in a sleeve coupling',rc(230,180,100,16,'#8a867c')+dim(160,400,330,'L')))
add('muff-ss','S_s = 16TD/[π(D^4-d^4)]',muff('sleeve shear like a hollow shaft',dim(160,160,320,'').replace('></text>','></text>')+ar(420,150,420,280,K,True)+lb(450,215,'D')+lb(100,275,'d')))
add('muff-dim','D = 2d + 13 mm',muff('sleeve outside diameter',ar(420,150,420,280,K,True)+lb(450,215,'D')))
add('muff-len','L = 3.5d',muff('sleeve length',dim(160,400,330,'L')))
def flange(cap,ex=''): return rc(60,170,150,100,'#ECEAE2')+rc(210,110,40,220,H)+rc(250,110,40,220,'#DCEBE3')+rc(290,170,150,100,'#ECEAE2')+rc(190,215,120,10,'#8a867c')+''.join(rc(215,y-8,70,16,'#8a867c') for y in(140,300))+ex+n(280,405,cap)
add('flg-t','T = F_t(D_{bc}/2)',flange('flange bolts carry the torque',ar(270,215,270,142,G,True)+lb(270,100,'D_{bc}/2',G)))
add('flg-fb','F_b = F_t/n',flange('tangential load shared by n bolts',lb(280,95,'n bolts at D_bc',O)))
add('flg-sc','S_c = 2T/(nd_btD_{bc})',flange('bolt crushing on the flange thickness t',dim(210,250,355,'t')+lb(280,95,'crush on d_b × t',O)))
add('flg-ss','S_s = 8T/(πd_b^2nD_{bc})',flange('bolt shear at the flange face',lb(280,95,'shear plane at the face',O)+p('M255 110V330',R,w=2,x='stroke-dasharray="5 4"')))
def bpin(cap,ex=''): return rc(60,170,150,100,'#ECEAE2')+rc(210,110,40,220,H)+rc(250,110,40,220,'#DCEBE3')+rc(290,170,150,100,'#ECEAE2')+rc(215,140,70,16,'#8a867c')+rc(215,300,70,16,'#8a867c')+ex+n(280,405,cap)
add('bpin-wb','W_b = P_bd_2l',bpin('bearing load on one rubber bush',dim(225,275,355,'d_2')+lb(120,155,'bush l',O)))
add('bpin-wt','W_t = W_bn',bpin('total load: n pins × load each',lb(280,95,'n pins',O)))
add('bpin-sigb','σ_b = W_b(l/2+x)/[(π/32)d_1^3]',bpin('pin bending: load acts l/2 + x from the support',dim(215,275,355,'l/2 + x')))
add('bpin-ss','S_s = W_b/[(π/4)d_1^2]',bpin('pin shear across the gap',lb(250,95,'d_1',O)+p('M250 110V330',R,w=2,x='stroke-dasharray="5 4"')))
add('bpin-t','T = W_t(D_1/2)',bpin('torque at the pin circle',ar(270,215,270,142,G,True)+lb(270,100,'D_1/2',G)))
add('bpin-smax','σ_{max} = (σ_b + √(σ_b^2+4S_s^2))/2',bpin('maximum normal stress under bending + shear',lb(280,95,'σ_b with S_s',O)))
add('bpin-ssmax','S_{s,max} = (1/2)√(σ_b^2+4S_s^2)',bpin('maximum shear stress under bending + shear',lb(280,95,'σ_b with S_s',O)))
def knuckle(cap,ex=''): return rc(60,190,170,60,'#ECEAE2')+rc(230,160,110,120,H)+ci(320,220,14,'#8a867c')+rc(340,150,40,140,'#DCEBE3')+rc(420,150,40,140,'#DCEBE3')+rc(340,190,130,60,'#DCEBE3')+ex+n(280,405,cap)
def kn(cap,ex=''):
    return rc(70,190,150,60,'#ECEAE2')+rc(220,150,90,140,H)+ci(265,220,24,W)+rc(310,150,40,140,'#DCEBE3')+rc(310,150,150,40,'#DCEBE3')+rc(310,250,150,40,'#DCEBE3')+ci(380,220,5,K)+ex+n(280,405,cap)
KN=[('rod','S_t = F/[(π/4)D^2]','tension in the rod','rod D'),('eye-t','S_{t1} = F/[(d_o-d)b]','tension in the eye at the pin hole','eye'),('fork-t','S_{t2} = F/[2a(d_o-d)]','tension in the fork at the pin hole','fork'),('eye-c','S_c = F/(db)','pin crushing in the eye','pin in eye'),('fork-c','S_{c1} = F/(2ad)','pin crushing in the fork','pin in fork'),('shear','S_s = 2F/(πd^2)','pin in double shear','pin'),('tear-eye','S_{s1} = F/[(d_o-d)b]','eye end tearing out','eye'),('tear-fork','S_{s2} = F/[2a(d_o-d)]','fork end tearing out','fork'),('bend','S_b = Mc/I, M = Fb/..','pin in bending','pin')]
for k,e,c,l in KN: add('kn-'+k,e,kn('knuckle joint: '+c,ar(70,220,20,220,R)+lb(45,205,'F',R)+ar(460,220,510,220,R)+lb(485,205,'F',R)+lb(265,175,'d',G)+lb(285,320,l,O)))
def taper(cap,ex=''): return rc(60,190,440,60,'#ECEAE2')+p('M200 140L220 190V250L240 300L280 300L300 250V190L320 140Z',K,H)+rc(215,240,0,0)+ex+n(280,405,cap)
def tp(cap,ex=''): return rc(60,170,440,80,'#ECEAE2')+p('M240 140L330 300L360 300L270 140Z',K,H,2)+ar(430,215,500,215,R)+lb(470,200,'T',R)+dim(60,500,345,'D')+ex+n(280,405,cap)
add('taper-hp','d = 283(HP/NDS)^{0.5}',tp('taper pin sized from power',lb(335,330,'d small end',G,'start')))
add('taper-t','d = 1.13(T/DS)^{0.5}',tp('taper pin sized from torque',lb(335,330,'d small end',G,'start')))
add('taper-s','S = 1.27T/(Dd^2)',tp('shear stress in the taper pin',lb(335,330,'d small end',G,'start')))
fs=sorted(os.listdir('diagrams/formulas/machine-design/md-theory-machines'));pre='md-tm-'
keys=[f[len(pre):-4] for f in fs];print(len(fs),[k for k in keys if k not in S]);save({k:S[k] for k in keys if k in S},'md-theory-machines',pre)
fs=sorted(os.listdir('diagrams/formulas/machine-design/md-couplings-pins'));D={}
for f in fs:
    k=f[3:-4];kk=k[4:]
    if kk in S: D[k]=S[kk]
print(len(fs),len(D),[f for f in fs if f[3:-4] not in D]);save(D,'md-couplings-pins','md-')

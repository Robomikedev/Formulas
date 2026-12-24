import re
K,R,G,O,M='#181818','#D45432','#2B7A57','#B87B14','#5E5C56'
SER="'Space Grotesk',system-ui,sans-serif";MONO="'JetBrains Mono',ui-monospace,monospace"
def sup(s): return re.sub(r'\^(\{[^}]*\}|\([^)]*\)|.)',lambda m:f'<tspan baseline-shift="super" font-size="70%">{m[1][1:-1] if m[1][0] in "({" else m[1]}</tspan>',s)
def sb(s): s=sup(s); return re.sub(r'_(\{[^}]*\}|.)',lambda m:f'<tspan baseline-shift="sub" font-size="70%">{m[1].strip("{}")}</tspan>',s)
def t(x,y,s,c=K,z=20,f=SER,a='middle',i='normal'):
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{z}" font-weight="600" font-family="{f}" font-style="{i}" text-anchor="{a}">{sb(s)}</text>'
def n(x,y,s,c=M,z=13,a='middle'): return t(x,y,s,c,z,MONO,a,'normal')
def p(d,c=K,fill='none',w=1.5,x=''): return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" {x}/>'
def rc(x,y,w,h,fill='url(#H)',c=K,r=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{c}" stroke-width="1.5"/>'
def ci(x,y,r,fill,c=K): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{c}" stroke-width="1.5"/>'
def ar(x1,y1,x2,y2,c=R,two=False):
    k={R:'r',G:'g',O:'o',K:'k'}[c];s=f'marker-start="url(#{k})"' if two else ''
    return p(f'M{x1} {y1}L{x2} {y2}',c,w=2,x=f'marker-end="url(#{k})" {s}')
def dim(x1,x2,y,s,c=G): return p(f'M{x1} {y-9}v18M{x2} {y-9}v18',c,w=1)+ar(x1,y,x2,y,c,True)+t((x1+x2)/2,y+26,s,c)
def flame(x,y,k=1): return f'<g transform="translate({x} {y}) scale({k})">'+p('M0 0C-34 0-30-34-8-52C-8-34 6-34 6-64C30-40 40 0 0 0Z',R,'#F4C7A8')+p('M0-2C-16-2-12-22 0-32C2-20 16-14 0-2Z',O,'#F6DFA0')+'</g>'
def furnace(a,f,g,ash=False):
    s=rc(170,130,210,190)+rc(188,148,174,154,'#FFFDF8')+p('M300 130V70h50v60',K,'#ECEAE2')+p('M325 66c-10-6 8-10 0-18',M)
    s+=rc(215,282,120,12,'#8a867c')+flame(275,280,1.5)+''.join(p(f'M{x} 302l-8 16',M) for x in range(210,350,20))
    s+=ar(50,185,185,185,G)+t(95,172,a,G)+ar(50,270,185,270,O)+t(95,257,f,O)+ar(355,95,470,95,R)+t(465,80,g,R)
    s+=lab('combustion chamber',170,110,230,165)+lab('flue',250,75,298,90,'end')+lab('burner grate',275,355,275,296)
    if ash: s+=ar(275,322,275,365,K)+t(305,358,'ash')
    return s
def bar(parts,y=190,h=80,x=50):
    s=''
    for lab,w,col in parts:
        s+=rc(x,y,w,h,col)+t(x+w/2,y+h/2+7,lab,K,19);x+=w
    return s
A=[('C',250,'url(#H)'),('H',80,'#DCEBE3'),('O',60,'#F6E6C4'),('S',30,'#F4C7A8'),('rest',40,'#ECEAE2')]
def hydro(temp):
    s=p('M130 90V350q0 10 10 10h90q10 0 10-10V90',K,w=2)+rc(132,150,106,208,'url(#H)','none')+p('M132 150h106',R)
    s+=p('M181 95h8v175h-8z',K,'#FFFDF8')+''.join(p(f'M181 {y}h-{14 if y%50==0 else 7}',M,w=1) for y in range(100,200,10))+f'<ellipse cx="185" cy="295" rx="19" ry="36" fill="#FFFDF8" stroke="{K}" stroke-width="1.5"/>'+ci(185,318,9,'#8a867c')
    if temp: s+=rc(214,120,8,200,'#FFFDF8',K,4)+p('M218 320V190',R,w=4)+ci(218,322,8,R)+t(268,165,temp,R,18,a='start')+p('M224 190L264 165',R,w=1)+lab('thermometer',262,75,221,122,'start')
    return s+lab('hydrometer',112,75,183,105,'end')+lab('float',112,300,165,295,'end')+n(185,385,'oil sample in cylinder')
def calorimeter(out,label):
    s=rc(60,120,200,230,'#E3EEF2',K,8)+rc(115,180,90,140,'#8a867c',K,18)+rc(127,194,66,112,'#FFFDF8',K,12)+rc(140,272,40,12,'#ECEAE2')+flame(160,270,.8)
    s+=p('M148 180V95M172 180V95',K,w=2)+rc(225,80,8,190,'#FFFDF8',K,4)+p('M229 268V165',R,w=4)+lab('thermometer',262,70,232,100,'start')+lab('ignition leads',105,70,146,100,'middle')+lab('steel bomb',295,345,207,305,'start')+lab('water bath',60,375,80,340,'start')+n(280,403,'bomb calorimeter',K,14)
    return s+ar(275,230,355,230,R)+rc(365,190,160,80,'#FFFDF8',R,8)+t(445,238,out,R,24)+n(445,295,label)
def lab(s,x,y,tx,ty,a='middle'):
    sx=x+6 if a=='end' else x-6 if a=='start' else x
    sy=y-4 if a!='middle' else (y+7 if ty>y else y-16)
    return p(f'M{sx} {sy}L{tx} {ty}',M,w=1)+n(x,y,s,a=a)
F={}
m=''.join(p(f'M150 180L{x} {y}',K,w=3)+ci(x,y,19,'#FFFDF8',G)+t(x,y+7,'H',G) for x,y in[(150,100),(75,215),(225,215),(150,262)])
F['hc-o2']=('a = n + m/4',m+ci(150,180,30,'#FFFDF8',R)+ci(150,180,30,'url(#H)',R)+t(150,188,'C',R,26)+t(350,135,'C_n',R,40)+t(420,135,'H_m',G,40)+ar(345,167,345,240,R)+ar(425,167,425,240,G)+t(290,282,'a =',K,30)+t(345,282,'n',R,32)+t(385,282,'+',K,28)+t(425,268,'m',G,28)+p('M405 278h40',K)+t(425,304,'4',K,24)+n(350,350,'n O_2 makes CO_2')+n(350,372,'m/4 O_2 makes H_2O')+n(150,315,'methane, CH_4',K,15)+n(150,338,'n = 1, m = 4, so a = 2')+n(280,403,'C_nH_m + a O_2 → n CO_2 + (m/2) H_2O',K,14))
F['hc-bal']=('C_nH_m + a(1+e)(O_2 + 3.76 N_2)',furnace('a(1+e) air','C_nH_m','products')+n(465,135,'nCO_2')+n(465,158,'(m/2)H_2O')+n(465,181,'3.76a(1+e)N_2')+n(465,204,'ea O_2',R))
F['air-ratio']=('N_2/O_2 = 79/21 = 3.76',''.join(ci(180+(i%10)*22,70+(i//10)*22,9,'url(#H)' if i<21 else '#DCEBE3') for i in range(100))+dim(171,387,300,'1 volume of air')+t(480,150,'O_2  21%',R)+t(480,220,'N_2  79%',G)+n(280,375,'every 1 mol O_2 brings 3.76 mol N_2'))
F['flue-mass']=('W_{fg} = W_a + W_f',furnace('W_a','W_f','W_{fg}'))
F['dry-flue']=('W_{dg} = (A/F)_a + 1 - (SO_2 + H_2O + ash)',bar([('W_{dg}',300,'url(#H)'),('SO_2',55,'#F6E6C4'),('H_2O',65,'#DCEBE3'),('ash',40,'#8a867c')],160)+dim(50,350,275,'dry gas')+dim(50,510,335,'(A/F)_a + 1',R))
F['sgt']=('SG_t = SG_{15.6} [1 - 0.00072(t - 15.6)]',hydro('t')+ar(285,230,350,230)+t(440,225,'SG_t',R,30)+n(440,260,'oil expands: SG drops'))
for k,u,eq in[('api','°API','°API = 141.5/SG_{15.6} - 131.5'),('baume','°Be','°Be = 140.5/SG_{15.6} - 130.5')]:
    F[k]=(eq,hydro('15.6°C')+ar(300,230,370,230)+t(455,240,u,R,36)+n(455,280,'lighter oil, higher '+u))
F['dulong']=('Q_h = 33820C + 144212(H - O/8) + 9304S',bar(A,100,70)+t(175,215,'33820 C',R)+t(355,215,'144212 (H − O/8)',G)+t(470,250,'9304 S',O)+flame(280,340,1.3)+t(360,320,'Q_h',R,30)+n(280,375,'O/8 of H is already bound as water'))
F['lhv']=('Q_L = Q_h - 9H_2(2442)',bar([('Q_L',360,'url(#H)'),('latent',100,'#E3EEF2')],170)+dim(50,510,130,'Q_h',R)+dim(50,410,290,'usable heat')+dim(410,510,290,'9H_2 · 2442',O)+p('M440 165q-15-18 0-32M475 165q-15-18 0-32',M))
F['hhv-asme']=('Q_h = 41130 + 139.6 (°API)',calorimeter('Q_h','from °API'))
F['hhv-bs']=('Q_h = 51716 - 8793.8 SG^2',calorimeter('Q_h','from SG'))
F['hhv-sk']=('Q_h = 42450 - 93 (°Be + 10)',calorimeter('Q_h','from °Be'))
F['aft-solid']=('(A/F)_t = 11.5C + 34.5(H - O/8) + 4.3S',bar(A,90,70)+t(175,215,'11.5 C',R)+t(355,215,'34.5 (H − O/8)',G)+t(470,250,'4.3 S',O)+ar(280,240,280,300,K)+t(280,340,'(A/F)_t  kg air / kg fuel',K,24))
F['aft-approx']=('(A/F)_t = Q_h / 3117',furnace('air','Q_h','heat')+n(280,395,'3117 kJ released per kg of air'))
F['afa-excess']=('(A/F)_a = (A/F)_t (1 + e)',bar([('(A/F)_t',350,'url(#H)'),('e (A/F)_t',120,'#DCEBE3')],170)+dim(50,400,290,'theoretical')+dim(400,520,290,'excess',O)+dim(50,520,130,'(A/F)_a',R))
tube=''
for x,lab,v,col in[(70,'CO_2',90,'#F4C7A8'),(160,'O_2',60,'#DCEBE3'),(250,'CO',35,'#F6E6C4')]:
    tube+=rc(x,130,44,190,'#FFFDF8',K,8)+rc(x,320-v,44,v,col,K,6)+t(x+22,350,lab)+p(f'M{x+22} 130V105H370',K)
F['afa-orsat']=('(A/F)_a = C N_2 / [32.72 (CO_2+CO)]',tube+rc(370,105,44,215,'#FFFDF8',K,8)+rc(370,150,44,170,'url(#H)')+t(392,350,'N_2')+''.join(p(f'M370 {y}h12',M) for y in range(130,320,19))+n(480,200,'N_2 = rest')+n(230,75,'gas sample manifold')+n(280,380,'absorption pipettes and measuring burette')+n(280,403,'Orsat analyzer: % of dry flue gas; C = % carbon',K))
F['equiv']=('Φ = (A/F)_t / (A/F)_a',p('M280 250l-35 60h70z',K,'#ECEAE2')+p('M90 250h380',K,w=4)+rc(95,180,120,66,'url(#H)')+t(155,222,'(A/F)_t',R)+rc(345,180,120,66,'#DCEBE3')+t(405,222,'(A/F)_a',G)+t(100,350,'Φ &lt; 1 lean',G,a='start')+t(280,350,'Φ = 1')+t(460,350,'Φ &gt; 1 rich',R,a='end'))
for k,(eq,body) in F.items():
    d=f'<pattern id="H-{k}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="rgba(212,84,50,.08)"/><line y2="10" stroke="rgba(212,84,50,.22)" stroke-width="1.6"/></pattern>'
    d+=''.join(f'<marker id="{i}-{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="{c}"/></marker>' for i,c in zip('rgok',[R,G,O,K]))
    body=re.sub(r'url\(#([Hrgok])\)',lambda m:f'url(#{m[1]}-{k})',body)
    w=len(re.sub(r'[_{}]','',eq))*7.8+36
    head=rc(280-w/2,12,w,30,'#ECEAE2','#D8D5CA',6)+n(280,32,eq.replace('^2','²'),K)
    open(f'diagrams/formulas/power-plant/pp-fuels/pp-fc-{k}.svg','w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420" role="img" aria-label="pp-fc-{k} diagram"><defs>{d}</defs>{head}{body}</svg>\n')
print(len(F))

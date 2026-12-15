import re,os
fl=open('scripts/draw-flow.py').read();exec(fl.split('\nP={')[0]);exec('def save'+fl.split('def save')[1].split('for F,d in [(P')[0])
WA='#E3EEF2'
def lbl(x,y,s,c=K,a='middle'): return t(x,y,s,c,18,a=a)
def wall(layers,cap,extra=''):
    s='';x=180
    for i,(w,l) in enumerate(layers): s+=rc(x,90,w,240,H if i%2==0 else '#ECEAE2')+lbl(x+w/2,355,l);x+=w
    return s+p(f'M90 120L180 140L{x} 260L{x+80} 280',R,w=3)+lbl(95,105,'t_i',R)+lbl(x+75,305,'t_o',G)+ar(110,215,170,215,O)+lbl(125,200,'Q',O)+extra+n(280,405,cap)
def shell(cap,r2='r_2',r1='r_1',mid=''):
    return ci(280,215,140,H)+ci(280,215,65,W)+ar(280,215,345,215,G)+lbl(318,205,r1,G)+ar(280,215,181,116,R)+lbl(205,170,r2,R)+ar(422,215,490,215,O)+lbl(465,200,'Q',O)+mid+n(280,405,cap)
def plate(cap,flow,extra=''):
    return rc(80,290,400,40,H)+lbl(280,316,'hot surface')+''.join(p(f'M90 {y}q25-18 50 0t50 0t50 0t50 0t50 0t50 0t50 0',G,w=2,x='marker-end="url(#g)"') for y in(150,200,250))+lbl(90,120,flow,G,'start')+extra+n(280,405,cap)
def hx(cap): return axes('length','t')+p('M90 100Q260 175 440 190',R,w=3)+p('M90 290Q260 235 440 220',G,w=3)+lbl(200,115,'hot fluid',R)+lbl(200,310,'cold fluid',G)+ar(105,106,105,284,K,True)+lbl(135,200,'Δt_A')+ar(425,193,425,218,K,True)+lbl(465,212,'Δt_B')+n(280,405,cap)
def tank(cap,extra,lv=140): return rc(132,lv,236,340-lv,WA,'none')+p('M130 90V340H370V90',K,w=3)+p(f'M130 {lv}H370',G,w=2)+extra+n(280,405,cap)
def visc(cap): return p('M80 130H480',K,w=8)+p('M80 320H480',K,w=8)+rc(80,135,400,180,WA,'none')+ar(300,130,420,130,R)+lbl(440,115,'F, v',R)+p('M160 320L300 135',G,w=2)+''.join(ar(160,y,160+(320-y)*.74,y,G) for y in(170,215,260))+ar(120,314,120,138,K,True)+lbl(100,230,'dy')+n(280,405,cap)
def drop(cap,l): return ci(280,215,110,WA)+''.join(ar(280,215,280+dx,215+dy,R) for dx,dy in[(108,0),(-108,0),(0,108),(0,-108)])+lbl(325,200,'P',R)+ar(280,215,358,293,G)+lbl(318,285,'R',G)+lbl(430,130,l)+n(280,405,cap)
def block(cap,y,extra): return tank(cap,rc(200,y,110,90,H)+extra)
def gate(cap,extra): return tank(cap,p('M370 190V300',R,w=8)+extra,120)
def venturi(cap,a,b): return p('M60 140H180L260 180H320L400 140H500M60 290H180L260 250H320L400 290H500',K,w=3)+ar(75,215,160,215,G)+ar(265,215,345,215,R)+lbl(115,120,a,G)+lbl(290,155,b,R)+n(280,405,cap)
def pipe(cap,extra,top=''): return p('M60 170H500M60 260H500',K,w=4)+rc(62,172,436,86,WA,'none')+ar(80,215,180,215,G)+extra+lbl(280,120,top,O)+n(280,405,cap)
def jet(cap,l): return tank(cap,ar(240,145,240,296,K,True)+lbl(220,265,'h')+p('M370 300Q430 300 470 380',R,w=6)+lbl(440,285,l,R),140)
def weir(cap,shape,extra): return p(shape,K,WA,3)+extra+n(280,405,cap)
def body(cap,extra): return ''.join(p(f'M60 {y}C200 {y} 220 {215+(y-215)*2.2} 320 {215+(y-215)*2.2}S420 {y} 500 {y}',G,w=2) for y in(175,255))+ci(320,215,45,H)+extra+n(280,405,cap)
def nozzle(cap,extra): return p('M70 100C230 100 260 180 430 185M70 330C230 330 260 250 430 245',K,w=4)+ar(100,215,200,215,G)+ar(360,215,480,215,R)+lbl(110,160,'T_0 P_0 ρ_0',G,'start')+lbl(440,150,'throat, M = 1',R)+extra+n(280,405,cap)
def stag(cap,v): return ''.join(ar(70,y,230,y,G) for y in(165,265))+ar(70,215,300,215,G)+p('M310 215Q310 120 480 140V290Q310 310 310 215Z',K,H)+ci(310,215,7,R)+lbl(285,245,'0',R)+lbl(110,140,v,G,'start')+n(280,405,cap)
HT={
'plane':('Q = kAΔt/x',wall([(200,'k, A, thickness x')],'conduction through one flat layer')),
'res':('R = x/k = 1/U',wall([(200,'x / k')],'thermal resistance of the layer')),
'comp-wall':('Q = A(t_i-t_o)/(1/h_i + Σx/k + 1/h_o)',wall([(60,'x_1'),(90,'x_2'),(60,'x_3')],'resistances in series add, films included')),
'cyl':('Q = 2πkLΔt/ln(r_2/r_1)',shell('pipe wall of length L, radial flow')),
'sph':('Q = 4πk r_1r_2Δt/(r_2-r_1)',shell('hollow sphere, radial flow',mid=p('M140 215a140 45 0 0 0 280 0',M,x='stroke-dasharray="5 5"'))),
'rcr-cyl':('r_{cr} = k/h',shell('insulation on a pipe: heat loss peaks at r_cr','r_{cr}','pipe')),
'rcr-sph':('r_{cr} = 2k/h',shell('insulation on a sphere','r_{cr}','ball',p('M140 215a140 45 0 0 0 280 0',M,x='stroke-dasharray="5 5"'))),
'conv':('Q_{conv} = h_c A Δt',plate('fluid sweeping heat off a surface','fluid, h_c',ar(440,288,440,100,R)+lbl(465,95,'Q',R))),
'stream':('Q = mC_pΔt',pipe('heat carried by a flowing stream',flame(280,340,1)+ar(380,215,480,215,R)+lbl(110,155,'t_1',G)+lbl(450,155,'t_2',R),'m, C_p')),
'rad':('Q_{rad} = εσA(T_1^4 - T_2^4)',rc(80,90,40,240,H)+rc(440,90,40,240,WA)+''.join(p(f'M125 {y}q25-20 50 0t50 0t50 0t50 0t50 0t50 0',R,w=2,x='marker-end="url(#r)"') for y in(140,210,280))+lbl(100,355,'T_1, ε',R)+lbl(460,355,'T_2',G)+n(280,405,'no medium needed')),
'opt':('a + r + t = 1',rc(230,90,90,250,H)+ar(70,110,228,205,R)+ar(228,215,80,310,O)+ar(322,240,480,335,G)+lbl(90,95,'incident = 1',R,'start')+lbl(80,345,'r reflected',O,'start')+lbl(275,230,'a')+lbl(480,365,'t passes',G,'end')+n(280,405,'absorbed + reflected + transmitted')),
'hx-q':('Q = U_o A_T (LMTD)',hx('U_o: overall coefficient, A_T: tube area')),
'lmtd':('LMTD = (Δt_A - Δt_B)/ln(Δt_A/Δt_B)',hx('mean of the two end temperature differences')),
'pr':('Pr = μ_d C_p/k',plate('momentum spread versus heat spread','free stream',p('M90 290Q200 200 440 175',O,w=2)+p('M90 290Q250 250 440 230',R,w=2)+lbl(470,175,'flow',O)+lbl(478,233,'heat',R))),
'gr':('Gr = D^3 ρ^2 β g Δt/μ_d^2',ci(280,240,60,H)+lbl(280,246,'hot, D')+''.join(p(f'M{x} 200q-20-30 0-60t0-60',R,w=2,x='marker-end="url(#r)"') for x in(230,330))+ar(450,120,450,220,K)+lbl(470,175,'g')+n(280,405,'buoyancy versus viscous force')),
'bi':('Bi = hD/k',ci(280,215,100,H)+lbl(280,222,'k inside')+''.join(ar(x,215,y,215,R) for x,y in[(380,470),(180,90)])+lbl(440,195,'h',R)+dim(180,380,345,'D')+n(280,405,'surface convection versus inside conduction')),
}
FM={
'gamma':('γ = W/V = ρg',rc(190,110,180,180,WA)+lbl(280,205,'volume V')+ar(280,230,280,350,R)+lbl(310,335,'W',R)+n(280,405,'weight per unit volume')),
'visc-dyn':('μ_d = (F/A)/(dv/dy)',visc('shear stress over velocity gradient')),
'visc-kin':('μ_k = μ_d/ρ',visc('dynamic viscosity per unit density')),
'bubble':('σ = PR/4',drop('a soap bubble has two surfaces','bubble')),
'droplet':('σ = PR/2',drop('a droplet has one surface','droplet')),
'capillary':('h = 4σcosθ/(γd)',tank('liquid climbs a thin tube',p('M265 100V300M295 100V300',K,w=2)+rc(267,170,26,130,H,'none')+p('M267 170q13 14 26 0',R,w=3)+ar(320,240,320,172,R,True)+lbl(340,212,'h',R)+lbl(280,90,'d'),240)),
'hydro-p':('P = P_o ± γh',tank('pressure grows with depth',ar(230,142,230,278,K,True)+lbl(210,215,'h')+ci(280,280,6,R)+lbl(300,286,'P',R)+lbl(250,125,'P_o'))),
'buoyancy':('F_b = γV_d = W_d',block('up force equals weight of displaced liquid',180,ar(255,340,255,275,R)+lbl(285,320,'F_b',R)+lbl(255,215,'V_d'))),
'float':('V_{sub}/V_{body} = ρ_{body}/ρ_{liq}',block('denser body floats lower',105,lbl(255,130,'body')+lbl(255,180,'sub'))),
'plane-f':('F = γ h̄ A_p',gate('force uses depth of the centroid',ar(345,122,345,244,K,True)+lbl(322,190,'h̄')+ci(370,245,7,R)+ar(372,245,480,245,R)+lbl(465,228,'F',R)+lbl(400,320,'A_p'))),
'plane-cp':('e = I_g/(A_p ȳ)',gate('pressure acts below the centroid',ci(370,235,6,G)+ci(370,265,6,R)+lbl(345,232,'CG',G)+lbl(345,275,'CP',R)+ar(400,237,400,263,O,True)+lbl(420,256,'e',O)+ar(375,265,490,265,R))),
'curved-fy':('F_y = γV_d',tank('vertical force: weight of liquid above the curve',p('M250 340Q370 340 370 220',R,w=6)+p('M250 140V340M370 140V220',M,x='stroke-dasharray="5 5"')+lbl(310,230,'V_d')+ar(310,250,310,320,R)+lbl(288,318,'F_y',R))),
'curved-res':('F = √(F_x^2 + F_y^2)',p('M120 320Q300 320 300 130',K,w=6)+ar(240,270,420,270,G)+ar(240,270,240,390,O)+ar(240,270,420,390,R)+lbl(440,265,'F_x',G)+lbl(215,370,'F_y',O)+lbl(440,385,'F',R)+n(280,405,'add the two components at right angles')),
'continuity':('ρ_1A_1v_1 = ρ_2A_2v_2',venturi('same mass rate at both sections','1: A_1 v_1','2: A_2 v_2')),
'bernoulli':('v_1^2/2g + P_1/γ + z_1 = v_2^2/2g + P_2/γ + z_2',venturi('total head is equal at 1 and 2 (no losses)','1: v_1 P_1 z_1','2: v_2 P_2 z_2')),
'reynolds':('Re = vD/μ_k = ρvD/μ_d',p('M60 90H500M60 180H500M60 240H500M60 340H500',K,w=3)+''.join(ar(80,y,470,y,G) for y in(115,135,155))+''.join(p(f'M80 {y}q20-22 40 0t40 0t40-6t40 12t40-12t40 6t40 0t40 0',R,w=2) for y in(268,292,316))+lbl(280,210,'laminar: low Re  |  turbulent: high Re')+n(280,405,'inertia versus viscosity')),
'darcy':('h_L = f(L/D)(v^2/2g)',pipe('friction loss along a straight run',dim(60,500,290,'L')+ar(470,174,470,256,R,True)+lbl(450,222,'D',R),'loss h_L')),
'minor':('h_m = Kv^2/2g',pipe('loss at a fitting or valve',p('M270 190L330 240V190L270 240Z',K,H)+lbl(300,290,'valve, K'),'loss h_m')),
'orifice-v':('v = C_v√(2gh)',jet('jet speed from the head above the hole','v')),
'orifice-q':('Q = C_d A_o√(2gh)',jet('flow through hole area A_o','Q, A_o')),
'weir-rect':('Q_w = C_d L h^{3/2}',weir('rectangular weir','M110 110V330H450V110H370V220H190V110Z',dim(190,370,250,'L')+ar(400,145,400,218,R,True)+lbl(420,185,'h',R)+p('M190 145H370',G))),
'weir-tri':('Q_w = C_d h^{5/2}',weir('triangular (V-notch) weir','M110 110V330H450V110H390L280 270L170 110Z',p('M194 145H366',G)+ar(280,147,280,267,R,True)+lbl(300,200,'h',R))),
'drain':('t = ∫ dV/Q_w (h_1 to h_2)',jet('time to fall from h_1 to h_2','Q_w')+p('M130 220H370',O,x='stroke-dasharray="6 4"')+lbl(100,145,'h_1')+lbl(100,225,'h_2',O)),
'drag':('F_d = C_d γ A_p v^2/2g',body('A_p: area facing the flow',ar(365,215,460,215,R)+lbl(480,205,'F_d',R)+lbl(90,150,'v',G))),
'mach':('M = v/c',''.join(ci(x,215,r,'none',M) for x,r in[(320,40),(345,80),(370,120)])+p('M180 215l70-20v40Z',K,H)+ar(175,215,70,215,R)+lbl(90,200,'v',R)+lbl(440,75,'sound, c',M)+n(280,405,'object speed over sound speed')),
'sound':('c = √(1000 kRT)',''.join(ci(200,215,r,'none',G) for r in(35,75,115,155))+ci(200,215,10,R)+ar(200,215,355,215,R)+lbl(390,222,'c',R)+n(280,405,'R in kJ/kg·K, T in K')),
'stag-t':('T_0/T = 1 + (k-1)M^2/2',stag('gas brought to rest at point 0','M, T')),
'stag-p':('P_0/P = [1 + (k-1)M^2/2]^{k/(k-1)}',stag('stagnation pressure at point 0','M, P')),
'stag-rho':('ρ_0/ρ = (T_0/T)^{1/(k-1)}',stag('stagnation density at point 0','M, ρ')),
'choked-t':('T_c/T_0 = 2/(k+1)',nozzle('critical temperature at the throat',lbl(370,285,'T_c'))),
'choked-p':('P_c/P_0 = [2/(k+1)]^{k/(k-1)}',nozzle('critical pressure at the throat',lbl(370,285,'P_c'))),
'choked-rho':('ρ_c/ρ_0 = [2/(k+1)]^{1/(k-1)}',nozzle('critical density at the throat',lbl(370,285,'ρ_c'))),
}
ring=lambda cap,x:ci(250,220,130,H)+ci(250,220,85,W)+x+n(280,405,cap)
PI={
'sched':('SCHED = 1000P/S',ring('P: internal pressure; S: allowable stress',ar(250,220,333,220,R)+lbl(290,205,'P',R)+lbl(440,130,'wall stress S'))),
'tmin':('t_{min} = PD/(2S + yP) + C',ring('C: allowance for corrosion and threads',dim(120,380,375,'')+lbl(250,365,'D',G)+ar(335,220,378,220,O,True)+lbl(425,225,'t_{min}',O))),
'diam':('D = √(4Q/(πv))',ring('size the pipe from flow and velocity',ar(165,220,335,220,G,True)+lbl(250,205,'D',G)+lbl(450,200,'Q at v',R))),
}
for F,d in [(HT,'pp-heat-transfer'),(FM,'pp-fluids'),(PI,'pp-piping')]:
    fs=sorted(os.listdir('diagrams/formulas/power-plant/'+d));pre=fs[0][:6]
    print(d,len(F),len(fs),[f for f in fs if f[6:-4] not in F]);save(F,d,pre)

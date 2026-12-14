import re
src=open('scripts/draw-steam.py').read()
exec(src.split('\nF={}')[0])
def comp(x,y,on,l,up=True): 
    d=f'M{x-28} {y+30}L{x-15} {y-30}H{x+15}L{x+28} {y+30}Z'
    return p(d,K,W)+p(f'M{x-28} {y+30}L{x-15} {y-30}H{x+15}L{x+28} {y+30}Z',K,H if on else '#ECEAE2',2)+t(x,y+6,l,K,13)
def loop(hl,y=0,h=260,num=('1','2','3','4'),names=('condenser','evaporator'),top=True,bot=True,valve=True):
    T,B=y+90,y+90+h*0.9;M=(T+B)/2
    s=p(f'M170 {T}H390V{B}H170Z',K,w=2)
    s+=rc(215,B-25,130,50,W,K,8)
    if top: s+=rc(215,T-21,130,46,W,K,8)
    if top: s+=rc(215,T-21,130,46,'#F4C7A8' if 'C' in hl else W,K,8)+t(280,T+6,names[0],K,15)
    s+=rc(215,B-25,130,50,'#E3EEF2' if 'E' not in hl else H,K,8)+t(280,B+6,names[1],K,15)
    s+=comp(390,M,'W' in hl,'comp')
    if valve: s+=p(f'M150 {M-18}L190 {M+18}H150L190 {M-18}Z',K,W)+t(135,M+5,'valve',K,15,a='end')
    a,b,c,d=num
    return s+st(390,B-48 if h>200 else B-22,a)+st(390,T+48 if h>200 else T+22,b)+st(170,T+48 if h>200 else T+22,c)+st(170,B-48 if h>200 else B-22,d)
def vc(hl,cap,extra=''): return loop(hl)+extra+n(280,411,cap)
def q(x1,y1,x2,y2,l,c,tx,ty,a='start'): return ar(x1,y1,x2,y2,c)+t(tx,ty,l,c,18,a=a)
QL=q(280,385,280,352,'Q_L',G,292,380);QH=q(280,65,280,45,'Q_R',R,292,60);WC=q(480,207,422,207,'W_c',O,470,195)
casc=lambda hl:loop(hl,-25,150,('5','6','7','8'),('condenser',''))+loop(hl,110,150,('1','2','3','4'),('','evaporator'),top=False)+rc(215,175,130,50,W,K,8)+(rc(215,175,130,50,H,K,8) if 'E' in hl else '')+t(280,206,'cascade HX',K,15)
def gas(hl,cap): return loop(hl,names=('cooler','cold space'),valve=False)+comp(170,207,'V' in hl,'exp.')+n(110,212,'expander')+n(280,400,cap)
F={
'wc':('W_c = m(h_2 - h_1)',vc('W','compressor raises 1 to 2',WC)),
're':('RE = m(h_1 - h_4)',vc('E','heat picked up from 4 to 1',QL)),
'qr':('Q_R = m(h_2 - h_3) = RE + W_c',vc('C','heat rejected from 2 to 3',QH+QL+WC)),
'cop':('COP = RE/W_c = (h_1 - h_4)/(h_2 - h_1)',vc('EW','cooling obtained per unit of work',QL+WC)),
'sh':('SH = t_1 - t_{evap}',vc('E','t_1 is above the evaporating temperature',t(405,372,'t_1',R,a='start')+t(210,372,'t_{evap}',G,a='end'))),
'sc':('SC = t_{con} - t_3',vc('C','t_3 is below the condensing temperature',t(135,135,'t_3',R,a='end')+t(360,75,'t_{con}',G,a='start'))),
'kwton':('kW/TON = 3.516/COP',bar([('1 TON',420,H)],110,70,70)+t(280,220,'=',K,34)+bar([('3.516 kW of cooling',420,'#E3EEF2')],240,70,70)+n(280,350,'divide by COP to get input kW per ton')),
'eer':('EER = 3.412 COP',bar([('1 W',300,H)],120,70,130)+ar(280,195,280,245,K)+bar([('3.412 Btu/h',300,'#E3EEF2')],250,70,130)+n(280,355,'EER: Btu/h of cooling per watt of input')),
'copc':('COP_c = T_1/(T_2 - T_1)',engine('W','Q_H','Q_L','T_1: cold side, T_2: hot side',True).replace('T<tspan baseline-shift="sub" font-size="70%">H</tspan>','T<tspan baseline-shift="sub" font-size="70%">2</tspan>').replace('T<tspan baseline-shift="sub" font-size="70%">L</tspan>','T<tspan baseline-shift="sub" font-size="70%">1</tspan>')),
'coph':('COP_H = COP_c + 1',bar([('Q_L',320,'#E3EEF2'),('W',110,H)],180)+dim(50,480,140,'Q_H',R)+dim(50,370,300,'cold absorbed')+n(280,370,'Q_H = Q_L + W; divide every term by W')),
'prod':('Q = mC_1(t_1 - t_f) + mL_p + mC_2(t_f - t_2)',axes('heat removed','t')+p('M100 110L220 220H340L450 300',R,w=3)+pt(100,110,'t_1')+pt(220,220,'t_f')+pt(450,300,'t_2',0,-16)+t(195,155,'cool  C_1',G,a='start')+t(300,205,'freeze  L_p')+t(350,305,'subcool  C_2',G,a='end')+n(280,400,'three stages: add all three')),
'casc-p2':('P_2 = √(P_1 P_6)',casc('')+t(440,330,'P_1',G,a='start')+t(440,212,'P_2',R,a='start')+t(440,90,'P_6',O,a='start')+n(280,405,'intermediate pressure for least total work')),
'casc-bal':('m_5(h_5 - h_8) = m_1(h_2 - h_3)',casc('')+n(280,405,'low loop rejects what high loop absorbs')),
'casc-cop':('COP = m_1(h_1 - h_4)/(W_1 + W_2)',casc('WE')+t(440,280,'W_1',O,a='start')+t(440,145,'W_2',O,a='start')+n(280,405,'only the lowest evaporator counts as cooling')),
'gas-re':('RE = mC_p(T_1 - T_4)',gas('E','gas warms from 4 to 1 in the cold space')),
'gas-wnet':('W_{net} = W_c - W_E',gas('WV','expander work helps drive the compressor')),
}
t_=open('scripts/draw-thermo.py').read();exec(t_[t_.rindex('for k,(eq,body) in F.items():'):].replace('pp-thermo/pp-th-','pp-refrigeration/pp-rf-').replace('pp-th-','pp-rf-'))

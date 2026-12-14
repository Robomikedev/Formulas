import re
exec(open('scripts/draw-fuels.py').read().split('F={}')[0])
def tower(v):
    s=p('M165 130L150 340H350L335 130Z',K,'#FFFDF8')+rc(205,100,90,30,'#ECEAE2')+p('M250 115q-40-12-40 0t40 0q40-12 40 0t-40 0',K,'#8a867c')
    s+=rc(168,220,164,60,'url(#H)')+t(250,257,'fill',M,15)+p('M175 185H325',K,w=4)+''.join(p(f'M{x} 187l-7 18M{x} 187v18M{x} 187l7 18',G,w=1) for x in range(195,320,35))
    s+=rc(150,340,200,30,'#DCEBE3')+n(250,360,'basin',K)+lab('fan',150,82,210,105,'end')+lab('spray nozzles',405,150,315,183,'start')
    def flow(k,x1,y1,x2,y2,tx,ty,text,a):
        on=k in v;return ar(x1,y1,x2,y2,R if on else K)+t(tx,ty,text,R if on else M,17,a=a)
    s+=flow('A',60,185,170,185,60,172,'hot water t_A','start')+flow('B',350,355,455,355,455,342,'t_B','end')
    s+=flow('a1',80,305,150,305,80,292,'air in (1)','start')+flow('a2',250,95,250,55,262,68,'air out (2)','start')
    if 'M' in v or 'L' in v:
        s+=flow('M',60,355,148,355,60,342,'makeup','start')+flow('E',300,112,375,82,385,82,'EL','start')+flow('D',215,98,215,55,205,66,'DL','end')+flow('L',300,372,300,408,312,402,'BL','start')
    return s
def temps(v):
    s=p('M160 70V360',K,w=3)
    for k,y,lbl,c in[('A',90,'t_A  water in',R),('B',220,'t_B  water out',G),('W',320,'t_{wb1}  wet bulb of air',O)]:
        s+=p(f'M145 {y}H185',c,w=3)+t(195,y+6,lbl,c,18,a='start')
    if 'r' in v: s+=ar(120,92,120,218,R,True)+t(105,160,'range',R,18,a='end')
    if 'p' in v: s+=ar(120,222,120,318,O,True)+t(105,276,'approach',O,18,a='end')
    if 'e' in v: s+=ar(450,92,450,318,K,True)+t(465,205,'ideal',K,16,a='start')+n(280,395,'e = actual drop (range) / ideal drop')
    return s
F={'range':('Range = t_A - t_B',temps('r')),'appr':('Approach = t_B - t_{wb1}',temps('p')),'eff':('e = (t_A - t_B) / (t_A - t_{wb1}) x 100%',temps('rpe')),
'bal':('m_A C_{pw} (t_A - t_B) = m_1 (h_2 - h_1)',tower(['A','B','a1','a2'])+n(250,400,'heat lost by water = heat gained by air')),
'mmw':('m_{mw} = m_1 (W_2 - W_1)',tower(['a1','a2','M'])+n(455,250,'W rises 1→2')),
'vmw':('V_{mw} = EL + BL + DL',tower(['M','E','D','L'])+n(455,235,'E: evaporation')+n(455,255,'D: drift')+n(455,275,'B: blowdown')),
'coc':('COC = TDS_{recirc} / TDS_{makeup}',tower(['M','L'])+n(455,250,'solids build up')+n(455,270,'in the basin')),
'bl':('BL = EL / (COC - 1)',tower(['E','L','M'])+n(455,250,'bleed to limit')+n(455,270,'dissolved solids'))}
for k,(eq,body) in F.items():
    d=f'<pattern id="H-{k}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="rgba(212,84,50,.08)"/><line y2="10" stroke="rgba(212,84,50,.22)" stroke-width="1.6"/></pattern>'
    d+=''.join(f'<marker id="{i}-{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="{c}"/></marker>' for i,c in zip('rgok',[R,G,O,K]))
    body=re.sub(r'url\(#([Hrgok])\)',lambda m:f'url(#{m[1]}-{k})',body);w=len(re.sub(r'[_{}]','',eq))*7.8+36
    head=rc(280-w/2,12,w,30,'#ECEAE2','#D8D5CA',6)+n(280,32,eq,K)
    open(f'diagrams/formulas/power-plant/pp-cooling-tower/pp-ct-{k}.svg','w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420" role="img" aria-label="pp-ct-{k} diagram"><defs>{d}</defs>{head}{body}</svg>\n')

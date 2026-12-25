"""Small word tags under a drawing: makes room again after a symbol or word got longer or shorter.   python3 pills.py [ids]   (default: all renamed drawings)"""
import re,glob,os,sys,pathlib
ROOT=str(pathlib.Path(__file__).resolve().parents[2]); sys.path.insert(0,os.path.dirname(__file__)); import rename
from playwright.sync_api import sync_playwright
G={f.split('/')[-1][:-4]:f for f in glob.glob(ROOT+'/diagrams/formulas/*/*/*.svg')}
ids=sys.argv[1:] or [i for i in G if i.split('--')[0] in {**rename.MAP,**rename.LABELS}]; n=0
JS="""s=>{document.body.innerHTML=s;const g=document.querySelector('svg');return [...g.querySelectorAll('rect,text')].map(e=>{const b=e.getBBox();return [e.tagName,b.x,b.y,b.width,b.height]})}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page();pg.goto('file://'+ROOT+'/index.html');pg.wait_for_timeout(800)
    for i in ids:
        s=open(G[i]).read(); j=s.index('</defs>')
        els=list(re.finditer(r'<rect\b[^>]*/>|<text\b[^>]*(?:/>|>.*?</text>)',s,re.S)); bb=pg.evaluate(JS,s)
        # indexes line up when both walk in document order
        if len(els)!=len(bb): print('mismatch',i,len(els),len(bb)); continue
        P=[]
        for k,m in enumerate(els):
            if m[0].startswith('<rect') and 'fill="#FFFDF8"' in m[0] and 'height="30"' in m[0]:
                x,y,w,h=bb[k][1:]
                if k+2<len(els) and els[k+1][0].startswith('<text') and els[k+2][0].startswith('<text') and all(y<bb[q][2]+bb[q][4]/2<y+h and x-2<bb[q][1]<x+w for q in(k+1,k+2)):
                    P.append([k,x,y,w,bb[k+1],bb[k+2]])
        if not P: continue
        ed={}; rows={}
        for q in P: rows.setdefault(round(q[2]),[]).append(q)
        for y,r in rows.items():
            r.sort(key=lambda q:q[1]); new=[]
            for k,x,_,w,a,c in r:
                gap=c[1]-(a[1]+a[3]); d=7-gap if gap<4 or gap>14 else 0; g=d
                ov=c[1]+c[3]+d+8-(x+w+d); d+=ov if ov>4 else 0
                new.append((k,d,g))
            if not any(abs(d)>.5 for _,d,_ in new): continue
            tot=sum(d for _,d,_ in new); off=-tot/2
            for (k,x,_,w,a,c),(_,d,g) in zip(r,new):
                ed[k]=(off,d); ed[k+1]=(off,0); ed[k+2]=(off+g,0); off+=d
        if not ed: continue
        out=[];at=0
        for k,m in enumerate(els):
            if k in ed:
                dx,dw=ed[k]; t=re.sub(r' x="([\d.-]+)"',lambda q:f' x="{float(q[1])+dx:.1f}"',m[0],count=1)
                if dw: t=re.sub(r' width="([\d.]+)"',lambda q:f' width="{float(q[1])+dw:.1f}"',t,count=1)
                out.append(s[at:m.start()]+t); at=m.end()
        open(G[i],'w').write(''.join(out)+s[at:]); n+=1; print(i,end=' ')
print(n)

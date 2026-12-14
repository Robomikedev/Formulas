# text-on-text overlap report for all diagrams
import glob,collections
from playwright.sync_api import sync_playwright
JS='''(v)=>{document.body.innerHTML=v;const s=document.querySelector('svg');if(!s)return 0;
const T=[...s.querySelectorAll('text')].map(e=>e.getBoundingClientRect()).filter(r=>r.width);
for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j];
if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>4)return 1}return 0}'''
bad=collections.Counter();L=[]
with sync_playwright() as p:
    g=p.chromium.launch().new_page()
    for f in glob.glob('diagrams/**/*.svg',recursive=True):
        if g.evaluate(JS,open(f).read().split('?>')[-1]): bad[f.split('/')[-2]]+=1;L.append(f)
open('scripts/overlap-report.txt','w').write('\n'.join(sorted(L)))
print(len(L),'files with overlapping text;',bad.most_common(5))

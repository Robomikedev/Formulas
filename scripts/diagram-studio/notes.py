"""Centre the notes that speak for the whole picture (not the labels of one part). Run after radical.py; safe to run again."""
import re, glob, pathlib
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
# id: starts of the notes to centre;  ROWS: id -> y that separates two rows, each centred as a block
NOTES = {'alg-rationalize': ['bottom'], 'cx-div': ['bottom'], 'mx-axb': ['2x +', '1x +'], 'mx-mult': ['1·8'], 'stat-expectation': ['E ='], 'stat-repeat': ['n = 10'], 'stat-mean': ['x ='],
         'wp-digits': ['472'], 'wp-mandays': ['equal'], 'alg-exp-power': ['3 × 4'], 'md-msp-v-emp': ['tool life'], 'md-scr-dia-rel': ['D, D'], 'tri-vec-area': ['dashed'], 'trig-log-pow': ['log(x'],
         'pp-dp-pb-torque': ['N in rev'], 'md-cpl-comp-f': ['Fb each'], 'md-gt-compound': ['driving']}
NOTES |= {f'pp-{k}-aff-{q}': [w] for k in ('fn', 'pm') for q, w in (('h', 'head'), ('p', 'power'), ('q', 'flow'))}
NOTES |= {'stat-comb': ['n = 5'], 'stat-perm': ['n = 5']}
ROWS = ['stat-comb', 'stat-perm']
JS = '''([notes,rows])=>{const s=document.querySelector('svg'),g=s.querySelector('g.body'),o=s.getBoundingClientRect(),box=e=>{const b=e.getBoundingClientRect();return [b.left-o.left,b.right-o.left,b.top-o.top,b.bottom-o.top]};
const m=g.getCTM().a, wrap=(L,d)=>{if(Math.abs(d)<.6||!L.length)return;const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('transform',`translate(${(d/m).toFixed(1)} 0)`);L[0].parentNode.insertBefore(w,L[0]);L.forEach(e=>w.appendChild(e))};
const T=[...g.querySelectorAll('text')];
for(const n of notes)for(const t of T)if(t.textContent.trim().startsWith(n)){const L=[t];let q=t.nextElementSibling;while(q&&q.hasAttribute('data-rad')){L.push(q);q=q.nextElementSibling}const b=box(t);wrap(L,280-(b[0]+b[1])/2)}
if(rows){const E=[...g.children].filter(e=>e.tagName!='defs'),B=E.map(box),big=E.map((e,i)=>e.tagName!='text');const ys=B.filter((b,i)=>big[i]).map(b=>(b[2]+b[3])/2);const cut=(Math.min(...ys)+Math.max(...ys))/2;
for(const up of [true,false]){const I=E.map((e,i)=>i).filter(i=>((B[i][2]+B[i][3])/2<cut)==up),S=I.filter(i=>big[i]);const c=(Math.min(...S.map(i=>B[i][0]))+Math.max(...S.map(i=>B[i][1])))/2;
 for(const i of I)if(big[i]||Math.abs((B[i][0]+B[i][1])/2-280)>3)wrap([E[i]],280-c)}}
return g.outerHTML}'''
if __name__ == '__main__':
    with sync_playwright() as p:
        pg = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files']).new_page(); tmp = ROOT/'_notes.html'; n = 0
        for i in NOTES:
            f = glob.glob(str(ROOT/f'diagrams/formulas/*/*/{i}.svg'))[0]; s = open(f, encoding='utf8').read()
            tmp.write_text(f'<meta charset=utf-8><link rel=stylesheet href="{(ROOT/"css/fonts.css").as_uri()}">'+s.replace('<svg', '<svg style="width:560px;height:420px"', 1), encoding='utf8'); pg.goto(tmp.as_uri()); pg.evaluate('document.fonts.ready')
            b = pg.evaluate(JS, [NOTES.get(i, []), i in ROWS]).replace(' xmlns="http://www.w3.org/2000/svg"', '').replace('\xa0', '&#160;')
            j = s.index('<g class="body"'); e = s.rindex('</g>')+4; new = s[:j]+b+s[e:]
            if 'translate(' in b and b.count('<g ') != s[j:e].count('<g '): open(f, 'w', encoding='utf8').write(new); n += 1; print(i)
        tmp.unlink(); print(n, 'diagrams with centred notes')

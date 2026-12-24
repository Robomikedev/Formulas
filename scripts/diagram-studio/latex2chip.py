import os
import re
GREEK={'alpha':'α','beta':'β','gamma':'γ','delta':'δ','epsilon':'ε','varepsilon':'ε','zeta':'ζ','eta':'η','theta':'θ','vartheta':'θ','iota':'ι','kappa':'κ','lambda':'λ','mu':'μ','nu':'ν','xi':'ξ','pi':'π','rho':'ρ','sigma':'σ','tau':'τ','upsilon':'υ','phi':'φ','varphi':'φ','chi':'χ','psi':'ψ','omega':'ω',
'Gamma':'Γ','Delta':'Δ','Theta':'Θ','Lambda':'Λ','Xi':'Ξ','Pi':'Π','Sigma':'Σ','Phi':'Φ','Psi':'Ψ','Omega':'Ω'}
SYM={'imath':'i','jmath':'j','uparrow':'↑','downarrow':'↓','leftrightarrow':'↔','cdot':'·','times':'×','div':'÷','pm':'±','mp':'∓','approx':'≈','neq':'≠','ne':'≠','le':'≤','leq':'≤','ge':'≥','geq':'≥','infty':'∞','to':'→','rightarrow':'→','Rightarrow':'⇒','leftarrow':'←','circ':'°','degree':'°','partial':'∂','int':'∫','sum':'Σ','prod':'Π','sim':'~','propto':'∝','ldots':'…','cdots':'…','dots':'…','prime':'′','quad':' ','qquad':'  ','implies':'⇒','because':'∵','therefore':'∴','perp':'⊥','parallel':'∥','angle':'∠','triangle':'△','oint':'∮','nabla':'∇','in':'∈','cup':'∪','cap':'∩','equiv':'≡','ell':'ℓ','hbar':'ħ','%':'%','$':'$',',':' ',';':' ','!':'',' ':' ','{':'{','}':'}','|':'‖','lfloor':'⌊','rfloor':'⌋','lceil':'⌈','rceil':'⌉','langle':'⟨','rangle':'⟩','mid':'|','gg':'≫','ll':'≪','wedge':'∧','vee':'∨','neg':'¬','forall':'∀','exists':'∃','emptyset':'∅','subset':'⊂','cong':'≅','checkmark':'✓','star':'*','ast':'*','bullet':'•','lt':'<','gt':'>','colon':':','iff':'⇔','Leftrightarrow':'⇔','leftrightarrow':'↔'}
FUNCS=['sin','cos','tan','cot','sec','csc','ln','log','exp','lim','max','min','arcsin','arccos','arctan','sinh','cosh','tanh','det','mod','gcd','arg']
def grp(s,i):
    # s[i]=='{' -> return content, end index
    d=0;j=i
    while j<len(s):
        if s[j]=='{':d+=1
        elif s[j]=='}':
            d-=1
            if d==0:return s[i+1:j],j+1
        j+=1
    return s[i+1:],len(s)
def arg(s,i):
    while i<len(s) and s[i]==' ':i+=1
    if i<len(s) and s[i]=='{': return grp(s,i)
    if i<len(s) and s[i]=='\\':
        m=re.match(r'\\[A-Za-z]+',s[i:])
        if m: return m.group(0),i+len(m.group(0))
    return (s[i] if i<len(s) else ''),i+1
def simple(x):
    return re.fullmatch(r"[A-Za-z0-9.α-ωΑ-Ω′√]+(_\{[^{}]*\}|_.|\^\{[^{}]*\}|\^.)*",x) is not None or re.fullmatch(r'\([^()]*\)',x) is not None
def conv(s):
    out='';i=0
    while i<len(s):
        c=s[i]
        if c=='\\':
            m=re.match(r'\\([A-Za-z]+|.)',s[i:]); name=m.group(1); i+=len(m.group(0))
            if name in('frac','dfrac','tfrac'):
                a,i=arg(s,i); b,i=arg(s,i); a=conv(a); b=conv(b)
                A=a if simple(a) else f'({a})'; B=b if simple(b) and not (a.isdigit() and re.match(r'\d+[^\W\d_]',b)) else f'({b})'
                out+=f'{A}/{B}'
            elif name=='sqrt':
                n_=''
                if i<len(s) and s[i]=='[':
                    j=s.index(']',i); n_=s[i+1:j]; i=j+1
                a,i=arg(s,i); a=conv(a)
                root={'3':'∛','4':'∜','':'√'}.get(n_,'^{'+n_+'}√')
                out+=root+(a if simple(a) and len(a)<=2 else f'({a})')
            elif name in('text','textrm','mathrm','operatorname','mathbf','mathit','boldsymbol','textbf','mathsf','mbox','textit','mathcal','bm'):
                a,i=arg(s,i); out+=conv(a)
            elif name in('left','right','big','Big','bigg','Bigg','bigl','bigr','Bigl','Bigr','displaystyle','limits','nolimits'):
                pass
            elif name in('overline','bar'):
                a,i=arg(s,i); out+=conv(a)+'̄'
            elif name in('vec','hat','tilde','dot','ddot'):
                a,i=arg(s,i); out+=conv(a)+{'vec':'','hat':'','tilde':'̃','dot':'̇','ddot':'̈'}[name]
            elif name in('overset','underset','stackrel'):
                a,i=arg(s,i); b,i=arg(s,i); out+=conv(b)
            elif name=='binom':
                a,i=arg(s,i); b,i=arg(s,i); out+=f'C({conv(a)},{conv(b)})'
            elif name=='bmod': out+=' mod '
            elif name in GREEK: out+=GREEK[name]
            elif name in SYM: out+=SYM[name]
            elif name in FUNCS:
                if out and (out[-1].isalnum() or out[-1] in ')}'): out+=' '
                out+=name+(' ' if i<len(s) and s[i] not in '^_({' else '')
            elif name in ('begin','end'):
                a,i=arg(s,i)
            else: out+=name
        elif c in '_^':
            a,i=arg(s,i+1); a=conv(a)
            if a in('′','\'','*'): out+=a
            elif c=='^' and a in('°',): out+='°'
            elif len(a)==1: out+=c+a
            else:
                a=re.sub(r'[_^]\{([^{}]*)\}',r'\1',a); a=re.sub(r'[_^](.)',r'\1',a)
                out+=c+'{'+a+'}'
        elif c=='{':
            a,i=grp(s,i); out+=conv(a)
        elif c=='}': i+=1
        elif c=='~': out+=' '; i+=1
        elif c=='&': i+=1
        else: out+=c; i+=1
    return out
def chip_eq(latex):
    if not latex: return ''
    s=latex.replace('\\\\',' ; ')
    o=conv(s)
    o=re.sub(r'\s+',' ',o).strip()
    o=o.replace('- ','− ').replace(' -',' −').replace('-','−') if False else o
    o=re.sub(r'\s*([=≈≤≥<>±])\s*',r' \1 ',o)
    o=re.sub(r'(?<=[\w)}\s])-(?=[\s\w(√])','−',o)
    o=re.sub(r'(?<![\w.])(\d+/\d+)(?=[A-Za-zα-ωΑ-Ω(√|])',r'\1 ',o)
    o=re.sub(r'\s+',' ',o).strip()
    return o
if __name__=='__main__':
    import json,sys
    F=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'formulas.json')))
    for k in sys.argv[1:]: print(k,'|',F[k]['latex'],'\n   ->',chip_eq(F[k]['latex']))

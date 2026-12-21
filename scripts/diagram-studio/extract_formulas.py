import os
import re,os,json,sys
root=sys.argv[1]; out={}
files=[os.path.join(root,'js/subjects',f) for f in os.listdir(os.path.join(root,'js/subjects'))]+[os.path.join(root,'js/formulas',f) for f in os.listdir(os.path.join(root,'js/formulas'))]
strpat=r"""(?:String\.raw`((?:[^`\\]|\\.)*)`|`((?:[^`\\]|\\.)*)`|"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')"""
def sval(m):
    for i,g in enumerate(m.groups()):
        if g is not None:
            if i==2: 
                try: return json.loads('"'+g+'"')
                except: return g
            if i==3: return g.replace("\\'","'").replace('\\\\','\\')
            return g
for f in sorted(files):
    s=open(f,encoding='utf8').read()
    # find each object start by id key
    for m in re.finditer(r"""(?:"id"|\bid)\s*:\s*"""+strpat, s):
        fid=sval(m)
        if not fid or not re.match(r'^[a-z0-9][a-z0-9-]+$',fid): continue
        seg=s[m.end():m.end()+6000]
        nxt=re.search(r"""(?:"id"|\bid)\s*:\s*['"]""",seg)
        if nxt: seg=seg[:nxt.start()]
        rec={}
        for key in ['title','latex','fallbackHtml','trap','intuition','category','measure']:
            mm=re.search(r"""(?:"%s"|\b%s)\s*:\s*"""%(key,key)+strpat, seg)
            if mm: rec[key]=sval(mm)
        lg=re.search(r"""(?:"legend"|\blegend)\s*:\s*\[""",seg)
        if lg:
            # grab pairs
            depth=0;i=lg.end()-1;start=i
            while i<len(seg):
                if seg[i]=='[':depth+=1
                elif seg[i]==']':
                    depth-=1
                    if depth==0:break
                i+=1
            pairs=re.findall(r"\[\s*"+strpat+r"\s*,\s*"+strpat+r"\s*\]",seg[start:i+1])
            # pairs flattened groups: 4+4
            L=[]
            for p in re.finditer(r"\[\s*"+strpat+r"\s*,\s*"+strpat+r"\s*\]",seg[start:i+1]):
                g=p.groups(); a=next(x for x in g[:4] if x is not None); b=next(x for x in g[4:] if x is not None); L.append([a,b])
            rec['legend']=L
        if 'latex' in rec or 'title' in rec:
            rec['file']=os.path.relpath(f,root)
            if fid in out and 'latex' in out[fid] and 'latex' not in rec: continue
            out.setdefault(fid,{}).update(rec)
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'formulas.json'),'w'),ensure_ascii=False,indent=0)
print(len(out))

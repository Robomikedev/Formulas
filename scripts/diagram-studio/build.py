import sys, os, json, importlib.util, re
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib import doc
from latex2chip import chip_eq
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
F = json.load(open(os.path.join(HERE, 'formulas.json'), encoding='utf8'))
MAN = {}
for m in re.finditer(r'"([^"]+)":\s*"(diagrams/[^"]+\.svg)"', open(f'{ROOT}/js/core/diagram-manifest.js').read()):
    MAN[m[1]] = m[2]
import xml.etree.ElementTree as ET
NS = '{http://www.w3.org/2000/svg}'
def existing(fid, which='cap'):
    try: root = ET.parse(f'{ROOT}/{MAN[fid]}').getroot()
    except Exception: return None
    for e in root.iter(NS+'text'):
        y = e.get('y')
        if (which == 'cap' and y in ('405', '403')) or (which == 'chip' and y == '32'):
            out = e.text or ''
            for c in e:
                bs = c.get('baseline-shift')
                txt = c.text or ''
                out += ('_{' + txt + '}' if bs == 'sub' else '^{' + txt + '}' if bs == 'super' else txt) + (c.tail or '')
            return out
    ti = root.find(NS+'title') if which == 'cap' else None      # finished diagrams keep the caption as <title>
    return ti.text if ti is not None else None
def run(mod):
    spec = importlib.util.spec_from_file_location(mod, os.path.join(HERE, 'topics', f'{mod}.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    EQ = getattr(m, 'EQ', {})
    out = []
    VAR = getattr(m, 'VARIANTS', {})
    for fid, (body, cap) in m.D.items():
        base, _, vkey = fid.partition('--')
        if base not in MAN: print('!! not in manifest', fid); continue
        if cap is None: cap = existing(base, 'cap') or ''
        keep = getattr(m, 'KEEP_CHIP', False)
        eq = EQ.get(fid) or EQ.get(base) or ((existing(base, 'chip') if keep else None) or chip_eq(F.get(base, {}).get('latex', '')))
        rel = MAN[base] if not vkey else MAN[base][:-4] + f'--{vkey}.svg'
        svg = doc(fid.replace('--', '-'), eq, body, cap)
        open(f'{ROOT}/{rel}', 'w', encoding='utf8').write(svg)
        out.append(rel)
        if vkey and base in VAR and VAR[base][0][0] == vkey:      # first variant doubles as the default file
            open(f'{ROOT}/{MAN[base]}', 'w', encoding='utf8').write(doc(base, EQ.get(base) or chip_eq(F.get(base, {}).get('latex', '')), body, cap))
            out.append(MAN[base])
    if VAR:
        vp = f'{ROOT}/diagrams/variants.json'
        allv = json.load(open(vp, encoding='utf8')) if os.path.exists(vp) else {}
        for k, v in VAR.items(): allv[k] = [{'key': a, 'label': b} for a, b in v]
        json.dump(dict(sorted(allv.items())), open(vp, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    exp = getattr(m, 'TOPIC', None)
    if exp:
        want = {k for k, v in MAN.items() if f'/{exp}/' in v}
        missing = want - set(m.D)
        if missing: print('!! missing in', mod, sorted(missing))
    return out
if __name__ == '__main__':
    files = []
    for mod in sys.argv[1:]: files += run(mod)
    print(len(files), 'written')
    open(os.path.join(HERE, 'last_build.txt'), 'w').write('\n'.join(files))

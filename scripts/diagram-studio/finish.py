# Last step of the studio: one look for every diagram.
#   labels and arrows only (the caption becomes the hover / screen-reader title),
#   flat tints instead of hatching, no dash-dot lines, thin outlines, plain formula chip without shadow.
# Run after center.py and labelfix.py. Safe to run again.
#   python3 finish.py [files...]      default: every formula diagram
import re, sys, os, glob
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
INK = '#181818'
# Sentences left inside older drawings: id -> {text: replacement ('' = remove)}
WORDS = {
 'md-blt-v-lp': {'Lp = length along the pitch line = nominal Ln + x': 'L_p'}, 'md-sm-eff': {'Wf  lost to friction (heat)': 'W_f'}, 'md-sm-work-bal': {'Wf  lost to friction (heat)': 'W_f'},
 'md-sm-diff-pulley': {'R and r turn together': ''}, 'md-wg-eff-sq': {'self-locking zone: λ < 6°': 'self-locking'}, 'md-wg-lead-compact': {'λ from speed ratio only': ''}, 'md-pv-sph-stress': {'same S every way': ''}, 'md-wld-long-tors': {'two long welds': ''},
 'alg-exp-radical': {'power then root': '', 'root then power': ''}, 'ag-dir-cosine': {'cos²θx + cos²θy + cos²θz = 1': ''}, 'dc-curvature': {'sharper bend → bigger κ': ''}, 'opt-polygon-perim-area': {'all sides equal: s = P/n': 's'},
 'econ-bond-div': {'coupon A = face F × rate r': 'A'}, 'econ-discount-amt': {'O = maturity value (face)': 'O', 'A = cash received now': 'A'}, 'stat-perm-circle': {'fix one person: (n−1)!': ''}, 'stat-rms': {'square → average → root': ''},
 'sci-restitution': {'separation speed v1′ − v2′ afterwards': '', 'approach speed v1 − v2': '', 'e = 1 elastic,  e = 0 they stick': ''}, 'sci-beam-cant-udl': {'Mmax at the wall': 'M_{max}'}, 'sci-beam-ss-udl': {'Mmax at mid-span': 'M_{max}'},
 'sci-flow-rate': {'Cd < 1 for real orifices': 'C_d'}, 'sci-hydro-cp': {'centre of pressure (lower)': ''}, 'sci-hydro-force': {'submerged plate of area A': 'A'}, 'sci-belt-friction': {'contact angle θ (rad)': 'θ'}, 'sci-cap-parallel': {'plate areas add up': ''}, 'sci-cap-series': {'same charge Q on each': 'Q'},
 'sci-charge': {'current I for time t': 'I , t', 'count charge Q passing': 'Q'}, 'sci-latent-heat': {'QL = mass m × latent heat L': 'mL', 'latent: t constant': 'Q_L'}, 'sci-specific-heat': {'mass m, specific heat cp': 'm , c_p', 'sensible: t changes': 'Q'}, 'triangle-inradius': {'area A, semi-perimeter s': 'A , s'},
 'trig-log-pow': {'n equal steps of log x': 'n log x', 'log(xn) = n·log x': ''}, 'trig-log-prod': {'log(xy) = add the lengths': 'log(xy)'}, 'trig-pyth-sin-cos': {'radius 1 → Pythagoras': ''}, 'pp-ac-rh': {'saturation Psat, same t': 'P_{sat}'}, 'pp-dp-alt-std': {'P drops 1 inHg per 1000 ft': 'P'}, 'pp-dp-jw': {'jacket water mjw': 'm_{jw}'},
 'pp-fc-air-ratio': {'every 1 mol O2 brings 3.76 mol N2': '1 : 3.76'}, 'pp-th-hg-approx': {'saturated vapor enthalpy from tsat': ''}, 'pp-th-r-cp-cv': {'R: extra heat that does expansion work': 'R'}, 'pp-th-tsat-approx': {'enter P in kPa; read tsat': ''}, 'md-brg-hg': {'film friction heat': 'H_g'},
 'tri-vec-area': {'dashed: parallelogram |B × C|': ''}, 'ag-dist-3d': {}, 'sci-circ-mils': {}, 'sci-ke': {'energy of motion ∝ v²': ''}, 'sci-pe': {'stored by height': ''}, 'sci-ac-rms': {'Irms = 0.707 Imax': ''}, 'sci-ac-pf': {'PF = cos θ = P/S': ''}, 'dc-related-tan': {}, 'sci-wire-res': {'ρ: material resistivity': 'ρ'},
}
esc = lambda s: s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
unesc = lambda s: s.replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&')
subs = lambda s: re.sub(r'_(\{[^}]*\}|.)', lambda m: f'<tspan baseline-shift="sub" font-size="70%">{m[1].strip("{}")}</tspan>', esc(s))
def finish(path):
    s0 = s = open(path, encoding='utf8').read(); fid = os.path.basename(path)[:-4]; base = fid.split('--')[0]
    cap = []
    def grab(m): cap.append(unesc(re.sub('<[^>]+>', '', m[1]))); return ''
    s = re.sub(r'<text\b(?=[^>]*\by="40[35]")(?=[^>]*Mono)[^>]*>(.*?)</text>', grab, s, flags=re.S)
    if cap and '<title>' not in s: s = re.sub(r'(<svg\b[^>]*>)', lambda m: m[1] + f'<title>{esc(cap[0])}</title>', s, count=1)
    s = re.sub(r'<line y2="10" stroke="rgba\(212, ?84, ?50, ?\.22\)"[^>]*/>', '', s).replace('fill="rgba(212,84,50,.08)"', 'fill="rgba(212,84,50,.15)"')
    s = re.sub(r' stroke-dasharray="14 4 3 4"', '', s)
    head, sep, body = s.partition('</defs>')
    if not sep: head, body = '', s
    body = re.sub(r'<rect data-chip="s"[^>]*/>', '', body)                     # no shadow behind the formula chip
    def chip(m):
        r = m[0]; x, w = (re.search(rf'\b{k}="([\d.]+)"', r)[1] for k in ('x', 'width'))
        return f'<rect data-chip="c" x="{x}" y="12" width="{w}" height="30" rx="8" fill="#ECEAE2" stroke="#D8D5CA" stroke-width="1"/>'
    body = re.sub(r'<rect\b(?=[^>]*\by="12")(?=[^>]*\bheight="30")[^>]*/>', chip, body, count=1)
    if 'data-look="soft"' not in s:                                            # thin outlines, once per build
        thin = lambda v: 1.2 if v <= 2.2 else 1.7 if v <= 3 else round(v*.8, 1)
        body = re.sub(rf'(stroke="{INK}" stroke-width=")([\d.]+)"', lambda m: f'{m[1]}{thin(float(m[2])):g}"' if float(m[2]) > 1.2 else m[0], body)
        head = re.sub(r'<svg\b', '<svg data-look="soft"', head, count=1) if sep else head
        if not sep: body = re.sub(r'<svg\b', '<svg data-look="soft"', body, count=1)
    body = re.sub(rf'(<rect\b(?=[^>]*\bheight="30")(?=[^>]*\brx="8")(?=[^>]*fill="#FFFDF8")[^>]*?)stroke="{INK}" stroke-width="[\d.]+"', r'\1stroke="#D8D5CA" stroke-width="1"', body)   # word tags
    tab = WORDS.get(base)
    if tab:
        def word(m):
            flat = unesc(re.sub('<[^>]+>', '', m[2])).strip()
            return m[0] if flat not in tab else (m[1] + subs(tab[flat]) + '</text>' if tab[flat] else '')
        body = re.sub(r'(<text[^>]*>)(.*?)</text>', word, body, flags=re.S)
    s = head + sep + body
    if s != s0: open(path, 'w', encoding='utf8', newline='').write(s)
    return s != s0
if __name__ == '__main__':
    F = sys.argv[1:] or sorted(glob.glob(f'{ROOT}/diagrams/formulas/**/*.svg', recursive=True))
    print(sum(finish(f) for f in F), 'of', len(F), 'diagrams finished')

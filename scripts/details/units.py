import re, math
# dims: M L T K(temp) A(current) P(peso)
_B = {'':(1,{}),'kg':(1,{'M':1}),'g':(1e-3,{'M':1}),'t':(1e3,{'M':1}),'ton':(1e3,{'M':1}),'lbm':(.45359237,{'M':1}),'m':(1,{'L':1}),'mm':(1e-3,{'L':1}),'cm':(1e-2,{'L':1}),'km':(1e3,{'L':1}),'µm':(1e-6,{'L':1}),'in':(.0254,{'L':1}),'ft':(.3048,{'L':1}),
's':(1,{'T':1}),'min':(60,{'T':1}),'h':(3600,{'T':1}),'hr':(3600,{'T':1}),'day':(86400,{'T':1}),'yr':(31536000,{'T':1}),'ms':(1e-3,{'T':1}),'K':(1,{'K':1}),'°C':(1,{'K':1}),'°F':(1/1.8,{'K':1}),'°R':(1/1.8,{'K':1}),'A':(1,{'A':1}),'mA':(1e-3,{'A':1}),'₱':(1,{'P':1}),
'N':(1,{'M':1,'L':1,'T':-2}),'kN':(1e3,{'M':1,'L':1,'T':-2}),'MN':(1e6,{'M':1,'L':1,'T':-2}),'lb':(4.4482216,{'M':1,'L':1,'T':-2}),'kip':(4448.2216,{'M':1,'L':1,'T':-2}),'kgf':(9.80665,{'M':1,'L':1,'T':-2}),
'Pa':(1,{'M':1,'L':-1,'T':-2}),'kPa':(1e3,{'M':1,'L':-1,'T':-2}),'MPa':(1e6,{'M':1,'L':-1,'T':-2}),'GPa':(1e9,{'M':1,'L':-1,'T':-2}),'bar':(1e5,{'M':1,'L':-1,'T':-2}),'psi':(6894.757,{'M':1,'L':-1,'T':-2}),'ksi':(6894757,{'M':1,'L':-1,'T':-2}),
'J':(1,{'M':1,'L':2,'T':-2}),'kJ':(1e3,{'M':1,'L':2,'T':-2}),'MJ':(1e6,{'M':1,'L':2,'T':-2}),'Btu':(1055.056,{'M':1,'L':2,'T':-2}),'kWh':(3.6e6,{'M':1,'L':2,'T':-2}),'eV':(1.602e-19,{'M':1,'L':2,'T':-2}),
'W':(1,{'M':1,'L':2,'T':-3}),'kW':(1e3,{'M':1,'L':2,'T':-3}),'MW':(1e6,{'M':1,'L':2,'T':-3}),'hp':(745.7,{'M':1,'L':2,'T':-3}),'TR':(3516.85,{'M':1,'L':2,'T':-3}),'kVA':(1e3,{'M':1,'L':2,'T':-3}),'VA':(1,{'M':1,'L':2,'T':-3}),'kVAR':(1e3,{'M':1,'L':2,'T':-3}),
'V':(1,{'M':1,'L':2,'T':-3,'A':-1}),'Ω':(1,{'M':1,'L':2,'T':-3,'A':-2}),'C':(1,{'A':1,'T':1}),'F':(1,{'M':-1,'L':-2,'T':4,'A':2}),'µF':(1e-6,{'M':-1,'L':-2,'T':4,'A':2}),'H':(1,{'M':1,'L':2,'T':-2,'A':-2}),'mH':(1e-3,{'M':1,'L':2,'T':-2,'A':-2}),'Wb':(1,{'M':1,'L':2,'T':-2,'A':-1}),'T':(1,{'M':1,'T':-2,'A':-1}),
'rad':(1,{}),'deg':(math.pi/180,{}),'%':(.01,{}),'rpm':(1/60,{'T':-1}),'rev':(1,{}),'Hz':(1,{'T':-1}),'L':(1e-3,{'L':3}),'gal':(3.785412e-3,{'L':3}),'fpm':(.00508,{'L':1,'T':-1}),'cfm':(4.719474e-4,{'L':3,'T':-1}),'gpm':(6.309e-5,{'L':3,'T':-1}),'cP':(1e-3,{'M':1,'L':-1,'T':-1}),'kmol':(1,{}),'reyn':(6894.757,{'M':1,'L':-1,'T':-1}),'cSt':(1e-6,{'L':2,'T':-1}),'rad·':(1,{})}
def unit(u):
    f, d = 1.0, {}
    u = u.replace('³', '3').replace('²', '2').replace('⁴', '4')
    num, *den = u.split('/')
    for sg, part in [(1, num)]+[(-1, x) for x in den]:
        for w in part.split('·'):
            m = re.fullmatch(r'(\D*?)(\d)?', w); b, k = m[1], int(m[2] or 1)
            if b == '1': b = ''
            if b not in _B: raise KeyError(u)
            f *= _B[b][0]**(sg*k)
            for a, e in _B[b][1].items(): d[a] = d.get(a, 0)+sg*k*e
    return f, norm(d)
norm = lambda d: tuple(sorted((a, round(e, 4)) for a, e in d.items() if abs(e) > 1e-6))
def mul(a, b, s=1):
    d = dict(a)
    for k, e in b: d[k] = d.get(k, 0)+s*e
    return norm(d)
class Dim(Exception): pass
FN = dict(sin=math.sin, cos=math.cos, tan=math.tan, ln=math.log, log=math.log10, sqrt=math.sqrt, abs=abs, exp=math.exp, sinh=math.sinh, cosh=math.cosh, tanh=math.tanh, arcsin=math.asin, arccos=math.acos, arctan=math.atan, cot=lambda x: 1/math.tan(x), sec=lambda x: 1/math.cos(x), csc=lambda x: 1/math.sin(x))
def ev(e, V):
    """plain numbers"""
    o = e[0]
    if o == 'n': return e[1]
    if o == 'v': return V[e[1]]
    if o == 'neg': return -ev(e[1], V)
    if o == 'f': return FN[e[1]](ev(e[2], V))
    a, b = ev(e[1], V), ev(e[2], V)
    if o == '^':
        r = a**b
        if isinstance(r, complex): raise ValueError('complex')
        return r
    return a+b if o == '+' else a-b if o == '-' else a*b if o == '*' else a/b
def dim(e, D, V):
    o = e[0]
    if o == 'n': return ()
    if o == 'v': return D[e[1]]
    if o == 'neg': return dim(e[1], D, V)
    if o == 'f':
        a = dim(e[2], D, V)
        if e[1] == 'sqrt': return norm({k: x/2 for k, x in a})
        if e[1] == 'abs': return a
        if a: raise Dim(e[1])
        return ()
    a, b = dim(e[1], D, V), dim(e[2], D, V)
    if o in '+-':
        if a != b:
            z = ev(e[1], V) == 0 or ev(e[2], V) == 0
            raise Dim('add')
        return a
    if o == '*': return mul(a, b)
    if o == '/': return mul(a, b, -1)
    if b: raise Dim('pow')
    return norm({k: x*ev(e[2], V) for k, x in a})
CAND = 'N kN MN|mm m|mm² m²|mm³ cm³ m³ L|mm⁴|Pa kPa MPa kN/mm² GPa|N·mm N·m kN·m|W kW MW|J kJ MJ|kg g|s min h yr|m/s mm/s m/min|m/s² mm/s²|1/s rpm 1/s²|kg/m³ kg/mm³|N/m N/mm kN/m kN/mm|N/m³ kN/m³|m³/s L/s m³/h mm³/s mm³/min|kg/s kg/h kg/min|kJ/kg J/kg|kJ/kg·K J/kg·K|kW/m² W/m²|W/m·K kW/m·K|W/m²·K kW/m²·K|K|K/W K/kW|kJ/K J/K|kW/K W/K|m³/kg|kg·m² kg·mm²|kg·m/s N·s|Pa·s cP|m²/s mm²/s|m²·K/W|V|A mA|Ω|C|F µF|H mH|Wb|T|₱ ₱/yr ₱/kWh ₱/kg ₱/h|1/m 1/mm 1/K|kg/kWh kg/kJ kg/kW·h kJ/kWh kJ/kW·h|N·m/m|kg/m|kJ/m³ MJ/m³ N/mm² N·m/m³|m²/m³|A/m²|kJ/h|m³/kW·h L/kW·h|N·s/m²|V/m|N/C|kg/m·s|kg/s·m²|m/kg|K/m|1/m²|m/m·K|s²/m|mm/N|kN/mm²|kPa/m|mm·N/mm|kJ/kmol·K'.replace('|', ' ').split()
BY = {}
for u in CAND:
    f, d = unit(u); BY.setdefault(d, []).append((u, f))

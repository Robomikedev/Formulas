# Cheat-sheet topic files: one ordered list per topic.
#   E('id id')      existing formulas, in sheet order
#   X(id, svg, cap) existing formula, diagram redrawn with its own symbols
#   N(...)          formula that was missing from the app
from scenes import *
ORDER, NEW, REDRAW, TOPICS = {}, {}, {}, []
DEF, EQ, MISS, LAB = {}, {}, [], {}   # LAB: id -> {old label: new label} for reused drawings
CUR = [DEF]
def cs_use(k): CUR[0] = {'pp': DEF, 'md': DEF_MD, 'ms': DEF_MS}[k]
class T_:
    topic = None; subject = None
def topic(tid): T_.topic = tid; ORDER.setdefault(tid, []); TOPICS.append(tid)
def E(ids): ORDER[T_.topic] += [T_.pre + i if not i.startswith(('=',)) else i[1:] for i in ids.split()]
def X(fid, svg, cap=None):
    fid = T_.pre + fid if not fid.startswith('=') else fid[1:]
    if fid not in ORDER[T_.topic]: ORDER[T_.topic].append(fid)
    REDRAW[fid] = (svg, cap)
def N(fid, title, latex, legend, cap, svg, trap=None, eq=None, measure='length'):
    fid = T_.pre + fid; assert fid not in NEW, fid
    L = []
    for part in legend.split(';'):
        part = part.strip()
        if not part: continue
        if '=' in part: a, b = part.split('=', 1)
        else:
            a = part; b = CUR[0].get(part) or MISS.append((fid, part)) or '?'
        L.append([a.strip(), b.strip()])
    NEW[fid] = dict(id=fid, subject=T_.subject, topics=[T_.topic], title=title, latex=latex, legend=L, cap=cap, svg=svg, trap=trap, eq=eq, measure=measure)
    ORDER[T_.topic].append(fid)
def start(subject, pre): T_.subject = subject; T_.pre = pre
DEF.update({'P':'pressure','V':'volume','T':'absolute temperature','m':'mass','R':'specific gas constant','C_p':'specific heat, constant pressure','C_v':'specific heat, constant volume','k':'specific heat ratio Cp/Cv','n':'polytropic exponent','h':'enthalpy','s':'entropy','ΔS':'entropy change','ΔT':'temperature change T₂ − T₁','ρ':'density','γ':'specific weight','g':'9.81 m/s²','v':'velocity','Q':'heat','W_{nf}':'non-flow (closed system) work','W_{sf}':'steady-flow (open system) work','ΔU':'change in internal energy','ΔH':'change in enthalpy','e':'efficiency','Q_A':'heat added','Q_R':'heat rejected','W_{net}':'net work','r_k':'compression ratio','r_c':'cut-off ratio','r_e':'expansion ratio','r_p':'pressure ratio','W_t':'turbine work','W_c':'compressor work','m_f':'fuel mass flow','Q_h':'higher heating value','m_s':'steam flow','m_a':'air flow','m_g':'gas flow','N':'speed','D':'diameter','L':'length','P_b':'brake power','P_{ind}':'indicated power'})
DEF.update({'n_c':'number of cylinders','n_p':'piston actions per revolution','V_D':'piston displacement','P_{mi}':'indicated mean effective pressure','P_{mb}':'brake mean effective pressure','T_q':'torque','FP':'friction power','P_{gen}':'generator output','m_w':'cooling-water flow','C_{pw}':'specific heat of water, 4.187 kJ/kg·K','C_{pg}':'specific heat of the gas','C_{pa}':'specific heat of air','e_t':'turbine efficiency','e_p':'pump efficiency','v_f':'saturated-liquid specific volume','W_p':'pump work','Q_f':'heat from fuel','h_{fg}':'latent heat of vaporization','m_1':'extracted (bled) steam','H':'head','η':'efficiency','A':'area','h_{net}':'net head'})
DEF.update({'k_c': 'thermal conductivity', 'Δt': 'temperature difference', 'U': 'overall coefficient', 'h_f': 'friction head', 'H_t': 'total head', 'P_w': 'water power', 'V_d': 'piston displacement', 'e_v': 'volumetric efficiency', 'W': 'work', 'COP': 'coefficient of performance', 'm_r': 'refrigerant flow', 't_{db}': 'dry-bulb temperature', 't_{wb}': 'wet-bulb temperature', 'P_v': 'vapor pressure', 'P_{sat}': 'saturation pressure at t_db', 'P_t': 'total pressure', 'BF': 'bypass factor', 't_A': 'hot water in', 't_B': 'cold water out', 'EL': 'evaporation loss', 'BL': 'blowdown', 'DL': 'drift loss', 'COC': 'cycles of concentration', 'E': 'generated emf', 'I_a': 'armature current', 'I_L': 'load current', 'I_{sh}': 'shunt-field current', "R_a'": 'equivalent armature resistance', 'R_{sh}': 'shunt-field resistance', 'R_{se}': 'series-field resistance', 'V_L': 'load voltage', 'V_s': 'supply voltage', 'E_b': 'back emf'})
DEF_MD = dict(DEF); DEF_MD.update({'F': 'force', 'σ': 'normal stress', 'τ': 'shear stress', 'E': 'modulus of elasticity', 'G': 'modulus of rigidity', 'I': 'moment of inertia', 'J': 'polar moment of inertia', 'M': 'bending moment', 'T': 'torque', 'S_y': 'yield strength', 'S_u': 'ultimate strength', 'FS': 'factor of safety', 'D': 'diameter', 'L': 'length', 't': 'thickness', 'b': 'width', 'A': 'area', 'd': 'diameter', 'δ': 'deflection', 'v': 'velocity', 'g': 'gravity', 'W': 'weight', 'ω': 'angular speed', 'N': 'speed, rpm', 'P': 'power', 'L_e': 'effective length', 'k': 'radius of gyration', 'f': 'friction coefficient', 'n': 'number'})
DEF_MS = {}

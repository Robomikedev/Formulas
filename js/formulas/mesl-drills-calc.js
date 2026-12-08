(() => {
  const PI = Math.PI;
  const toRad = (val, unit) => (unit === 'deg' ? (val * PI) / 180 : val);
  const pos = (...vals) => vals.every((v) => Number.isFinite(v) && v > 0);
  const nonNeg = (...vals) => vals.every((v) => Number.isFinite(v) && v >= 0);
  const fin = (...vals) => vals.every((v) => Number.isFinite(v));

  const fmt = (num) => {
    if (!Number.isFinite(num)) return '—';
    const abs = Math.abs(num);
    if (abs !== 0 && (abs >= 1e9 || abs < 1e-4)) {
      return num.toExponential(4).replace(/\.?0+e/, 'e');
    }
    return Number(num.toFixed(4)).toString();
  };

  // ==================== 130 MESL FILL-IN-THE-BLANK DRILL SPECS ====================
  const BLANKS = {
    // ---- MESL MATH 1: ALGEBRA ----
    'alg-sig-figs':          { prompt: String.raw`\text{Trailing } 0 \text{ counts ONLY after a } \boxed{?}`, answer: String.raw`\text{decimal point}`, distractors: [String.raw`\text{comma}`, String.raw`\text{leading zero}`, String.raw`\text{plus sign}`] },
    'alg-factoring-squares': { prompt: String.raw`x^2 - y^2 = (x + y)(\,\boxed{?}\,)`, answer: String.raw`x - y`, distractors: [String.raw`x + y`, String.raw`y - x`, String.raw`x^2 + y^2`] },
    'alg-factoring-cubes':   { prompt: String.raw`x^3 - y^3 = (x - y)\left(\,\boxed{?}\,\right)`, answer: String.raw`x^2 + xy + y^2`, distractors: [String.raw`x^2 - xy + y^2`, String.raw`x^2 + 2xy + y^2`, String.raw`x^2 - y^2`] },
    'alg-binomial-cube':     { prompt: String.raw`(x + y)^3 = x^3 + \boxed{?}\,x^2y + 3xy^2 + y^3`, answer: String.raw`3`, distractors: [String.raw`2`, String.raw`6`, String.raw`4`] },
    'alg-exponents':         { prompt: String.raw`x^{a/b} = \boxed{?}`, answer: String.raw`\sqrt[b]{x^a}`, distractors: [String.raw`\sqrt[a]{x^b}`, String.raw`\frac{x^a}{b}`, String.raw`x^{a-b}`] },
    'alg-quadratic':         { prompt: String.raw`x = \frac{-b \pm \sqrt{\,\boxed{?}\,}}{2a}`, answer: String.raw`b^2 - 4ac`, distractors: [String.raw`b^2 + 4ac`, String.raw`b^2 - 2ac`, String.raw`4ac - b^2`] },
    'alg-vieta':             { prompt: String.raw`x_1 + x_2 = \boxed{?},\qquad x_1 x_2 = \frac{c}{a}`, answer: String.raw`-\frac{b}{a}`, distractors: [String.raw`\frac{b}{a}`, String.raw`-\frac{c}{a}`, String.raw`\frac{a}{b}`] },
    'alg-matrix-inverse':    { prompt: String.raw`\operatorname{adj}(A) = \boxed{?},\qquad A^{-1} = \frac{\operatorname{adj}(A)}{|A|}`, answer: String.raw`C^T`, distractors: [String.raw`C^{-1}`, String.raw`-C`, String.raw`M^T`] },
    'alg-complex-polar':     { prompt: String.raw`Z = r(\cos\theta + i\sin\theta) = \boxed{?}`, answer: String.raw`re^{i\theta}`, distractors: [String.raw`re^{-i\theta}`, String.raw`e^{ir\theta}`, String.raw`r\theta e^i`] },
    'alg-demoivre':          { prompt: String.raw`[r(\cos\theta + i\sin\theta)]^n = r^n[\cos(\,\boxed{?}\,) + i\sin(n\theta)]`, answer: String.raw`n\theta`, distractors: [String.raw`\theta^n`, String.raw`\theta + n`, String.raw`\theta / n`] },
    'alg-vector-dot':        { prompt: String.raw`\mathbf{A}\cdot\mathbf{B} = |\mathbf{A}||\mathbf{B}|\,\boxed{?}`, answer: String.raw`\cos\theta`, distractors: [String.raw`\sin\theta`, String.raw`\tan\theta`, String.raw`\sec\theta`] },
    'alg-vector-cross':      { prompt: String.raw`|\mathbf{A}\times\mathbf{B}| = |\mathbf{A}||\mathbf{B}|\,\boxed{?}`, answer: String.raw`\sin\theta`, distractors: [String.raw`\cos\theta`, String.raw`\tan\theta`, String.raw`-\sin\theta`] },
    'alg-rate-avg':          { prompt: String.raw`v_{\text{ave}} = \frac{S_1 + S_2}{\,\boxed{?}\,}`, answer: String.raw`t_1 + t_2`, distractors: [String.raw`2`, String.raw`v_1 + v_2`, String.raw`t_1 t_2`] },
    'alg-work-rate':         { prompt: String.raw`\frac{1}{A} + \frac{1}{B} = \boxed{?}`, answer: String.raw`\frac{1}{T}`, distractors: [String.raw`T`, String.raw`\frac{2}{T}`, String.raw`A + B`] },
    'alg-mixture':           { prompt: String.raw`m_1(\%x_1) + m_2(\%x_2) = (\,\boxed{?}\,)(\%x_3)`, answer: String.raw`m_1 + m_2`, distractors: [String.raw`m_1 - m_2`, String.raw`m_1 m_2`, String.raw`\frac{m_1+m_2}{2}`] },
    'alg-clock':             { prompt: String.raw`t = \boxed{?}\,(\angle_{\text{ref}} \pm \theta)`, answer: String.raw`\frac{2}{11}`, distractors: [String.raw`\frac{11}{2}`, String.raw`\frac{1}{12}`, String.raw`\frac{12}{11}`] },
    'alg-variation':         { prompt: String.raw`x \propto \frac{y}{z^2} \implies x = \boxed{?}`, answer: String.raw`k\frac{y}{z^2}`, distractors: [String.raw`k\frac{z^2}{y}`, String.raw`kyz^2`, String.raw`\frac{k}{yz^2}`] },
    'alg-binomial-thm':      { prompt: String.raw`T_{r+1} = {}_nC_r\, x^{\,\boxed{?}\,}\, y^r`, answer: String.raw`n - r`, distractors: [String.raw`n + r`, String.raw`r - n`, String.raw`n - r + 1`] },
    'alg-partial-fractions': { prompt: String.raw`\text{Irreducible quadratic factor numerator: } \boxed{?}`, answer: String.raw`Bx + C`, distractors: [String.raw`B`, String.raw`Bx^2 + C`, String.raw`B / x`] },

    // ---- MESL MATH 1: PROB & STAT ----
    'stat-perm':             { prompt: String.raw`{}_nP_r = \frac{n!}{\,\boxed{?}\,}`, answer: String.raw`(n - r)!`, distractors: [String.raw`r!(n - r)!`, String.raw`r!`, String.raw`(n + r)!`] },
    'stat-perm-alike':       { prompt: String.raw`P_{\text{circle}} = \boxed{?}`, answer: String.raw`(n - 1)!`, distractors: [String.raw`n!`, String.raw`(n - 2)!`, String.raw`\frac{n!}{2}`] },
    'stat-comb':             { prompt: String.raw`{}_nC_r = \frac{n!}{\,\boxed{?}\,(n - r)!}`, answer: String.raw`r!`, distractors: [String.raw`r`, String.raw`n!`, String.raw`(r - 1)!`] },
    'stat-prob-total':       { prompt: String.raw`P(A \cup B) = P(A) + P(B) - \boxed{?}`, answer: String.raw`P(A \cap B)`, distractors: [String.raw`P(A) + P(B)`, String.raw`1`, String.raw`P(\text{not } A)`] },
    'stat-binomial-dist':    { prompt: String.raw`P(r) = {}_nC_r\, p^r\,\boxed{?}`, answer: String.raw`q^{n-r}`, distractors: [String.raw`q^r`, String.raw`p^{n-r}`, String.raw`q^{n+r}`] },
    'stat-mean-rms':         { prompt: String.raw`\text{RMS} = \sqrt{\frac{1}{n}\sum_{i=1}^{n} \boxed{?}}`, answer: String.raw`x_i^2`, distractors: [String.raw`x_i`, String.raw`|x_i|`, String.raw`(x_i - \bar{x})`] },
    'stat-sd-var':           { prompt: String.raw`s_{\text{sample}} = \sqrt{\frac{\sum(\bar{x} - x_i)^2}{\,\boxed{?}\,}}`, answer: String.raw`n - 1`, distractors: [String.raw`n`, String.raw`n + 1`, String.raw`2n`] },
    'stat-venn3':            { prompt: String.raw`n(A\cup B\cup C) = \Sigma n(A) - \Sigma n(A\cap B) + \boxed{?}`, answer: String.raw`n(A\cap B\cap C)`, distractors: [String.raw`2n(A\cap B\cap C)`, String.raw`0`, String.raw`3n(A\cap B\cap C)`] },

    // ---- MESL MATH 1: PROGRESSIONS ----
    'prog-ap':               { prompt: String.raw`L = a + (\,\boxed{?}\,)\,d`, answer: String.raw`n - 1`, distractors: [String.raw`n`, String.raw`n + 1`, String.raw`2n - 1`] },
    'prog-gp':               { prompt: String.raw`L = a\,\boxed{?}`, answer: String.raw`r^{n-1}`, distractors: [String.raw`r^n`, String.raw`r^{n+1}`, String.raw`(n - 1)r`] },
    'prog-gp-inf':           { prompt: String.raw`S_\infty = \frac{a}{\,\boxed{?}\,} \quad (|r| < 1)`, answer: String.raw`1 - r`, distractors: [String.raw`r - 1`, String.raw`1 + r`, String.raw`1 - r^2`] },
    'prog-means':            { prompt: String.raw`\text{GM}^2 = \text{AM} \cdot \boxed{?}`, answer: String.raw`\text{HM}`, distractors: [String.raw`2\,\text{HM}`, String.raw`\sqrt{\text{HM}}`, String.raw`\text{AM}`] },

    // ---- MESL MATH 1: TRIG & DAY 6 GEOMETRY ----
    'trig-angles':           { prompt: String.raw`1\text{ rev} = 360^\circ = 400\text{ grad} = \boxed{?}\text{ mils}`, answer: String.raw`6400`, distractors: [String.raw`3600`, String.raw`1000`, String.raw`3200`] },
    'trig-right':            { prompt: String.raw`\tan A = \frac{\,\boxed{?}\,}{b}`, answer: String.raw`a`, distractors: [String.raw`c`, String.raw`b`, String.raw`1`] },
    'trig-log-laws':         { prompt: String.raw`\log_b x = \frac{\ln x}{\,\boxed{?}\,}`, answer: String.raw`\ln b`, distractors: [String.raw`\ln 10`, String.raw`b`, String.raw`e^b`] },
    'trig-exp-decay':        { prompt: String.raw`t_{1/2} = -\frac{\,\boxed{?}\,}{k}`, answer: String.raw`\ln 2`, distractors: [String.raw`\log 2`, String.raw`2`, String.raw`e^2`] },
    'trig-pyth-ident':       { prompt: String.raw`1 + \tan^2\theta = \boxed{?}`, answer: String.raw`\sec^2\theta`, distractors: [String.raw`\csc^2\theta`, String.raw`\cot^2\theta`, String.raw`\cos^2\theta`] },
    'trig-sum-double':       { prompt: String.raw`\cos(x + y) = \cos x\cos y \,\boxed{?}\, \sin x\sin y`, answer: String.raw`-`, distractors: [String.raw`+`, String.raw`\cdot`, String.raw`\div`] },
    'polygon-diagonals':     { prompt: String.raw`D = \frac{n(\,\boxed{?}\,)}{2}`, answer: String.raw`n - 3`, distractors: [String.raw`n - 2`, String.raw`n - 1`, String.raw`n + 3`] },
    'truncated-tri-prism':   { prompt: String.raw`V = A\left(\frac{h_1 + h_2 + h_3}{\,\boxed{?}\,}\right)`, answer: String.raw`3`, distractors: [String.raw`2`, String.raw`4`, String.raw`6`] },
    'truncated-cylinder':    { prompt: String.raw`V = \pi r^2\left(\frac{h_1 + h_2}{\,\boxed{?}\,}\right)`, answer: String.raw`2`, distractors: [String.raw`3`, String.raw`4`, String.raw`\pi`] },

    // ---- MESL MATH 2: ANALYTIC GEOMETRY ----
    'ag-midpoint-dist-slope':{ prompt: String.raw`m = \frac{y_2 - y_1}{\,\boxed{?}\,}`, answer: String.raw`x_2 - x_1`, distractors: [String.raw`x_1 - x_2`, String.raw`y_2 + y_1`, String.raw`x_2 + x_1`] },
    'ag-coord-area':         { prompt: String.raw`A_{\triangle} = \boxed{?}\,\left|\det[x_i, y_i, 1]\right|`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`1`, String.raw`\frac{1}{3}`, String.raw`2`] },
    'ag-line-forms':         { prompt: String.raw`\text{Intercept form: } \frac{x}{a} + \frac{y}{b} = \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`0`, String.raw`ab`, String.raw`-1`] },
    'ag-line-dist-angle':    { prompt: String.raw`\tan\theta = \frac{m_2 - m_1}{\,\boxed{?}\,}`, answer: String.raw`1 + m_1 m_2`, distractors: [String.raw`1 - m_1 m_2`, String.raw`m_1 + m_2`, String.raw`m_1 m_2 - 1`] },
    'ag-circle':             { prompt: String.raw`h = \boxed{?},\qquad k = -\frac{E}{2A}`, answer: String.raw`-\frac{D}{2A}`, distractors: [String.raw`\frac{D}{2A}`, String.raw`-\frac{D}{A}`, String.raw`-\frac{F}{2A}`] },
    'ag-parabola':           { prompt: String.raw`A_{LR} = \boxed{?}\,a^2`, answer: String.raw`\frac{8}{3}`, distractors: [String.raw`\frac{4}{3}`, String.raw`\frac{2}{3}`, String.raw`4`] },
    'ag-ellipse':            { prompt: String.raw`LR_{\text{ellipse}} = \frac{\,\boxed{?}\,}{a}`, answer: String.raw`2b^2`, distractors: [String.raw`b^2`, String.raw`2a^2`, String.raw`4b^2`] },
    'ag-hyperbola':          { prompt: String.raw`c = \sqrt{\,\boxed{?}\,},\qquad e = \frac{c}{a} > 1`, answer: String.raw`a^2 + b^2`, distractors: [String.raw`a^2 - b^2`, String.raw`b^2 - a^2`, String.raw`2ab`] },
    'ag-conic-disc':         { prompt: String.raw`\Delta = \boxed{?} \quad (= 0\text{ Parabola})`, answer: String.raw`B^2 - 4AC`, distractors: [String.raw`B^2 + 4AC`, String.raw`A^2 - 4BC`, String.raw`4AC - B^2`] },
    'ag-polar':              { prompt: String.raw`D = \sqrt{r_1^2 + r_2^2 - \boxed{?}\,\cos(\theta_2 - \theta_1)}`, answer: String.raw`2r_1 r_2`, distractors: [String.raw`r_1 r_2`, String.raw`2(r_1 + r_2)`, String.raw`4r_1 r_2`] },
    'ag-solid-3d':           { prompt: String.raw`\cos^2\theta_x + \cos^2\theta_y + \cos^2\theta_z = \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`0`, String.raw`2`, String.raw`3`] },

    // ---- MESL MATH 2: DIFFERENTIAL CALCULUS ----
    'dc-basic-rules':        { prompt: String.raw`d\!\left(\frac{u}{v}\right) = \frac{\,\boxed{?}\,}{v^2}`, answer: String.raw`v\,du - u\,dv`, distractors: [String.raw`u\,dv - v\,du`, String.raw`v\,du + u\,dv`, String.raw`du \cdot dv`] },
    'dc-log-exp':            { prompt: String.raw`d(a^u) = a^u\,\boxed{?}\,du`, answer: String.raw`\ln a`, distractors: [String.raw`\log a`, String.raw`\frac{1}{\ln a}`, String.raw`u`] },
    'dc-trig':               { prompt: String.raw`d(\tan u) = \boxed{?}\,du`, answer: String.raw`\sec^2 u`, distractors: [String.raw`\csc^2 u`, String.raw`\sec u\tan u`, String.raw`-\sec^2 u`] },
    'dc-kinematics':         { prompt: String.raw`a = \frac{dv}{dt} = \boxed{?}`, answer: String.raw`\frac{d^2 S}{dt^2}`, distractors: [String.raw`\frac{dS}{dt}`, String.raw`\int v\,dt`, String.raw`v\frac{dt}{dS}`] },
    'dc-tangent-normal':     { prompt: String.raw`\text{Normal line slope } m_N = \boxed{?}`, answer: String.raw`-\frac{1}{m}`, distractors: [String.raw`m`, String.raw`\frac{1}{m}`, String.raw`-m`] },
    'dc-critical-pts':       { prompt: String.raw`y' = 0 \text{ and } y'' < 0 \implies \boxed{?}`, answer: String.raw`\text{Maximum}`, distractors: [String.raw`\text{Minimum}`, String.raw`\text{Inflection}`, String.raw`\text{Asymptote}`] },
    'dc-curvature':          { prompt: String.raw`R_C = \frac{\left[1 + (y')^2\right]^{\,\boxed{?}\,}}{|y''|}`, answer: String.raw`3/2`, distractors: [String.raw`1/2`, String.raw`2`, String.raw`2/3`] },
    'dc-lhopital':           { prompt: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\boxed{?} \quad \left(\frac{0}{0},\frac{\infty}{\infty}\right)`, answer: String.raw`\frac{f'(x)}{g'(x)}`, distractors: [String.raw`\frac{g'(x)}{f'(x)}`, String.raw`\left(\frac{f}{g}\right)'`, String.raw`\frac{f(a)}{g(a)}`] },
    'dc-partial-rates':      { prompt: String.raw`\frac{dQ}{dt} = \frac{\partial Q}{\partial x}\frac{dx}{dt} + \boxed{?}`, answer: String.raw`\frac{\partial Q}{\partial y}\frac{dy}{dt}`, distractors: [String.raw`\frac{\partial Q}{\partial x}\frac{dy}{dt}`, String.raw`\frac{\partial x}{\partial y}`, String.raw`0`] },

    // ---- MESL MATH 2: INTEGRAL CALCULUS & DE ----
    'ic-power-exp':          { prompt: String.raw`\int a^u\,du = \boxed{?} + C`, answer: String.raw`\frac{a^u}{\ln a}`, distractors: [String.raw`a^u \ln a`, String.raw`\frac{a^{u+1}}{u+1}`, String.raw`a^u`] },
    'ic-trig':               { prompt: String.raw`\int \sin u\,du = \boxed{?} + C`, answer: String.raw`-\cos u`, distractors: [String.raw`\cos u`, String.raw`\sin u`, String.raw`-\sin u`] },
    'ic-plane-area':         { prompt: String.raw`A = \int_a^b \left(\,\boxed{?}\,\right)dx`, answer: String.raw`y_{\text{top}} - y_{\text{bot}}`, distractors: [String.raw`y_{\text{bot}} - y_{\text{top}}`, String.raw`y_{\text{top}} + y_{\text{bot}}`, String.raw`x_{\text{right}} - x_{\text{left}}`] },
    'ic-vol-rev':            { prompt: String.raw`V_{\text{ring}} = \pi\int \left(\,\boxed{?}\,\right)dh`, answer: String.raw`r_o^2 - r_i^2`, distractors: [String.raw`(r_o - r_i)^2`, String.raw`r_o^2 + r_i^2`, String.raw`2(r_o - r_i)`] },
    'de-separable-homog':    { prompt: String.raw`\text{Homogeneous DE substitution: } y = \boxed{?}`, answer: String.raw`vx`, distractors: [String.raw`v + x`, String.raw`v / x`, String.raw`e^{vx}`] },
    'de-exact':              { prompt: String.raw`M\,dx + N\,dy = 0 \text{ is Exact } \iff \frac{\partial M}{\partial y} = \boxed{?}`, answer: String.raw`\frac{\partial N}{\partial x}`, distractors: [String.raw`-\frac{\partial N}{\partial x}`, String.raw`\frac{\partial M}{\partial x}`, String.raw`\frac{\partial N}{\partial y}`] },
    'de-2nd-order':          { prompt: String.raw`\text{Equal roots } (m_1 = m_2 = m): y = \boxed{?}`, answer: String.raw`(C_1 + C_2 x)e^{mx}`, distractors: [String.raw`(C_1 + C_2)e^{mx}`, String.raw`C_1 e^{mx} + C_2 e^{-mx}`, String.raw`C_1 x^2 e^{mx}`] },

    // ---- HANDWRITTEN MATH NOTES ----
    'tri-angle-bisector':    { prompt: String.raw`h_A = \boxed{?}\,\sqrt{bc\,s(s - a)}`, answer: String.raw`\frac{2}{b + c}`, distractors: [String.raw`\frac{1}{b + c}`, String.raw`\frac{2}{a}`, String.raw`\frac{1}{2}`] },
    'tri-median':            { prompt: String.raw`m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - \boxed{?}}`, answer: String.raw`a^2`, distractors: [String.raw`2a^2`, String.raw`a`, String.raw`4a^2`] },
    'tri-vec-area':          { prompt: String.raw`A = \boxed{?}\,\left|\vec{B} \times \vec{C}\right|`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`1`, String.raw`2`, String.raw`\frac{1}{3}`] },
    'circle-arc-sector-deg': { prompt: String.raw`S = \pi D\left(\frac{\theta}{\,\boxed{?}\,}\right)`, answer: String.raw`360^\circ`, distractors: [String.raw`180^\circ`, String.raw`2\pi`, String.raw`90^\circ`] },
    'circle-tangent-radius': { prompt: String.raw`t \perp r \implies t = \sqrt{\,\boxed{?}\,}`, answer: String.raw`d^2 - r^2`, distractors: [String.raw`d^2 + r^2`, String.raw`r^2 - d^2`, String.raw`d - r`] },
    'opt-polygon-perim-area':{ prompt: String.raw`\text{Fixed } P \implies A_{\max} \text{ when all sides are } \boxed{?}`, answer: String.raw`\text{equal}`, distractors: [String.raw`\text{different}`, String.raw`\text{perpendicular}`, String.raw`\text{doubled}`] },
    'opt-cylinder-min-sa':   { prompt: String.raw`\text{Closed cylinder min SA: } h = \boxed{?}\qquad (\text{Open: } h = r)`, answer: String.raw`2r`, distractors: [String.raw`r`, String.raw`4r`, String.raw`\pi r`] },
    'ic-shell-method':       { prompt: String.raw`V_{\text{shell}} = \int_{x_1}^{x_2} \boxed{?}\,(y\,dx)`, answer: String.raw`2\pi\bar{x}`, distractors: [String.raw`\pi\bar{x}^2`, String.raw`\pi\bar{x}`, String.raw`2\pi y`] },

    // ---- ENG ECON ----
    'econ-simple-interest':  { prompt: String.raw`F = P(\,\boxed{?}\,)`, answer: String.raw`1 + in`, distractors: [String.raw`(1 + i)^n`, String.raw`1 - in`, String.raw`e^{in}`] },
    'econ-discount':         { prompt: String.raw`d = \frac{O - A}{\,\boxed{?}\,}`, answer: String.raw`O`, distractors: [String.raw`A`, String.raw`O + A`, String.raw`1 - A`] },
    'econ-compound-interest':{ prompt: String.raw`P = F(\,\boxed{?}\,)`, answer: String.raw`(1 + i)^{-n}`, distractors: [String.raw`(1 + i)^n`, String.raw`(1 - i)^n`, String.raw`1 - in`] },
    'econ-effective-rate':   { prompt: String.raw`i_e = \left(1 + \frac{i_n}{m}\right)^{\,\boxed{?}\,} - 1`, answer: String.raw`m`, distractors: [String.raw`1/m`, String.raw`n`, String.raw`m - 1`] },
    'econ-continuous':       { prompt: String.raw`i_e = \boxed{?} - 1`, answer: String.raw`e^i`, distractors: [String.raw`e^{-i}`, String.raw`1 + i`, String.raw`\ln i`] },
    'econ-decreasing-value': { prompt: String.raw`F = P(\,\boxed{?}\,)^n`, answer: String.raw`1 - i`, distractors: [String.raw`1 + i`, String.raw`i - 1`, String.raw`e^{-i}`] },
    'econ-breakeven':        { prompt: String.raw`\text{Break-Even: Income} = \text{Variable Cost} + \boxed{?}`, answer: String.raw`\text{Fixed Cost}`, distractors: [String.raw`\text{Profit}`, String.raw`\text{Sunk Cost}`, String.raw`\text{Salvage}`] },
    'econ-ordinary-annuity': { prompt: String.raw`F = R\left[\frac{(1+i)^n - 1}{\,\boxed{?}\,}\right]`, answer: String.raw`i`, distractors: [String.raw`(1+i)^n i`, String.raw`1 + i`, String.raw`n`] },
    'econ-continuous-annuity':{ prompt: String.raw`P = R\left[\frac{1 - e^{-in}}{\,\boxed{?}\,}\right]`, answer: String.raw`e^i - 1`, distractors: [String.raw`i`, String.raw`e^i`, String.raw`1 - e^{-i}`] },
    'econ-deferred-annuity': { prompt: String.raw`P = \frac{P_1}{\,\boxed{?}\,}`, answer: String.raw`(1 + i)^k`, distractors: [String.raw`(1 + i)^n`, String.raw`1 + ik`, String.raw`e^{ik}`] },
    'econ-annuity-due':      { prompt: String.raw`F_{\text{due}} = F_{\text{ordinary}} \cdot (\,\boxed{?}\,)`, answer: String.raw`1 + i`, distractors: [String.raw`1 - i`, String.raw`(1 + i)^{-1}`, String.raw`i`] },
    'econ-perpetuity':       { prompt: String.raw`P = \boxed{?} \qquad (n \to \infty)`, answer: String.raw`\frac{R}{i}`, distractors: [String.raw`R \cdot i`, String.raw`\frac{i}{R}`, String.raw`R(1 + i)`] },
    'econ-uniform-gradient': { prompt: String.raw`P = \sum_{x=1}^{n}\frac{A \pm G(\,\boxed{?}\,)}{(1+i)^x}`, answer: String.raw`x - 1`, distractors: [String.raw`x`, String.raw`x + 1`, String.raw`n - x`] },
    'econ-dep-sl':           { prompt: String.raw`D = \frac{\,\boxed{?}\,}{n}`, answer: String.raw`FC - SV`, distractors: [String.raw`FC + SV`, String.raw`FC`, String.raw`BV - SV`] },
    'econ-dep-sf':           { prompt: String.raw`D = \frac{(FC - SV)\,i}{\,\boxed{?}\,}`, answer: String.raw`(1+i)^n - 1`, distractors: [String.raw`(1+i)^n i`, String.raw`1 - (1+i)^{-n}`, String.raw`n`] },
    'econ-dep-db':           { prompt: String.raw`k = 1 - \sqrt[n]{\,\boxed{?}\,}`, answer: String.raw`\frac{SV}{FC}`, distractors: [String.raw`\frac{FC}{SV}`, String.raw`\frac{FC - SV}{FC}`, String.raw`1 - \frac{SV}{FC}`] },
    'econ-dep-soyd':         { prompt: String.raw`\text{SOYD} = \frac{\,\boxed{?}\,}{2}`, answer: String.raw`n(n + 1)`, distractors: [String.raw`n(n - 1)`, String.raw`n^2`, String.raw`(n + 1)^2`] },
    'econ-dep-macrs':        { prompt: String.raw`\text{MACRS Year 1: } D_1 = \boxed{?}`, answer: String.raw`\frac{FC}{n}`, distractors: [String.raw`\frac{2FC}{n}`, String.raw`\frac{FC - SV}{n}`, String.raw`0`] },
    'econ-capital-recovery': { prompt: String.raw`CR_{\text{SF}} = \frac{(FC - SV)\,i}{(1+i)^n - 1} + \boxed{?}`, answer: String.raw`FC(i)`, distractors: [String.raw`SV(i)`, String.raw`(FC - SV)i`, String.raw`OM`] },
    'econ-capitalized-cost': { prompt: String.raw`CC_\infty = FC + \boxed{?}`, answer: String.raw`\frac{OM}{i}`, distractors: [String.raw`OM \cdot i`, String.raw`\frac{FC}{i}`, String.raw`OM \cdot n`] },
    'econ-bond-value':       { prompt: String.raw`P = A(P/A,\,i,\,n) + \frac{C}{\,\boxed{?}\,},\quad A = Fr`, answer: String.raw`(1+i)^n`, distractors: [String.raw`(1+r)^n`, String.raw`1 + in`, String.raw`i`] },
    'econ-annual-cost':      { prompt: String.raw`AC = \text{Dep.} + \boxed{?} + OM + \text{Others}`, answer: String.raw`\text{Int. on Inv.}`, distractors: [String.raw`\text{First Cost}`, String.raw`\text{Salvage}`, String.raw`\text{Revenue}`] },
    'econ-bc-ratio':         { prompt: String.raw`\frac{B}{C} = \frac{B - OM}{C_{\text{ann}}} > \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`0`, String.raw`0.5`, String.raw`2`] },

    // ---- ENG SCIENCES ----
    'sci-statics-forces':    { prompt: String.raw`R = \sqrt{\,\boxed{?}\,}`, answer: String.raw`(\Sigma F_x)^2 + (\Sigma F_y)^2`, distractors: [String.raw`\Sigma F_x + \Sigma F_y`, String.raw`(\Sigma F_x)^2 - (\Sigma F_y)^2`, String.raw`2\Sigma F_x \Sigma F_y`] },
    'sci-friction-block':    { prompt: String.raw`F_r = \boxed{?}`, answer: String.raw`fN`, distractors: [String.raw`\frac{N}{f}`, String.raw`fW\sin\theta`, String.raw`f + N`] },
    'sci-belt-friction':     { prompt: String.raw`\frac{F_1}{F_2} = \boxed{?}`, answer: String.raw`e^{f\theta}`, distractors: [String.raw`e^{-f\theta}`, String.raw`1 + f\theta`, String.raw`f\theta`] },
    'sci-rectilinear':       { prompt: String.raw`v_f^2 = v_o^2 \pm \boxed{?}`, answer: String.raw`2aS`, distractors: [String.raw`aS`, String.raw`\frac{1}{2}aS`, String.raw`2at`] },
    'sci-circular':          { prompt: String.raw`a_N = \frac{\,\boxed{?}\,}{r}`, answer: String.raw`v^2`, distractors: [String.raw`v`, String.raw`2v^2`, String.raw`\omega`] },
    'sci-projectile':        { prompt: String.raw`R = \frac{v_o^2\,\boxed{?}}{g},\qquad H = \frac{v_o^2\sin^2\theta}{2g}`, answer: String.raw`\sin 2\theta`, distractors: [String.raw`\sin^2\theta`, String.raw`\cos 2\theta`, String.raw`2\sin\theta`] },
    'sci-ref':               { prompt: String.raw`F_R = ma = \left(\,\boxed{?}\,\right)a`, answer: String.raw`\frac{W}{g}`, distractors: [String.raw`Wg`, String.raw`\frac{g}{W}`, String.raw`W`] },
    'sci-work-energy':       { prompt: String.raw`KE_{\text{rot}} = \frac{1}{2}\,\boxed{?}`, answer: String.raw`I\omega^2`, distractors: [String.raw`mv^2`, String.raw`I\omega`, String.raw`T\omega^2`] },
    'sci-impulse-momentum':  { prompt: String.raw`e = \left|\frac{\,\boxed{?}\,}{v_1 - v_2}\right|`, answer: String.raw`v_1' - v_2'`, distractors: [String.raw`v_2' - v_1'`, String.raw`v_1' + v_2'`, String.raw`m_1 v_1'`] },
    'sci-centrifugal':       { prompt: String.raw`T_{\text{top}} = F_c - W,\qquad T_{\text{bot}} = \boxed{?}`, answer: String.raw`F_c + W`, distractors: [String.raw`F_c - W`, String.raw`W - F_c`, String.raw`2F_c`] },
    'sci-banking':           { prompt: String.raw`\text{Ideal frictionless bank: } \tan\theta = \boxed{?}`, answer: String.raw`\frac{v^2}{gR}`, distractors: [String.raw`\frac{gR}{v^2}`, String.raw`\frac{v}{gR}`, String.raw`\frac{v^2}{2gR}`] },
    'sci-specific-heat':     { prompt: String.raw`Q = \boxed{?}\,(t_2 - t_1)`, answer: String.raw`mc_p`, distractors: [String.raw`mL_f`, String.raw`\frac{m}{c_p}`, String.raw`\rho V`] },
    'sci-water-phases':      { prompt: String.raw`\text{Water } L_f = \boxed{?}\text{ kJ/kg},\quad L_v = 2257\text{ kJ/kg}`, answer: String.raw`335`, distractors: [String.raw`144`, String.raw`970`, String.raw`4.187`] },
    'sci-thermal-exp':       { prompt: String.raw`\Delta L = \boxed{?}\,L_0(t_2 - t_1)`, answer: String.raw`k_L`, distractors: [String.raw`3k_L`, String.raw`\frac{1}{k_L}`, String.raw`k_L^2`] },
    'sci-ohms-wire':         { prompt: String.raw`R = \rho\frac{\,\boxed{?}\,}{A},\qquad A_{\text{CM}} = (1000\,d_{\text{in}})^2`, answer: String.raw`L`, distractors: [String.raw`L^2`, String.raw`I`, String.raw`V`] },
    'sci-series-parallel':   { prompt: String.raw`\text{Parallel } R_T: \frac{1}{R_T} = \boxed{?}`, answer: String.raw`\frac{1}{R_1} + \frac{1}{R_2}`, distractors: [String.raw`R_1 + R_2`, String.raw`\frac{R_1 + R_2}{R_1 R_2}`, String.raw`R_1 R_2`] },
    'sci-fluid-heads':       { prompt: String.raw`v = \sqrt{\,\boxed{?}\,}`, answer: String.raw`2gh`, distractors: [String.raw`gh`, String.raw`\frac{2h}{g}`, String.raw`2\gamma h`] },
    'sci-bubbles':           { prompt: String.raw`\text{Absolute pressure at depth } h: P_1 = \gamma h + \boxed{?}`, answer: String.raw`P_{\text{atm}}`, distractors: [String.raw`0`, String.raw`P_{\text{gage}}`, String.raw`\rho g`] },
    'sci-head-loss':         { prompt: String.raw`\text{Darcy: } h_L = \frac{fLv^2}{\,\boxed{?}\,}`, answer: String.raw`2gD`, distractors: [String.raw`gD`, String.raw`4gD`, String.raw`2gD^2`] },
    'sci-venturi':           { prompt: String.raw`\frac{v_1}{v_2} = \left(\,\boxed{?}\,\right)^2`, answer: String.raw`\frac{D_2}{D_1}`, distractors: [String.raw`\frac{D_1}{D_2}`, String.raw`\sqrt{\frac{D_2}{D_1}}`, String.raw`\frac{P_2}{P_1}`] },
    'sci-buoyancy':          { prompt: String.raw`F_b = \boxed{?}`, answer: String.raw`\gamma V_d`, distractors: [String.raw`\gamma V_e`, String.raw`\frac{\gamma}{V_d}`, String.raw`W_o + R`] },
    'sci-beams':             { prompt: String.raw`M_{\max,\text{SS UDL}} = \frac{wL^2}{\,\boxed{?}\,},\qquad M_{\max,\text{Cant UDL}} = \frac{wL^2}{2}`, answer: String.raw`8`, distractors: [String.raw`4`, String.raw`2`, String.raw`12`] },
    'sci-machine-shop':      { prompt: String.raw`\text{Cutting speed } v = \boxed{?}`, answer: String.raw`\pi DN`, distractors: [String.raw`2\pi DN`, String.raw`\frac{\pi D}{N}`, String.raw`\pi r^2 N`] },

    // ---- HANDWRITTEN ENG SCIENCES NOTES ----
    'sci-capacitance':       { prompt: String.raw`C = \boxed{?},\qquad C_{\text{parallel}} = C_1 + C_2`, answer: String.raw`\frac{Q}{V}`, distractors: [String.raw`QV`, String.raw`\frac{V}{Q}`, String.raw`It`] },
    'sci-transformer-impedance':{ prompt: String.raw`Z_{\text{in}} = \left(\,\boxed{?}\,\right)^2 Z_L`, answer: String.raw`\frac{N_p}{N_s}`, distractors: [String.raw`\frac{N_s}{N_p}`, String.raw`\sqrt{\frac{N_p}{N_s}}`, String.raw`N_p N_s`] },
    'sci-ac-rms':            { prompt: String.raw`I_{\text{rms}} = \frac{I_{\max}}{\,\boxed{?}\,}`, answer: String.raw`\sqrt{2}`, distractors: [String.raw`2`, String.raw`\pi`, String.raw`\sqrt{3}`] },
    'sci-ac-triangles':      { prompt: String.raw`\text{PF} = \cos\theta = \frac{P}{\,\boxed{?}\,} = \frac{R}{Z}`, answer: String.raw`S`, distractors: [String.raw`Q`, String.raw`P + Q`, String.raw`X`] },
    'sci-gravitation':       { prompt: String.raw`g = G\frac{M}{\,\boxed{?}\,}`, answer: String.raw`R^2`, distractors: [String.raw`R`, String.raw`R^3`, String.raw`2R^2`] },
    'sci-hydrostatic-plane': { prompt: String.raw`h_p = \bar{h} + \boxed{?}`, answer: String.raw`\frac{I_g}{A\bar{h}}`, distractors: [String.raw`\frac{A\bar{h}}{I_g}`, String.raw`\frac{I_g}{A}`, String.raw`-\frac{I_g}{A\bar{h}}`] },
    'sci-hydrostatic-curved':{ prompt: String.raw`F_c = \sqrt{\,\boxed{?}\,}`, answer: String.raw`F_{cx}^2 + F_{cy}^2`, distractors: [String.raw`F_{cx} + F_{cy}`, String.raw`F_{cx}^2 - F_{cy}^2`, String.raw`2F_{cx}F_{cy}`] },
    'sci-moment-inertia':    { prompt: String.raw`I_{g,\text{rect}} = \frac{bh^3}{\,\boxed{?}\,},\qquad I_{g,\text{tri}} = \frac{bh^3}{36}`, answer: String.raw`12`, distractors: [String.raw`3`, String.raw`36`, String.raw`64`] },
    'sci-bernoulli-pitot':   { prompt: String.raw`\text{Total Head} = \frac{P}{\gamma} + \boxed{?} + z`, answer: String.raw`\frac{v^2}{2g}`, distractors: [String.raw`\frac{v^2}{g}`, String.raw`2gv^2`, String.raw`\frac{v}{2g}`] }
  };

  if (window.FormulaDrill && typeof window.FormulaDrill.register === 'function') {
    window.FormulaDrill.register(BLANKS);
  }

  // ==================== 48 INTERACTIVE BOARD-EXAM CALCULATORS ====================
  if (!window.FormulaCalc) return;

  const CALCS = {
    // ---- MATH: ALGEBRA ----
    'alg-quadratic': {
      inputs: [
        { key: 'a', label: 'a', desc: 'x² coeff', sample: 1, min: -20, max: 20, step: 1 },
        { key: 'b', label: 'b', desc: 'x coeff', sample: -5, min: -30, max: 30, step: 1 },
        { key: 'c', label: 'c', desc: 'constant', sample: 6, min: -30, max: 30, step: 1 }
      ],
      compute: ({ a, b, c }) => {
        if (!fin(a, b, c) || a === 0) return { error: 'Coefficient a must be non-zero.' };
        const disc = b * b - 4 * a * c;
        if (disc >= 0) {
          const sq = Math.sqrt(disc);
          return [
            { label: 'x₁', value: (-b + sq) / (2 * a) },
            { label: 'x₂', value: (-b - sq) / (2 * a) },
            { label: 'Δ', value: disc }
          ];
        }
        const re = fmt(-b / (2 * a));
        const im = fmt(Math.sqrt(-disc) / Math.abs(2 * a));
        return [
          { label: 'Roots', text: `${re} ± ${im}i` },
          { label: 'Δ', value: disc }
        ];
      }
    },
    'alg-vieta': {
      inputs: [
        { key: 'a', label: 'a', desc: 'x² coeff', sample: 2, min: -20, max: 20, step: 1 },
        { key: 'b', label: 'b', desc: 'x coeff', sample: -7, min: -30, max: 30, step: 1 },
        { key: 'c', label: 'c', desc: 'constant', sample: 3, min: -30, max: 30, step: 1 }
      ],
      compute: ({ a, b, c }) => {
        if (!fin(a, b, c) || a === 0) return { error: 'Coefficient a must be non-zero.' };
        return [
          { label: 'Sum (x₁+x₂)', value: -b / a },
          { label: 'Product (x₁x₂)', value: c / a }
        ];
      }
    },
    'alg-complex-polar': {
      inputs: [
        { key: 'a', label: 'a', desc: 'real part', sample: 3, min: -25, max: 25, step: 0.5 },
        { key: 'b', label: 'b', desc: 'imag part', sample: 4, min: -25, max: 25, step: 0.5 }
      ],
      compute: ({ a, b }) => {
        if (!fin(a, b)) return { error: 'Enter valid components a and b.' };
        const r = Math.hypot(a, b);
        const deg = (Math.atan2(b, a) * 180) / PI;
        return [
          { label: 'Modulus (r)', value: r },
          { label: 'Angle (θ)', text: `${fmt(deg)}°` },
          { label: 'Rad', value: Math.atan2(b, a) }
        ];
      }
    },
    'alg-rate-avg': {
      inputs: [
        { key: 'S_1', label: 'S₁', desc: 'dist 1', sample: 60 },
        { key: 'v_1', label: 'v₁', desc: 'speed 1', sample: 40 },
        { key: 'S_2', label: 'S₂', desc: 'dist 2', sample: 60 },
        { key: 'v_2', label: 'v₂', desc: 'speed 2', sample: 60 }
      ],
      compute: ({ S_1, v_1, S_2, v_2 }) => {
        if (!pos(S_1, v_1, S_2, v_2)) return { error: 'Enter positive distances and speeds.' };
        const tTot = S_1 / v_1 + S_2 / v_2;
        return [
          { label: 'Avg Speed', value: (S_1 + S_2) / tTot },
          { label: 'Total Time', value: tTot }
        ];
      }
    },
    'alg-work-rate': {
      inputs: [
        { key: 'A', label: 'A', desc: 'time A', sample: 6 },
        { key: 'B', label: 'B', desc: 'time B', sample: 12 }
      ],
      compute: ({ A, B }) => pos(A, B)
        ? [{ label: 'Combined Time (T)', value: (A * B) / (A + B) }]
        : { error: 'Enter positive individual times A and B.' }
    },
    'alg-clock': {
      inputs: [
        { key: 'H', label: 'H', desc: 'hour (0–11)', sample: 3, min: 0, max: 11, step: 1 },
        { key: 'θ', label: 'θ', desc: 'angle (deg)', sample: 180, min: 0, max: 180, step: 5 }
      ],
      compute: ({ H, θ }) => {
        if (!fin(H, θ) || H < 0 || H > 12 || θ < 0 || θ > 180) return { error: 'Enter H in [0, 12] and θ in [0°, 180°].' };
        const ref = 30 * (H % 12);
        const tAhead = (2 / 11) * (ref + θ);
        const tBehind = (2 / 11) * (ref - θ);
        const res = [];
        if (tBehind >= 0 && tBehind < 60) res.push({ label: 'Behind', text: `${H % 12 || 12}:${fmt(tBehind).padStart(2, '0')} min` });
        if (tAhead >= 0 && tAhead < 60 && θ !== 0) res.push({ label: 'Ahead', text: `${H % 12 || 12}:${fmt(tAhead).padStart(2, '0')} min` });
        return res.length ? res : { error: 'No matching hand angle within that hour.' };
      }
    },

    // ---- MATH: PROB, STAT, PROGRESSIONS & GEOMETRY ----
    'stat-perm': {
      inputs: [
        { key: 'n', label: 'n', desc: 'total items', sample: 6, min: 1, max: 20, step: 1 },
        { key: 'r', label: 'r', desc: 'arranged', sample: 3, min: 0, max: 20, step: 1 }
      ],
      compute: ({ n, r }) => {
        if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) return { error: 'Require integers 0 ≤ r ≤ n.' };
        let p = 1;
        for (let i = 0; i < r; i++) p *= (n - i);
        return [{ label: 'nPr', value: p }];
      }
    },
    'stat-comb': {
      inputs: [
        { key: 'n', label: 'n', desc: 'total items', sample: 9, min: 1, max: 30, step: 1 },
        { key: 'r', label: 'r', desc: 'chosen', sample: 2, min: 0, max: 30, step: 1 }
      ],
      compute: ({ n, r }) => {
        if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) return { error: 'Require integers 0 ≤ r ≤ n.' };
        const k = Math.min(r, n - r);
        let c = 1;
        for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
        return [{ label: 'nCr', value: Math.round(c) }];
      }
    },
    'stat-binomial-dist': {
      inputs: [
        { key: 'n', label: 'n', desc: 'trials', sample: 5, min: 1, max: 30, step: 1 },
        { key: 'r', label: 'r', desc: 'successes', sample: 2, min: 0, max: 30, step: 1 },
        { key: 'p', label: 'p', desc: 'prob (0–1)', sample: 0.4, min: 0.01, max: 0.99, step: 0.01 }
      ],
      compute: ({ n, r, p }) => {
        if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || r > n || p < 0 || p > 1) return { error: 'Require 0 ≤ r ≤ n and 0 ≤ p ≤ 1.' };
        const nCr = (nn, rr) => {
          const k = Math.min(rr, nn - rr);
          let c = 1;
          for (let i = 1; i <= k; i++) c = (c * (nn - k + i)) / i;
          return c;
        };
        const pr = nCr(n, r) * Math.pow(p, r) * Math.pow(1 - p, n - r);
        let cum = 0;
        for (let j = 0; j <= r; j++) cum += nCr(n, j) * Math.pow(p, j) * Math.pow(1 - p, n - j);
        return [
          { label: 'P(r)', value: pr },
          { label: 'P(≤ r)', value: cum }
        ];
      }
    },
    'prog-ap': {
      inputs: [
        { key: 'a', label: 'a', desc: '1st term', sample: 2, min: -50, max: 50, step: 1 },
        { key: 'd', label: 'd', desc: 'diff', sample: 3, min: -25, max: 25, step: 1 },
        { key: 'n', label: 'n', desc: 'terms', sample: 10, min: 1, max: 100, step: 1 }
      ],
      compute: ({ a, d, n }) => {
        if (!fin(a, d) || !Number.isInteger(n) || n < 1) return { error: 'Enter valid a, d and integer n ≥ 1.' };
        const L = a + (n - 1) * d;
        return [
          { label: 'nth Term (L)', value: L },
          { label: 'Sum (S)', value: (n / 2) * (a + L) }
        ];
      }
    },
    'prog-gp': {
      inputs: [
        { key: 'a', label: 'a', desc: '1st term', sample: 3, min: -50, max: 50, step: 1 },
        { key: 'r', label: 'r', desc: 'ratio', sample: 2, min: -10, max: 10, step: 0.1 },
        { key: 'n', label: 'n', desc: 'terms', sample: 6, min: 1, max: 40, step: 1 }
      ],
      compute: ({ a, r, n }) => {
        if (!fin(a, r) || !Number.isInteger(n) || n < 1) return { error: 'Enter valid a, r and integer n ≥ 1.' };
        const L = a * Math.pow(r, n - 1);
        const S = r === 1 ? a * n : (a * (1 - Math.pow(r, n))) / (1 - r);
        return [
          { label: 'nth Term (L)', value: L },
          { label: 'Sum (S)', value: S }
        ];
      }
    },
    'prog-gp-inf': {
      inputs: [
        { key: 'a', label: 'a', desc: '1st term', sample: 12, min: -100, max: 100, step: 1 },
        { key: 'r', label: 'r', desc: '|r| < 1', sample: 0.5, min: -0.95, max: 0.95, step: 0.05 }
      ],
      compute: ({ a, r }) => {
        if (!fin(a, r) || Math.abs(r) >= 1) return { error: 'Infinite GP requires |r| < 1.' };
        return [{ label: 'Infinite Sum (S∞)', value: a / (1 - r) }];
      }
    },
    'prog-means': {
      inputs: [
        { key: 'a', label: 'a', desc: 'value a', sample: 4 },
        { key: 'b', label: 'b', desc: 'value b', sample: 16 }
      ],
      compute: ({ a, b }) => pos(a, b)
        ? [
            { label: 'AM', value: (a + b) / 2 },
            { label: 'GM', value: Math.sqrt(a * b) },
            { label: 'HM', value: (2 * a * b) / (a + b) }
          ]
        : { error: 'Enter positive values a and b.' }
    },
    'polygon-diagonals': {
      inputs: [{ key: 'n', label: 'n', desc: 'sides', sample: 9, min: 3, max: 50, step: 1 }],
      compute: ({ n }) => (!Number.isInteger(n) || n < 3)
        ? { error: 'Enter integer sides n ≥ 3.' }
        : [{ label: 'Diagonals (D)', value: (n * (n - 3)) / 2 }]
    },
    'truncated-tri-prism': {
      inputs: [
        { key: 'A', label: 'A', desc: 'base area', sample: 24 },
        { key: 'h_1', label: 'h₁', desc: 'edge 1', sample: 6 },
        { key: 'h_2', label: 'h₂', desc: 'edge 2', sample: 9 },
        { key: 'h_3', label: 'h₃', desc: 'edge 3', sample: 12 }
      ],
      compute: ({ A, h_1, h_2, h_3 }) => (pos(A) && nonNeg(h_1, h_2, h_3))
        ? [{ label: 'Volume (V)', value: (A * (h_1 + h_2 + h_3)) / 3 }]
        : { error: 'Enter positive area A and non-negative edges.' }
    },
    'truncated-cylinder': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 4 },
        { key: 'h_1', label: 'h₁', desc: 'short side', sample: 6 },
        { key: 'h_2', label: 'h₂', desc: 'long side', sample: 10 }
      ],
      compute: ({ r, h_1, h_2 }) => (pos(r) && nonNeg(h_1, h_2))
        ? [{ label: 'Volume (V)', value: PI * r * r * ((h_1 + h_2) / 2) }]
        : { error: 'Enter positive radius r and non-negative heights.' }
    },

    // ---- MATH: ANALYTIC GEOMETRY & TRIANGLE/CIRCLE NOTES ----
    'ag-midpoint-dist-slope': {
      inputs: [
        { key: 'x_1', label: 'x₁', desc: 'x1', sample: 1, min: -25, max: 25, step: 1 },
        { key: 'y_1', label: 'y₁', desc: 'y1', sample: 2, min: -25, max: 25, step: 1 },
        { key: 'x_2', label: 'x₂', desc: 'x2', sample: 7, min: -25, max: 25, step: 1 },
        { key: 'y_2', label: 'y₂', desc: 'y2', sample: 10, min: -25, max: 25, step: 1 }
      ],
      compute: ({ x_1, y_1, x_2, y_2 }) => {
        if (!fin(x_1, y_1, x_2, y_2)) return { error: 'Enter valid coordinates.' };
        const d = Math.hypot(x_2 - x_1, y_2 - y_1);
        const slope = x_2 === x_1 ? '∞ (Vertical)' : fmt((y_2 - y_1) / (x_2 - x_1));
        return [
          { label: 'Distance (D)', value: d },
          { label: 'Slope (m)', text: slope },
          { label: 'Midpoint', text: `(${fmt((x_1 + x_2) / 2)}, ${fmt((y_1 + y_2) / 2)})` }
        ];
      }
    },
    'ag-line-dist-angle': {
      inputs: [
        { key: 'A', label: 'A', desc: 'Ax', sample: 3, min: -20, max: 20, step: 1 },
        { key: 'B', label: 'B', desc: 'By', sample: -4, min: -20, max: 20, step: 1 },
        { key: 'C', label: 'C', desc: '+ C = 0', sample: 5, min: -30, max: 30, step: 1 },
        { key: 'x_1', label: 'x₁', desc: 'pt x₁', sample: 2, min: -20, max: 20, step: 1 },
        { key: 'y_1', label: 'y₁', desc: 'pt y₁', sample: -1, min: -20, max: 20, step: 1 }
      ],
      compute: ({ A, B, C, x_1, y_1 }) => {
        const den = Math.hypot(A, B);
        if (!fin(A, B, C, x_1, y_1) || den === 0) return { error: 'A and B cannot both be zero.' };
        return [{ label: 'Distance (d)', value: Math.abs(A * x_1 + B * y_1 + C) / den }];
      }
    },
    'ag-ellipse': {
      inputs: [
        { key: 'a', label: 'a', desc: 'semi-major', sample: 10 },
        { key: 'b', label: 'b', desc: 'semi-minor', sample: 6 }
      ],
      compute: ({ a, b }) => {
        if (!pos(a, b) || a <= b) return { error: 'Require semi-major a > semi-minor b > 0.' };
        const c = Math.sqrt(a * a - b * b);
        return [
          { label: 'Focus (c)', value: c },
          { label: 'Eccentricity (e)', value: c / a },
          { label: 'Latus Rectum', value: (2 * b * b) / a }
        ];
      }
    },
    'ag-hyperbola': {
      inputs: [
        { key: 'a', label: 'a', desc: 'semi-transv.', sample: 4 },
        { key: 'b', label: 'b', desc: 'semi-conj.', sample: 3 }
      ],
      compute: ({ a, b }) => {
        if (!pos(a, b)) return { error: 'Enter positive semi-axes a and b.' };
        const c = Math.hypot(a, b);
        return [
          { label: 'Focus (c)', value: c },
          { label: 'Eccentricity (e)', value: c / a },
          { label: 'Latus Rectum', value: (2 * b * b) / a }
        ];
      }
    },
    'tri-angle-bisector': {
      inputs: [
        { key: 'a', label: 'a', desc: 'opp. side a', sample: 7 },
        { key: 'b', label: 'b', desc: 'side b', sample: 8 },
        { key: 'c', label: 'c', desc: 'side c', sample: 9 }
      ],
      compute: ({ a, b, c }) => {
        if (!pos(a, b, c) || a + b <= c || a + c <= b || b + c <= a) return { error: 'Sides violate triangle inequality.' };
        const s = (a + b + c) / 2;
        const hA = (2 / (b + c)) * Math.sqrt(b * c * s * (s - a));
        return [{ label: 'Angle Bisector (h_A)', value: hA }];
      }
    },
    'tri-median': {
      inputs: [
        { key: 'a', label: 'a', desc: 'bisected side a', sample: 6 },
        { key: 'b', label: 'b', desc: 'side b', sample: 7 },
        { key: 'c', label: 'c', desc: 'side c', sample: 8 }
      ],
      compute: ({ a, b, c }) => {
        if (!pos(a, b, c) || a + b <= c || a + c <= b || b + c <= a) return { error: 'Sides violate triangle inequality.' };
        return [{ label: 'Median (m_a)', value: 0.5 * Math.sqrt(2 * b * b + 2 * c * c - a * a) }];
      }
    },
    'circle-arc-sector-deg': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 10 },
        { key: 'θ', label: 'θ', desc: 'angle (deg)', sample: 60, min: 1, max: 360, step: 5 }
      ],
      compute: ({ r, θ }) => (!pos(r, θ) || θ > 360)
        ? { error: 'Enter r > 0 and 0 < θ ≤ 360°.' }
        : [
            { label: 'Arc Length (S)', value: PI * 2 * r * (θ / 360) },
            { label: 'Sector Area (A)', value: PI * r * r * (θ / 360) }
          ]
    },
    'circle-tangent-radius': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 5 },
        { key: 'd', label: 'd', desc: 'center dist.', sample: 13 }
      ],
      compute: ({ r, d }) => (!pos(r, d) || d <= r)
        ? { error: 'Center distance d must exceed radius r.' }
        : [{ label: 'Tangent Length (t)', value: Math.sqrt(d * d - r * r) }]
    },

    // ---- ENG ECON ----
    'econ-simple-interest': {
      inputs: [
        { key: 'P', label: 'P', desc: 'principal', sample: 10000, min: 100, max: 100000, step: 500 },
        { key: 'i', label: 'i', desc: 'rate (dec.)', sample: 0.08, min: 0.01, max: 0.30, step: 0.005 },
        { key: 'n', label: 'n', desc: 'years', sample: 3, min: 0.25, max: 30, step: 0.25 }
      ],
      compute: ({ P, i, n }) => pos(P, i, n)
        ? [
            { label: 'Future Worth (F)', value: P * (1 + i * n) },
            { label: 'Interest (I)', value: P * i * n }
          ]
        : { error: 'Enter positive P, i, and n.' }
    },
    'econ-discount': {
      inputs: [
        { key: 'O', label: 'O', desc: 'face value', sample: 2000, min: 100, max: 50000, step: 100 },
        { key: 'A', label: 'A', desc: 'proceeds', sample: 1850, min: 50, max: 50000, step: 50 }
      ],
      compute: ({ O, A }) => (!pos(O, A) || A >= O)
        ? { error: 'Face value O must exceed proceeds A > 0.' }
        : [
            { label: 'Discount (D)', value: O - A },
            { label: 'Discount Rate (d)', text: `${fmt(((O - A) / O) * 100)}%` },
            { label: 'Eff. Interest (i)', text: `${fmt(((O - A) / A) * 100)}%` }
          ]
    },
    'econ-compound-interest': {
      inputs: [
        { key: 'P', label: 'P', desc: 'principal', sample: 5000, min: 100, max: 100000, step: 500 },
        { key: 'i', label: 'i', desc: 'period rate', sample: 0.06, min: 0.005, max: 0.30, step: 0.005 },
        { key: 'n', label: 'n', desc: 'periods', sample: 10, min: 1, max: 120, step: 1 }
      ],
      compute: ({ P, i, n }) => pos(P, i, n)
        ? [
            { label: 'Future Worth (F)', value: P * Math.pow(1 + i, n) },
            { label: 'Interest Earned', value: P * (Math.pow(1 + i, n) - 1) }
          ]
        : { error: 'Enter positive P, i, and n.' }
    },
    'econ-effective-rate': {
      inputs: [
        { key: 'i_n', label: 'iₙ', desc: 'nominal rate', sample: 0.12, min: 0.01, max: 0.40, step: 0.01 },
        { key: 'm', label: 'm', desc: 'periods/yr', sample: 12, min: 1, max: 365, step: 1 }
      ],
      compute: ({ i_n, m }) => pos(i_n, m)
        ? [
            { label: 'Effective Rate (i_e)', text: `${fmt((Math.pow(1 + i_n / m, m) - 1) * 100)}%` },
            { label: 'Periodic Rate', text: `${fmt((i_n / m) * 100)}%` }
          ]
        : { error: 'Enter positive nominal rate iₙ and frequency m.' }
    },
    'econ-continuous': {
      inputs: [
        { key: 'P', label: 'P', desc: 'principal', sample: 10000, min: 100, max: 100000, step: 500 },
        { key: 'i', label: 'i', desc: 'nominal rate', sample: 0.08, min: 0.01, max: 0.30, step: 0.005 },
        { key: 'n', label: 'n', desc: 'years', sample: 5, min: 1, max: 40, step: 1 }
      ],
      compute: ({ P, i, n }) => pos(P, i, n)
        ? [
            { label: 'Future Worth (F)', value: P * Math.exp(i * n) },
            { label: 'Eff. Annual Rate', text: `${fmt((Math.exp(i) - 1) * 100)}%` }
          ]
        : { error: 'Enter positive P, i, and n.' }
    },
    'econ-ordinary-annuity': {
      inputs: [
        { key: 'R', label: 'R', desc: 'payment', sample: 1000, min: 50, max: 20000, step: 50 },
        { key: 'i', label: 'i', desc: 'period rate', sample: 0.05, min: 0.005, max: 0.25, step: 0.005 },
        { key: 'n', label: 'n', desc: 'periods', sample: 10, min: 1, max: 120, step: 1 }
      ],
      compute: ({ R, i, n }) => pos(R, i, n)
        ? [
            { label: 'Present Worth (P)', value: R * ((Math.pow(1 + i, n) - 1) / (Math.pow(1 + i, n) * i)) },
            { label: 'Future Worth (F)', value: R * ((Math.pow(1 + i, n) - 1) / i) }
          ]
        : { error: 'Enter positive R, i, and n.' }
    },
    'econ-annuity-due': {
      inputs: [
        { key: 'R', label: 'R', desc: 'payment', sample: 1000, min: 50, max: 20000, step: 50 },
        { key: 'i', label: 'i', desc: 'period rate', sample: 0.05, min: 0.005, max: 0.25, step: 0.005 },
        { key: 'n', label: 'n', desc: 'payments', sample: 10, min: 1, max: 120, step: 1 }
      ],
      compute: ({ R, i, n }) => pos(R, i, n)
        ? [
            { label: 'Present Worth (P)', value: R * ((Math.pow(1 + i, n) - 1) / (Math.pow(1 + i, n) * i)) * (1 + i) },
            { label: 'Future Worth (F)', value: R * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) }
          ]
        : { error: 'Enter positive R, i, and n.' }
    },
    'econ-perpetuity': {
      inputs: [
        { key: 'R', label: 'R', desc: 'periodic pmt', sample: 5000, min: 100, max: 50000, step: 100 },
        { key: 'i', label: 'i', desc: 'period rate', sample: 0.08, min: 0.005, max: 0.25, step: 0.005 }
      ],
      compute: ({ R, i }) => pos(R, i)
        ? [{ label: 'Present Worth (P)', value: R / i }]
        : { error: 'Enter positive R and i.' }
    },
    'econ-dep-sl': {
      inputs: [
        { key: 'FC', label: 'FC', desc: 'first cost', sample: 50000, min: 1000, max: 500000, step: 1000 },
        { key: 'SV', label: 'SV', desc: 'salvage', sample: 5000, min: 0, max: 200000, step: 500 },
        { key: 'n', label: 'n', desc: 'life (yrs)', sample: 9, min: 1, max: 40, step: 1 },
        { key: 'm', label: 'm', desc: 'year m', sample: 4, min: 0, max: 40, step: 1 }
      ],
      compute: ({ FC, SV, n, m }) => {
        if (!pos(FC, n) || !nonNeg(SV, m) || SV > FC || m > n) return { error: 'Require FC ≥ SV ≥ 0 and 0 ≤ m ≤ n.' };
        const D = (FC - SV) / n;
        return [
          { label: 'Annual Dep. (D)', value: D },
          { label: `Book Value (Yr ${m})`, value: FC - m * D }
        ];
      }
    },
    'econ-dep-soyd': {
      inputs: [
        { key: 'FC', label: 'FC', desc: 'first cost', sample: 40000, min: 1000, max: 500000, step: 1000 },
        { key: 'SV', label: 'SV', desc: 'salvage', sample: 4000, min: 0, max: 200000, step: 500 },
        { key: 'n', label: 'n', desc: 'life (yrs)', sample: 8, min: 1, max: 30, step: 1 },
        { key: 'm', label: 'm', desc: 'year m', sample: 2, min: 1, max: 30, step: 1 }
      ],
      compute: ({ FC, SV, n, m }) => {
        if (!pos(FC, n) || !nonNeg(SV) || SV > FC || !Number.isInteger(m) || m < 1 || m > n) return { error: 'Require FC ≥ SV ≥ 0 and integer 1 ≤ m ≤ n.' };
        const soyd = (n * (n + 1)) / 2;
        const Dm = (FC - SV) * ((n - m + 1) / soyd);
        return [
          { label: `Dep. Yr ${m} (Dₘ)`, value: Dm },
          { label: 'SOYD', value: soyd }
        ];
      }
    },
    'econ-dep-db': {
      inputs: [
        { key: 'FC', label: 'FC', desc: 'first cost', sample: 50000, min: 1000, max: 500000, step: 1000 },
        { key: 'SV', label: 'SV', desc: 'salvage (>0)', sample: 5000, min: 100, max: 200000, step: 500 },
        { key: 'n', label: 'n', desc: 'life (yrs)', sample: 10, min: 1, max: 40, step: 1 },
        { key: 'm', label: 'm', desc: 'year m', sample: 3, min: 1, max: 40, step: 1 }
      ],
      compute: ({ FC, SV, n, m }) => {
        if (!pos(FC, SV, n) || SV >= FC || !Number.isInteger(m) || m < 1 || m > n) return { error: 'Require FC > SV > 0 and integer 1 ≤ m ≤ n.' };
        const k = 1 - Math.pow(SV / FC, 1 / n);
        return [
          { label: 'Rate (k)', text: `${fmt(k * 100)}%` },
          { label: `Book Value (Yr ${m})`, value: FC * Math.pow(1 - k, m) }
        ];
      }
    },
    'econ-bond-value': {
      inputs: [
        { key: 'F', label: 'F', desc: 'par value', sample: 1000, min: 100, max: 50000, step: 100 },
        { key: 'r', label: 'r', desc: 'bond rate', sample: 0.04, min: 0.005, max: 0.20, step: 0.005 },
        { key: 'i', label: 'i', desc: 'yield rate', sample: 0.05, min: 0.005, max: 0.20, step: 0.005 },
        { key: 'n', label: 'n', desc: 'periods', sample: 20, min: 1, max: 60, step: 1 }
      ],
      compute: ({ F, r, i, n }) => {
        if (!pos(F, i, n) || !nonNeg(r)) return { error: 'Enter positive F, i, n and non-negative bond rate r.' };
        const A = F * r;
        const P = A * ((Math.pow(1 + i, n) - 1) / (Math.pow(1 + i, n) * i)) + F / Math.pow(1 + i, n);
        return [
          { label: 'Bond Price (P)', value: P },
          { label: 'Dividend (A)', value: A }
        ];
      }
    },

    // ---- ENG SCIENCES ----
    'sci-belt-friction': {
      inputs: [
        { key: 'F_2', label: 'F₂', desc: 'slack tension', sample: 200 },
        { key: 'f', label: 'f', desc: 'friction coeff.', sample: 0.3, min: 0.05, max: 1.0, step: 0.05 },
        { key: 'θ', label: 'θ', desc: 'wrap (deg)', sample: 180, min: 15, max: 720, step: 15 }
      ],
      compute: ({ F_2, f, θ }) => {
        if (!pos(F_2, f, θ)) return { error: 'Enter positive F₂, f, and wrap angle θ.' };
        const rad = (θ * PI) / 180;
        return [
          { label: 'Tight Tension (F₁)', value: F_2 * Math.exp(f * rad) },
          { label: 'Wrap (rad)', value: rad }
        ];
      }
    },
    'sci-projectile': {
      inputs: [
        { key: 'v_o', label: 'v₀', desc: 'speed (m/s)', sample: 30 },
        { key: 'θ', label: 'θ', desc: 'launch (deg)', sample: 45, min: 1, max: 89, step: 1 }
      ],
      compute: ({ v_o, θ }) => {
        if (!pos(v_o) || θ <= 0 || θ >= 90) return { error: 'Enter v₀ > 0 and 0° < θ < 90°.' };
        const rad = (θ * PI) / 180;
        const g = 9.81;
        return [
          { label: 'Range (R)', value: (v_o * v_o * Math.sin(2 * rad)) / g },
          { label: 'Max Height (H)', value: (v_o * v_o * Math.pow(Math.sin(rad), 2)) / (2 * g) },
          { label: 'Time (T)', value: (2 * v_o * Math.sin(rad)) / g }
        ];
      }
    },
    'sci-centrifugal': {
      inputs: [
        { key: 'm', label: 'm', desc: 'mass (kg)', sample: 5 },
        { key: 'v', label: 'v', desc: 'speed (m/s)', sample: 12 },
        { key: 'r', label: 'r', desc: 'radius (m)', sample: 3 }
      ],
      compute: ({ m, v, r }) => pos(m, v, r)
        ? [
            { label: 'Force (F_c)', value: (m * v * v) / r },
            { label: 'Accel (a_N)', value: (v * v) / r }
          ]
        : { error: 'Enter positive m, v, and r.' }
    },
    'sci-banking': {
      inputs: [
        { key: 'v', label: 'v', desc: 'speed (m/s)', sample: 25 },
        { key: 'R', label: 'R', desc: 'radius (m)', sample: 120 },
        { key: 'f', label: 'f', desc: 'friction (0=ideal)', sample: 0, min: 0, max: 0.8, step: 0.05 }
      ],
      compute: ({ v, R, f }) => {
        if (!pos(v, R) || !nonNeg(f)) return { error: 'Enter positive v, R and f ≥ 0.' };
        const g = 9.81;
        const totAngle = Math.atan((v * v) / (g * R));
        const fricAngle = Math.atan(f);
        const bankDeg = Math.max(0, ((totAngle - fricAngle) * 180) / PI);
        return [
          { label: 'Bank Angle (θ)', text: `${fmt(bankDeg)}°` },
          { label: 'Ideal Speed', value: Math.sqrt(g * R * Math.tan((bankDeg * PI) / 180)) }
        ];
      }
    },
    'sci-specific-heat': {
      inputs: [
        { key: 'm', label: 'm', desc: 'mass (kg)', sample: 2 },
        { key: 'c_p', label: 'c_p', desc: 'kJ/kg·K', sample: 4.187, min: 0.1, max: 10, step: 0.1 },
        { key: 't_1', label: 't₁', desc: 'init °C', sample: 20, min: -50, max: 200, step: 5 },
        { key: 't_2', label: 't₂', desc: 'final °C', sample: 85, min: -50, max: 200, step: 5 }
      ],
      compute: ({ m, c_p, t_1, t_2 }) => (pos(m, c_p) && fin(t_1, t_2))
        ? [{ label: 'Heat Q (kJ)', value: m * c_p * (t_2 - t_1) }]
        : { error: 'Enter positive m, c_p and valid temperatures.' }
    },
    'sci-thermal-exp': {
      inputs: [
        { key: 'L_0', label: 'L₀', desc: 'length (m)', sample: 20 },
        { key: 'k_L', label: 'k_L', desc: '×10⁻⁶ /°C', sample: 11.7, min: 0.5, max: 50, step: 0.1 },
        { key: 'dt', label: 'Δt', desc: 'temp change', sample: 40, min: -100, max: 300, step: 5 }
      ],
      compute: ({ L_0, k_L, dt }) => (pos(L_0, k_L) && fin(dt))
        ? [
            { label: 'ΔL (mm)', value: L_0 * (k_L * 1e-6) * dt * 1000 },
            { label: 'Final L (m)', value: L_0 * (1 + k_L * 1e-6 * dt) }
          ]
        : { error: 'Enter positive L₀, k_L and valid Δt.' }
    },
    'sci-ohms-wire': {
      inputs: [
        { key: 'V', label: 'V', desc: 'volts (V)', sample: 220 },
        { key: 'R', label: 'R', desc: 'ohms (Ω)', sample: 44 }
      ],
      compute: ({ V, R }) => (fin(V) && pos(R))
        ? [
            { label: 'Current (I)', text: `${fmt(V / R)} A` },
            { label: 'Power (P)', text: `${fmt((V * V) / R)} W` }
          ]
        : { error: 'Resistance R must be positive.' }
    },
    'sci-fluid-heads': {
      inputs: [
        { key: 'h', label: 'h', desc: 'head (m)', sample: 10 },
        { key: 'D', label: 'D', desc: 'orifice (m)', sample: 0.1, min: 0.01, max: 2, step: 0.01 }
      ],
      compute: ({ h, D }) => {
        if (!pos(h, D)) return { error: 'Enter positive head h and diameter D.' };
        const v = Math.sqrt(2 * 9.81 * h);
        const Q = (PI / 4) * D * D * v;
        return [
          { label: 'Water P (kPa)', value: 9.81 * h },
          { label: 'Jet v (m/s)', value: v },
          { label: 'Flow Q (m³/s)', value: Q }
        ];
      }
    },
    'sci-head-loss': {
      inputs: [
        { key: 'f', label: 'f', desc: 'friction factor', sample: 0.02, min: 0.002, max: 0.1, step: 0.002 },
        { key: 'L', label: 'L', desc: 'length (m)', sample: 100 },
        { key: 'D', label: 'D', desc: 'diam (m)', sample: 0.25, min: 0.02, max: 3, step: 0.01 },
        { key: 'v', label: 'v', desc: 'speed (m/s)', sample: 3 }
      ],
      compute: ({ f, L, D, v }) => pos(f, L, D, v)
        ? [
            { label: 'Darcy h_L (m)', value: (f * L * v * v) / (2 * 9.81 * D) },
            { label: 'Morse h_L (m)', value: (2 * f * L * v * v) / (9.81 * D) }
          ]
        : { error: 'Enter positive f, L, D, and v.' }
    },
    'sci-venturi': {
      inputs: [
        { key: 'D_1', label: 'D₁', desc: 'inlet diam', sample: 0.3, min: 0.02, max: 3, step: 0.02 },
        { key: 'D_2', label: 'D₂', desc: 'throat diam', sample: 0.15, min: 0.01, max: 2, step: 0.01 },
        { key: 'v_1', label: 'v₁', desc: 'inlet v (m/s)', sample: 2 }
      ],
      compute: ({ D_1, D_2, v_1 }) => {
        if (!pos(D_1, D_2, v_1) || D_2 >= D_1) return { error: 'Require inlet D₁ > throat D₂ > 0.' };
        const v2 = v_1 * Math.pow(D_1 / D_2, 2);
        const Q = (PI / 4) * D_1 * D_1 * v_1;
        return [
          { label: 'Throat v₂ (m/s)', value: v2 },
          { label: 'Flow Q (m³/s)', value: Q }
        ];
      }
    },
    'sci-transformer-impedance': {
      inputs: [
        { key: 'N_p', label: 'N_p', desc: 'primary turns', sample: 500, min: 10, max: 5000, step: 50 },
        { key: 'N_s', label: 'N_s', desc: 'sec. turns', sample: 100, min: 10, max: 5000, step: 50 },
        { key: 'Z_L', label: 'Z_L', desc: 'load (Ω)', sample: 8 }
      ],
      compute: ({ N_p, N_s, Z_L }) => pos(N_p, N_s, Z_L)
        ? [{ label: 'Reflected Z_in (Ω)', value: Math.pow(N_p / N_s, 2) * Z_L }]
        : { error: 'Enter positive N_p, N_s, and Z_L.' }
    },
    'sci-ac-triangles': {
      inputs: [
        { key: 'P', label: 'P', desc: 'real (kW)', sample: 80 },
        { key: 'Q', label: 'Q', desc: 'reactive (kVAR)', sample: 60, min: 0, max: 200, step: 5 }
      ],
      compute: ({ P, Q }) => {
        if (!pos(P) || !nonNeg(Q)) return { error: 'Enter P > 0 and Q ≥ 0.' };
        const S = Math.hypot(P, Q);
        const pf = P / S;
        const deg = (Math.acos(pf) * 180) / PI;
        return [
          { label: 'Apparent S (kVA)', value: S },
          { label: 'Power Factor', value: pf },
          { label: 'Angle θ', text: `${fmt(deg)}°` }
        ];
      }
    }
  };

  Object.entries(CALCS).forEach(([id, spec]) => window.FormulaCalc.register(id, spec));
})();
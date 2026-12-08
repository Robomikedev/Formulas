(() => {
  if (!window.FormulaRegistry || !window.MeslData) return;

  // Activate Engineering Economics Subject Tab
  window.FormulaRegistry.registerSubject({
    id: 'eng-econ',
    name: 'Engineering Economics',
    shortName: 'Eng Econ',
    status: 'active',
    topics: [
      { id: 'econ-interest',     name: 'Interest & Discount',  group: 'Time Value of Money' },
      { id: 'econ-annuities',    name: 'Annuities & Gradient', group: 'Time Value of Money' },
      { id: 'econ-depreciation', name: 'Depreciation',         group: 'Depreciation & Evaluation' },
      { id: 'econ-eval',         name: 'Bonds & Evaluation',   group: 'Depreciation & Evaluation' }
    ]
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerTopicVisuals === 'function') {
    window.MeslDiagrams.registerTopicVisuals({
      'econ-interest': {
        tint: 'tint-emerald',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="24" x2="34" y2="24"/><line x1="10" y1="24" x2="10" y2="33"/><line x1="30" y1="24" x2="30" y2="10"/><polyline points="26,14 30,10 34,14"/></svg>'
      },
      'econ-annuities': {
        tint: 'tint-amber',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="6" y1="28" x2="34" y2="28"/><line x1="12" y1="28" x2="12" y2="15"/><line x1="20" y1="28" x2="20" y2="15"/><line x1="28" y1="28" x2="28" y2="15"/></svg>'
      },
      'econ-depreciation': {
        tint: 'tint-rose',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7,10 7,31 34,31"/><path d="M 10,12 Q 19,24 32,27"/></svg>'
      },
      'econ-eval': {
        tint: 'tint-indigo',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="10" width="26" height="20" rx="3"/><line x1="12" y1="17" x2="28" y2="17"/><line x1="12" y1="23" x2="22" y2="23"/></svg>'
      }
    });
  }

  const SLIDES = [
    // ==================== INTEREST & DISCOUNT (DAY 12) ====================
    {
      id: 'econ-simple-interest',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Simple Interest',
      latex: String.raw`I = Pin,\qquad F = P + I = P(1 + in)`,
      fallbackHtml: 'I = Pin · F = P(1 + in)',
      legend: [['P', 'principal or initial capital at t = 0'], ['i', 'annual simple interest rate (decimal)'], ['n', 'number of years (ordinary: d/360 · exact: d/365 · leap: d/366)']],
      trap: 'Ordinary simple interest assumes 360 days/year (12 × 30-day months); exact simple interest uses 365 days (366 in a leap year) with actual calendar days per month.',
      intuition: 'Interest accrues linearly on the original principal P only—never on previously earned interest.'
    },
    {
      id: 'econ-discount',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Discount & Discount Rate',
      latex: String.raw`D = O - A,\qquad d = \frac{O - A}{O},\qquad i = \frac{d}{1 - d}`,
      fallbackHtml: 'Discount = O − A · Discount rate d = (O − A) / O',
      legend: [['O', 'original / face value due at maturity'], ['A', 'actual cash proceeds received after discount'], ['d', 'rate of discount (ratio of discount to face value O)']],
      trap: 'Discount rate d divides by the ORIGINAL/FUTURE face value O, whereas effective interest rate i divides by actual cash received A (so i > d always).',
      intuition: 'Bank discounting deducts interest upfront at t = 0 rather than collecting it at maturity.'
    },
    {
      id: 'econ-compound-interest',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Compound Interest (Single Payment)',
      latex: String.raw`F = P(1+i)^n,\quad P = F(1+i)^{-n},\quad i = \sqrt[n]{\frac{F}{P}} - 1,\quad n = \frac{\ln(F/P)}{\ln(1+i)}`,
      fallbackHtml: 'F = P(1+i)ⁿ · P = F/(1+i)ⁿ · i = (F/P)^(1/n) − 1 · n = ln(F/P)/ln(1+i)',
      legend: [['i = iₙ / m', 'interest rate per compounding period'], ['n = m · t', 'total number of compounding periods'], ['m', 'periods/yr: 1 (ann), 2 (semi), 4 (qtr), 6 (bi-mo), 12 (mo), 365 (daily)']],
      trap: 'Never plug nominal annual rate iₙ directly with monthly/semi-annual periods—always convert to periodic i = iₙ/m and total periods n = m·(years).',
      intuition: 'Each period adds earned interest back onto principal, producing exponential growth via factor (1 + i)ⁿ.'
    },
    {
      id: 'econ-effective-rate',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Nominal & Effective Rate of Interest',
      latex: String.raw`i_e = (1 + i)^m - 1 = \left(1 + \frac{i_n}{m}\right)^m - 1`,
      fallbackHtml: 'i_e = (1 + iₙ/m)ᵐ − 1',
      legend: [['iₙ', 'stated nominal annual interest rate'], ['m', 'number of compounding periods per year'], ['i_e', 'true effective annual rate (equal across equivalent rate quotes)']],
      trap: 'To convert between two compounding frequencies (e.g., annual ↔ monthly), equate (1 + i₁)^(m₁) = (1 + i₂)^(m₂)—never divide effective annual rates linearly by 12.',
      intuition: 'Compounding more frequently within a year lets intra-year interest earn interest, pushing i_e strictly above iₙ for m > 1.'
    },
    {
      id: 'econ-continuous',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Continuous Compounding',
      latex: String.raw`F = Pe^{in},\qquad P = Fe^{-in},\qquad i_e = e^{i} - 1`,
      fallbackHtml: 'F = Pe^(in) · P = Fe^(−in) · i_e = e^i − 1',
      legend: [['m → ∞', 'limiting case of infinite compounding periods per year'], ['i, n', 'nominal annual rate i and time in years n'], ['e', "Euler's constant ≈ 2.71828"]],
      trap: 'Ensure i and n share the same time unit (typically annual rate × years). For effective annual rate, use eⁱ − 1 (with n = 1 yr).',
      intuition: 'As compounding frequency m approaches infinity, (1 + i/m)^m converges smoothly to eⁱ.'
    },
    {
      id: 'econ-decreasing-value',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Decreasing Value (Compound Decay)',
      latex: String.raw`F = P(1 - i)^n`,
      fallbackHtml: 'F = P(1 − i)ⁿ',
      legend: [['P', 'initial value or population at t = 0'], ['i', 'constant fractional rate of decrease per period'], ['F', 'remaining value after n periods']],
      trap: 'Watch the sign: (1 − i)ⁿ models compound value loss/inflation purchasing-power decay, whereas (1 + i)⁻ⁿ discounts future money at interest rate i.',
      intuition: 'Retaining fraction (1 − i) each period multiplies successively n times.'
    },
    {
      id: 'econ-breakeven',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'area',
      title: 'Break-Even Analysis',
      latex: String.raw`\text{Income} = \text{Variable Cost} + \text{Fixed Cost},\qquad \text{Profit} = \text{Income} - (VC + FC)`,
      fallbackHtml: 'Break-even: Income = VC + FC · Profit = Income − (VC + FC)',
      legend: [['Fixed Cost (FC)', 'overhead independent of output volume (rent, base salaries)'], ['Variable Cost (VC)', 'cost scaling linearly with units produced (materials, labor)'], ['Break-even Q', 'FC / (selling price per unit − variable cost per unit)']],
      trap: 'Do not confuse contribution margin (p − v) with gross price p—fixed costs are recovered strictly by the surplus (p − v) per unit sold.',
      intuition: 'The break-even point is the exact output intersection where the revenue line crosses above the total cost line.'
    },

    // ==================== ANNUITIES & GRADIENTS (DAY 13) ====================
    {
      id: 'econ-ordinary-annuity',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Ordinary Annuity (End-of-Period)',
      latex: String.raw`P = R\left[\frac{(1+i)^n - 1}{(1+i)^n\,i}\right],\qquad F = R\left[\frac{(1+i)^n - 1}{i}\right]`,
      fallbackHtml: 'P = R[(1+i)ⁿ − 1]/[(1+i)ⁿ i] · F = R[(1+i)ⁿ − 1]/i',
      legend: [['R', 'uniform equal payment at the END of each period (1 to n)'], ['P', 'equivalent present worth one period BEFORE the first R (at t = 0)'], ['F', 'equivalent future worth AT the exact date of the last R (at t = n)']],
      trap: 'The ordinary annuity formula ALWAYS lands P exactly ONE period before the first payment and F ON the last payment date.',
      intuition: 'Sums the geometric series of n equal cash flows R shifted back to t = 0 (for P) or forward to t = n (for F).'
    },
    {
      id: 'econ-continuous-annuity',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Ordinary Annuity (Continuous Compounding)',
      latex: String.raw`P = R\left[\frac{1 - e^{-in}}{e^{i} - 1}\right],\qquad F = R\left[\frac{e^{in} - 1}{e^{i} - 1}\right]`,
      fallbackHtml: 'P = R[(1 − e^(−in))/(e^i − 1)] · F = R[(e^(in) − 1)/(e^i − 1)]',
      legend: [['R', 'discrete uniform payment at end of each period'], ['eⁱ − 1', 'effective periodic interest rate under continuous compounding']],
      trap: 'Notice the denominator is (eⁱ − 1), NOT plain i—because payments R are discrete while compounding is continuous.',
      intuition: 'Directly substitutes effective periodic rate i_e = eⁱ − 1 into the standard ordinary annuity factor.'
    },
    {
      id: 'econ-deferred-annuity',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Deferred Annuity',
      latex: String.raw`P_1 = R\left[\frac{(1+i)^n - 1}{(1+i)^n\,i}\right],\qquad P = \frac{P_1}{(1+i)^k},\qquad F = R\left[\frac{(1+i)^n - 1}{i}\right]`,
      fallbackHtml: 'P₁ = R[(1+i)ⁿ−1]/[(1+i)ⁿ i] · P = P₁/(1+i)ᵏ',
      legend: [['n', 'actual number of equal payments R'], ['k', 'deferral periods before P₁ (first payment occurs at period k + 1)'], ['P₁', 'intermediate present worth sitting 1 period before first R']],
      trap: 'Count k carefully! If the first payment is at Year 5, ordinary annuity lands P₁ at Year 4, so the extra discount shift back to Year 0 is k = 4 (NOT 5).',
      intuition: 'Exam shortcut: Turn it into an Ordinary Annuity anchored at t = k, then single-payment discount P₁ back k periods to t = 0.'
    },
    {
      id: 'econ-annuity-due',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Annuity Due (Beginning-of-Period)',
      latex: String.raw`P = R + R\left[\frac{(1+i)^{n-1} - 1}{(1+i)^{n-1}\,i}\right],\qquad F = R\left[\frac{(1+i)^n - 1}{i}\right](1 + i)`,
      fallbackHtml: 'P = R + R[(1+i)^(n−1)−1]/[(1+i)^(n−1)i] · F = R[(1+i)ⁿ−1]/i · (1+i)',
      legend: [['t = 0', 'first payment R occurs immediately at the beginning of period 1'], ['n − 1', 'remaining end-of-period payments discounted back to t = 0'], ['(1 + i)', 'extra 1-period compounding factor shifting F to the end of period n']],
      trap: 'For n total payments starting at t = 0, the last payment lands at t = n − 1—always verify whether F is asked at t = n (end of term) or t = n − 1.',
      intuition: 'Exam shortcut: Turn it into an Ordinary Annuity—peel off the immediate payment at t = 0 so the remaining (n − 1) flows form a standard ordinary annuity.'
    },
    {
      id: 'econ-perpetuity',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Perpetuity (Infinite Annuity)',
      latex: String.raw`P = \frac{R}{i},\qquad R = Pi \qquad (n \to \infty)`,
      fallbackHtml: 'P = R / i · R = P·i (n → ∞)',
      legend: [['P', 'present endowment required to sustain payments forever'], ['R', 'equal perpetual periodic payment starting at t = 1'], ['i', 'effective interest rate per payment period']],
      trap: 'P = R/i lands one period before the first perpetual payment; if an immediate payment R occurs at t = 0, add R: P = R + R/i.',
      intuition: 'Investing principal P at rate i generates interest P·i every period forever without ever touching the principal.'
    },
    {
      id: 'econ-uniform-gradient',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Uniform Arithmetic Gradient Cash Flow',
      latex: String.raw`P = \sum_{x=1}^{n}\frac{A \pm G(x-1)}{(1+i)^x} = A\left[\frac{(1+i)^n-1}{(1+i)^n i}\right] \pm G\left[\frac{(1+i)^n-1}{(1+i)^n i^2} - \frac{n}{(1+i)^n i}\right]`,
      fallbackHtml: 'P = P_R ± G[(1+i)ⁿ−1]/[(1+i)ⁿ i²] ∓ Gn/[(1+i)ⁿ i]',
      legend: [['R', 'base cash flow at period 1 (0·G gradient term)'], ['G', 'constant arithmetic step added (+G) or subtracted (−G) each period'], ['F form', 'F = R[(1+i)ⁿ−1]/i ± G{[(1+i)ⁿ−1]/i² − n/i}']],
      trap: 'The gradient starts at 0·G in Period 1, 1·G in Period 2, ..., (n − 1)G in Period n. Use + for increasing series and − for decreasing series.',
      intuition: 'Splits a ramping cash-flow staircase into a flat base annuity R plus a pure triangle ramp G.'
    },

    // ==================== DEPRECIATION (DAY 14) ====================
    {
      id: 'econ-dep-sl',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Straight-Line Depreciation & Sunk Cost',
      latex: String.raw`D = \frac{FC - SV}{n},\qquad D_m = mD,\qquad BV_m = FC - D_m,\qquad \text{Sunk Cost} = BV - \text{Resale}`,
      fallbackHtml: 'D = (FC − SV)/n · D_m = mD · BV_m = FC − D_m',
      legend: [['FC, SV', 'first cost and end-of-life salvage value'], ['D, D_m', 'uniform annual depreciation and cumulative depreciation after m years'], ['BV_m', 'book value after m years; Depreciation rate = D/FC, Salvage rate = SV/FC']],
      trap: 'Sunk cost equals current Book Value minus actual resale/trade-in value—never First Cost minus resale.',
      intuition: 'Writes off total depreciable loss (FC − SV) in equal annual steps along a straight line from FC down to SV.'
    },
    {
      id: 'econ-dep-sf',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Sinking Fund Depreciation',
      latex: String.raw`D = \frac{(FC - SV)\,i}{(1+i)^n - 1},\qquad D_m = D\left[\frac{(1+i)^m - 1}{i}\right],\qquad BV_m = FC - D_m`,
      fallbackHtml: 'D = (FC − SV)i / [(1+i)ⁿ − 1] · D_m = D[(1+i)ᵐ − 1]/i',
      legend: [['D', 'equal annual deposit into an interest-bearing sinking fund'], ['i', 'sinking fund interest rate per year'], ['D_m', 'accumulated fund value (total depreciation) after m years']],
      trap: 'Total depreciation after m years is NOT m·D—it is the compound future worth of m deposits D earning rate i.',
      intuition: 'Models depreciation as building an interest-bearing replacement fund that grows to exactly (FC − SV) at year n.'
    },
    {
      id: 'econ-dep-db',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Declining Balance (Matheson) Depreciation',
      latex: String.raw`k = 1 - \sqrt[n]{\frac{SV}{FC}},\qquad D_m = k(FC)(1-k)^{m-1},\qquad BV_m = FC(1-k)^m`,
      fallbackHtml: 'k = 1 − (SV/FC)^(1/n) · D_m = k(FC)(1−k)^(m−1) · BV_m = FC(1−k)ᵐ',
      legend: [['k', 'constant annual percentage drop applied to prior book value'], ['D_m', 'depreciation charge during year m (largest in year 1)'], ['BV_m', 'book value remaining at end of year m']],
      trap: 'Declining balance CANNOT be used directly when SV = 0 (since k would become 100%). For Double Declining Balance (DDB), set k = 2/n directly.',
      intuition: 'Each year deducts fixed fraction k of the remaining book value, producing front-loaded exponential decay.'
    },
    {
      id: 'econ-dep-soyd',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Sum-of-the-Years-Digits (SOYD)',
      latex: String.raw`\text{SOYD} = \frac{n(n+1)}{2},\qquad D_m = (FC - SV)\frac{n - m + 1}{\text{SOYD}},\qquad D_{Tm} = (FC - SV)\frac{\sum_{j=1}^{m}(n-j+1)}{\text{SOYD}}`,
      fallbackHtml: 'SOYD = n(n+1)/2 · D_m = (FC − SV)(n − m + 1)/SOYD',
      legend: [['SOYD', 'sum 1 + 2 + ... + n'], ['n − m + 1', 'remaining years of life at the start of year m'], ['D_Tm', 'cumulative depreciation shortcut summing top m reverse digits over SOYD']],
      trap: 'Year 1 uses numerator n (NOT 1); year m uses (n − m + 1). Notice all m numerators sum back to SOYD over full life n.',
      intuition: 'Accelerates depreciation cleanly without logarithms by weighting earlier years with larger reverse-year fractions.'
    },
    {
      id: 'econ-dep-macrs',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'MACRS Depreciation (Half-Year Convention)',
      latex: String.raw`D_1 = \frac{FC}{n},\qquad D_m = \frac{2}{n}\!\left(FC - \sum_{j=1}^{m-1}D_j\right) \;\;(m \ge 2),\qquad BV_m = FC - \sum_{j=1}^{m}D_j`,
      fallbackHtml: 'D₁ = FC/n · D_m = (2/n)(FC − ΣD_prev) · BV_m = FC − ΣD',
      legend: [['D₁ = FC / n', 'first-year charge uses half of the 2/n double-declining rate'], ['2 / n', 'double-declining rate applied to remaining book value in years m ≥ 2']],
      trap: 'MACRS ignores salvage value (assumes SV = 0) and applies half-year rate (1/n) in Year 1 before applying (2/n) to undepreciated balance in Year 2 onward.',
      intuition: 'Assumes equipment enters service mid-year (half of 2/n in Year 1), then accelerates recovery at 200% declining balance.'
    },

    // ==================== BONDS & PROJECT EVALUATION (DAY 14) ====================
    {
      id: 'econ-capital-recovery',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Capital Recovery Method',
      latex: String.raw`CR_{\text{SF}} = \frac{(FC - SV)\,i}{(1+i)^n - 1} + FC(i),\qquad CR_{\text{SL}} = \frac{FC - SV}{n} + \frac{i}{2}\!\left(\frac{n+1}{n}\right)(FC - SV) + i(SV)`,
      fallbackHtml: 'CR_SF = (FC−SV)i/[(1+i)ⁿ−1] + FC(i) · CR_SL = (FC−SV)/n + (i/2)((n+1)/n)(FC−SV) + i(SV)',
      legend: [['CR_SF', 'exact annual capital recovery (sinking fund depreciation + interest on FC)'], ['CR_SL', 'straight-line plus average interest approximation']],
      trap: 'CR_SF is algebraically identical to (FC − SV)(A/P, i, n) + SV(i)—verify you add interest on FULL FC when paired with sinking fund (A/F).',
      intuition: 'Annualizes both the loss in asset value (depreciation) and the minimum required return (interest) on tied-up capital.'
    },
    {
      id: 'econ-capitalized-cost',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Capitalized Cost Method',
      latex: String.raw`CC = FC + \frac{OM}{i} + \frac{FC - SV}{(1+i)^n - 1},\qquad CC_{\infty} = FC + \frac{OM}{i}`,
      fallbackHtml: 'CC = FC + OM/i + (FC − SV)/[(1+i)ⁿ − 1] · Perpetuity: CC = FC + OM/i',
      legend: [['FC', 'initial first cost paid at t = 0'], ['OM / i', 'present worth of perpetual annual operation & maintenance'], ['(FC−SV)/[(1+i)ⁿ−1]', 'present worth of infinite future replacements every n years']],
      trap: 'If replacement cost CR differs from initial FC (e.g., land/foundation does not get replaced), put (CR − SV) in the third numerator instead of (FC − SV).',
      intuition: 'Lump sum required today to build, operate, maintain, and infinitely renew a long-lived public asset like a bridge or dam.'
    },
    {
      id: 'econ-bond-value',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Bond Value Equation',
      latex: String.raw`P = A\left[\frac{(1+i)^n - 1}{(1+i)^n\,i}\right] + \frac{C}{(1+i)^n},\qquad A = Fr`,
      fallbackHtml: 'P = A[(1+i)ⁿ−1]/[(1+i)ⁿ i] + C/(1+i)ⁿ · A = F·r',
      legend: [['A = F·r', 'periodic bond dividend (face value F × periodic bond rate r)'], ['i', 'investor desired yield rate per period (used in ALL discount factors)'], ['C', 'redemption value at maturity (usually equal to par value F)']],
      trap: 'NEVER mix up bond rate r and yield rate i! r is ONLY used once to compute dividend A = F·r; every (1 + i)ⁿ discount factor strictly uses yield rate i.',
      intuition: 'A bond price is simply the present worth of its coupon annuity A plus the present worth of its lump-sum redemption C.'
    },
    {
      id: 'econ-annual-cost',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Annual Cost Method',
      latex: String.raw`AC = \frac{(FC - SV)\,i}{(1+i)^n - 1} + FC(i) + OM + \text{Others}`,
      fallbackHtml: 'AC = Dep. + Int. on Inv. + OM + Others',
      legend: [['Dep. + Int.', 'annual capital recovery of initial investment'], ['OM + Others', 'annual operation, maintenance, taxes, and insurance']],
      trap: 'When comparing two alternatives with unequal lives, Annual Cost automatically assumes identical repeatability without needing LCM of lives.',
      intuition: 'Converts every irregular initial, recurring, and salvage cash flow into a single equivalent yearly cost—choose the lowest AC.'
    },
    {
      id: 'econ-bc-ratio',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Benefit-to-Cost Ratio (B/C)',
      latex: String.raw`\frac{B}{C} = \frac{B - OM}{C_{\text{ann}}} > 1,\qquad C_{\text{ann}} = \frac{FC}{(P/A,\,i,\,n)} - \frac{SV}{(F/A,\,i,\,n)}`,
      fallbackHtml: 'B/C = (B − OM) / C_ann · Project justifiable when B/C > 1',
      legend: [['B − OM', 'net annual public benefits minus annual O&M (or disbenefits)'], ['C_ann', 'equivalent uniform annual capital cost of project'], ['B/C > 1', 'economic justification threshold for public-works projects']],
      trap: 'Keep numerator and denominator on the SAME basis (both Annual Worth or both Present Worth). Project is acceptable only when B/C ≥ 1.0.',
      intuition: 'Measures dollars of net public benefit generated for every dollar of annualized capital cost.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== SPOILER-FREE CASH-FLOW & ECON SVG DIAGRAMS ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'econ-simple-interest': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, '2', 'below'], [0.68, '...', 'below'], [1, 'n (yrs)', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 1, dir: 'up', len: 96, label: 'F = P + I', color: 's', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Linear interest on P (rate i)', color: 'a' }],
      note: 'Ordinary: 360 d · Exact: 365 d · Leap: 366 d'
    }),

    'econ-discount': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'below'], [1, 'Maturity', 'above']],
      arrows: [
        { frac: 0, dir: 'up', len: 86, label: 'Proceeds A', color: 's', anchor: 'start', ox: -10 },
        { frac: 1, dir: 'down', len: 94, label: 'Face Value O', color: 'a', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.96, to: 0.04, side: 'top', label: 'Upfront Discount D', color: 'a' }],
      note: 'Discount rate d compares D against original amount O'
    }),

    'econ-compound-interest': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.20, '1', 'below'], [0.40, '2', 'below'], [0.60, '3', 'below'], [0.80, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 1, dir: 'up', len: 96, label: 'F', color: 's', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Compound rate i · n periods', color: 's' }],
      note: 'm/yr: 1 ann · 2 semi · 4 qtr · 6 bi-mo · 12 mo · 365 daily'
    }),

    'econ-effective-rate': (p, { wrap, box, arrow, mono }) => wrap(
      box(52, 134, 194, 86, 'Nominal Rate iₙ', { sub: 'm periods / yr (i = iₙ/m)', border: p.accent, fill: p.accentSoft, color: p.accent }) +
      arrow(256, 177, 344, 177, 's', 2.6) +
      mono(300, 160, '1 year', p.sage, 12.5) +
      box(352, 134, 196, 86, 'Effective Rate iₑ', { sub: 'True annual yield', border: p.sage, fill: p.sageSoft, color: p.sage }) +
      mono(300, 294, 'Equivalent rates across m = 1, 2, 4, 6, 12, 365 share identical iₑ', p.muted, 12)
    ),

    'econ-continuous': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.25, '1', 'below'], [0.50, '2', 'below'], [0.75, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 1, dir: 'up', len: 96, label: 'F', color: 's', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'm → ∞ (Continuous)', color: 'a' }],
      note: 'Continuous compounding limit (base e ≈ 2.718)'
    }),

    'econ-decreasing-value': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 92, sy = v => 324 - v * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 'n', 'Value') +
        curve(t => [t, Math.pow(0.72, t)], 0, 4.1, 56, sx, sy, p.accent, 2.8) +
        `<circle cx="${sx(0)}" cy="${sy(1)}" r="5" fill="${p.stroke}"/>
         <circle cx="${sx(4)}" cy="${sy(Math.pow(0.72, 4)).toFixed(1)}" r="5.5" fill="${p.accent}"/>` +
        mono(94, sy(1) + 4, 'P', p.stroke, 14, 'end') +
        mono(sx(4) + 12, sy(Math.pow(0.72, 4)) - 10, 'F', p.accent, 14, 'start') +
        mono(sx(4), 348, 'n', p.stroke, 13) +
        mono(346, 142, 'Compound decay at rate i', p.accent, 13)
      );
    },

    'econ-breakeven': (p, { wrap, axes, mono, pill }) => wrap(
      axes(104, 322, 74, 524, 68, 348, 'Units', '₱') +
      `<line x1="104" y1="322" x2="496" y2="96" stroke="${p.sage}" stroke-width="2.8"/>
       <line x1="104" y1="244" x2="496" y2="152" stroke="${p.accent}" stroke-width="2.8"/>
       <line x1="104" y1="244" x2="496" y2="244" stroke="${p.muted}" stroke-width="1.5" stroke-dasharray="5 5"/>
       <circle cx="298" cy="204" r="6.5" fill="${p.stroke}"/>` +
      mono(496, 86, 'Income Line', p.sage, 12.5, 'end') +
      mono(496, 184, 'Variable + Fixed Cost', p.accent, 12, 'end') +
      mono(94, 286, 'FC', p.muted, 12, 'end') +
      pill(298, 168, 'Break-Even Point', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 26 }) +
      mono(188, 294, 'Loss', p.accent, 12.5) + mono(452, 142, 'Profit', p.sage, 12.5)
    ),

    'econ-ordinary-annuity': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.20, '1', 'below'], [0.40, '2', 'below'], [0.60, '3', 'below'], [0.80, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.20, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 0.40, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 0.60, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 96, label: 'F (at n)', color: 's', anchor: 'end', ox: 10 }
      ],
      note: 'Equal payments R at the END of periods 1 through n'
    }),

    'econ-continuous-annuity': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.20, '1', 'below'], [0.40, '2', 'below'], [0.60, '3', 'below'], [0.80, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 86, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.20, dir: 'up', len: 46, label: 'R', color: 'k' },
        { frac: 0.40, dir: 'up', len: 46, label: 'R', color: 'k' },
        { frac: 0.60, dir: 'up', len: 46, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 82, label: 'F', color: 's', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.06, to: 0.94, side: 'top', label: 'Continuous compounding (m → ∞)', color: 's' }],
      note: 'Discrete end-of-period payments R with continuous rate i'
    }),

    'econ-deferred-annuity': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.20, '1', 'below'], [0.40, 'k', 'above'], [0.56, 'k+1', 'below'], [0.76, '...', 'below'], [1, 'k+n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.40, dir: 'down', len: 68, label: 'P₁', color: 's', dashed: true },
        { frac: 0.56, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 0.78, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 88, label: 'F', color: 's', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.02, to: 0.38, side: 'top', label: 'Defer k', color: 'a' }],
      note: 'First payment begins at k + 1 · Shift P₁ back k periods'
    }),

    'econ-annuity-due': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'below', -18], [0.20, '1', 'below'], [0.40, '2', 'below'], [0.60, '...', 'below'], [0.80, 'n−1', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 86, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 0.20, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 0.40, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 0.80, dir: 'up', len: 56, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 96, label: 'F', color: 's', anchor: 'end', ox: 10 }
      ],
      note: 'Payments start at BEGINNING of each period (t = 0 to n − 1)'
    }),

    'econ-perpetuity': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.18, '1', 'below'], [0.36, '2', 'below'], [0.54, '3', 'below'], [0.72, '4', 'below'], [0.96, 'n → ∞', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 90, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.18, dir: 'up', len: 62, label: 'R', color: 's' },
        { frac: 0.36, dir: 'up', len: 62, label: 'R', color: 's' },
        { frac: 0.54, dir: 'up', len: 62, label: 'R', color: 's' },
        { frac: 0.72, dir: 'up', len: 62, label: 'R', color: 's' },
        { frac: 0.90, dir: 'up', len: 62, label: '···', color: 's', dashed: true }
      ],
      note: 'Equal payments R continuing indefinitely (n → ∞)'
    }),

    'econ-uniform-gradient': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.20, '1', 'below'], [0.40, '2', 'below'], [0.60, '3', 'below'], [0.80, '4', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.20, dir: 'up', len: 34, label: 'R', color: 'k' },
        { frac: 0.40, dir: 'up', len: 52, label: 'R+G', color: 'k' },
        { frac: 0.60, dir: 'up', len: 70, label: 'R+2G', color: 'k' },
        { frac: 0.80, dir: 'up', len: 88, label: 'R+3G', color: 's' },
        { frac: 1, dir: 'up', len: 106, label: 'R+(n−1)G', color: 's', anchor: 'end', ox: 10 }
      ],
      note: 'Uniform arithmetic step ±G starting at period 2'
    }),

    'econ-dep-sl': (p, { wrap, axes, mono }) => wrap(
      axes(104, 322, 74, 524, 68, 348, 'Year', 'BV') +
      `<line x1="104" y1="104" x2="476" y2="262" stroke="${p.accent}" stroke-width="3"/>
       <line x1="290" y1="183" x2="290" y2="322" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
       <line x1="476" y1="262" x2="476" y2="322" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <circle cx="104" cy="104" r="5" fill="${p.stroke}"/>
       <circle cx="290" cy="183" r="5.5" fill="${p.sage}"/>
       <circle cx="476" cy="262" r="5" fill="${p.accent}"/>` +
      mono(94, 108, 'FC', p.stroke, 13, 'end') +
      mono(486, 266, 'SV', p.accent, 13, 'start') +
      mono(290, 346, 'm', p.sage, 13) + mono(476, 346, 'n', p.stroke, 13) +
      mono(302, 256, 'BVₘ', p.sage, 13, 'start') +
      mono(300, 382, 'Constant annual drop D from First Cost FC to Salvage SV', p.muted, 12)
    ),

    'econ-dep-sf': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 93, sy = v => 322 - v * 212;
      const bv = t => 1 - 0.72 * ((Math.pow(1.22, t) - 1) / (Math.pow(1.22, 4) - 1));
      return wrap(
        axes(104, 322, 74, 524, 68, 348, 'Year', 'BV') +
        `<line x1="104" y1="${sy(1)}" x2="${sx(4)}" y2="${sy(0.28).toFixed(1)}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
        curve(t => [t, bv(t)], 0, 4, 48, sx, sy, p.sage, 3) +
        `<circle cx="104" cy="${sy(1)}" r="5" fill="${p.stroke}"/>
         <circle cx="${sx(4)}" cy="${sy(0.28).toFixed(1)}" r="5" fill="${p.sage}"/>` +
        mono(94, sy(1) + 4, 'FC', p.stroke, 13, 'end') +
        mono(sx(4) + 10, sy(0.28) + 4, 'SV', p.sage, 13, 'start') +
        mono(346, 136, 'Sinking Fund BV (slower early drop)', p.sage, 12) +
        mono(300, 382, 'Annual deposit D compounds at rate i to reach (FC − SV)', p.muted, 12)
      );
    },

    'econ-dep-db': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 93, sy = v => 322 - v * 212;
      return wrap(
        axes(104, 322, 74, 524, 68, 348, 'Year', 'BV') +
        `<line x1="104" y1="${sy(1)}" x2="${sx(4)}" y2="${sy(0.24).toFixed(1)}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
        curve(t => [t, Math.pow(0.7, t)], 0, 4, 48, sx, sy, p.accent, 3) +
        `<circle cx="104" cy="${sy(1)}" r="5" fill="${p.stroke}"/>
         <circle cx="${sx(4)}" cy="${sy(0.2401).toFixed(1)}" r="5" fill="${p.accent}"/>` +
        mono(94, sy(1) + 4, 'FC', p.stroke, 13, 'end') +
        mono(sx(4) + 10, sy(0.24) + 4, 'SV', p.accent, 13, 'start') +
        mono(336, 146, 'Accelerated early drop (ratio k)', p.accent, 12.5) +
        mono(300, 382, 'Requires SV > 0 to solve constant ratio k', p.muted, 12)
      );
    },

    'econ-dep-soyd': (p, { wrap, mono }) => {
      const weights = [5, 4, 3, 2, 1];
      let inner = `<line x1="82" y1="320" x2="518" y2="320" stroke="${p.stroke}" stroke-width="2.2"/>`;
      weights.forEach((w, i) => {
        const x = 114 + i * 78, bh = w * 38, y = 320 - bh;
        inner += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${i === 0 ? p.accentSoft : p.well}" stroke="${i === 0 ? p.accent : p.stroke}" stroke-width="1.8"/>`;
        inner += mono(x + 27, y - 10, `${w}/Σ`, i === 0 ? p.accent : p.stroke, 12);
        inner += mono(x + 27, 342, `Yr ${i + 1}`, p.muted, 12);
      });
      return wrap(inner + mono(300, 82, 'Reverse-year weights taper linearly across life n', p.stroke, 12.5));
    },

    'econ-dep-macrs': (p, { wrap, mono }) => {
      const hs = [100, 160, 108, 72, 48];
      const lbls = ['1/n', '2/n·BV', '2/n·BV', '2/n·BV', '2/n·BV'];
      let inner = `<line x1="82" y1="320" x2="518" y2="320" stroke="${p.stroke}" stroke-width="2.2"/>`;
      hs.forEach((bh, i) => {
        const x = 110 + i * 80, y = 320 - bh;
        const hl = i === 0 || i === 1;
        inner += `<rect x="${x}" y="${y}" width="56" height="${bh}" rx="6" fill="${i === 0 ? p.ochreSoft : i === 1 ? p.accentSoft : p.well}" stroke="${hl ? p.accent : p.stroke}" stroke-width="1.8"/>`;
        inner += mono(x + 28, y - 10, lbls[i], i === 0 ? p.ochre : p.accent, 11);
        inner += mono(x + 28, 342, `D${i + 1}`, p.muted, 12);
      });
      return wrap(inner + mono(300, 82, 'Year 1 half-year rate (1/n), then 2/n declining balance', p.stroke, 12.5));
    },

    'econ-capital-recovery': (p, { wrap, box, arrow, mono }) => wrap(
      box(56, 108, 198, 70, 'Annual Depreciation', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Recover (FC − SV)' }) +
      box(56, 232, 198, 70, 'Interest on Capital', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'Return on FC' }) +
      arrow(264, 143, 336, 190, 'a', 2.4) +
      arrow(264, 267, 336, 220, 's', 2.4) +
      box(344, 162, 198, 86, 'Capital Recovery', { size: 15, sub: 'Equivalent annual cost' }) +
      mono(300, 356, 'Sinking Fund (exact) or Straight-Line approximation', p.muted, 12)
    ),

    'econ-capitalized-cost': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, 'n', 'below'], [0.72, '2n', 'below'], [0.96, '∞', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 94, label: 'FC', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.22, dir: 'down', len: 44, label: 'OM', color: 'k' },
        { frac: 0.44, dir: 'down', len: 74, label: 'FC−SV', color: 'a' },
        { frac: 0.72, dir: 'down', len: 74, label: 'FC−SV', color: 'a' },
        { frac: 0, dir: 'up', len: 86, label: 'CC (PW)', color: 's', dashed: true, anchor: 'start', ox: -10 }
      ],
      note: 'Present worth of first cost + perpetual O&M + renewals'
    }),

    'econ-bond-value': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.20, '1', 'below'], [0.40, '2', 'below'], [0.60, '3', 'below'], [0.80, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 88, label: 'Price P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.20, dir: 'up', len: 52, label: 'A', color: 'k' },
        { frac: 0.40, dir: 'up', len: 52, label: 'A', color: 'k' },
        { frac: 0.60, dir: 'up', len: 52, label: 'A', color: 'k' },
        { frac: 1, dir: 'up', len: 98, label: 'C + A', color: 's', anchor: 'end', ox: 10 }
      ],
      note: 'Dividend A = F·r · Discount all cash flows at yield rate i'
    }),

    'econ-annual-cost': (p, { wrap, box, mono }) => wrap(
      box(66, 124, 140, 74, 'Dep. + Int.', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Capital Recovery' }) +
      mono(224, 166, '+', p.stroke, 22) +
      box(242, 124, 134, 74, 'O & M', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'Operating' }) +
      mono(394, 166, '+', p.stroke, 22) +
      box(412, 124, 126, 74, 'Others', { sub: 'Tax · Ins.' }) +
      box(176, 254, 248, 68, 'Total Annual Cost (AC)', { fill: p.well, size: 15, sub: 'Select alternative with lowest AC' })
    ),

    'econ-bc-ratio': (p, { wrap, box, pill }) => wrap(
      box(126, 98, 348, 66, 'Net Annual Benefits (B − OM)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'Benefits − Disbenefits / O&M' }) +
      `<line x1="110" y1="198" x2="490" y2="198" stroke="${p.stroke}" stroke-width="2.8"/>` +
      box(126, 224, 348, 66, 'Annual Capital Cost (C)', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Annualized FC − Annualized SV' }) +
      pill(300, 352, 'Project is economically justifiable when B / C > 1.0', { fill: p.surface, border: p.sage, color: p.sage, size: 12.5, h: 30 })
    )
  });
})();
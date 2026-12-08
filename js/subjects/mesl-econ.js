(() => {
  if (!window.FormulaRegistry || !window.MeslData) return;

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
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7,29 16,21 22,25 33,11"/><polyline points="26,11 33,11 33,18"/></svg>'
      },
      'econ-annuities': {
        tint: 'tint-indigo',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="26" x2="34" y2="26"/><line x1="12" y1="26" x2="12" y2="12"/><line x1="20" y1="26" x2="20" y2="12"/><line x1="28" y1="26" x2="28" y2="12"/></svg>'
      },
      'econ-depreciation': {
        tint: 'tint-rose',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7,12 17,19 24,17 33,29"/><polyline points="26,29 33,29 33,22"/></svg>'
      },
      'econ-eval': {
        tint: 'tint-amber',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="10" width="26" height="20" rx="3"/><line x1="13" y1="17" x2="27" y2="17"/><line x1="13" y1="23" x2="22" y2="23"/></svg>'
      }
    });
  }

  const SLIDES = [
    // ==================== INTEREST & DISCOUNT (11 SLIDES) ====================
    {
      id: 'econ-simple-interest',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Simple Interest',
      latex: String.raw`I = Pin`,
      fallbackHtml: 'I = P · i · n',
      legend: [['P', 'principal amount invested or borrowed'], ['i', 'annual simple interest rate (decimal)'], ['n', 'time in years (ordinary: d/360; exact: d/365 or d/366)']],
      trap: 'Ordinary simple interest uses a 360-day banker year (12 × 30); exact simple interest uses 365 (or 366 in a leap year).',
      intuition: 'Interest accrues strictly on the original principal P in linear proportion to elapsed time n.'
    },
    {
      id: 'econ-simple-future',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Simple Interest Future Worth',
      latex: String.raw`F = P(1 + in)`,
      fallbackHtml: 'F = P(1 + i n)',
      legend: [['F', 'future accumulated amount (P + I)'], ['P, i, n', 'principal, annual rate, and time in years']],
      trap: 'Convert months to years (n = months/12) before multiplying by annual rate i.',
      intuition: 'Adds total linear interest Pin back onto the initial principal P.'
    },
    {
      id: 'econ-discount-amt',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Bank Discount Amount',
      latex: String.raw`D = O - A`,
      fallbackHtml: 'D = O − A',
      legend: [['O', 'original face value repaid at maturity (F)'], ['A', 'actual cash proceeds received upfront (P)']],
      trap: 'Bank discount is deducted UPFRONT from the loan face value, so the borrower receives less than O.',
      intuition: 'Simply the difference between what you must repay at maturity and the cash handed to you today.'
    },
    {
      id: 'econ-discount-rate',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Rate of Bank Discount',
      latex: String.raw`d = \frac{O - A}{O}`,
      fallbackHtml: 'd = (O − A) / O',
      legend: [['d', 'rate of discount (related to interest rate i by d = i/(1 + i))'], ['O, A', 'maturity face value and upfront proceeds']],
      trap: 'Divide by maturity face value O for discount rate d; divide by proceeds A for effective interest rate i = d/(1 − d).',
      intuition: 'Measures the upfront discount as a fraction of the final maturity value.'
    },
    {
      id: 'econ-compound-future',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Compound Interest (Future Worth)',
      latex: String.raw`F = P(1 + i)^n`,
      fallbackHtml: 'F = P(1 + i)ⁿ',
      legend: [['i', 'interest rate per compounding period (j / m)'], ['n', 'total number of compounding periods (m × years)']],
      trap: 'Always match i and n to the SAME compounding period (e.g., semi-annual: i = j/2, n = 2 × years).',
      intuition: 'Each period multiplies the entire prior balance—including past interest—by (1 + i).'
    },
    {
      id: 'econ-compound-present',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Compound Interest (Present Worth)',
      latex: String.raw`P = F(1 + i)^{-n}`,
      fallbackHtml: 'P = F(1 + i)⁻ⁿ',
      legend: [['P', 'present worth at t = 0'], ['F, i, n', 'future lump sum, periodic rate, and total periods']],
      trap: 'Present worth P is always strictly less than future worth F for positive interest rate i > 0.',
      intuition: 'Discounts a future sum backward n periods to find its equivalent cash value today.'
    },
    {
      id: 'econ-effective-rate',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Effective Annual Interest Rate',
      latex: String.raw`i_e = \left(1 + \frac{i_n}{m}\right)^m - 1`,
      fallbackHtml: 'i_e = (1 + i_n / m)ᵐ − 1',
      legend: [['i_n', 'nominal annual interest rate'], ['m', 'compounding periods per year (12 monthly, 4 quarterly, 2 semi-annual)']],
      trap: 'For equivalent rate conversion across different frequencies, equate (1 + i₁/m₁)^m₁ = (1 + i₂/m₂)^m₂.',
      intuition: 'Captures the true annual percentage growth after intra-year compounding.'
    },
    {
      id: 'econ-continuous-future',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Continuous Compounding (Future Worth)',
      latex: String.raw`F = Pe^{in}`,
      fallbackHtml: 'F = P · e^(in)',
      legend: [['i', 'nominal annual interest rate (continuous)'], ['n', 'elapsed time in years']],
      trap: 'Use a negative exponent (P = Fe^(-in)) when discounting from future to present.',
      intuition: 'Limiting case of compound interest as compounding frequency m → ∞.'
    },
    {
      id: 'econ-continuous-eff',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Continuous Effective Interest Rate',
      latex: String.raw`i_e = e^i - 1`,
      fallbackHtml: 'i_e = eⁱ − 1',
      legend: [['i', 'nominal annual rate compounded continuously'], ['i_e', 'equivalent effective annual rate']],
      trap: 'Always subtract 1 at the end so you get the net interest rate rather than the growth factor.',
      intuition: 'Taking the limit of (1 + i/m)^m − 1 as m → ∞ yields eⁱ − 1.'
    },
    {
      id: 'econ-decreasing-value',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Decreasing Value & Purchasing Power',
      latex: String.raw`F = P(1 - i)^n`,
      fallbackHtml: 'F = P(1 − i)ⁿ',
      legend: [['P, F', 'initial value and reduced value after n periods'], ['i', 'periodic decay, loss, or deflation rate']],
      trap: 'For inflation eroding purchasing power of money, use F_real = P / (1 + f)^n.',
      intuition: 'Flips the compound growth sign from +i to −i for steady percentage decline.'
    },
    {
      id: 'econ-breakeven',
      subject: 'eng-econ', topics: ['econ-interest'], category: '2d', measure: 'length',
      title: 'Break-Even Point Equation',
      latex: String.raw`I = VC + FC`,
      fallbackHtml: 'Income = Variable Cost + Fixed Cost',
      legend: [['I', 'total sales income (selling price p × units Q)'], ['VC, FC', 'total variable cost (v × Q) and fixed overhead cost']],
      trap: 'Break-even units solve directly to Q_BE = FC / (p − v); below Q_BE the enterprise operates at a loss.',
      intuition: 'Exact production volume where total revenue covers all fixed and variable costs with zero net profit.'
    },

    // ==================== ANNUITIES & GRADIENT (9 SLIDES) ====================
    {
      id: 'econ-ord-annuity-p',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Ordinary Annuity (Present Worth)',
      latex: String.raw`P = R\left[\frac{(1+i)^n - 1}{(1+i)^n i}\right]`,
      fallbackHtml: 'P = R[(1+i)ⁿ − 1] / [(1+i)ⁿ i]',
      legend: [['R', 'equal periodic payment at the END of each period'], ['i, n', 'periodic interest rate and number of payments']],
      trap: 'Ordinary annuity P sits exactly ONE period BEFORE the first payment R (at t = 0 when first R is at t = 1).',
      intuition: 'Closed-form geometric sum of n equal future payments discounted back to t = 0.'
    },
    {
      id: 'econ-ord-annuity-f',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Ordinary Annuity (Future Worth)',
      latex: String.raw`F = R\left[\frac{(1+i)^n - 1}{i}\right]`,
      fallbackHtml: 'F = R[(1+i)ⁿ − 1] / i',
      legend: [['F', 'accumulated future value on the date of the LAST payment'], ['R, i, n', 'periodic deposit, periodic rate, and number of deposits']],
      trap: 'Future worth F lands directly on period n (the exact date of the final payment R).',
      intuition: 'Compounds ordinary annuity present worth P forward n periods by multiplying by (1 + i)ⁿ.'
    },
    {
      id: 'econ-cont-annuity-p',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Continuous-Compounding Annuity (Present)',
      latex: String.raw`P = R\left[\frac{1 - e^{-in}}{e^i - 1}\right]`,
      fallbackHtml: 'P = R(1 − e⁻ⁱⁿ) / (eⁱ − 1)',
      legend: [['R', 'discrete equal payment at end of each period'], ['i, n', 'continuous nominal rate per period and number of payments']],
      trap: 'Denominator is (eⁱ − 1), NOT plain i—do not confuse with continuous cash flow streams.',
      intuition: 'Replaces (1 + i) with eⁱ inside the standard ordinary annuity present-worth factor.'
    },
    {
      id: 'econ-cont-annuity-f',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Continuous-Compounding Annuity (Future)',
      latex: String.raw`F = R\left[\frac{e^{in} - 1}{e^i - 1}\right]`,
      fallbackHtml: 'F = R(eⁱⁿ − 1) / (eⁱ − 1)',
      legend: [['F', 'accumulated value at period n under continuous compounding'], ['R, i, n', 'periodic payment, continuous rate, and count']],
      trap: 'Verify whether payments are discrete (use eⁱ − 1) or continuous (use i).',
      intuition: 'Multiplies continuous annuity P by e^(in) to shift value to the final payment date.'
    },
    {
      id: 'econ-deferred-annuity',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Deferred Annuity Present Worth',
      latex: String.raw`P = \frac{P_1}{(1 + i)^k}`,
      fallbackHtml: 'P = P₁ / (1 + i)ᵏ',
      legend: [['P₁', 'ordinary annuity present worth anchored at t = k (1 period before 1st payment)'], ['k', 'number of deferral periods before the ordinary annuity begins']],
      trap: 'If the first payment occurs at year 5, the ordinary annuity anchor P₁ sits at year 4, so k = 4 (NOT 5).',
      intuition: 'Exam shortcut: turn it into an Ordinary Annuity anchored at t = k, then discount P₁ back k periods to t = 0.'
    },
    {
      id: 'econ-annuity-due-p',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Annuity Due (Present Worth)',
      latex: String.raw`P_{\text{due}} = P_{\text{ord}}(1 + i)`,
      fallbackHtml: 'P_due = P_ord · (1 + i)',
      legend: [['P_ord', 'ordinary annuity present worth of n equal payments'], ['(1 + i)', '1-period shift because payments start at t = 0 (beginning of period)']],
      trap: 'Equivalently, peel off the immediate payment at t = 0 and add an ordinary annuity of (n − 1) remaining payments.',
      intuition: 'Every payment arrives one period earlier than in an ordinary annuity, raising present worth by factor (1 + i).'
    },
    {
      id: 'econ-annuity-due-f',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Annuity Due (Future Worth)',
      latex: String.raw`F_{\text{due}} = F_{\text{ord}}(1 + i)`,
      fallbackHtml: 'F_due = F_ord · (1 + i)',
      legend: [['F_ord', 'ordinary annuity future worth of n payments'], ['F_due', 'future worth 1 period after the final payment']],
      trap: 'Each deposit earns one extra period of interest compared to an ordinary annuity.',
      intuition: 'Shifting every deposit one period earlier multiplies the entire accumulated sum by (1 + i).'
    },
    {
      id: 'econ-perpetuity',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Perpetuity (Infinite Annuity)',
      latex: String.raw`P = \frac{R}{i}`,
      fallbackHtml: 'P = R / i',
      legend: [['R', 'equal periodic payment continuing forever (n → ∞)'], ['i', 'periodic interest rate (decimal)']],
      trap: 'Applies ONLY when the first payment starts at t = 1; if immediate at t = 0, add R: P = R + R/i.',
      intuition: 'As n → ∞ in ordinary annuity P, the (1 + i)⁻ⁿ term vanishes to 0, leaving R/i.'
    },
    {
      id: 'econ-uniform-gradient',
      subject: 'eng-econ', topics: ['econ-annuities'], category: '2d', measure: 'length',
      title: 'Uniform Arithmetic Gradient (Present Worth)',
      latex: String.raw`P = \sum_{x=1}^{n}\frac{A \pm G(x - 1)}{(1 + i)^x}`,
      fallbackHtml: 'P = Σ [A ± G(x − 1)] / (1 + i)ˣ',
      legend: [['A', 'base payment at t = 1'], ['G', 'constant arithmetic increment (+G) or decrement (−G) starting at t = 2'], ['±', '+ for increasing gradient (+G/period) · − for decreasing (−G/period)']],
      trap: 'CalTech shortcut: type this summation directly into the Σ key on Canon F-789SGA to avoid memorizing the long closed-form gradient factor!',
      intuition: 'Discounts each linearly growing cash flow A + G(x − 1) individually back to t = 0.'
    },

    // ==================== DEPRECIATION (9 SLIDES) ====================
    {
      id: 'econ-dep-sl',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Straight-Line Annual Depreciation',
      latex: String.raw`D = \frac{FC - SV}{n}`,
      fallbackHtml: 'D = (FC − SV) / n',
      legend: [['FC, SV', 'first cost (installed) and salvage value at end of life'], ['n', 'useful economic life in years']],
      trap: 'Annual depreciation D is constant every year, so accumulated depreciation after m years is simply D_T = m·D.',
      intuition: 'Spreads total depreciable cost (FC − SV) evenly across all n years of service.'
    },
    {
      id: 'econ-book-value',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Asset Book Value at Year m',
      latex: String.raw`BV_m = FC - D_T`,
      fallbackHtml: 'BV_m = FC − D_T',
      legend: [['FC', 'original first cost of the asset'], ['D_T', 'total accumulated depreciation from year 1 through year m']],
      trap: 'Book value never drops below salvage value SV at the end of useful life n.',
      intuition: 'Tracks the remaining undepreciated accounting value of an asset at any intermediate year m.'
    },
    {
      id: 'econ-dep-sf',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Sinking Fund Annual Depreciation',
      latex: String.raw`D = \frac{(FC - SV)i}{(1 + i)^n - 1}`,
      fallbackHtml: 'D = (FC − SV)i / [(1 + i)ⁿ − 1]',
      legend: [['D', 'uniform annual sinking-fund deposit earning interest rate i'], ['FC, SV, n', 'first cost, salvage value, and economic life']],
      trap: 'Accumulated depreciation after m years is the FUTURE worth of m deposits: D_T = D[(1 + i)^m − 1]/i.',
      intuition: 'Sets annual depreciation equal to the sinking-fund deposit whose compounded sum reaches (FC − SV) at year n.'
    },
    {
      id: 'econ-dep-db-rate',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Declining Balance Rate (Matheson)',
      latex: String.raw`k = 1 - \sqrt[n]{\frac{SV}{FC}}`,
      fallbackHtml: 'k = 1 − (SV / FC)^(1/n)',
      legend: [['k', 'constant annual percentage depreciation rate'], ['SV, FC', 'salvage value (MUST be > 0) and first cost']],
      trap: 'Declining Balance CANNOT be used if SV = 0 (since k would become 100%). For Double Declining Balance, use k = 2/n.',
      intuition: 'Solves BV_n = FC(1 − k)ⁿ = SV directly for the fixed annual decay rate k.'
    },
    {
      id: 'econ-dep-db-bv',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'Declining Balance Book Value',
      latex: String.raw`BV_m = FC(1 - k)^m`,
      fallbackHtml: 'BV_m = FC(1 − k)ᵐ',
      legend: [['k', 'declining balance rate (Matheson k or DDB 2/n)'], ['D_m', 'depreciation in year m equals k · BV_(m−1)']],
      trap: 'Depreciation in year m is k times the PREVIOUS year book value (BV_(m−1)), not FC.',
      intuition: 'Reduces book value by a fixed percentage k each year, writing off more value in early years.'
    },
    {
      id: 'econ-dep-soyd-sum',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: "Sum-of-the-Years'-Digits Denominator",
      latex: String.raw`\text{SOYD} = \frac{n(n + 1)}{2}`,
      fallbackHtml: 'SOYD = n(n + 1) / 2',
      legend: [['n', 'useful economic life in years'], ['SOYD', 'sum 1 + 2 + ... + n used as denominator for SOYD fractions']],
      trap: 'Remember the plus sign: n(n + 1)/2, NOT n(n − 1)/2.',
      intuition: 'Gauss arithmetic sum of integers from 1 to n.'
    },
    {
      id: 'econ-dep-soyd-dm',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'SOYD Annual Depreciation (Year m)',
      latex: String.raw`D_m = (FC - SV)\left(\frac{n - m + 1}{\text{SOYD}}\right)`,
      fallbackHtml: 'D_m = (FC − SV)(n − m + 1) / SOYD',
      legend: [['n − m + 1', 'remaining useful years at the START of year m'], ['FC − SV', 'total depreciable basis']],
      trap: 'Year 1 uses numerator n (largest fraction), Year 2 uses (n − 1), down to 1 in the final year.',
      intuition: 'Accelerated method weighting earlier years with larger fractions of depreciable cost.'
    },
    {
      id: 'econ-dep-macrs-y1',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'MACRS Year 1 Depreciation',
      latex: String.raw`D_1 = \frac{FC}{n}`,
      fallbackHtml: 'D₁ = FC / n',
      legend: [['FC', 'full first cost (MACRS always assumes SV = 0)'], ['n', 'MACRS recovery class life']],
      trap: 'Half-year convention cuts Year 1 double-declining rate (2/n) in half to 1/n, and ALWAYS ignores salvage value.',
      intuition: 'Assumes assets enter service mid-year in Year 1, allowing half of a full DDB deduction.'
    },
    {
      id: 'econ-dep-macrs-ym',
      subject: 'eng-econ', topics: ['econ-depreciation'], category: '2d', measure: 'length',
      title: 'MACRS Subsequent Year Depreciation',
      latex: String.raw`D_m = \frac{2}{n}\,BV_{m-1}`,
      fallbackHtml: 'D_m = (2 / n) · BV_(m−1)',
      legend: [['2 / n', 'double-declining factor applied from Year 2 onward'], ['BV_(m−1)', 'book value remaining at the end of the prior year']],
      trap: 'Because of the half-year convention in Year 1, full recovery spans (n + 1) calendar tax years.',
      intuition: 'Applies double-declining balance to the remaining unrecovered book basis.'
    },

    // ==================== BONDS & EVALUATION (7 SLIDES) ====================
    {
      id: 'econ-capital-recovery',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Capital Recovery (Annual Equivalent)',
      latex: String.raw`CR = \frac{(FC - SV)i}{(1 + i)^n - 1} + FC(i)`,
      fallbackHtml: 'CR = (FC − SV)i / [(1 + i)ⁿ − 1] + FC(i)',
      legend: [['First term', 'sinking-fund annual depreciation D'], ['FC(i)', 'annual return / interest on original invested capital']],
      trap: 'Equivalent to (FC − SV)(A/P, i, n) + SV(i). Do NOT add O&M inside CR—O&M is added separately for Total Annual Cost.',
      intuition: 'Annual amount needed to recover depreciable cost plus earn minimum return i on the investment.'
    },
    {
      id: 'econ-capitalized-cost',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Capitalized Cost (Infinite Life)',
      latex: String.raw`CC_\infty = FC + \frac{OM}{i}`,
      fallbackHtml: 'CC∞ = FC + OM / i',
      legend: [['FC', 'initial first cost at t = 0'], ['OM / i', 'perpetuity present worth of infinite annual operating & maintenance costs']],
      trap: 'If the asset must also be replaced every k years at cost CR, add CR / [(1 + i)^k − 1].',
      intuition: 'Total lump sum needed today to build a perpetual structure and fund its upkeep forever.'
    },
    {
      id: 'econ-bond-div',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Periodic Bond Dividend',
      latex: String.raw`A = Fr`,
      fallbackHtml: 'A = F · r',
      legend: [['F', 'par / face value of the bond'], ['r', 'periodic bond coupon rate (NOT the investor yield rate i)']],
      trap: 'ALWAYS use the bond coupon rate r to compute dividend A = Fr, and the investor yield rate i to discount cash flows!',
      intuition: 'Fixed periodic interest check paid by the bond issuer based on face value F.'
    },
    {
      id: 'econ-bond-value',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Bond Valuation (Purchase Price)',
      latex: String.raw`P = A\left[\frac{(1+i)^n - 1}{(1+i)^n i}\right] + \frac{C}{(1 + i)^n}`,
      fallbackHtml: 'P = A[(1+i)ⁿ − 1]/[(1+i)ⁿ i] + C/(1+i)ⁿ',
      legend: [['A', 'periodic coupon dividend (F·r)'], ['C', 'redemption value at maturity (usually par value F)'], ['i, n', 'investor desired yield rate per period and remaining periods']],
      trap: 'Keep bond rate r (for A = Fr) strictly separate from investor yield rate i (for discounting P).',
      intuition: 'Fair price equals present worth of all future coupon checks plus present worth of the redemption lump sum.'
    },
    {
      id: 'econ-annual-cost',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Annual Cost Comparison',
      latex: String.raw`AC = D + FC(i) + OM`,
      fallbackHtml: 'AC = Dep. + FC(i) + OM',
      legend: [['D + FC(i)', 'annual capital recovery (depreciation + interest on investment)'], ['OM', 'annual operating, maintenance, taxes, and insurance']],
      trap: 'Select the alternative with the LOWEST total Annual Cost AC (or highest Rate of Return ROR = Net Profit / Investment).',
      intuition: 'Normalizes alternatives with different lifespans into a single comparable yearly cost.'
    },
    {
      id: 'econ-bc-ratio',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Benefit–Cost Ratio',
      latex: String.raw`\frac{B}{C} = \frac{B - OM}{C_{\text{ann}}}`,
      fallbackHtml: 'B / C = (B − OM) / C_ann',
      legend: [['B − OM', 'net annual public benefits minus annual operating & maintenance costs'], ['C_ann', 'equivalent annual capital cost of the project']],
      trap: 'A public project is economically justified if and only if B/C ≥ 1.0.',
      intuition: 'Measures net annual benefits delivered per peso of annualized capital expenditure.'
    },
    {
      id: 'econ-payback',
      subject: 'eng-econ', topics: ['econ-eval'], category: '2d', measure: 'length',
      title: 'Simple Payback Period',
      latex: String.raw`n_{\text{pb}} = \frac{FC}{\text{Net Annual Inflow}}`,
      fallbackHtml: 'Payback = FC / Net Annual Inflow',
      legend: [['FC', 'initial capital investment'], ['Net Annual Inflow', 'gross annual revenue minus annual O&M expenses']],
      trap: 'Always use NET annual cash inflow (Revenue − Annual O&M), never gross revenue alone.',
      intuition: 'Counts how many years of net operating cash flow are required to recover the upfront investment.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== 1-TO-1 FORMULA-MATCHED SVG DIAGRAMS (36) ====================
  if (!window.MeslDiagrams) return;

  const flowCard = (left, op, right, foot, colKey = 'accent') => (p, { wrap, box, arrow, mono }) => {
    const c = p[colKey] || p.accent;
    const cs = p[colKey + 'Soft'] || p.accentSoft;
    const ak = colKey === 'sage' ? 's' : 'a';
    return wrap(
      box(56, 152, 184, 84, left[0], { sub: left[1] }) +
      arrow(248, 194, 344, 194, ak, 2.6) +
      mono(296, 178, op, c, 13) +
      box(352, 152, 192, 84, right[0], { fill: cs, border: c, color: c, sub: right[1] }) +
      mono(300, 316, foot, p.muted, 12.5)
    );
  };

  window.MeslDiagrams.register({
    'econ-simple-interest': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.5, 'n/2', 'below'], [1, 'n yrs', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 84, label: 'P', color: 'k', anchor: 'start', ox: -8 },
        { frac: 1, dir: 'up', len: 74, label: 'Interest I', color: 'a', anchor: 'end', ox: 8 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Simple rate i over n yrs', color: 'a' }],
      note: 'Linear interest earned strictly on principal P'
    }),

    'econ-simple-future': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [1, 'n yrs', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 84, label: 'P', color: 'k', anchor: 'start', ox: -8 },
        { frac: 1, dir: 'up', len: 104, label: 'F = P + I', color: 's', anchor: 'end', ox: 8 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Factor (1 + in)', color: 's' }],
      note: 'Future accumulated worth under simple interest'
    }),

    'econ-discount-amt': (p, { cashFlow }) => cashFlow({
      ticks: [[0, 't = 0', 'below'], [1, 'Maturity', 'above']],
      arrows: [
        { frac: 0, dir: 'up', len: 82, label: 'Proceeds A', color: 's', anchor: 'start', ox: -10 },
        { frac: 1, dir: 'down', len: 104, label: 'Face Value O', color: 'a', anchor: 'end', ox: 10 }
      ],
      arcs: [{ from: 0.96, to: 0.04, side: 'top', label: 'Discount D deducted', color: 'a' }],
      note: 'Upfront bank discount amount D = O − A'
    }),

    'econ-discount-rate': flowCard(['Discount D', 'O − A'], '÷ O', ['Rate d', 'Fraction of O'], 'Bank discount rate divides by maturity face value O'),

    'econ-compound-future': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.33, '1', 'below'], [0.66, '2', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 82, label: 'P', color: 'k', anchor: 'start', ox: -8 },
        { frac: 1, dir: 'up', len: 108, label: 'F', color: 's', anchor: 'end', ox: 8 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Compound n periods @ i', color: 's' }],
      note: 'Single-payment compound future worth F'
    }),

    'econ-compound-present': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.5, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 82, label: 'P', color: 'a', anchor: 'start', ox: -8 },
        { frac: 1, dir: 'up', len: 108, label: 'F', color: 'k', anchor: 'end', ox: 8 }
      ],
      arcs: [{ from: 0.96, to: 0.04, side: 'top', label: 'Discount n periods @ i', color: 'a' }],
      note: 'Single-payment compound present worth P'
    }),

    'econ-effective-rate': flowCard(['Nominal i_n', 'm periods/yr'], 'compound', ['Effective i_e', 'True annual %'], 'Compounding m times per year raises effective annual rate', 'sage'),

    'econ-continuous-future': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [1, 'n yrs', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 82, label: 'P', color: 'k', anchor: 'start', ox: -8 },
        { frac: 1, dir: 'up', len: 108, label: 'F', color: 's', anchor: 'end', ox: 8 }
      ],
      arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Continuous growth (m → ∞)', color: 's' }],
      note: 'Continuous compounding future worth F = P e^(in)'
    }),

    'econ-continuous-eff': flowCard(['Nominal i', 'm → ∞'], 'eⁱ − 1', ['Effective i_e', 'Annual yield'], 'Limiting effective annual rate as m approaches infinity'),

    'econ-decreasing-value': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 76, sy = v => 324 - v * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 'Periods n', 'Value') +
        curve(t => [t, Math.pow(0.72, t)], 0, 5, 50, sx, sy, p.accent, 3) +
        mono(94, sy(1) + 4, 'P', p.stroke, 13, 'end') +
        mono(484, sy(Math.pow(0.72, 5)) - 14, 'F (decay @ i)', p.accent, 13, 'end')
      );
    },

    'econ-breakeven': (p, { wrap, axes, mono }) => wrap(
      axes(104, 322, 74, 524, 68, 348, 'Units Q', '₱') +
      `<line x1="104" y1="322" x2="496" y2="96" stroke="${p.sage}" stroke-width="2.8"/>
       <line x1="104" y1="246" x2="496" y2="154" stroke="${p.accent}" stroke-width="2.8"/>
       <circle cx="298" cy="204" r="7" fill="${p.stroke}"/>` +
      mono(496, 84, 'Income I', p.sage, 12.5, 'end') +
      mono(496, 184, 'VC + FC', p.accent, 12.5, 'end') +
      mono(298, 174, 'Break-Even', p.stroke, 12.5)
    ),

    'econ-ord-annuity-p': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, '2', 'below'], [0.66, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 98, label: 'P', color: 'a', anchor: 'start', ox: -8 },
        { frac: 0.22, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.44, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 1, dir: 'up', len: 64, label: 'R', color: 's' }
      ],
      note: 'Ordinary Annuity Present Worth P sits at t = 0'
    }),

    'econ-ord-annuity-f': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'below'], [0.22, '1', 'above'], [0.44, '2', 'above'], [0.66, '...', 'above'], [1, 'n', 'above']],
      arrows: [
        { frac: 0.22, dir: 'down', len: 60, label: 'R', color: 'k' },
        { frac: 0.44, dir: 'down', len: 60, label: 'R', color: 'k' },
        { frac: 1, dir: 'down', len: 60, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 98, label: 'F', color: 's', anchor: 'end', ox: 8 }
      ],
      note: 'Ordinary Annuity Future Worth F lands on period n'
    }),

    'econ-cont-annuity-p': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, '2', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 98, label: 'P', color: 'a', anchor: 'start', ox: -8 },
        { frac: 0.22, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.44, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 1, dir: 'up', len: 64, label: 'R', color: 's' }
      ],
      arcs: [{ from: 0.96, to: 0.04, side: 'top', label: 'Continuous rate i (eⁱ)', color: 'a' }],
      note: 'Discrete payments R discounted under continuous compounding'
    }),

    'econ-cont-annuity-f': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'below'], [0.22, '1', 'above'], [0.44, '2', 'above'], [1, 'n', 'above']],
      arrows: [
        { frac: 0.22, dir: 'down', len: 60, label: 'R', color: 'k' },
        { frac: 0.44, dir: 'down', len: 60, label: 'R', color: 'k' },
        { frac: 1, dir: 'down', len: 60, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 98, label: 'F', color: 's', anchor: 'end', ox: 8 }
      ],
      arcs: [{ from: 0.22, to: 0.96, side: 'top', label: 'Continuous rate i (eⁱ)', color: 's' }],
      note: 'Discrete payments R compounded continuously to period n'
    }),

    'econ-deferred-annuity': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'above'], [0.44, 'k', 'above'], [0.62, 'k+1', 'above'], [0.80, 'k+2', 'above'], [1, 'k+n', 'above']],
      arrows: [
        { frac: 0, dir: 'down', len: 92, label: 'P', color: 'a', anchor: 'start', ox: -8 },
        { frac: 0.44, dir: 'down', len: 68, label: 'P₁', color: 's', dashed: true },
        { frac: 0.62, dir: 'up', len: 62, label: 'R', color: 'k' },
        { frac: 0.80, dir: 'up', len: 62, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 62, label: 'R', color: 'k' }
      ],
      arcs: [{ from: 0.44, to: 0.04, side: 'top', label: 'Discount k periods', color: 'a' }],
      note: 'Discount ordinary annuity anchor P₁ back k periods to t = 0'
    }),

    'econ-annuity-due-p': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.25, '1', 'below'], [0.50, '2', 'below'], [1, 'n−1', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 94, label: 'P_due', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.25, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.50, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 1, dir: 'up', len: 64, label: 'R', color: 's' }
      ],
      note: 'Payments start at t = 0 · Present worth P_due = P_ord(1 + i)'
    }),

    'econ-annuity-due-f': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.25, '1', 'above'], [0.50, '2', 'above'], [0.75, 'n−1', 'above'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 62, label: 'R', color: 'k' },
        { frac: 0.25, dir: 'down', len: 62, label: 'R', color: 'k' },
        { frac: 0.50, dir: 'down', len: 62, label: 'R', color: 'k' },
        { frac: 0.75, dir: 'down', len: 62, label: 'R', color: 'k' },
        { frac: 1, dir: 'up', len: 98, label: 'F_due', color: 's', anchor: 'end', ox: 10 }
      ],
      note: 'Future worth F_due sits 1 period after the final payment'
    }),

    'econ-perpetuity': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, '2', 'below'], [0.66, '3', 'below'], [0.92, '∞', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 96, label: 'P', color: 'a', anchor: 'start', ox: -8 },
        { frac: 0.22, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.44, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.66, dir: 'up', len: 64, label: 'R', color: 's' },
        { frac: 0.92, dir: 'up', len: 64, label: 'R ···', color: 's', dashed: true }
      ],
      note: 'Infinite uniform series (n → ∞)'
    }),

    'econ-uniform-gradient': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.25, '1', 'below'], [0.50, '2', 'below'], [0.75, '3', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 94, label: 'P', color: 'a', anchor: 'start', ox: -8 },
        { frac: 0.25, dir: 'up', len: 42, label: 'A', color: 's' },
        { frac: 0.50, dir: 'up', len: 64, label: 'A+G', color: 's' },
        { frac: 0.75, dir: 'up', len: 86, label: 'A+2G', color: 's' },
        { frac: 1, dir: 'up', len: 108, label: 'A+(n−1)G', color: 's', anchor: 'end', ox: 10 }
      ],
      note: '+ : increasing (+G / period)  ·  − : decreasing (−G / period)'
    }),

    'econ-dep-sl': (p, { wrap, axes, mono }) => wrap(
      axes(104, 324, 74, 524, 72, 350, 'Year', 'Value') +
      `<line x1="104" y1="114" x2="484" y2="286" stroke="${p.accent}" stroke-width="3"/>
       <circle cx="104" cy="114" r="5" fill="${p.stroke}"/><circle cx="484" cy="286" r="5" fill="${p.accent}"/>` +
      mono(94, 118, 'FC', p.stroke, 13, 'end') + mono(484, 268, 'SV (yr n)', p.accent, 12.5, 'end') +
      mono(310, 178, 'Constant slope −D / yr', p.accent, 13)
    ),

    'econ-book-value': flowCard(['First Cost FC', 't = 0'], '− D_T', ['Book Value BV_m', 'At year m'], 'Remaining undepreciated value after m years', 'sage'),

    'econ-dep-sf': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 76, sy = v => 324 - v * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 'Year', 'BV') +
        curve(t => [t, 1 - 0.82 * (Math.pow(1.18, t) - 1) / (Math.pow(1.18, 5) - 1)], 0, 5, 50, sx, sy, p.sage, 3) +
        mono(94, sy(1) + 4, 'FC', p.stroke, 13, 'end') + mono(484, sy(0.18) - 18, 'SV', p.sage, 13, 'end') +
        mono(356, 152, 'Sinking Fund Curve (interest i)', p.sage, 12.5)
      );
    },

    'econ-dep-db-rate': flowCard(['Ratio SV / FC', 'SV > 0'], 'nth root', ['Rate k', 'Fixed % / yr'], 'Matheson declining balance percentage rate k'),

    'econ-dep-db-bv': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 76, sy = v => 324 - v * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 'Year m', 'BV_m') +
        curve(t => [t, Math.pow(0.70, t)], 0, 5, 50, sx, sy, p.accent, 3) +
        mono(94, sy(1) + 4, 'FC', p.stroke, 13, 'end') + mono(346, 174, 'Exponential decay (1 − k)ᵐ', p.accent, 13)
      );
    },

    'econ-dep-soyd-sum': flowCard(['Years 1..n', '1 + 2 + ... + n'], 'sum', ['SOYD', 'n(n + 1) / 2'], 'Denominator for Sum-of-the-Years-Digits fractions', 'sage'),

    'econ-dep-soyd-dm': (p, { wrap, mono }) => {
      const hs = [180, 144, 108, 72, 36];
      let inner = `<line x1="88" y1="322" x2="512" y2="322" stroke="${p.stroke}" stroke-width="2.2"/>`;
      hs.forEach((bh, i) => {
        const x = 114 + i * 78, y = 322 - bh;
        inner += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${i === 0 ? p.accentSoft : p.well}" stroke="${i === 0 ? p.accent : p.stroke}" stroke-width="1.8"/>`
          + mono(x + 27, 344, `Yr ${i + 1}`, p.muted, 11.5);
      });
      return wrap(inner + mono(300, 96, 'SOYD Depreciation decreases linearly each year', p.accent, 13));
    },

    'econ-dep-macrs-y1': flowCard(['First Cost FC', 'SV = 0'], '÷ n', ['Year 1 Dep. D₁', 'Half-year rule'], 'MACRS Year 1 applies half of the 2/n DDB rate'),
    'econ-dep-macrs-ym': flowCard(['Prior BV_(m−1)', 'Year m ≥ 2'], '× (2 / n)', ['MACRS Dep. D_m', 'DDB Rate'], 'Double-declining rate applied to remaining book basis', 'sage'),

    'econ-capital-recovery': (p, { wrap, box, mono }) => wrap(
      box(56, 152, 206, 84, 'Sinking Fund Dep.', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: '(FC−SV)i / [(1+i)ⁿ−1]' }) +
      mono(300, 198, '+', p.stroke, 24) +
      box(338, 152, 206, 84, 'Interest on FC', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'FC · i' }) +
      mono(300, 316, 'Annual Capital Recovery CR', p.stroke, 13.5)
    ),

    'econ-capitalized-cost': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.28, '1', 'above'], [0.56, '2', 'above'], [0.88, '∞', 'above']],
      arrows: [
        { frac: 0, dir: 'down', len: 102, label: 'FC', color: 'a', anchor: 'start', ox: -8 },
        { frac: 0.28, dir: 'down', len: 56, label: 'OM', color: 'k' },
        { frac: 0.56, dir: 'down', len: 56, label: 'OM', color: 'k' },
        { frac: 0.88, dir: 'down', len: 56, label: 'OM ···', color: 'k', dashed: true }
      ],
      note: 'Capitalized Cost CC∞ = FC + perpetuity OM / i'
    }),

    'econ-bond-div': flowCard(['Face Value F', 'Par value'], '× bond rate r', ['Dividend A', 'Periodic check'], 'Bond coupon payment uses bond rate r (not yield i)', 'sage'),

    'econ-bond-value': (p, { cashFlow }) => cashFlow({
      ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, '2', 'below'], [0.66, '...', 'below'], [1, 'n', 'below']],
      arrows: [
        { frac: 0, dir: 'down', len: 96, label: 'Price P', color: 'a', anchor: 'start', ox: -10 },
        { frac: 0.22, dir: 'up', len: 52, label: 'A', color: 's' },
        { frac: 0.44, dir: 'up', len: 52, label: 'A', color: 's' },
        { frac: 1, dir: 'up', len: 104, label: 'C + A', color: 's', anchor: 'end', ox: 10 }
      ],
      note: 'PW of dividends A + PW of redemption C discounted at yield i'
    }),

    'econ-annual-cost': (p, { wrap, box, mono }) => wrap(
      box(46, 152, 148, 84, 'Dep. D', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
      mono(210, 198, '+', p.stroke, 22) +
      box(226, 152, 148, 84, 'FC(i)', { fill: p.ochreSoft, border: p.ochre, color: p.ochre }) +
      mono(390, 198, '+', p.stroke, 22) +
      box(406, 152, 148, 84, 'OM', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
      mono(300, 316, 'Total Equivalent Annual Cost (AC)', p.stroke, 13.5)
    ),

    'econ-bc-ratio': flowCard(['Net Benefit', 'B − OM'], '÷ C_ann', ['B / C Ratio', 'Justified if ≥ 1'], 'Public project benefit-to-cost ratio', 'sage'),
    'econ-payback':  flowCard(['First Cost FC', 'Initial outlay'], '÷ Net Inflow', ['Payback n_pb', 'Years to recover'], 'Years required for net annual inflows to recover FC')
  });
})();

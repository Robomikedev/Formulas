// Lesson Plans — Module 3 Overhaul (Units 5 & 6: Conceptual Diagrams, Concise Rules, Non-Spoiler Toy Examples)
if (window.LessonPlans) {
  window.LessonPlans.registerLessons([
    // ==================== LESSON 13: COUNTING, PERMUTATIONS & COMBINATIONS ====================
    {
      id: 'l-prob-counting',
      unitId: 'u5-prob-stat',
      subject: 'math',
      order: 1,
      title: 'Counting, Permutations & Combinations',
      formulaTopics: ['prob-stat'],
      problemTopics: ['Prob & Stat'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Permutations vs. Combinations',
          points: [
            String.raw`Does swapping two picks change the outcome? Yes → **Permutations**; No → **Combinations**.`,
            String.raw`Combinations divide permutations by $r!$ to remove duplicate re-orderings.`,
            String.raw`Multiply choices across independent slots: $N = m_1 \cdot m_2 \cdots m_k$.`
          ],
          formula: [
            String.raw`{}_nP_r = \frac{n!}{(n - r)!}`,
            String.raw`{}_nC_r = \frac{n!}{r!(n - r)!}`
          ],
          example: {
            prompt: String.raw`Pick $2$ items from $\{A, B, C, D\}$: ordered pairs vs. unordered groups.`,
            work: [String.raw`{}_4P_2 = 4 \times 3 = 12,\qquad {}_4C_2 = \frac{12}{2!} = 6`],
            answer: '12 perm, 6 comb'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Order Matters vs. Order Ignored', p.stroke, 15) +
            h.box(50, 96, 224, 148, 'Permutations  P(n, r)', { sub: 'AB ≠ BA (order counts)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.arrow(280, 170, 320, 170, 'k', 2.4) +
            h.mono(300, 154, '÷ r!', p.stroke, 13) +
            h.box(326, 96, 224, 148, 'Combinations  C(n, r)', { sub: '{A, B} = {B, A} (group only)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 304, 'Divide ordered count by r! to collapse duplicate orderings', { fill: p.surface, border: p.stroke, size: 11.5 })
          )
        },
        {
          tag: 'Special Cases',
          title: 'Repeated Items & Circular Seating',
          points: [
            String.raw`For identical repeated items, divide $n!$ by each repeated group’s factorial.`,
            String.raw`Around a circle (no fixed start), lock $1$ position: $(n - 1)!$ ways.`,
            String.raw`For reversible rings or keychains, divide again by $2$: $\frac{(n - 1)!}{2}$.`
          ],
          formula: [
            String.raw`P_{\text{rep}} = \frac{n!}{n_1!\,n_2!\,\cdots\,n_k!}`,
            String.raw`P_{\text{circle}} = (n - 1)!`
          ],
          example: {
            prompt: String.raw`Arrangements of **BOOK** ($n = 4$, two **O**’s) and seating $4$ people around a table.`,
            work: [String.raw`P_{\text{BOOK}} = \frac{4!}{2!} = 12,\qquad P_{\text{table}} = (4 - 1)! = 6`],
            answer: '12 words; 6 seatings'
          },
          visual: (p, h) => {
            const cx = 440, cy = 195, R = 64;
            let seats = '';
            for (let i = 0; i < 4; i++) {
              const a = -Math.PI / 2 + (i * Math.PI) / 2;
              const sx = cx + (R + 22) * Math.cos(a), sy = cy + (R + 22) * Math.sin(a);
              const isLock = i === 0;
              seats += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="14" fill="${isLock ? p.accentSoft : p.sageSoft}" stroke="${isLock ? p.accent : p.sage}" stroke-width="2"/>` +
                h.mono(sx.toFixed(1), (sy + 4).toFixed(1), isLock ? '1' : String(i + 1), isLock ? p.accent : p.sage, 12);
            }
            return h.wrap(
              h.txt(165, 58, 'Repeated Identical Items', p.accent, 14) +
              h.box(58, 125, 48, 52, 'A', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
              h.box(114, 125, 48, 52, 'A', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
              h.box(170, 125, 48, 52, 'B', { border: p.stroke }) +
              h.box(226, 125, 48, 52, 'C', { border: p.stroke }) +
              h.mono(165, 214, 'Swapping A ↔ A is identical', p.muted, 12) +
              h.pill(165, 326, 'Divide n! by n₁! · n₂! ...', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
              h.txt(440, 58, 'Circular Arrangement', p.sage, 14) +
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
              seats +
              h.mono(cx, cy + 4, 'Fix #1', p.muted, 12) +
              h.pill(440, 326, 'Arrange rest: (n − 1)!', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          }
        },
        {
          tag: 'Decision Guide',
          title: 'Choosing the Right Counting Rule',
          points: [
            String.raw`Scan for **clue words** before pressing ` + '`nPr`' + String.raw` or ` + '`nCr`' + String.raw`.`,
            String.raw`Ranks, codes, and words need order; committees, hands, and subsets do not.`
          ],
          formula: [String.raw`0! = 1,\qquad {}_nC_r = {}_nC_{n - r}`],
          example: {
            prompt: String.raw`Choose a $2$-person committee from $6$ candidates.`,
            work: [String.raw`{}_6C_2 = \frac{6 \times 5}{2!} = 15`],
            answer: '15 committees'
          },
          table: {
            caption: 'Counting Rule Lookup',
            headers: ['Clue Words', 'Order?', 'Formula'],
            rows: [
              ['rank, code, pin, arrange', 'Yes', '$P(n, r) = \\frac{n!}{(n-r)!}$'],
              ['word with repeated letters', 'Yes (repeats)', '$\\frac{n!}{n_1!n_2!\\cdots}$'],
              ['round table / circle', 'Circular', '$(n - 1)!$'],
              ['choose, committee, subset', 'No', '$C(n, r) = \\frac{n!}{r!(n-r)!}$']
            ],
            highlightRow: 3
          },
          takeaway: String.raw`Check whether **repetition is allowed** ($n^r$) or **distinct picks** ($P(n, r)$).`
        }
      ]
    },

    // ==================== LESSON 14: PROBABILITY RULES, COMPLEMENTS & BINOMIAL ====================
    {
      id: 'l-prob-rules',
      unitId: 'u5-prob-stat',
      subject: 'math',
      order: 2,
      title: 'Probability Rules, Complements & Binomial',
      formulaTopics: ['prob-stat'],
      problemTopics: ['Prob & Stat'],
      cards: [
        {
          tag: 'OR Rule',
          title: 'Addition Rule & Mutually Exclusive Events',
          points: [
            String.raw`**OR** adds probabilities, then **subtracts the overlap** $P(A \cap B)$.`,
            String.raw`If $A$ and $B$ cannot occur together (mutually exclusive), $P(A \cap B) = 0$.`,
            String.raw`Every probability stays between $0$ (impossible) and $1$ (certain).`
          ],
          formula: [String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`],
          example: {
            prompt: String.raw`Roll a fair $6$-sided die. Find $P(\text{even or } > 4)$.`,
            work: [String.raw`P = \frac{3}{6} + \frac{2}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3}`],
            answer: '2/3'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 40, 'Addition Rule: Avoid Double-Counting Overlap', p.stroke, 14.5) +
            `<circle cx="235" cy="198" r="98" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            `<circle cx="365" cy="198" r="98" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            h.mono(185, 202, 'P(A)', p.accent, 17) +
            h.mono(415, 202, 'P(B)', p.sage, 17) +
            h.pill(300, 198, 'A ∩ B', { fill: p.surface, border: p.stroke, size: 12 }) +
            h.pill(300, 342, 'If circles do not overlap → mutually exclusive (overlap = 0)', { fill: p.surface, border: p.grid, size: 11.5 })
          )
        },
        {
          tag: 'AND Rule',
          title: 'Independent vs. Dependent Draws',
          points: [
            String.raw`**AND** multiplies probabilities across sequential events.`,
            String.raw`Without replacement, shrink both numerator and denominator after each draw.`,
            String.raw`**Exactly one** of $A$ or $B$ succeeds: $P(A)q_B + q_A P(B)$.`
          ],
          formula: [
            String.raw`P(A \cap B) = P(A)\cdot P(B \mid A)`,
            String.raw`P(\text{exact one}) = P(A)(1 - P(B)) + (1 - P(A))P(B)`
          ],
          example: {
            prompt: String.raw`Box has $3$ blue and $2$ green pens. Draw $2$ without replacement; find $P(\text{both blue})$.`,
            work: [String.raw`P = \frac{3}{5} \times \frac{2}{4} = \frac{6}{20} = \frac{3}{10}`],
            answer: '3/10 (0.30)'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Multiply Along Branches · Add Separate Paths', p.stroke, 14.5) +
            h.dot(86, 200, p.stroke, 6) +
            `<line x1="86" y1="200" x2="235" y2="122" stroke="${p.sage}" stroke-width="2.6"/>` +
            `<line x1="86" y1="200" x2="235" y2="278" stroke="${p.accent}" stroke-width="2.4"/>` +
            `<line x1="235" y1="122" x2="405" y2="86" stroke="${p.sage}" stroke-width="2.6"/>` +
            `<line x1="235" y1="122" x2="405" y2="158" stroke="${p.grid}" stroke-width="2"/>` +
            `<line x1="235" y1="278" x2="405" y2="242" stroke="${p.grid}" stroke-width="2"/>` +
            `<line x1="235" y1="278" x2="405" y2="314" stroke="${p.accent}" stroke-width="2.4"/>` +
            h.mono(150, 142, 'P(A)', p.sage, 12.5) +
            h.mono(150, 268, "P(A')", p.accent, 12.5) +
            h.mono(320, 88, 'P(B|A)', p.sage, 12) +
            h.mono(320, 320, "P(B'|A')", p.accent, 12) +
            h.pill(488, 86, 'P(A)·P(B|A)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
            h.pill(488, 158, "P(A)·P(B'|A)", { fill: p.surface, border: p.grid, size: 11 }) +
            h.pill(488, 242, "P(A')·P(B|A')", { fill: p.surface, border: p.grid, size: 11 }) +
            h.pill(488, 314, "P(A')·P(B'|A')", { fill: p.surface, border: p.accent, color: p.accent, size: 11 })
          )
        },
        {
          tag: 'Repeated Trials',
          title: '"At Least One" & Binomial Trials',
          points: [
            String.raw`For **"at least one"**, flip to the complement: $1 - P(\text{all fail})$.`,
            String.raw`For exactly $k$ successes in $n$ independent trials, apply the **Binomial** formula.`,
            String.raw`Always verify $p + q = 1$ before substituting.`
          ],
          formula: [
            String.raw`P(\ge 1) = 1 - q^n`,
            String.raw`P(X = k) = {}_nC_k\,p^k q^{n - k}`
          ],
          example: {
            prompt: String.raw`Flip a fair coin $3$ times ($p = q = 0.5$). Find $P(\ge 1\text{ Head})$ and $P(2\text{ Heads})$.`,
            work: [
              String.raw`P(\ge 1) = 1 - (0.5)^3 = \frac{7}{8}`,
              String.raw`P(2) = {}_3C_2(0.5)^2(0.5)^1 = \frac{3}{8}`
            ],
            answer: '7/8 and 3/8'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Complement Split: Total Probability = 1', p.stroke, 15) +
            `<rect x="70" y="135" width="125" height="84" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            `<rect x="203" y="135" width="327" height="84" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            h.mono(132.5, 174, '0 Hits', p.accent, 14) + h.mono(132.5, 198, 'qⁿ', p.accent, 15) +
            h.mono(366.5, 174, 'At Least One Hit (1, 2, ..., n)', p.sage, 13.5) + h.mono(366.5, 198, '1 − qⁿ', p.sage, 15) +
            h.dimLine(70, 260, 530, 260, 'All Outcomes Sum to 1.00', { kind: 'k', oy: 22 })
          ),
          takeaway: String.raw`Never multiply $n \cdot p$ for "at least one"—use $1 - q^n$.`
        }
      ]
    },

    // ==================== LESSON 15: STATISTICS: MEAN, MEDIAN, MODE & RMS ====================
    {
      id: 'l-stat-averages',
      unitId: 'u5-prob-stat',
      subject: 'math',
      order: 3,
      title: 'Statistics: Mean, Median & RMS',
      formulaTopics: ['prob-stat'],
      problemTopics: ['Prob & Stat'],
      cards: [
        {
          tag: 'Mean & Median',
          title: 'Arithmetic Mean vs. Median',
          points: [
            String.raw`**Mean** ($\bar{x}$) is the balance point: sum all values, divide by $n$.`,
            String.raw`**Median** is the middle of a **sorted** list (average the middle two if $n$ is even).`,
            String.raw`Extreme outliers pull the mean strongly but barely shift the median.`
          ],
          formula: [
            String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
            String.raw`\text{Even }n:\; \text{Median} = \frac{x_{n/2} + x_{n/2 + 1}}{2}`
          ],
          example: {
            prompt: String.raw`Find the mean and median of $\{2, 4, 6, 12\}$.`,
            work: [String.raw`\bar{x} = \frac{24}{4} = 6,\qquad \text{Median} = \frac{4 + 6}{2} = 5`],
            answer: 'Mean = 6, Med = 5'
          },
          visual: (p, h) => {
            const labels = ['x₁', 'x₂', 'x₃', 'x₄', 'x₅', 'x₆'];
            let tiles = '';
            labels.forEach((lbl, i) => {
              const x = 68 + i * 78;
              const mid = i === 2 || i === 3;
              tiles += `<rect x="${x}" y="140" width="66" height="62" rx="8" fill="${mid ? p.accentSoft : p.well}" stroke="${mid ? p.accent : p.grid}" stroke-width="${mid ? 2.4 : 1.6}"/>` +
                h.mono(x + 33, 177, lbl, mid ? p.accent : p.muted, 16);
            });
            return h.wrap(
              h.txt(300, 74, 'Sorted Ascending: x₁ ≤ x₂ ≤ ... ≤ xₙ', p.stroke, 15) +
              tiles +
              h.pill(300, 266, 'Even n → Average the 2 middle tiles', { fill: p.surface, border: p.accent, color: p.accent }) +
              h.mono(300, 314, 'Odd n → Single center tile x_(n+1)/2', p.muted, 12.5)
            );
          },
          takeaway: String.raw`Always **sort the data** ascending before picking the median.`
        },
        {
          tag: 'RMS & Spread',
          title: 'Root Mean Square & Standard Deviation',
          points: [
            String.raw`Read **RMS** backward: **Square** each value → take **Mean** → take **Root**.`,
            String.raw`**Variance** averages squared deviations from $\bar{x}$; $\sigma = \sqrt{\text{variance}}$.`,
            String.raw`Squaring weights large values heavier, so $\text{RMS} \ge \bar{x}$ for positive data.`
          ],
          formula: [
            String.raw`\text{RMS} = \sqrt{\frac{1}{n}\sum_{i=1}^{n} x_i^2}`,
            String.raw`\sigma = \sqrt{\frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2}`
          ],
          example: {
            prompt: String.raw`Compute the RMS of $\{3, 4\}$.`,
            work: [String.raw`\text{RMS} = \sqrt{\frac{3^2 + 4^2}{2}} = \sqrt{12.5} \approx 3.54`],
            answer: '3.54'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'RMS Pipeline: Read Right-to-Left', p.stroke, 15) +
            h.box(46, 138, 145, 78, '1. Square', { sub: 'x₁², x₂², ..., xₙ²', border: p.accent, color: p.accent }) +
            h.arrow(196, 177, 224, 177, 'k', 2) +
            h.box(228, 138, 145, 78, '2. Mean', { sub: 'Σxᵢ² ÷ n', border: p.ochre, color: p.ochre }) +
            h.arrow(378, 177, 406, 177, 'k', 2) +
            h.box(410, 138, 145, 78, '3. Root', { sub: '√(Mean)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 286, 'Sanity Check: RMS ≥ Arithmetic Mean', { fill: p.surface, border: p.sage, color: p.sage })
          )
        },
        {
          tag: 'Comparison',
          title: 'All 4 Averages Compared',
          points: [
            String.raw`**Mode** is the most frequent value (a dataset may have none or several).`,
            String.raw`**Geometric mean** averages growth multipliers; **Harmonic mean** averages rates.`,
            String.raw`For distinct positive data: $\text{HM} < \text{GM} < \text{AM} < \text{RMS}$.`
          ],
          formula: [
            String.raw`\text{GM} = \sqrt[n]{x_1 x_2 \cdots x_n}`,
            String.raw`\text{HM} = \frac{n}{\sum (1/x_i)}`
          ],
          example: {
            prompt: String.raw`Compare AM and GM of $4$ and $9$.`,
            work: [String.raw`\text{AM} = \frac{4 + 9}{2} = 6.5,\qquad \text{GM} = \sqrt{4 \times 9} = 6`],
            answer: 'AM = 6.5, GM = 6'
          },
          table: {
            caption: 'When to Use Each Average',
            headers: ['Average', 'Formula', 'Best For'],
            rows: [
              ['Arithmetic (AM)', '$\\frac{1}{n}\\sum x_i$', 'Additive quantities'],
              ['Median', 'Middle sorted item', 'Skewed data / outliers'],
              ['Geometric (GM)', '$\\sqrt[n]{\\prod x_i}$', 'Growth factors & ratios'],
              ['RMS', '$\\sqrt{\\frac{1}{n}\\sum x_i^2}$', 'AC waves & energy']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== LESSON 16: INTEREST, BANK DISCOUNT & FOCAL DATES ====================
    {
      id: 'l-econ-interest',
      unitId: 'u6-econ-sci',
      subject: 'math',
      order: 1,
      title: 'Interest, Bank Discount & Focal Dates',
      formulaTopics: ['econ-interest'],
      problemTopics: ['Eng Econ'],
      cards: [
        {
          tag: 'Simple & Discount',
          title: 'Simple Interest vs. Rate of Discount',
          points: [
            String.raw`Simple interest grows linearly: $F = P(1 + in)$ with $n$ in **years**.`,
            String.raw`Convert months via $n = \text{mo}/12$; ordinary simple interest uses $360$ days/yr.`,
            String.raw`**Discount rate** $d$ divides interest by future value $F$, not cash received $P$.`
          ],
          formula: [
            String.raw`F = P(1 + in)`,
            String.raw`d = \frac{F - P}{F},\qquad i = \frac{d}{1 - d}`
          ],
          example: {
            prompt: String.raw`Borrow P1,000 for $6$ months ($0.5\text{ yr}$) at $10\%$ simple interest. Find $F$.`,
            work: [String.raw`F = 1000\big(1 + 0.10(0.5)\big) = \text{P}1,050`],
            answer: 'P1,050'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Simple Interest & Discount Timeline', p.stroke, 15) +
            h.cashFlow({
              ticks: [[0, 't = 0'], [0.5, 'n / 2'], [1, 'n years']],
              arrows: [
                { frac: 0, dir: 'down', len: 74, label: 'P (Present)', color: 'a' },
                { frac: 1, dir: 'up', len: 102, label: 'F = P(1+in)', color: 's' }
              ],
              note: 'Interest rate i = (F − P)/P  ·  Discount rate d = (F − P)/F'
            })
          ),
          takeaway: String.raw`Never confuse discount rate $d = D/F$ with interest rate $i = D/P$.`
        },
        {
          tag: 'Compounding',
          title: 'Compound & Continuous Compounding',
          points: [
            String.raw`Match period rate $i = r/m$ and periods $n = m \cdot t$ to frequency $m$.`,
            String.raw`Move money **forward** with $(1 + i)^{+n}$; move **backward** with $(1 + i)^{-n}$.`,
            String.raw`Continuous compounding ($m \to \infty$) replaces $(1 + r/m)^{mt}$ with $e^{rt}$.`
          ],
          formula: [
            String.raw`F = P(1 + i)^n,\qquad P = F(1 + i)^{-n}`,
            String.raw`F = P e^{rt}`
          ],
          example: {
            prompt: String.raw`Compound P1,000 for $1$ year at $8\%$ quarterly ($m = 4, i = 2\%$).`,
            work: [String.raw`F = 1000(1.02)^4 = \text{P}1,082.43`],
            answer: 'P1,082.43'
          },
          table: {
            caption: 'Compounding Frequency $m$ per Year',
            headers: ['Compounding', '$m$', 'Rate $i$', 'Periods $n$'],
            rows: [
              ['Annually', '1', '$r$', '$t$'],
              ['Semi-Annually', '2', '$r / 2$', '$2t$'],
              ['Quarterly', '4', '$r / 4$', '$4t$'],
              ['Monthly', '12', '$r / 12$', '$12t$']
            ],
            highlightRow: 2
          }
        },
        {
          tag: 'Effective & Focal',
          title: 'Effective Rate & Focal-Date Shifts',
          points: [
            String.raw`Effective annual rate $i_e$ gives the true 1-year growth for comparing nominal rates.`,
            String.raw`To combine debts at different times, shift **every** sum to one **focal date**.`,
            String.raw`Earlier sums compound forward ($+\Delta n$); later sums discount back ($-\Delta n$).`
          ],
          formula: [
            String.raw`i_e = \left(1 + \frac{r}{m}\right)^m - 1`,
            String.raw`X_{\text{focal}} = \sum C_k (1 + i)^{\Delta n_k}`
          ],
          example: {
            prompt: String.raw`Find the effective annual rate of $12\%$ compounded semi-annually ($m = 2$).`,
            work: [String.raw`i_e = (1 + 0.06)^2 - 1 = 0.1236 = 12.36\%`],
            answer: '12.36%'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Shifting All Cash Flows to One Focal Date', p.stroke, 14.5) +
            h.cashFlow({
              ticks: [[0, '0'], [0.28, 't₁'], [0.62, 't_focal'], [1, 't₂']],
              arrows: [
                { frac: 0.28, dir: 'down', len: 68, label: 'C₁', color: 'a' },
                { frac: 0.62, dir: 'up', len: 96, label: 'Total X', color: 's' },
                { frac: 1, dir: 'down', len: 76, label: 'C₂', color: 'a' }
              ],
              note: 'Move C₁ forward ×(1+i)^(+Δn₁) · Move C₂ back ×(1+i)^(−Δn₂)'
            })
          )
        }
      ]
    },

    // ==================== LESSON 17: ANNUITIES, LOANS & PAYBACK ====================
    {
      id: 'l-econ-annuities',
      unitId: 'u6-econ-sci',
      subject: 'math',
      order: 2,
      title: 'Annuities, Loan Amortization & Payback',
      formulaTopics: ['econ-annuities', 'econ-eval'],
      problemTopics: ['Eng Econ'],
      cards: [
        {
          tag: 'Present Worth',
          title: 'Ordinary Annuity: Loans & Cash Price',
          points: [
            String.raw`An **ordinary annuity** is $n$ equal end-of-period payments $A$.`,
            String.raw`Cash price equals **down payment** plus the present worth $P$ of installments.`,
            String.raw`When financing a purchase, apply the loan formula only to $(\text{Price} - \text{Down})$.`
          ],
          formula: [
            String.raw`P = A\cdot\frac{1 - (1 + i)^{-n}}{i}`,
            String.raw`\text{Cash Price} = \text{Down} + P`
          ],
          example: {
            prompt: String.raw`Present worth of $A = \text{P}1,000$/yr for $3$ years at $10\%$.`,
            work: [String.raw`P = 1000\cdot\frac{1 - 1.10^{-3}}{0.10} = \text{P}2,486.85`],
            answer: 'P2,486.85'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Ordinary Annuity Cash-Flow Diagram', p.stroke, 15) +
            h.cashFlow({
              ticks: [[0, '0'], [0.22, '1'], [0.44, '2'], [0.66, '3'], [0.82, '...'], [1, 'n']],
              arrows: [
                { frac: 0, dir: 'up', len: 94, label: 'P (at t=0)', color: 's' },
                { frac: 0.22, dir: 'down', len: 56, label: 'A', color: 'a' },
                { frac: 0.44, dir: 'down', len: 56, label: 'A', color: 'a' },
                { frac: 0.66, dir: 'down', len: 56, label: 'A', color: 'a' },
                { frac: 1, dir: 'down', len: 56, label: 'A', color: 'a' }
              ],
              note: 'Present worth P sits exactly 1 period before the first payment A'
            })
          )
        },
        {
          tag: 'Future & Matching',
          title: 'Sinking Fund, Annuity Due & Rate Matching',
          points: [
            String.raw`Building a future target $F$ uses the **sinking fund** formula.`,
            String.raw`Annuity **due** (start-of-period payments) multiplies ordinary $P$ or $F$ by $(1 + i)$.`,
            String.raw`If payment and compounding intervals differ, **convert $i$ first** so both match.`
          ],
          formula: [
            String.raw`F = A\cdot\frac{(1 + i)^n - 1}{i}`,
            String.raw`i_{\text{pay}} = (1 + i_{\text{eff}})^{1/k} - 1`
          ],
          example: {
            prompt: String.raw`Deposit P1,000/yr for $3$ years at $10\%$. Find future worth $F$.`,
            work: [String.raw`F = 1000\cdot\frac{1.10^3 - 1}{0.10} = \text{P}3,310`],
            answer: 'P3,310'
          },
          table: {
            caption: 'Annuity & Perpetuity Quick Reference',
            headers: ['Target', 'Use Case', 'Formula'],
            rows: [
              ['Present ($P$)', 'Loans / Installments', '$A = P\\cdot\\frac{i}{1 - (1+i)^{-n}}$'],
              ['Future ($F$)', 'Savings / Sinking fund', '$A = F\\cdot\\frac{i}{(1+i)^n - 1}$'],
              ['Forever ($n\\to\\infty$)', 'Perpetuity', '$P = \\frac{A}{i}$']
            ],
            highlightRow: 1
          },
          takeaway: String.raw`Payment interval and rate period $i$ must **always** match before substituting.`
        },
        {
          tag: 'Evaluation',
          title: 'Payback Period & Net Annual Profit',
          points: [
            String.raw`Payback period measures how long net cash flows take to recover initial cost.`,
            String.raw`Always subtract annual **O&M expenses** from gross revenue before dividing.`,
            String.raw`Simple payback ignores interest unless discounted payback is specified.`
          ],
          formula: [String.raw`\text{Payback} = \frac{\text{Initial Investment}}{\text{Gross Revenue} - \text{Annual O\&M}}`],
          example: {
            prompt: String.raw`A P100,000 machine earns P35,000/yr with P10,000/yr O&M cost. Find payback.`,
            work: [String.raw`\text{Payback} = \frac{100,000}{35,000 - 10,000} = 4\text{ years}`],
            answer: '4 years'
          },
          visual: (p, h) => {
            const sx = t => 105 + t * 76, sy = v => 325 - v * 46;
            return h.wrap(
              h.txt(300, 34, 'Cumulative Net Cash Reaching Initial Cost', p.stroke, 14.5) +
              h.axes(105, 325, 80, 525, 55, 350, 'Years', 'Cash') +
              `<line x1="105" y1="${sy(4)}" x2="515" y2="${sy(4)}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 5"/>` +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(5)}" y2="${sy(5)}" stroke="${p.sage}" stroke-width="2.8"/>` +
              h.dot(sx(4), sy(4), p.sage, 6) +
              `<line x1="${sx(4)}" y1="${sy(4)}" x2="${sx(4)}" y2="325" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.mono(190, sy(4) - 10, 'Initial Investment', p.accent, 12) +
              h.mono(sx(4), 346, 'Payback', p.sage, 12.5)
            );
          }
        }
      ]
    },

    // ==================== LESSON 18: KINEMATICS, WORK, FLUIDS & THERMO ====================
    {
      id: 'l-sci-mechanics-thermo',
      unitId: 'u6-econ-sci',
      subject: 'math',
      order: 3,
      title: 'Sciences: Kinematics, Work, Fluids & Thermo',
      formulaTopics: ['sci-dynamics', 'sci-thermo-ee', 'sci-fluids-shop'],
      problemTopics: ['Physics & EE', 'Thermo & Fluids'],
      cards: [
        {
          tag: 'Kinematics',
          title: 'Uniform Acceleration & Free Fall',
          points: [
            String.raw`Distance equals the **trapezoid area** under the $v$-$t$ line: $s = \frac{v_0 + v}{2}t$.`,
            String.raw`Convert $\text{km/hr} \to \text{m/s}$ by dividing by **$3.6$**.`,
            String.raw`An object released from a moving platform inherits its initial velocity $v_0$.`
          ],
          formula: [
            String.raw`v = v_0 + at,\qquad s = \frac{v_0 + v}{2}t`,
            String.raw`v^2 = v_0^2 + 2as,\qquad y = v_0 t - \frac{1}{2}gt^2`
          ],
          example: {
            prompt: String.raw`Accelerate uniformly from $10\text{ m/s}$ to $20\text{ m/s}$ in $4\text{ s}$. Find distance $s$.`,
            work: [String.raw`s = \frac{10 + 20}{2}(4) = 60\text{ m}`],
            answer: '60 m'
          },
          visual: (p, h) => {
            const sx = t => 110 + t * 88, sy = v => 325 - v * 46;
            return h.wrap(
              h.txt(300, 34, 'Velocity-Time Graph: Slope = a · Area = s', p.stroke, 14.5) +
              `<polygon points="${sx(0)},${sy(0)} ${sx(0)},${sy(1.8)} ${sx(4)},${sy(4.6)} ${sx(4)},${sy(0)}" fill="url(#${h.hid})" stroke="none"/>` +
              h.axes(110, 325, 80, 525, 55, 350, 't', 'v(t)') +
              `<line x1="${sx(0)}" y1="${sy(1.8)}" x2="${sx(4)}" y2="${sy(4.6)}" stroke="${p.accent}" stroke-width="3"/>` +
              h.mono(96, sy(1.8) + 4, 'v₀', p.stroke, 13, 'end') +
              h.mono(96, sy(4.6) + 4, 'v', p.stroke, 13, 'end') +
              h.mono(sx(4), 346, 't', p.stroke, 13) +
              h.pill(sx(2), 252, 'Area s = ½(v₀ + v) · t', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          tag: 'Work & Springs',
          title: 'Angled Force, Springs & Pumping Work',
          points: [
            String.raw`Only the force component **along** displacement does work: $W = (F\cos\theta)\,d$.`,
            String.raw`For springs, subtract **natural length** $L_0$ first to get extension $x$.`,
            String.raw`Pumping liquid from any tank equals total weight $\times$ **centroid lift** $\bar{y}$.`
          ],
          formula: [
            String.raw`W = (F\cos\theta)\,d \qquad|\qquad W_{\text{pump}} = F_{\text{wt}}\,\bar{y}`,
            String.raw`W_{\text{spring}} = \frac{1}{2}k(x_2^2 - x_1^2)`
          ],
          example: {
            prompt: String.raw`Stretch a $k = 10\text{ lb/in}$ spring from $x_1 = 1\text{ in}$ to $x_2 = 3\text{ in}$. Find work.`,
            work: [String.raw`W = \frac{1}{2}(10)(3^2 - 1^2) = 5(8) = 40\text{ in-lb}`],
            answer: '40 in-lb'
          },
          visual: (p, h) => {
            const sx = x => 110 + x * 90, sy = f => 325 - f * 52;
            return h.wrap(
              h.txt(300, 34, 'Hooke’s Law (F = kx): Work = Shaded Area', p.stroke, 14.5) +
              `<polygon points="${sx(1.3)},${sy(0)} ${sx(1.3)},${sy(1.43)} ${sx(3.6)},${sy(3.96)} ${sx(3.6)},${sy(0)}" fill="url(#${h.hidSage})" stroke="none"/>` +
              h.axes(110, 325, 80, 525, 55, 350, 'extension x', 'F = kx') +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(4.1)}" y2="${sy(4.51)}" stroke="${p.accent}" stroke-width="2.8"/>` +
              `<line x1="${sx(1.3)}" y1="${sy(1.43)}" x2="${sx(1.3)}" y2="${sy(0)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              `<line x1="${sx(3.6)}" y1="${sy(3.96)}" x2="${sx(3.6)}" y2="${sy(0)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.mono(sx(1.3), 346, 'x₁', p.sage, 13) + h.mono(sx(3.6), 346, 'x₂', p.sage, 13) +
              h.pill(sx(2.45), 255, 'W = ½k(x₂² − x₁²)', { fill: p.surface, border: p.sage, color: p.sage })
            );
          },
          takeaway: String.raw`Always subtract natural length $L_0$ before squaring spring extensions.`
        },
        {
          tag: 'Fluids & Thermo',
          title: 'Reynolds Flow, Polytropic Gases & Heat Balance',
          points: [
            String.raw`Pipe flow: **Laminar** ($Re < 2,000$), **Turbulent** ($Re > 4,000$); use **diameter** $D = 2r$.`,
            String.raw`Gas laws always require **absolute Kelvin**: $T_{\text{K}} = T_{^\circ\text{C}} + 273$.`,
            String.raw`Thermal balance equates useful output ($\dot{m}c_p\Delta T$) to $\eta\,\dot{m}_f HV$.`
          ],
          formula: [
            String.raw`Re = \frac{\rho v D}{\mu},\qquad \frac{T_1}{T_2} = \left(\frac{V_2}{V_1}\right)^{n - 1}`,
            String.raw`\eta\,\dot{m}_f HV = \dot{m}_w c_p \Delta T`
          ],
          example: {
            prompt: String.raw`Heat $2\text{ kg/s}$ of water ($c_p = 4.187$) by $\Delta T = 50^\circ\text{C}$. Find heat rate $\dot{Q}$.`,
            work: [String.raw`\dot{Q} = 2(4.187)(50) = 418.7\text{ kJ/s}`],
            answer: '418.7 kJ/s'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Internal Pipe Flow Regimes (Reynolds Number)', p.stroke, 15) +
            h.numberLine(
              [
                { frac: 0, label: '0' },
                { frac: 0.34, label: '2,000', dot: true },
                { frac: 0.62, label: '4,000', dot: true },
                { frac: 1, label: '∞' }
              ],
              {
                y: 220,
                spans: [
                  { from: 0, to: 0.34, color: p.sage, label: 'Laminar' },
                  { from: 0.34, to: 0.62, color: p.ochre, label: 'Transition' },
                  { from: 0.62, to: 1, color: p.accent, label: 'Turbulent' }
                ]
              }
            )
          ),
          takeaway: String.raw`Key conversions: **$1\text{ HP} = 2,545\text{ Btu/hr}$** and **$1\text{ MPa} = 1\text{ N/mm}^2$**.`
        }
      ]
    }
  ]);
}
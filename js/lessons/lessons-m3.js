// Lesson Plans — Module 3: Unit 5 (Probability & Statistics) + Unit 6 (Eng Econ & Sciences)
if (window.LessonPlans) {
  window.LessonPlans.registerLessons([
    // ==================== LESSON 13: COUNTING, PERMUTATIONS & COMBINATIONS ====================
    {
      id: 'l-prob-counting',
      unitId: 'u5-prob-stat',
      subject: 'math',
      order: 1,
      title: 'Counting, Permutations & Combinations',
      subtitle: 'Tell when order matters, divide out duplicate letters, and count groups without overcounting.',
      estMin: 5,
      formulaTopics: ['prob-stat'],
      problemTopics: ['Prob & Stat'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Permutations (Order Matters) vs. Combinations (Groups)',
          body: String.raw`Ask one question first: does swapping two picks create a **different** outcome? If yes (codes, podium ranks, letters in order), use **Permutations** ($_nP_r$). If no (committees, card hands, picking horses), divide out $r!$ with **Combinations** ($_nC_r$).`,
          formula: String.raw`{}_nP_r = \frac{n!}{(n - r)!} \qquad|\qquad {}_nC_r = \frac{n!}{r!(n - r)!}`,
          example: {
            prompt: String.raw`Pick $2$ letters from $\{x, y, z\}$: compare ordered permutations vs. unordered combinations.`,
            given: 'n = 3, r = 2',
            work: String.raw`{}_3P_2 = 3 \times 2 = 6\;\;(xy \ne yx) \qquad|\qquad {}_3C_2 = \frac{6}{2!} = 3\;\;(xy = yx)`,
            answer: '6 permutations vs. 3 combinations'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Picking 2 Letters from {x, y, z}', p.stroke, 15) +
            h.box(55, 100, 220, 145, 'Permutations (_3P_2 = 6)', { sub: 'xy, yx, xz, zx, yz, zy', border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.box(325, 100, 220, 145, 'Combinations (_3C_2 = 3)', { sub: '{x,y}, {x,z}, {y,z}', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 305, 'Combinations = Permutations ÷ r! (removes re-ordering)', { fill: p.surface, border: p.stroke, size: 12 })
          )
        },
        {
          tag: 'Repeated Items',
          title: 'Distinguishable Permutations (Repeated Letters)',
          body: String.raw`Swapping two identical letters (like two **E**’s) produces the exact same word. Start with $n!$ and **divide by the factorial of every repeated count**.`,
          formula: String.raw`P = \frac{n!}{n_1!\,n_2!\,\cdots\,n_k!}`,
          example: {
            prompt: String.raw`How many distinct arrangements can be made from the letters of **ENGINEERING**?`,
            given: 'n = 11 total: E=3, N=3, G=2, I=2, R=1',
            work: String.raw`P = \frac{11!}{3!\,3!\,2!\,2!\,1!} = \frac{39,916,800}{144} = 277,200`,
            answer: '277,200'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Repeated Letter Counts in ENGINEERING (n = 11)', p.stroke, 14.5) +
            h.barChart([
              { label: 'E', value: 3, display: '3!', highlight: true },
              { label: 'N', value: 3, display: '3!', highlight: true },
              { label: 'G', value: 2, display: '2!' },
              { label: 'I', value: 2, display: '2!' },
              { label: 'R', value: 1, display: '1!' }
            ], { max: 4, y: 315, h: 195 }) +
            h.pill(300, 364, 'Divide 11! by (6 × 6 × 2 × 2 × 1) = 144', { fill: p.surface, border: p.accent, color: p.accent })
          )
        },
        {
          tag: 'Decision Guide',
          title: 'Quick Counting Cheat Sheet',
          body: String.raw`Scan the problem for **clue words** before reaching for your calculator’s ` + '`nPr`' + String.raw` or ` + '`nCr`' + String.raw` button.`,
          formula: String.raw`\text{Slots with choices: } N = m_1 \times m_2 \times \cdots \times m_k`,
          table: {
            caption: 'Which Counting Rule Fits?',
            headers: ['Clue Words', 'Order Matters?', 'Formula'],
            rows: [
              ['arrange, rank, code, pin, word', 'Yes', '$_nP_r = \\frac{n!}{(n-r)!}$'],
              ['arrange word with duplicate letters', 'Yes (with repeats)', '$\\frac{n!}{n_1!n_2!\\cdots}$'],
              ['choose, select, committee, hand', 'No', '$_nC_r = \\frac{n!}{r!(n-r)!}$']
            ],
            highlightRow: 2
          },
          example: {
            prompt: String.raw`How many $3$-horse combinations can be selected from $5$ horses?`,
            given: 'Order of the 3 chosen horses does not matter → C(5, 3)',
            work: String.raw`_5C_3 = \frac{5!}{3!\,2!} = \frac{5 \times 4}{2} = 10`,
            answer: '10 combinations'
          }
        }
      ]
    },

    // ==================== LESSON 14: PROBABILITY RULES & BINOMIAL TRIALS ====================
    {
      id: 'l-prob-rules',
      unitId: 'u5-prob-stat',
      subject: 'math',
      order: 2,
      title: 'Probability Rules, Complements & Binomial',
      subtitle: 'Master OR (subtract overlap), AND (without replacement), "at least one", and repeated trials.',
      estMin: 5,
      formulaTopics: ['prob-stat'],
      problemTopics: ['Prob & Stat'],
      cards: [
        {
          tag: 'OR Rule',
          title: 'Addition Rule: Watch for Double-Counted Overlap',
          body: String.raw`**OR** means add probabilities, then **subtract the overlap** $P(A \cap B)$ so shared outcomes aren’t counted twice. If $A$ and $B$ cannot happen together (mutually exclusive, like Blood Type A vs. Type B), the overlap is $0$.`,
          formula: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
          example: {
            prompt: String.raw`From a $52$-card deck, find $P(\text{Spade or Face Card})$.`,
            given: '13 Spades, 12 Face Cards, 3 overlap (J♠, Q♠, K♠)',
            work: String.raw`P = \frac{13 + 12 - 3}{52} = \frac{22}{52} = 42.31\%`,
            answer: '42.31%'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Venn Diagram: Subtract the 3 Shared Cards', p.stroke, 14.5) +
            `<circle cx="235" cy="205" r="100" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            `<circle cx="365" cy="205" r="100" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            h.txt(186, 196, 'Other Spades', p.accent, 13) + h.mono(186, 218, '10', p.accent, 18) +
            h.txt(414, 196, 'Other Faces', p.sage, 13) + h.mono(414, 218, '9', p.sage, 18) +
            h.pill(300, 205, '3 | J♠ Q♠ K♠', { fill: p.surface, border: p.stroke, size: 11.5 })
          )
        },
        {
          tag: 'AND Rule',
          title: 'Multiplication Rule: Update Counts Without Replacement',
          body: String.raw`**AND** means multiply probabilities. When drawing objects **without putting them back**, shrink both the matching count and the total count by $1$ on each draw!`,
          formula: String.raw`P(A \cap B) = P(A) \cdot P(B \mid A)`,
          example: {
            prompt: String.raw`A bag has $4$ white and $5$ red balls. Draw $2$ at random; find $P(\text{both white})$.`,
            given: '1st draw: 4/9 · 2nd draw (1 white removed): 3/8',
            work: String.raw`P(\text{both white}) = \frac{4}{9} \times \frac{3}{8} = \frac{12}{72} = \frac{1}{6} \approx 0.16667`,
            answer: '1/6 (0.16667)'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 46, 'Sequential Draws Without Replacement', p.stroke, 15) +
            h.box(65, 135, 165, 82, '1st White', { sub: '4 white / 9 total', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.mono(258, 182, '×', p.stroke, 24) +
            h.box(286, 135, 165, 82, '2nd White', { sub: '3 white / 8 left', border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.pill(300, 290, '(4/9) × (3/8) = 1/6 = 0.16667', { fill: p.surface, border: p.sage, color: p.sage })
          ),
          takeaway: String.raw`For **"exactly one of A or B hits"**, add both mutually exclusive splits: $P(A)(1 - P(B)) + (1 - P(A))P(B)$.`
        },
        {
          tag: 'Repeated Trials',
          title: '"At Least One" Complement & Binomial Formula',
          body: String.raw`Whenever you see **"at least one"**, flip the problem: $P(\ge 1\text{ hit}) = 1 - P(\text{all miss}) = 1 - q^n$. For an exact count of $k$ successes in $n$ independent trials, use the **Binomial formula**.`,
          formula: String.raw`P(\ge 1) = 1 - q^n \qquad|\qquad P(X = k) = {}_nC_k\,p^k q^{n-k}`,
          example: {
            prompt: String.raw`A biased coin has $P(H) = 2/3$ and $P(T) = 1/3$. Tossed $3$ times, find $P(2\text{ Heads, }1\text{ Tail})$.`,
            given: 'n = 3, k = 2, p = 2/3, q = 1/3',
            work: String.raw`P = {}_3C_2\left(\frac{2}{3}\right)^2\left(\frac{1}{3}\right)^1 = 3\left(\frac{4}{27}\right) = \frac{4}{9}`,
            answer: '4/9'
          },
          visual: (p, h) => {
            const targetY = (320 - 0.8 * 205).toFixed(1);
            return h.wrap(
              h.txt(300, 34, 'Complement Rule: 1 − (0.7)ⁿ Reaching 80% at n = 5', p.stroke, 14) +
              h.barChart([
                { label: 'n=1', value: 30, display: '30%' },
                { label: 'n=2', value: 51, display: '51%' },
                { label: 'n=3', value: 65.7, display: '65.7%' },
                { label: 'n=4', value: 76.0, display: '76.0%' },
                { label: 'n=5', value: 83.2, display: '83.2%', highlight: true }
              ], { max: 100, y: 320, h: 205 }) +
              `<line x1="70" y1="${targetY}" x2="530" y2="${targetY}" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 5"/>` +
              h.pill(165, Number(targetY) - 18, '80% Goal', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          }
        }
      ]
    },

    // ==================== LESSON 15: MEAN, MEDIAN & RMS ====================
    {
      id: 'l-stat-averages',
      unitId: 'u5-prob-stat',
      subject: 'math',
      order: 3,
      title: 'Statistics: Mean, Median & RMS',
      subtitle: 'Distinguish the three most tested averages and compute RMS backwards from its name.',
      estMin: 4,
      formulaTopics: ['prob-stat'],
      problemTopics: ['Prob & Stat'],
      cards: [
        {
          tag: 'Mean',
          title: 'Arithmetic Mean (The Balance Line)',
          body: String.raw`Add every value together and divide by the count $n$. Speed trick: pair numbers from the **outside in** (smallest + largest) so mental sums stay neat.`,
          formula: String.raw`\bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n}`,
          example: {
            prompt: String.raw`Compute the arithmetic mean of $18, 24, 27, 30, 35, 42, 50, 55$.`,
            given: 'n = 8 numbers, sum = 281',
            work: String.raw`\bar{x} = \frac{281}{8} = 35.125 \approx 35.12`,
            answer: '35.12'
          },
          visual: (p, h) => {
            const vals = [18, 24, 27, 30, 35, 42, 50, 55];
            const meanY = (330 - (35.125 / 62) * 225).toFixed(1);
            return h.wrap(
              h.txt(300, 36, 'Mean = Level Balance Line Across All Bars', p.stroke, 14.5) +
              h.barChart(vals.map((v, i) => ({ label: `x${i + 1}`, value: v, display: String(v), highlight: v > 35.12 })), { max: 62, y: 330, h: 225 }) +
              `<line x1="70" y1="${meanY}" x2="530" y2="${meanY}" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="7 5"/>` +
              h.pill(165, Number(meanY) - 18, 'Mean = 35.12', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'Median',
          title: 'Median: Always Sort First!',
          body: String.raw`The median is the physical **middle** of a **sorted** list. If $n$ is odd, pick the single middle value. If $n$ is **even**, average the **two** middle values.`,
          formula: String.raw`\text{Even }n:\quad \text{Median} = \frac{x_{n/2} + x_{n/2 + 1}}{2}`,
          example: {
            prompt: String.raw`Find the median of $18, 24, 27, 30, 36, 42, 50, 60$.`,
            given: 'n = 8 (even) → middle pair is #4 (30) and #5 (36)',
            work: String.raw`\text{Median} = \frac{30 + 36}{2} = 33`,
            answer: '33'
          },
          visual: (p, h) => {
            const vals = [18, 24, 27, 30, 36, 42, 50, 60];
            let tiles = '';
            vals.forEach((v, i) => {
              const x = 44 + i * 65;
              const mid = i === 3 || i === 4;
              tiles += `<rect x="${x}" y="150" width="56" height="56" rx="8" fill="${mid ? p.accentSoft : p.well}" stroke="${mid ? p.accent : p.grid}" stroke-width="${mid ? 2.4 : 1.4}"/>` +
                h.mono(x + 28, 183, String(v), mid ? p.accent : p.muted, 16) +
                h.mono(x + 28, 226, `#${i + 1}`, mid ? p.accent : p.muted, 11);
            });
            return h.wrap(
              h.txt(300, 82, 'Even Count (n = 8) → Average Middle Pair', p.stroke, 15) +
              tiles +
              h.pill(300, 290, '(30 + 36) ÷ 2 = 33', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'RMS',
          title: 'Root Mean Square: Read the Name Backwards',
          body: String.raw`RMS stands for **Root ← Mean ← Square**. Execute it in reverse order: 1) **Square** every number, 2) take the **Mean** (divide by $n$), 3) take the square **Root**.`,
          formula: String.raw`\text{RMS} = \sqrt{\frac{x_1^2 + x_2^2 + \cdots + x_n^2}{n}}`,
          example: {
            prompt: String.raw`Find the RMS of $9, 11, 23,$ and $35$.`,
            given: 'Squares: 81 + 121 + 529 + 1225 = 1,956',
            work: String.raw`\text{RMS} = \sqrt{\frac{1956}{4}} = \sqrt{489} \approx 22.11`,
            answer: '22.11'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'RMS Works Right-to-Left: Square → Mean → Root', p.stroke, 14.5) +
            h.box(46, 138, 145, 76, '1. Square', { sub: 'Σx² = 1,956', border: p.accent, color: p.accent }) +
            h.arrow(196, 176, 224, 176, 'k', 2) +
            h.box(228, 138, 145, 76, '2. Mean', { sub: '1,956 ÷ 4 = 489', border: p.ochre, color: p.ochre }) +
            h.arrow(378, 176, 406, 176, 'k', 2) +
            h.box(410, 138, 145, 76, '3. Root', { sub: '√489 = 22.11', border: p.sage, color: p.sage, fill: p.sageSoft })
          ),
          takeaway: String.raw`Because squaring weights larger values heavier, $\text{RMS} \ge \text{Arithmetic Mean}$ always—use that as a quick sanity check!`
        }
      ]
    },

    // ==================== LESSON 16: INTEREST, DISCOUNT & FOCAL DATES ====================
    {
      id: 'l-econ-interest',
      unitId: 'u6-econ-sci',
      subject: 'math',
      order: 1,
      title: 'Interest, Bank Discount & Focal Dates',
      subtitle: 'Move lump sums cleanly across time using simple, compound, continuous, and effective rates.',
      estMin: 5,
      formulaTopics: ['econ-interest'],
      problemTopics: ['Eng Econ'],
      cards: [
        {
          tag: 'Simple & Discount',
          title: 'Simple Interest vs. Rate of Discount',
          body: String.raw`Simple interest grows linearly: $F = P(1 + in)$ with $n$ in **years** (convert months by dividing by $12$). For a discounted bank loan where interest is taken upfront, **rate of discount** $d$ divides by the *future* face value $F$, not cash received $P$.`,
          formula: String.raw`F = P(1 + in),\qquad d = \frac{F - P}{F}`,
          example: {
            prompt: String.raw`Find the present worth of $\text{P}70,000$ due in $7$ months at $12\%$ simple interest.`,
            given: 'in = 0.12 × (7/12) = 0.07',
            work: String.raw`P = \frac{70,000}{1 + 0.07} = \frac{70,000}{1.07} = \text{P}65,420.56`,
            answer: 'P65,420.56'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Simple Interest Discounting (7 Months at 12%)', p.stroke, 14.5) +
            h.cashFlow({
              ticks: [[0, '0 mo'], [0.5, '3.5 mo'], [1, '7 mo']],
              arrows: [
                { frac: 0, dir: 'down', len: 74, label: 'P65,420.56', color: 'a' },
                { frac: 1, dir: 'up', len: 100, label: 'P70,000', color: 's' }
              ],
              note: 'Discount rate trap: d = (F − P)/F, whereas interest rate i = (F − P)/P'
            })
          )
        },
        {
          tag: 'Compounding',
          title: 'Compound & Continuous Compounding',
          body: String.raw`Always match your rate $i = r/m$ and period count $n = m \cdot t$ to the compounding frequency $m$. Pushing money **forward** multiplies by $(1+i)^{+n}$; pulling **backward** multiplies by $(1+i)^{-n}$. Continuous compounding uses $e^{rt}$.`,
          formula: String.raw`F = P(1 + i)^n \qquad|\qquad F = P e^{rt}`,
          example: {
            prompt: String.raw`Invest $\text{P}3,000$ for $5$ years at $11\%$ compounded quarterly ($m = 4$). Find $F$.`,
            given: 'i = 11%/4 = 0.0275, n = 5 × 4 = 20 quarters',
            work: String.raw`F = 3000(1.0275)^{20} = \text{P}5,161.28`,
            answer: 'P5,161.28'
          },
          table: {
            caption: 'Compounding Frequency $m$ per Year',
            headers: ['Compounding', '$m$', 'Period Rate $i$', 'Periods $n$'],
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
          title: 'Effective Annual Rate & Focal-Date Shifts',
          body: String.raw`To compare two different compounding rates—or consolidate multiple debts into a single payment at Year $k$—convert to the true 1-year growth factor $(1 + r/m)^m$, or shift **every** cash flow to the chosen focal date.`,
          formula: String.raw`i_e = \left(1 + \frac{r}{m}\right)^m - 1,\qquad X_{\text{focal}} = \sum P_k(1+i)^{\Delta n_k}`,
          example: {
            prompt: String.raw`Find the effective annual rate of $13\%$ compounded quarterly.`,
            given: 'r = 0.13, m = 4 → i = 0.0325',
            work: String.raw`i_e = (1.0325)^4 - 1 = 0.13647 \approx 13.64\%`,
            answer: '13.64%'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Focal-Date Debt Consolidation (Move All to Year 6)', p.stroke, 14.5) +
            h.cashFlow({
              ticks: [[0, 'Yr 0'], [0.35, 'Yr 3'], [0.72, 'Yr 6 (Focal)'], [1, 'Yr 8']],
              arrows: [
                { frac: 0.35, dir: 'down', len: 66, label: 'Debt 1', color: 'a' },
                { frac: 0.72, dir: 'up', len: 96, label: 'Single Pay X', color: 's' },
                { frac: 1, dir: 'down', len: 78, label: 'Debt 2', color: 'a' }
              ],
              note: 'Earlier debt moves forward (+Δn) · Later debt moves back (−Δn)'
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
      subtitle: 'Turn streams of equal payments into present cash price, future funds, or monthly payments.',
      estMin: 5,
      formulaTopics: ['econ-annuities', 'econ-eval'],
      problemTopics: ['Eng Econ'],
      cards: [
        {
          tag: 'Present Worth',
          title: 'Ordinary Annuity: Cash Price & Loan Payments',
          body: String.raw`An **ordinary annuity** is a series of $n$ equal payments $A$ made at the end of every period. Discount the whole stream to today ($P$) to find a machine’s cash price (don’t forget to **add the down payment**!) or solve for loan payment $A$.`,
          formula: String.raw`P = A \cdot \frac{1 - (1 + i)^{-n}}{i},\qquad \text{Cash Price} = \text{Down Payment} + P`,
          example: {
            prompt: String.raw`A machine costs $\text{P}40,000$ down plus $\text{P}5,000$/month for $5$ years at $12\%$ monthly. Find cash price.`,
            given: 'i = 1% = 0.01, n = 60 months',
            work: String.raw`\text{Cash} = 40,000 + 5000\cdot\frac{1 - 1.01^{-60}}{0.01} = 40,000 + 224,775.19 = \text{P}264,775.19`,
            answer: 'P264,775.19'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Cash Price = Down Payment + Present Worth of Installments', p.stroke, 14) +
            h.cashFlow({
              ticks: [[0, '0'], [0.25, '1'], [0.5, '2'], [0.75, '...'], [1, 'n']],
              arrows: [
                { frac: 0, dir: 'down', len: 86, label: 'Down Pay', color: 's' },
                { frac: 0.25, dir: 'down', len: 56, label: 'A', color: 'a' },
                { frac: 0.5, dir: 'down', len: 56, label: 'A', color: 'a' },
                { frac: 1, dir: 'down', len: 56, label: 'A', color: 'a' }
              ],
              note: 'For loans with down payment: finance only (Cash Price − Down Payment)'
            })
          )
        },
        {
          tag: 'Future & Mismatch',
          title: 'Sinking Fund (Future Worth) & Rate-Matching Rule',
          body: String.raw`Building a future target fund $F$ uses the **sinking fund** formula. Watch out for the #1 board-exam trap: if payments are **monthly** while interest is compounded **annually**, convert the rate first so both match!`,
          formula: String.raw`A = F \cdot \frac{i}{(1 + i)^n - 1} \qquad|\qquad i_m = (1 + i_{\text{yr}})^{1/12} - 1`,
          example: {
            prompt: String.raw`Deposit every $3$ months at $12\%$ quarterly to accumulate $\text{P}27,000$ in $8$ years. Find deposit $A$.`,
            given: 'i = 12%/4 = 0.03, n = 8 × 4 = 32 quarters',
            work: String.raw`A = 27,000 \cdot \frac{0.03}{(1.03)^{32} - 1} = \text{P}514.25`,
            answer: 'P514.25 / quarter'
          },
          table: {
            caption: 'Present Worth vs. Future Worth Annuity',
            headers: ['Target Known', 'Use Case', 'Solve for $A$'],
            rows: [
              ['Today ($P$)', 'Loan payment / Installment', '$A = P\\cdot\\frac{i}{1 - (1+i)^{-n}}$'],
              ['Future ($F$)', 'Savings / Sinking fund', '$A = F\\cdot\\frac{i}{(1+i)^n - 1}$']
            ],
            highlightRow: 1
          },
          takeaway: String.raw`Payment interval and interest period $i$ must **always** match—if one is monthly and the other is annual, convert $i$ first.`
        },
        {
          tag: 'Evaluation',
          title: 'Payback Period: Use Net Annual Profit',
          body: String.raw`Payback period measures how many years it takes to recover an initial investment. Always subtract annual **O&M expenses** from gross revenue before dividing!`,
          formula: String.raw`\text{Payback Period} = \frac{\text{Initial Investment}}{\text{Annual Gross Revenue} - \text{Annual O\&M Cost}}`,
          example: {
            prompt: String.raw`A $\text{P}2,250,000$ ski lift adds $\text{P}500,000$/yr revenue and $\text{P}50,000$/yr O&M cost. Find payback.`,
            given: 'Net profit = 500,000 − 50,000 = P450,000 / yr',
            work: String.raw`\text{Payback} = \frac{2,250,000}{450,000} = 5\text{ years}`,
            answer: '5 years'
          },
          visual: (p, h) => {
            const targetY = (325 - (2250 / 2500) * 215).toFixed(1);
            return h.wrap(
              h.txt(300, 34, 'Cumulative Net Cash Recovery (P450k / yr)', p.stroke, 14.5) +
              h.barChart([
                { label: 'Yr 1', value: 450, display: '0.45M' },
                { label: 'Yr 2', value: 900, display: '0.90M' },
                { label: 'Yr 3', value: 1350, display: '1.35M' },
                { label: 'Yr 4', value: 1800, display: '1.80M' },
                { label: 'Yr 5', value: 2250, display: '2.25M', highlight: true }
              ], { max: 2500, y: 325, h: 215 }) +
              `<line x1="70" y1="${targetY}" x2="530" y2="${targetY}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 5"/>` +
              h.pill(180, Number(targetY) - 18, 'Cost Recovered: P2.25M', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          }
        }
      ]
    },

    // ==================== LESSON 18: KINEMATICS, WORK & THERMO/FLUIDS ====================
    {
      id: 'l-sci-mechanics-thermo',
      unitId: 'u6-econ-sci',
      subject: 'math',
      order: 3,
      title: 'Sciences: Kinematics, Work, Fluids & Thermo',
      subtitle: 'Connect v-t areas, spring/pumping work, Reynolds pipe flow, and gas/combustion heat balances.',
      estMin: 6,
      formulaTopics: ['sci-dynamics', 'sci-thermo-ee', 'sci-fluids-shop'],
      problemTopics: ['Physics & EE', 'Thermo & Fluids'],
      cards: [
        {
          tag: 'Kinematics',
          title: 'Constant Acceleration & Free Fall',
          body: String.raw`For constant acceleration, distance is just the **area under the $v$-$t$ line** ($s = v_{\text{avg}}\,t$). Divide km/hr by **$3.6$** to get m/s. Watch sign direction in vertical motion: a stone dropped from a rising balloon starts with **upward** $+v_0$!`,
          formula: String.raw`v = v_0 + at,\qquad s = \frac{v_0 + v}{2}t,\qquad y = v_0 t - \frac{1}{2}gt^2`,
          example: {
            prompt: String.raw`A car accelerates uniformly from $40$ to $90\text{ km/hr}$ in $8\text{ s}$. Find distance in feet.`,
            given: 'v_avg = 65 km/hr = 18.056 m/s · 1 m = 3.28084 ft',
            work: String.raw`s = 18.056(8) = 144.44\text{ m} \times 3.28084 = 474\text{ ft}`,
            answer: '474 ft'
          },
          visual: (p, h) => {
            const sx = t => 105 + t * 48, sy = v => 330 - v * 2.5;
            return h.wrap(
              h.txt(300, 34, 'Distance = Trapezoid Area Under v(t)', p.stroke, 14.5) +
              `<polygon points="${sx(0)},${sy(0)} ${sx(0)},${sy(40)} ${sx(8)},${sy(90)} ${sx(8)},${sy(0)}" fill="url(#${h.hid})" stroke="none"/>` +
              h.axes(105, 330, 80, 530, 55, 355, 't (s)', 'v') +
              `<line x1="${sx(0)}" y1="${sy(40)}" x2="${sx(8)}" y2="${sy(90)}" stroke="${p.accent}" stroke-width="3"/>` +
              h.mono(92, sy(40) + 4, 'v₀', p.stroke, 12.5, 'end') +
              h.mono(92, sy(90) + 4, 'v', p.stroke, 12.5, 'end') +
              h.pill(300, 255, 's = ½(v₀ + v) · t', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          tag: 'Work & Springs',
          title: 'Angled Force, Hooke’s Springs & Centroid Pumping',
          body: String.raw`Only the force component **along** motion does work ($F\cos\theta \cdot d$). For springs, always subtract the **natural length $L_0$** first to get stretch $x$. For pumping liquid from a tank, multiply total weight by how far its **centroid** is lifted!`,
          formula: String.raw`W = (F\cos\theta)d \quad|\quad W_{\text{spring}} = \frac{1}{2}k(x_2^2 - x_1^2) \quad|\quad W_{\text{pump}} = F_{\text{wt}}\cdot\bar{y}_{\text{lift}}`,
          example: {
            prompt: String.raw`A spring ($L_0 = 10\text{ in}$, $k = 12\text{ lb/in}$) is stretched from $13\text{ in}$ to $17\text{ in}$. Find work done.`,
            given: 'Subtract L₀ = 10 → x₁ = 3 in, x₂ = 7 in',
            work: String.raw`W = \frac{1}{2}(12)(7^2 - 3^2) = 6(49 - 9) = 240\text{ in-lb}`,
            answer: '240 in-lb'
          },
          visual: (p, h) => {
            const sx = x => 105 + x * 52, sy = f => 330 - f * 2.6;
            return h.wrap(
              h.txt(300, 32, 'Spring Work = Area Under F = kx From x₁ to x₂', p.stroke, 14) +
              `<polygon points="${sx(3)},${sy(0)} ${sx(3)},${sy(36)} ${sx(7)},${sy(84)} ${sx(7)},${sy(0)}" fill="url(#${h.hidSage})" stroke="none"/>` +
              h.axes(105, 330, 80, 525, 55, 355, 'stretch x (in)', 'F (lb)') +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(7.5)}" y2="${sy(90)}" stroke="${p.accent}" stroke-width="2.8"/>` +
              h.mono(sx(3), 352, 'x₁=3', p.sage, 12.5) + h.mono(sx(7), 352, 'x₂=7', p.sage, 12.5) +
              h.pill(sx(5), 258, 'W = 240 in-lb', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'Thermo & Fluids',
          title: 'Reynolds Pipe Flow, Polytropic Gases & Heat Balance',
          body: String.raw`Pipe flow is **Laminar** ($Re < 2,000$) or **Turbulent** ($Re > 4,000$) using **diameter $D = 2r$**. Polytropic gas laws always require **absolute Kelvin** ($T_{\text{K}} = T_{^\circ\text{C}} + 273$). Burner & engine efficiency always compares useful heat out ($\dot{m}c_p\Delta T$) to fuel heat in ($\dot{m}_f \cdot HV$).`,
          formula: String.raw`Re = \frac{\rho v D}{\mu},\qquad \frac{T_1}{T_2} = \left(\frac{V_2}{V_1}\right)^{n-1},\qquad \eta\,\dot{m}_f HV = \dot{m}_w c_p \Delta T`,
          example: {
            prompt: String.raw`A gas expands polytropically from $(0.06\text{ m}^3, 147^\circ\text{C})$ to $(0.21\text{ m}^3, 21^\circ\text{C})$. Find index $n$.`,
            given: 'Convert to Kelvin: T₁ = 420 K, T₂ = 294 K',
            work: String.raw`n - 1 = \frac{\ln(420/294)}{\ln(0.21/0.06)} = 0.285 \implies n = 1.285`,
            answer: 'n = 1.285'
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
          takeaway: String.raw`Two classic unit traps: **1 HP = 2,545 Btu/hr**, and **1 MPa = 1 N/mm²** (use N and mm directly for stress $\sigma = P/A$!).`
        }
      ]
    }
  ]);
}
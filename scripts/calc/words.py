"""Plain wording for the steps. (title or example it applies to, or '' for all), old step text, new step text.
The part after // is shown small, under the step: why we do it, or where a number came from.
build.py stops if a line here no longer matches anything."""
ANY = 'Any number works. Use the same one for each choice.'
CH = 'Same answer as the question? That choice is right.'
INF = 'A big number stands for infinity.'
STEP = 'Tiny step = 0.001.'
W = [
 # matching choices
 ('', 'Initial guess: 3 (any number works)', f'Pick a number for x, here 3 // {ANY}'),
 ('', 'Initial guess: 5 (any positive number works)', 'Pick a positive number for x, here 5 // Any positive number works. Use the same one for each choice.'),
 ('', 'Initial guess: 20 (any angle works)', 'Pick an angle for x, here 20 // Any angle works. Use the same one for each choice.'),
 ('', 'Type choice B', f'Type choice B // {CH}'),
 ('', 'Derivative of the question at x = 2', f'Slope of the question at x = 2 // {ANY}'),
 ('', 'Derivative of the question at x = 1', f'Slope of the question at x = 1 // {ANY}'),
 ('', 'Integrate the question from 1 to 2', 'Integrate the question from 1 to 2 // Any two limits work.'),
 ('', 'Integrate the question from 0 to 1', 'Integrate the question from 0 to 1 // Any two limits work.'),
 ('', 'Slope at the choice x = 2', 'Slope at the choice x = 2 // A slope of 0 means max or min.'),
 # second derivative
 ('', 'Slope at 2', 'Slope at x = 2'),
 ('', 'Slope a little after, at 2.001', f'Slope a tiny step later, at x = 2.001 // {STEP}'),
 ('Second derivative trick', '{B − A|0.001}', 'Get the second derivative: {B − A|0.001} // Change in slope ÷ tiny step.'),
 ('', 'Slope a little after 2', f'Slope a tiny step after 2, at x = 2.001 // {STEP}'),
 ('', 'Slope a little before 2', 'Slope a tiny step before 2, at x = 1.999 // 2 − 0.001'),
 ('', '{A − B|0.002}', 'Get the second derivative: {A − B|0.002} // 0.002 is the distance from 1.999 to 2.001.'),
 ('', 'f(2.01) − 2f(2) + f(1.99)', 'Type f(2.01) − 2f(2) + f(1.99) // 2 ± a small step, 0.01.'),
 ('', '{y″|(1 + y′²)^1.5}', "Type {y″|(1 + y′²)^1.5} // y″ = Ans (last answer). y′ = 12."),
 ('', '{(1 + y′²)^1.5|y″}', "Type {(1 + y′²)^1.5|y″} // y″ = Ans (last answer). y′ = 12."),
 # implicit
 ('dy/dx from two slopes', 'x part, y is just a number', 'Slope for x // Type X for x, and 4 for y.'),
 ('dy/dx from two slopes', 'y part, typed with X', 'Slope for y // Type 3 for x, and X for y.'),
 ('dy/dx from two slopes', '−{A|B}', 'Get dy/dx: −{A|B} // − (slope for x) ÷ (slope for y).'),
 ('', 'Type the equation. End it with , Y so it solves for y', 'Type the equation, with ,Y at the end // ,Y tells Solve to find Y.'),
 ('', 'Type the equation. End it with , Y', 'Type the equation, with ,Y at the end // ,Y tells Solve to find Y.'),
 ('', 'Pick x = 3. Initial guess for y: 5', 'Solve for y at x = 3 // You choose x: any small number, not 0. Initial guess: any number near y. Not sure? Use 1.'),
 ('', 'Pick x = 1. Initial guess for y: 3', 'Solve for y at x = 1 // You choose x: any small number, not 0. Initial guess: any number near y. Not sure? Use 1.'),
 ('', 'Type the same equation again', 'Type the same equation again'),
 ('', 'Now x = 3.001. Same initial guess', 'Solve for y at x = 3.001 // 3 + a tiny step, 0.001.'),
 ('', 'Now x = 1.001. Same initial guess', 'Solve for y at x = 1.001 // 1 + a tiny step, 0.001.'),
 ('', 'Change in y over change in x, {B − A|0.001}', 'Get dy/dx: {B − A|0.001} // Change in y ÷ change in x.'),
 ('', 'Choice B, with x = 3 and y = A', f'Type choice B with x = 3, y = A // {CH}'),
 ('', 'Choice B, with x = 1 and y = A', f'Type choice B with x = 1, y = A // {CH}'),
 # Calc
 ('Remainder with Calc', 'Put in x = 2', 'Put in x = 2 // x − 2 = 0, so x = 2.'),
 ('Cover-up with Calc', 'Put in x = 2', 'Put in x = 2 // x − 2 = 0, so x = 2.'),
 ('Cover-up with Calc', 'Put in x = −1', 'Put in x = −1 // x + 1 = 0, so x = −1.'),
 ('', 'Put in 0.0001, very near 0', 'Put in 0.0001 // Very near 0. Using 0 gives an error.'),
 ('', 'Put in 2.0001, very near 2', 'Put in 2.0001 // Very near 2. Using 2 gives an error.'),
 ('', 'Put in a big number, 100000', f'Put in 100000 // A big number stands for infinity.'),
 ('', 'C = 6', 'Put in C = 6'), ('', 'Again, C = 8', 'Now put in C = 8'), ('', 'Again, put in r = 3', 'Now put in r = 3'),
 # Laplace
 ('', 'e^(−2X) × function', 'Integrate e^(−2X) × the function // We picked s = 2. Type t as X.'),
 ('', 'e^(−2X) × eˣ', 'Integrate e^(−2X) × eˣ // We picked s = 2. Type t as X.'),
 ('', 'e^(−2X) × sin X', 'Integrate e^(−2X) × sin X // We picked s = 2. Type t as X.'),
 ('', 'e^(−2X) × sinh X', 'Integrate e^(−2X) × sinh X // We picked s = 2. Type t as X.'),
 ('', 'From 0 to 20, big enough', 'From 0 to 20 // 20 stands for infinity.'),
 ('', 'From 0 to 25, big enough', 'From 0 to 25 // 25 stands for infinity.'),
 ('', 'From 0 to 15, big enough', 'From 0 to 15 // 15 stands for infinity.'),
 # sums and money
 ('', 'Type Σ of a + (X − 1)d', 'Type Σ of a + (X − 1)d // First term a = 2, difference d = 3.'),
 ('Sum with Σ', 'Type Σ of a × r^(X − 1)', 'Type Σ of a × r^(X − 1) // First term a = 3, ratio r = 2.'),
 ('Endless sum with Σ', 'Type Σ of a × r^(X − 1)', 'Type Σ of a × r^(X − 1) // First term a = 1, ratio r = 0.5.'),
 ('', 'From 1 to a big number, 40', f'From 1 to a big number, 40 // {INF}'),
 ('', 'One payment, X years away', 'Type one payment, X years away // 1.1 = 1 + 10%. X = year.'),
 ('', 'One payment, growing X years', 'Type one payment, growing for X years // 1.1 = 1 + 10%. X = years of growth.'),
 ('', 'Payment over growth', 'Type the payment ÷ its growth // 1.1 = 1 + 10%. X = year.'),
 ('', 'Growth of 1 peso a year', 'Get what 1 peso a year becomes // 1.1 = 1 + 10%. The last payment does not grow, so X starts at 0.'),
 ('', 'Divide the amount', 'Divide the amount by that answer'),
 ('', 'Value of 1 peso a year', 'Get what 1 peso a year is worth today // 1.1 = 1 + 10%.'),
 ('', 'Divide the loan', 'Divide the loan by that answer'),
 ('', 'Value of the dividends', 'Get what the dividends are worth today // 1.1 = 1 + 10%. X = year.'),
 ('', 'Add the redemption', 'Add the redemption // Paid after 5 years, so divide it by 1.1⁵.'),
 # counting
 ('', 'n, nPr, r', 'Type 5 P 2 // 5 people, 2 seats.'), ('', 'n, nCr, r', 'Type 5 C 2 // 5 to choose from, pick 2.'), ('', 'Choose 2 from 6', 'Type 6 C 2 // 6 people, 2 for each handshake.'),
 ('', 'n = 5, r = 2 (the power of y)', 'Type 5 C 2 // Outside power is 5. Power of y is 2.'),
 ('', 'Use r − 1 = 3', 'Type 5 C 3 // For the 4th term, use 4 − 1 = 3.'), ('', 'Use half of n', 'Type 4 C 2 // The middle of 4 is 2.'),
 ('', '(5 − 1)!', 'Type 4! // One stays in place, so 5 − 1 = 4.'), ('', '(5 − 1)! over 2', 'Type 4! ÷ 2 // ÷ 2 because a ring can flip over.'),
 ('', 'nCr × pʳ × qⁿ⁻ʳ', 'Type nCr × pʳ × qⁿ⁻ʳ // 5 tosses, 2 heads, 3 tails.'),
 ('', 'λˣ × e^(−λ) over x!', 'Type λˣ × e^(−λ) over x! // Average λ = 2, wanted x = 3.'),
 # statistics
 ('', 'Item 3 is σₙ', 'Get σₙ, the population deviation'), ('', 'Item 4 is σₙ₋₁', 'Get σₙ₋₁, the sample deviation'),
 ('', 'Use ▶t', 'Type 6, then ▶t // ▶t changes a value to its z-score.'),
 ('', 'Get the mean first', 'Get the mean first, (2 + 4 + 6) ÷ 3'),
 ('', 'Add each distance from the mean, over n', 'Add each distance from the mean, then divide by n // Mean = 4, n = 3.'),
 ('', 'Type how many', 'Type how many of each in FREQ'), ('', 'Area to the left', 'Type P( then 1.5 // P( gives the area to the left.'),
 # others
 ('Add rates with x⁻¹', 'Add the rates', 'Add the rates // In 1 hour, A does {1|3} and B does {1|6}.'),
 ('Add with x⁻¹', 'Add the flipped values', 'Add the flipped values // x⁻¹ is 1 over the number.'),
 ('', 'Put y = 3', 'Type 3 for y // y stays the same.'), ('', 'Type t as X', 'Type t as X'),
 ('', 'Type y as X', 'Type y as X'), ('', 'Type θ as X', 'Type θ as X // A full turn is 0 to 2π.'),
 ('', 'Flip it and change the sign', 'Flip it and change the sign // Normal slope = −1 ÷ slope.'),
 ('', 'x² + y² + Dx + Ey + F = 0', 'Each point (x, y) gives one row'),
 ('', 'Mark 180 as degrees', 'Type 180° // Radians mode changes it for you.'),
 ('', 'Its determinant', 'Get its determinant // MatAns = the last matrix answer.'),
 ('', 'Slope at 3', 'Slope at x = 3'),
 ('', 'Angle is 180 ÷ 6 = 30', 'Type sides × side² ÷ 4 tan 30 // 30 = 180 ÷ 6 sides.'),
 ('', "y′ = 1", "Type y√(1 + y′²) // Type y as X. Slope y′ = 1."),
 ('', 'Add 360 ÷ 3 = 120 for the next', 'Add 120 to the angle for the next root // 360 ÷ 3 roots = 120.'),
 ('', 'e is Shift, ln', 'Type it as it is'), ('', 'hyp 1 is sinh', 'Type sinh 1'), ('', 'Use the nth root key', 'Take the 5th root'), ('', 'Power key, then the fraction', 'Type 8 to the power {2|3}'),
]
# answer notes: (title, old tip or '', new tip)
TIPS = [
 ('', 'The = key at the bottom only calculates. The = inside an equation is Alpha, Calc.', ''),
 ('', 'hyp 2 is cosh and hyp 3 is tanh.', ''),
 ('Circle through 3 points', '', 'X, Y and Z are D, E and F in x² + y² + Dx + Ey + F = 0.'),
 ('Any term with Lin', 'X is the place, Y is the term. To find which place 29 has, use x̂: 29 Apps 8 4.', 'X is the place and Y is the term. To find the place of 29, type 29, then x̂: Apps 8 4.'),
 ('Growth and decay with e EXP', 'For the time when 25 is left, use x̂: 25 Apps 8 4.', 'For the time when 25 is left, type 25, then x̂: Apps 8 4.'),
 ('Angle sum with Lin', 'For the number of sides when the sum is given, use x̂: 1080 Apps 8 4.', 'If the sum is given, type 1080, then x̂: Apps 8 4. It gives the number of sides.'),
 ('', 'If the display is set to Line, press Shift , instead of ▶.', 'No boxes on your screen? It is set to Line. Type a comma where you would press ▶.'),
 ('', 'Put it back to degrees after: Shift, Setup, 3.', 'When you are done, go back to degrees: Shift, Setup, 3.'),
 ('', 'Turn FREQ off after: Shift, Setup, ▼, 4, 2.', 'When you are done, turn FREQ off: Shift, Setup, ▼, 4, 2.'),
 ('', 'Turn it off after: Shift, Setup, ▼, 4, 2.', 'When you are done, turn it off: Shift, Setup, ▼, 4, 2.'),
]
def apply(T):
    """T: [ids, title, example, steps, answer, tip]"""
    used = set(); used2 = set(); out = []
    for a, b, c, s, d, e in T:
        q = []
        for w, k, r in s:
            hit = [i for i, (f, x, _) in enumerate(W) if x == w and f in (b, c)] or [i for i, (f, x, _) in enumerate(W) if x == w and not f]
            if hit: used.add(hit[0]); w = W[hit[0]][2]
            q.append((w, k, r))
        for i, (f, x, y) in enumerate(TIPS):
            if f and f != b: continue
            if x and x in e: e = e.replace(x, y); used2.add(i)
            elif not x and not e: e = y; used2.add(i)
        out.append((a, b, c, q, d, e))
    miss = [W[i][:2] for i in range(len(W)) if i not in used] + [TIPS[i][:2] for i in range(len(TIPS)) if i not in used2]
    assert not miss, miss
    return out

/**
 * =========================================================================
 * HARDCODED PRACTICE PROBLEMS (User-Submitted Only)
 * =========================================================================
 * Add problems into HARDCODED_PROBLEMS using this format:
 *
 * {
 *   id: 'math-001',
 *   subject: 'math',
 *   topics: ['triangles', 'circles'],
 *   formulaIds: ['triangle-area', 'triangle-inradius'],
 *   title: 'Short problem title',
 *   statement: 'Full problem text...',
 *   given: ['a = 5 cm', 'b = 6 cm', 'c = 7 cm'],
 *   answer: 'r = 1.633 cm',
 *   solutionSteps: [
 *     { text: 'Find semi-perimeter:', latex: 's = \\frac{5+6+7}{2} = 9' },
 *     { text: 'Compute inradius:', latex: 'r = \\frac{A}{s}' }
 *   ]
 * }
 */
const HARDCODED_PROBLEMS = [];

if (window.FormulaRegistry) {
  window.FormulaRegistry.registerProblems(HARDCODED_PROBLEMS);
}
import type { Question } from '../types';

export const questions: Question[] = [
  {
    id: 'q-2024-commercial-1',
    chapterId: 'commercial-math',
    topicId: 'gst',
    year: 2024,
    marks: 4,
    type: 'long',
    questionText:
      'A dealer buys an article for ₹8,000 and marks it 25% above the cost price. He sells it to a customer allowing a 10% discount. If the rate of GST is 18%, find the GST paid by the customer.',
    solution: [
      { title: 'Marked Price', body: 'CP = ₹8,000. Marked price = 8000 + 25% of 8000 = ₹10,000.' },
      { title: 'Selling Price', body: 'Discount = 10% of ₹10,000 = ₹1,000. SP = ₹9,000.' },
      { title: 'GST', body: 'GST = 18% of ₹9,000 = ₹1,620.' },
    ],
    formulas: ['SP = MP - Discount', 'GST amount = (Rate/100) × SP'],
    tips: 'GST is always calculated on the selling price, not the marked price.',
  },
  {
    id: 'q-2023-algebra-1',
    chapterId: 'algebra',
    topicId: 'quadratic-equations',
    year: 2023,
    marks: 5,
    type: 'long',
    questionText: 'Solve for x: 2x² - 5x + 3 = 0.',
    solution: [
      { title: 'Factorise', body: '2x² - 5x + 3 = 2x² - 2x - 3x + 3 = 2x(x - 1) - 3(x - 1) = (2x - 3)(x - 1).' },
      { title: 'Roots', body: 'x = 1 or x = 3/2.' },
    ],
    formulas: ['For ax² + bx + c = 0, factorise or use x = (-b ± √(b²-4ac))/2a'],
    tips: 'Check your factors by expanding them.',
  },
  {
    id: 'qb-algebra-1',
    chapterId: 'algebra',
    topicId: 'linear-inequations',
    marks: 3,
    type: 'short',
    questionText: 'Solve and represent on a number line: 3x - 5 ≤ 7, x ∈ W.',
    solution: [
      { title: 'Solve', body: '3x ≤ 12 → x ≤ 4.' },
      { title: 'Solution set', body: 'Since x ∈ W, solution set = {0, 1, 2, 3, 4}.' },
    ],
    formulas: ['If a ≤ b then a + c ≤ b + c', 'If a ≤ b and c > 0 then a/c ≤ b/c'],
  },
  {
    id: 'q-2024-geometry-1',
    chapterId: 'geometry',
    topicId: 'similarity',
    year: 2024,
    marks: 6,
    type: 'very-long',
    questionText:
      'In ΔABC, DE || BC where D and E are points on AB and AC respectively. If AD = 2 cm, DB = 3 cm and AE = 3 cm, find EC.',
    solution: [
      { title: 'Basic Proportionality Theorem', body: 'Since DE || BC, AD/DB = AE/EC.' },
      { title: 'Substitute', body: '2/3 = 3/EC → EC = (3 × 3)/2 = 4.5 cm.' },
    ],
    formulas: ['Basic Proportionality Theorem: AD/DB = AE/EC'],
  },
  {
    id: 'qb-mensuration-1',
    chapterId: 'mensuration',
    topicId: 'sphere',
    marks: 4,
    type: 'long',
    questionText: 'Find the volume of a sphere of radius 7 cm. (Take π = 22/7)',
    solution: [
      { title: 'Formula', body: 'Volume of sphere = (4/3)πr³.' },
      { title: 'Substitute', body: 'V = (4/3) × (22/7) × 7³ = (4/3) × 22 × 49 = 4312/3 ≈ 1437.33 cm³.' },
    ],
    formulas: ['V = (4/3)πr³'],
  },
  {
    id: 'q-2022-trigonometry-1',
    chapterId: 'trigonometry',
    topicId: 'heights-distances',
    year: 2022,
    marks: 5,
    type: 'long',
    questionText:
      'The angle of elevation of the top of a tower from a point on the ground 30 m away from the foot is 60°. Find the height of the tower.',
    solution: [
      { title: 'Diagram', body: 'Let tower height be h. tan 60° = h/30.' },
      { title: 'Calculate', body: 'h = 30 × tan 60° = 30√3 ≈ 51.96 m.' },
    ],
    formulas: ['tan θ = opposite/adjacent'],
  },
  {
    id: 'qb-statistics-1',
    chapterId: 'statistics',
    topicId: 'mean-median-mode',
    marks: 4,
    type: 'long',
    questionText: 'Find the mean of the data: 5, 7, 9, 11, 13.',
    solution: [
      { title: 'Sum', body: 'Sum = 5 + 7 + 9 + 11 + 13 = 45.' },
      { title: 'Mean', body: 'Mean = 45/5 = 9.' },
    ],
    formulas: ['Mean = Σx / n'],
  },
  {
    id: 'qb-probability-1',
    chapterId: 'probability',
    topicId: 'single-events',
    marks: 3,
    type: 'short',
    questionText: 'A die is thrown once. Find the probability of getting a prime number.',
    solution: [
      { title: 'Sample space', body: 'S = {1, 2, 3, 4, 5, 6}, n(S) = 6.' },
      { title: 'Favourable outcomes', body: 'Prime numbers = {2, 3, 5}, n(E) = 3.' },
      { title: 'Probability', body: 'P(E) = 3/6 = 1/2.' },
    ],
    formulas: ['P(E) = n(E)/n(S)'],
  },
];

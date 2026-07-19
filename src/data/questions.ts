import type { Question } from '../types';

export const questions: Question[] = [
  {
    id: 'algebra-q1',
    chapterId: 'algebra',
    topicId: 'quadratic-equations',
    year: 2024,
    marks: 4,
    type: 'long',
    questionText: 'Solve the quadratic equation x² - 5x + 6 = 0.',
    solution: [
      { title: 'Factorise', body: 'x² - 5x + 6 = (x - 2)(x - 3) = 0' },
      { title: 'Solve', body: 'Therefore x = 2 or x = 3.' },
    ],
    formulas: ['x = (-b ± √(b² - 4ac)) / 2a'],
    tips: 'Look for factors of 6 that add up to -5.',
  },
];

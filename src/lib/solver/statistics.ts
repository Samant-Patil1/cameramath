import type { TopicSolver, SolverResult } from './types';

export const meanSolver: TopicSolver = (text) => {
  const nums = text.match(/-?\d+(?:\.\d+)?/g)?.map(Number);
  if (!nums || nums.length < 2) return null;

  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = sum / nums.length;

  return {
    topic: 'Mean, Median, Mode',
    steps: [
      { title: 'Given data', body: nums.join(', ') },
      { title: 'Formula', body: 'Mean = Σx / n' },
      { body: `Sum = ${sum}, n = ${nums.length}` },
      { body: `Mean = ${sum}/${nums.length} = ${mean.toFixed(2)}` },
    ],
    finalAnswer: `Mean = ${mean.toFixed(2)}`,
    marksDistribution: 'Sum: 1 mark; Formula: 1 mark; Final answer: 1-2 marks',
  };
};

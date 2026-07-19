import type { TopicSolver, SolverResult } from './types';

export const sphereSolver: TopicSolver = (text) => {
  const match = text.match(/radius\s*(?:of\s*)?sphere\s*(?:is|=)?\s*(\d+(?:\.\d+)?)/i);
  if (!match) return null;

  const r = Number(match[1]);
  const volume = (4 / 3) * Math.PI * r ** 3;

  return {
    topic: 'Sphere',
    steps: [
      { title: 'Given', body: `Radius r = ${r} cm` },
      { title: 'Formula', body: 'Volume = (4/3)πr³' },
      { body: `V = (4/3) × π × ${r}³ ≈ ${volume.toFixed(2)} cm³` },
    ],
    finalAnswer: `Volume ≈ ${volume.toFixed(2)} cm³`,
    marksDistribution: 'Formula: 1 mark; Substitution: 2 marks; Answer: 1 mark',
  };
};

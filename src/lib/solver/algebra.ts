import type { TopicSolver, SolverResult } from './types';

export const quadraticSolver: TopicSolver = (text) => {
  const match = text.match(/(\d*)x\^2\s*([+-]?)\s*(\d*)x\s*([+-]?)\s*(\d+)\s*=\s*0/);
  if (!match) return null;

  const a = match[1] === '' ? 1 : Number(match[1]);
  const bSign = match[2] === '-' ? -1 : 1;
  const bRaw = match[3] === '' ? 1 : Number(match[3]);
  const b = bSign * bRaw;
  const cSign = match[4] === '-' ? -1 : 1;
  const c = cSign * Number(match[5]);

  const discriminant = b * b - 4 * a * c;
  const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
  const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);

  return {
    topic: 'Quadratic Equations',
    steps: [
      { title: 'Given equation', body: `${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0` },
      { title: 'Discriminant', body: `D = b² - 4ac = ${discriminant}` },
      { body: `x = (-b ± √D) / 2a` },
      { body: `x₁ = ${root1.toFixed(2)}, x₂ = ${root2.toFixed(2)}` },
    ],
    finalAnswer: `x = ${root1.toFixed(2)} or x = ${root2.toFixed(2)}`,
    marksDistribution: 'Equation: 1 mark; Discriminant: 1 mark; Roots: 2 marks each',
  };
};

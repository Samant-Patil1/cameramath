import type { TopicSolver, SolverResult } from './types';

export const heightDistanceSolver: TopicSolver = (text) => {
  const distMatch = text.match(/(\d+(?:\.\d+)?)\s*m\s*away|distance\s*(?:is|=)?\s*(\d+(?:\.\d+)?)/i);
  const angleMatch = text.match(/(\d+(?:\.\d+)?)\s*°/);
  if (!distMatch || !angleMatch) return null;

  const distance = Number(distMatch[1] || distMatch[2]);
  const angleDeg = Number(angleMatch[1]);
  const height = distance * Math.tan((angleDeg * Math.PI) / 180);

  return {
    topic: 'Heights and Distances',
    steps: [
      { title: 'Given', body: `Distance = ${distance} m, Angle of elevation = ${angleDeg}°` },
      { title: 'Formula', body: 'tan θ = height / distance' },
      { body: `height = ${distance} × tan(${angleDeg}°) ≈ ${height.toFixed(2)} m` },
    ],
    finalAnswer: `Height ≈ ${height.toFixed(2)} m`,
    marksDistribution: 'Diagram/ given: 1 mark; Formula: 1 mark; Substitution: 2 marks; Answer: 1 mark',
  };
};

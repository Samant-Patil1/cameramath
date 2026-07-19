import type { TopicSolver, SolverResult } from './types';

export const dieSolver: TopicSolver = (text) => {
  if (!/die|dice/i.test(text)) return null;

  const lowered = text.toLowerCase();
  let favourable = 0;
  let eventName = '';

  if (lowered.includes('prime')) {
    favourable = 3;
    eventName = 'prime number';
  } else if (lowered.includes('even')) {
    favourable = 3;
    eventName = 'even number';
  } else if (lowered.includes('odd')) {
    favourable = 3;
    eventName = 'odd number';
  } else if (lowered.includes('multiple of 3')) {
    favourable = 2;
    eventName = 'multiple of 3';
  } else {
    return null;
  }

  return {
    topic: 'Single Events',
    steps: [
      { title: 'Sample space', body: 'S = {1, 2, 3, 4, 5, 6}, n(S) = 6' },
      { title: 'Favourable outcomes', body: `n(E) = ${favourable} for ${eventName}` },
      { title: 'Formula', body: 'P(E) = n(E) / n(S)' },
      { body: `P(E) = ${favourable}/6 = ${favourable === 3 ? '1/2' : favourable + '/6'}` },
    ],
    finalAnswer: `P(${eventName}) = ${favourable === 3 ? '1/2' : favourable + '/6'}`,
    marksDistribution: 'Sample space: 1 mark; Favourable outcomes: 1 mark; Probability: 1 mark',
  };
};

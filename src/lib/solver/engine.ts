import { classify } from '../classifier';
import { getTopicName } from '../filters';
import type { SolverInput, SolverResult, TopicSolver } from './types';
import { gstSolver } from './commercial';
import { quadraticSolver } from './algebra';
import { sphereSolver } from './mensuration';
import { meanSolver } from './statistics';
import { dieSolver } from './probability';
import { heightDistanceSolver } from './trigonometry';

const solverMap: Record<string, TopicSolver[]> = {
  'commercial-math': [gstSolver],
  'algebra': [quadraticSolver],
  'mensuration': [sphereSolver],
  'statistics': [meanSolver],
  'probability': [dieSolver],
  'trigonometry': [heightDistanceSolver],
};

export function solve(text: string): SolverResult {
  const { chapterId, topicId } = classify(text);
  const solvers = solverMap[chapterId] || [];

  for (const solver of solvers) {
    const result = solver(text);
    if (result) return result;
  }

  return {
    topic: getTopicName(chapterId, topicId) || 'Unknown',
    steps: [
      { title: 'Sorry', body: 'This problem type is not yet supported by the native solver.' },
      { body: 'Recognized text: ' + text },
    ],
    finalAnswer: 'Unable to solve automatically.',
    marksDistribution: 'N/A',
  };
}

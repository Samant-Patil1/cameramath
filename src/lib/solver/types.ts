import type { SolutionStep } from '../../types';

export interface SolverInput {
  text: string;
  chapterId: string;
  topicId: string;
}

export interface SolverResult {
  topic: string;
  steps: SolutionStep[];
  finalAnswer: string;
  marksDistribution: string;
}

export type TopicSolver = (text: string) => SolverResult | null;

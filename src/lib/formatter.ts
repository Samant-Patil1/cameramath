import type { CameraExplanation, SolutionStep } from '../types';
import type { SolverResult } from './solver/types';

export function buildCameraExplanation(
  imageDataUrl: string,
  recognizedText: string,
  solverResult: SolverResult
): CameraExplanation {
  const steps: SolutionStep[] = [
    { title: 'Recognized text', body: recognizedText },
    ...solverResult.steps,
  ];

  return {
    id: crypto.randomUUID(),
    imageDataUrl,
    recognizedText,
    topic: solverResult.topic,
    steps,
    finalAnswer: solverResult.finalAnswer,
    marksDistribution: solverResult.marksDistribution,
    createdAt: Date.now(),
  };
}

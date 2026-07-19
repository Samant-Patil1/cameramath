import { describe, it, expect, beforeEach } from 'vitest';
import { saveExplanation, getSavedExplanations, deleteExplanation } from '../src/lib/storage';
import type { CameraExplanation } from '../src/types';

describe('storage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and retrieves explanations', () => {
    const exp: CameraExplanation = {
      id: 'exp-1',
      imageDataUrl: 'data:image/png;base64,abc',
      recognizedText: '2x^2 - 5x + 3 = 0',
      topic: 'Quadratic Equations',
      steps: [{ body: 'x = 2' }],
      finalAnswer: 'x = 2',
      marksDistribution: '2 marks',
      createdAt: Date.now(),
    };
    saveExplanation(exp);
    const list = getSavedExplanations();
    expect(list).toHaveLength(1);
    expect(list[0].id).toBe('exp-1');
  });

  it('deletes an explanation', () => {
    const exp: CameraExplanation = {
      id: 'exp-2',
      imageDataUrl: 'data:image/png;base64,def',
      recognizedText: 'A die is thrown',
      topic: 'Probability',
      steps: [],
      finalAnswer: '1/2',
      marksDistribution: '1 mark',
      createdAt: Date.now(),
    };
    saveExplanation(exp);
    deleteExplanation('exp-2');
    expect(getSavedExplanations()).toHaveLength(0);
  });
});

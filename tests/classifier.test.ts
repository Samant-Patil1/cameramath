import { describe, it, expect } from 'vitest';
import { classify } from '../src/lib/classifier';

describe('classify', () => {
  it('classifies GST problems', () => {
    const result = classify('GST is 18% on a selling price of 9000');
    expect(result.chapterId).toBe('commercial-math');
    expect(result.topicId).toBe('gst');
  });

  it('classifies quadratic equations', () => {
    const result = classify('Solve 2x^2 - 5x + 3 = 0');
    expect(result.chapterId).toBe('algebra');
    expect(result.topicId).toBe('quadratic-equations');
  });

  it('classifies probability', () => {
    const result = classify('A die is thrown. Find probability of prime');
    expect(result.chapterId).toBe('probability');
    expect(result.topicId).toBe('single-events');
  });
});

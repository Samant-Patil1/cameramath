import { describe, it, expect } from 'vitest';
import { solve } from '../src/lib/solver/engine';

describe('solve', () => {
  it('solves a GST problem', () => {
    const result = solve('A dealer sells an article for Rs.9000. GST rate is 18%. Find GST.');
    expect(result.topic).toBe('Goods and Services Tax (GST)');
    expect(result.finalAnswer).toContain('1620');
  });

  it('solves a mean problem', () => {
    const result = solve('Find the mean of 5, 7, 9, 11, 13');
    expect(result.topic).toBe('Mean, Median, Mode');
    expect(result.finalAnswer).toContain('9');
  });

  it('solves a die probability problem', () => {
    const result = solve('A die is thrown once. Find probability of prime number.');
    expect(result.topic).toBe('Single Events');
    expect(result.finalAnswer).toContain('1/2');
  });
});

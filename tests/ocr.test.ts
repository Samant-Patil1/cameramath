import { describe, it, expect } from 'vitest';
import { preprocessText } from '../src/lib/ocr';

describe('preprocessText', () => {
  it('normalizes math symbols', () => {
    const raw = 'Solve: 2x² − 5x + 3 = 0';
    const out = preprocessText(raw);
    expect(out).toContain('2x^2');
    expect(out).toContain('-');
  });
});

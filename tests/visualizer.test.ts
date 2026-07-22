import { describe, it, expect } from 'vitest';
import { getVisualizer } from '../src/lib/visualizer/dispatch';

describe('getVisualizer', () => {
  it('returns trigonometry visualizer', () => {
    const v = getVisualizer('trigonometry', 'heights-distances');
    expect(v).toBeDefined();
    expect(v?.type).toBe('svg');
  });

  it('returns geometry visualizer', () => {
    const v = getVisualizer('geometry', 'similarity');
    expect(v).toBeDefined();
    expect(v?.type).toBe('svg');
  });

  it('returns undefined for unsupported topic', () => {
    const v = getVisualizer('commercial-math', 'gst');
    expect(v).toBeUndefined();
  });
});

export interface ClassificationResult {
  chapterId: string;
  topicId: string;
  confidence: 'high' | 'low';
}

interface Rule {
  chapterId: string;
  topicId: string;
  keywords: string[];
}

const rules: Rule[] = [
  { chapterId: 'commercial-math', topicId: 'gst', keywords: ['gst', 'tax', 'sgst', 'cgst'] },
  { chapterId: 'commercial-math', topicId: 'banking', keywords: ['recurring deposit', 'maturity', 'rd'] },
  { chapterId: 'commercial-math', topicId: 'shares-dividends', keywords: ['shares', 'dividend', 'face value', 'market value'] },
  { chapterId: 'algebra', topicId: 'quadratic-equations', keywords: ['quadratic', 'x^2', 'x²', 'roots'] },
  { chapterId: 'algebra', topicId: 'linear-inequations', keywords: ['inequation', 'inequality', '≤', '>=', 'number line'] },
  { chapterId: 'algebra', topicId: 'ap-gp', keywords: ['ap', 'gp', 'arithmetic progression', 'geometric progression'] },
  { chapterId: 'mensuration', topicId: 'sphere', keywords: ['sphere', 'volume of sphere', 'surface area of sphere'] },
  { chapterId: 'mensuration', topicId: 'cylinder', keywords: ['cylinder', 'volume of cylinder'] },
  { chapterId: 'mensuration', topicId: 'cone', keywords: ['cone', 'volume of cone'] },
  { chapterId: 'trigonometry', topicId: 'heights-distances', keywords: ['angle of elevation', 'angle of depression', 'tower', 'height'] },
  { chapterId: 'statistics', topicId: 'mean-median-mode', keywords: ['mean', 'median', 'mode', 'average'] },
  { chapterId: 'probability', topicId: 'single-events', keywords: ['probability', 'die', 'coin', 'cards'] },
];

export function classify(text: string): ClassificationResult {
  const lowered = text.toLowerCase();
  let best: Rule | null = null;
  let bestScore = 0;

  for (const rule of rules) {
    const score = rule.keywords.reduce((acc, kw) => (lowered.includes(kw.toLowerCase()) ? acc + 1 : acc), 0);
    if (score > bestScore) {
      bestScore = score;
      best = rule;
    }
  }

  if (best && bestScore > 0) {
    return { chapterId: best.chapterId, topicId: best.topicId, confidence: bestScore >= 2 ? 'high' : 'low' };
  }

  return { chapterId: 'algebra', topicId: 'quadratic-equations', confidence: 'low' };
}

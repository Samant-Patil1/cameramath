import type { TopicSolver, SolverResult } from './types';
import { evaluate } from 'mathjs';

export const gstSolver: TopicSolver = (text) => {
  const rateMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);
  const amountMatch = text.match(/Rs\.?\s*(\d+(?:\.\d+)?)/);
  if (!rateMatch || !amountMatch) return null;

  const rate = Number(rateMatch[1]);
  const amount = Number(amountMatch[1]);
  const gst = evaluate(`${amount} * ${rate} / 100`);

  return {
    topic: 'Goods and Services Tax (GST)',
    steps: [
      { title: 'Given', body: `Selling price = ₹${amount}, GST rate = ${rate}%` },
      { title: 'Formula', body: 'GST = (Rate / 100) × Selling Price' },
      { body: `GST = (${rate}/100) × ${amount} = ₹${gst.toFixed(2)}` },
    ],
    finalAnswer: `GST = ₹${gst.toFixed(2)}`,
    marksDistribution: 'Writing formula: 1 mark; Substitution: 2 marks; Final answer: 1 mark',
  };
};

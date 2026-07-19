import type { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'commercial-math',
    name: 'Commercial Mathematics',
    expectedWeightage: 12,
    topics: [
      { id: 'gst', name: 'Goods and Services Tax (GST)' },
      { id: 'banking', name: 'Banking (Recurring Deposit)' },
      { id: 'shares-dividends', name: 'Shares and Dividends' },
    ],
  },
  {
    id: 'algebra',
    name: 'Algebra',
    expectedWeightage: 22,
    topics: [
      { id: 'linear-inequations', name: 'Linear Inequations' },
      { id: 'quadratic-equations', name: 'Quadratic Equations' },
      { id: 'ratio-proportion', name: 'Ratio and Proportion' },
      { id: 'factorisation', name: 'Factorisation of Polynomials' },
      { id: 'matrices', name: 'Matrices' },
      { id: 'ap-gp', name: 'Arithmetic and Geometric Progression' },
      { id: 'coordinate-geometry', name: 'Coordinate Geometry' },
    ],
  },
  {
    id: 'geometry',
    name: 'Geometry',
    expectedWeightage: 16,
    topics: [
      { id: 'similarity', name: 'Similarity' },
      { id: 'loci', name: 'Loci' },
      { id: 'circles', name: 'Circles' },
      { id: 'constructions', name: 'Constructions' },
    ],
  },
  {
    id: 'mensuration',
    name: 'Mensuration',
    expectedWeightage: 12,
    topics: [
      { id: 'cylinder', name: 'Cylinder' },
      { id: 'cone', name: 'Cone' },
      { id: 'sphere', name: 'Sphere' },
      { id: 'combination-solids', name: 'Combination of Solids' },
    ],
  },
  {
    id: 'trigonometry',
    name: 'Trigonometry',
    expectedWeightage: 10,
    topics: [
      { id: 'identities', name: 'Trigonometric Identities' },
      { id: 'heights-distances', name: 'Heights and Distances' },
    ],
  },
  {
    id: 'statistics',
    name: 'Statistics',
    expectedWeightage: 8,
    topics: [
      { id: 'mean-median-mode', name: 'Mean, Median, Mode' },
      { id: 'histograms-ogives', name: 'Histograms and Ogives' },
    ],
  },
  {
    id: 'probability',
    name: 'Probability',
    expectedWeightage: 6,
    topics: [
      { id: 'single-events', name: 'Single Events' },
    ],
  },
];

import type { ComponentType } from 'react';
import type { SolverResult } from '../solver/types';

export interface VisualizerProps {
  problem: SolverResult;
}

export interface VisualSpec {
  type: 'svg';
  component: ComponentType<VisualizerProps>;
}

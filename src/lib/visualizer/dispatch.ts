import type { VisualSpec } from './types';
import TrigVisualizer from '../../components/visualizers/TrigVisualizer';
import GeometryVisualizer from '../../components/visualizers/GeometryVisualizer';
import MensurationVisualizer from '../../components/visualizers/MensurationVisualizer';
import AlgebraVisualizer from '../../components/visualizers/AlgebraVisualizer';
import StatisticsVisualizer from '../../components/visualizers/StatisticsVisualizer';

const map: Record<string, Record<string, VisualSpec>> = {
  trigonometry: {
    'heights-distances': { type: 'svg', component: TrigVisualizer },
  },
  geometry: {
    similarity: { type: 'svg', component: GeometryVisualizer },
  },
  mensuration: {
    sphere: { type: 'svg', component: MensurationVisualizer },
    cylinder: { type: 'svg', component: MensurationVisualizer },
    cone: { type: 'svg', component: MensurationVisualizer },
  },
  algebra: {
    'quadratic-equations': { type: 'svg', component: AlgebraVisualizer },
  },
  statistics: {
    'mean-median-mode': { type: 'svg', component: StatisticsVisualizer },
  },
};

export function getVisualizer(chapterId: string, topicId: string): VisualSpec | undefined {
  return map[chapterId]?.[topicId];
}

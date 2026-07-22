import type { VisualizerProps } from '../../lib/visualizer/types';

export default function AlgebraVisualizer(_props: VisualizerProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 160" className="w-full h-auto">
        <line x1="20" y1="130" x2="280" y2="130" stroke="#94a3b8" strokeWidth="2" />
        <line x1="40" y1="140" x2="40" y2="20" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 60 110 Q 150 20 240 110" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x="270" y="145" fill="#94a3b8" fontSize="12">
          x
        </text>
        <text x="25" y="25" fill="#94a3b8" fontSize="12">
          y
        </text>
        <text x="130" y="50" fill="#38bdf8" fontSize="12">
          parabola
        </text>
      </svg>
    </div>
  );
}

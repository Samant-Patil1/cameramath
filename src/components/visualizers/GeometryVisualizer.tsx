import type { VisualizerProps } from '../../lib/visualizer/types';

export default function GeometryVisualizer(_props: VisualizerProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 160" className="w-full h-auto">
        <polygon points="40,140 140,40 260,140" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <line x1="140" y1="40" x2="140" y2="140" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4" />
        <text x="130" y="30" fill="#38bdf8" fontSize="12">
          A
        </text>
        <text x="30" y="155" fill="#38bdf8" fontSize="12">
          B
        </text>
        <text x="265" y="155" fill="#38bdf8" fontSize="12">
          C
        </text>
        <text x="145" y="100" fill="#fbbf24" fontSize="12">
          height
        </text>
      </svg>
    </div>
  );
}

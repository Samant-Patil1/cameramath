import type { VisualizerProps } from '../../lib/visualizer/types';

export default function StatisticsVisualizer({ problem }: VisualizerProps) {
  const text = problem.steps.map((s) => s.body).join(' ');
  const nums = text.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [5, 7, 9, 11, 13];
  const max = Math.max(...nums);
  const min = Math.min(...nums);
  const range = max - min || 1;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 320 160" className="w-full h-auto">
        <line x1="30" y1="130" x2="300" y2="130" stroke="#94a3b8" strokeWidth="2" />
        {nums.map((value, i) => {
          const height = ((value - min) / range) * 80 + 10;
          const x = 50 + i * 50;
          return (
            <g key={i}>
              <rect x={x} y={130 - height} width="30" height={height} fill="#38bdf8" />
              <text x={x + 15} y={145} fill="#94a3b8" fontSize="10" textAnchor="middle">
                {value}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

import type { VisualizerProps } from '../../lib/visualizer/types';

export default function TrigVisualizer({ problem }: VisualizerProps) {
  const text = problem.steps.map((s) => s.body).join(' ');
  const distMatch = text.match(/(\d+(?:\.\d+)?)\s*m/);
  const angleMatch = text.match(/(\d+(?:\.\d+)?)\s*°/);
  const distance = distMatch ? Number(distMatch[1]) : 30;
  const angle = angleMatch ? Number(angleMatch[1]) : 60;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 200" className="w-full h-auto">
        <line x1="40" y1="170" x2="260" y2="170" stroke="#94a3b8" strokeWidth="2" />
        <line x1="40" y1="170" x2="40" y2="30" stroke="#38bdf8" strokeWidth="3" />
        <line x1="40" y1="30" x2="260" y2="170" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4" />
        <text x="150" y="190" fill="#94a3b8" fontSize="12" textAnchor="middle">
          {distance} m
        </text>
        <text x="20" y="100" fill="#38bdf8" fontSize="12" textAnchor="middle">
          h
        </text>
        <text x="70" y="165" fill="#fbbf24" fontSize="12">
          {angle}°
        </text>
        <path d="M 40 170 L 65 170 A 25 25 0 0 0 52.5 147.5" fill="none" stroke="#fbbf24" strokeWidth="2" />
      </svg>
    </div>
  );
}

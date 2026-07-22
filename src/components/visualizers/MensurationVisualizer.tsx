import type { VisualizerProps } from '../../lib/visualizer/types';

export default function MensurationVisualizer({ problem }: VisualizerProps) {
  const text = problem.steps.map((s) => s.body).join(' ');
  const isSphere = /sphere/i.test(text);
  const radiusMatch = text.match(/r\s*=\s*(\d+(?:\.\d+)?)/);
  const radius = radiusMatch ? Number(radiusMatch[1]) : 7;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      {isSphere ? (
        <svg viewBox="0 0 200 200" className="w-full h-auto">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <line x1="100" y1="100" x2="180" y2="100" stroke="#fbbf24" strokeWidth="2" />
          <text x="130" y="120" fill="#fbbf24" fontSize="12">
            r = {radius}
          </text>
          <text x="100" y="105" fill="#38bdf8" fontSize="12" textAnchor="middle">
            Sphere
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 200 200" className="w-full h-auto">
          <ellipse cx="100" cy="50" rx="60" ry="20" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <line x1="40" y1="50" x2="40" y2="170" stroke="#38bdf8" strokeWidth="2" />
          <line x1="160" y1="50" x2="160" y2="170" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="100" cy="170" rx="60" ry="20" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <text x="100" y="115" fill="#38bdf8" fontSize="12" textAnchor="middle">
            Solid
          </text>
        </svg>
      )}
    </div>
  );
}

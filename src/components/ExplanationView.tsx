import { useState } from 'react';
import type { CameraExplanation } from '../types';
import { getVisualizer } from '../lib/visualizer/dispatch';

interface ExplanationViewProps {
  explanation: CameraExplanation;
  chapterId?: string;
  topicId?: string;
}

export default function ExplanationView({ explanation, chapterId, topicId }: ExplanationViewProps) {
  const [showVisual, setShowVisual] = useState(false);
  const visual = chapterId && topicId ? getVisualizer(chapterId, topicId) : undefined;
  const VisualComponent = visual?.component;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h2 className="text-lg font-bold mb-2">{explanation.topic}</h2>
      <div className="space-y-3">
        {explanation.steps.map((step, i) => (
          <div key={i} className="border-l-2 border-blue-500 pl-3">
            {step.title && <p className="text-blue-400 text-sm font-medium">{step.title}</p>}
            <p className="text-slate-300 whitespace-pre-wrap">{step.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-800">
        <p className="text-emerald-400 font-semibold">Final Answer: {explanation.finalAnswer}</p>
      </div>
      <div className="mt-2">
        <p className="text-sm text-slate-400">
          <span className="font-semibold text-slate-300">Marks distribution:</span>{' '}
          {explanation.marksDistribution}
        </p>
      </div>
      {VisualComponent && (
        <>
          <button
            onClick={() => setShowVisual((s) => !s)}
            className="mt-4 text-sm text-blue-400 hover:text-blue-300"
          >
            {showVisual ? 'Hide visual' : 'Show visual'}
          </button>
          {showVisual && (
            <VisualComponent
              problem={{
                topic: explanation.topic,
                steps: explanation.steps,
                finalAnswer: explanation.finalAnswer,
                marksDistribution: explanation.marksDistribution,
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { getSavedExplanations, deleteExplanation } from '../lib/storage';
import { classify } from '../lib/classifier';
import ExplanationView from '../components/ExplanationView';
import type { CameraExplanation } from '../types';

export default function SavedScreen() {
  const [saved, setSaved] = useState<CameraExplanation[]>([]);

  useEffect(() => {
    setSaved(getSavedExplanations());
  }, []);

  const handleDelete = (id: string) => {
    deleteExplanation(id);
    setSaved(getSavedExplanations());
  };

  return (
    <div className="p-4 pb-24 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Saved Explanations</h1>
      {saved.length === 0 ? (
        <p className="text-slate-400 text-center py-10">
          No explanations saved yet. Use the camera to solve a problem.
        </p>
      ) : (
        <div className="space-y-6">
          {saved.map((explanation) => {
            const { chapterId, topicId } = classify(explanation.recognizedText);
            return (
              <div key={explanation.id} className="relative">
                <button
                  onClick={() => handleDelete(explanation.id)}
                  className="absolute top-2 right-2 text-slate-500 hover:text-red-400"
                  aria-label="Delete explanation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <img
                  src={explanation.imageDataUrl}
                  alt="Saved problem"
                  className="w-32 h-auto rounded-lg border border-slate-800 mb-2"
                />
                <ExplanationView explanation={explanation} chapterId={chapterId} topicId={topicId} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

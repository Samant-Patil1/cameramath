import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Lightbulb } from 'lucide-react';
import { useQuestionById } from '../hooks/useQuestions';
import { getChapterById, getTopicName } from '../lib/filters';
import Badge from '../components/Badge';

export default function QuestionDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const question = useQuestionById(id);

  if (!question) {
    return (
      <div className="p-4">
        <p className="text-slate-400">Question not found.</p>
        <button onClick={() => navigate('/practice')} className="text-blue-400 mt-2">
          Go back
        </button>
      </div>
    );
  }

  const chapter = getChapterById(question.chapterId);
  const topicName = getTopicName(question.chapterId, question.topicId);

  return (
    <div className="p-4 pb-24 max-w-2xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-slate-400 hover:text-slate-200 mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge color="purple">{chapter?.name}</Badge>
          {topicName && <Badge color="blue">{topicName}</Badge>}
          {question.year && <Badge color="green">{question.year}</Badge>}
          <Badge color="orange">{question.marks} marks</Badge>
        </div>
        <h1 className="text-lg font-semibold">{question.questionText}</h1>
      </div>

      {question.formulas.length > 0 && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-2 text-emerald-400 mb-2">
            <BookOpen className="w-4 h-4" />
            <h2 className="font-semibold">Formulas</h2>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-300">
            {question.formulas.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 mb-4">
        <h2 className="font-semibold mb-3">Solution</h2>
        <div className="space-y-4">
          {question.solution.map((step, i) => (
            <div key={i} className="border-l-2 border-blue-500 pl-3">
              {step.title && <p className="text-blue-400 font-medium text-sm">{step.title}</p>}
              <p className="text-slate-300">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      {question.tips && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 text-yellow-400 mb-2">
            <Lightbulb className="w-4 h-4" />
            <h2 className="font-semibold">Tip</h2>
          </div>
          <p className="text-slate-300">{question.tips}</p>
        </div>
      )}
    </div>
  );
}

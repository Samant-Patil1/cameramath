import { Link } from 'react-router-dom';
import type { Question } from '../types';
import { getChapterById, getTopicName } from '../lib/filters';
import Badge from './Badge';

interface QuestionCardProps {
  question: Question;
}

export default function QuestionCard({ question }: QuestionCardProps) {
  const chapter = getChapterById(question.chapterId);
  const topicName = getTopicName(question.chapterId, question.topicId);

  return (
    <Link
      to={`/practice/${question.id}`}
      className="block bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-600 transition"
    >
      <p className="text-slate-200 line-clamp-2">{question.questionText}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge color="purple">{chapter?.name}</Badge>
        {topicName && <Badge color="blue">{topicName}</Badge>}
        {question.year && <Badge color="green">{question.year}</Badge>}
        <Badge color="orange">{question.marks} marks</Badge>
      </div>
    </Link>
  );
}

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useQuestions } from '../hooks/useQuestions';
import { chapters } from '../data/syllabus';
import QuestionCard from '../components/QuestionCard';
import type { QuestionFilters } from '../lib/filters';

export default function PracticeScreen() {
  const [search, setSearch] = useState('');
  const [chapterId, setChapterId] = useState<string>('');
  const [year, setYear] = useState<string>('');

  const filters: QuestionFilters = useMemo(() => {
    const f: QuestionFilters = {};
    if (search) f.search = search;
    if (chapterId) f.chapterId = chapterId;
    if (year) f.year = Number(year);
    return f;
  }, [search, chapterId, year]);

  const { questions, years } = useQuestions(filters);

  return (
    <div className="p-4 pb-24 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Practice</h1>

      <div className="sticky top-0 z-10 bg-slate-950 pb-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="">All chapters</option>
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="">All years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setSearch('');
              setChapterId('');
              setYear('');
            }}
            className="text-sm text-blue-400 hover:text-blue-300 px-2"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-3 mt-2">
        {questions.length === 0 ? (
          <p className="text-slate-400 text-center py-10">No questions match your filters.</p>
        ) : (
          questions.map((q) => <QuestionCard key={q.id} question={q} />)
        )}
      </div>
    </div>
  );
}

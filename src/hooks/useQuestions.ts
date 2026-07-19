import { useMemo } from 'react';
import { questions } from '../data/questions';
import { filterQuestions, type QuestionFilters } from '../lib/filters';

export function useQuestions(filters: QuestionFilters = {}) {
  const filtered = useMemo(() => filterQuestions(questions, filters), [filters]);
  const years = useMemo(
    () =>
      Array.from(new Set(questions.map((q) => q.year).filter((y): y is number => typeof y === 'number'))).sort(
        (a, b) => b - a
      ),
    []
  );
  return { questions: filtered, allQuestions: questions, years };
}

export function useQuestionById(id: string | undefined) {
  return useMemo(() => questions.find((q) => q.id === id), [id]);
}

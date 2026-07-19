import type { Chapter, Question } from '../types';
import { chapters } from '../data/syllabus';

export function getChapterById(id: string): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}

export function getTopicName(chapterId: string, topicId: string): string | undefined {
  const chapter = getChapterById(chapterId);
  return chapter?.topics.find((t) => t.id === topicId)?.name;
}

export interface QuestionFilters {
  chapterId?: string;
  topicId?: string;
  year?: number;
  minMarks?: number;
  maxMarks?: number;
  search?: string;
}

export function filterQuestions(questions: Question[], filters: QuestionFilters): Question[] {
  return questions.filter((q) => {
    if (filters.chapterId && q.chapterId !== filters.chapterId) return false;
    if (filters.topicId && q.topicId !== filters.topicId) return false;
    if (filters.year !== undefined && q.year !== filters.year) return false;
    if (filters.minMarks !== undefined && q.marks < filters.minMarks) return false;
    if (filters.maxMarks !== undefined && q.marks > filters.maxMarks) return false;
    if (filters.search) {
      const term = filters.search.toLowerCase();
      const text = q.questionText.toLowerCase();
      if (!text.includes(term)) return false;
    }
    return true;
  });
}

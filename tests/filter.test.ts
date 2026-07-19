import { describe, it, expect } from 'vitest';
import { getChapterById, filterQuestions } from '../src/lib/filters';
import { questions } from '../src/data/questions';

describe('getChapterById', () => {
  it('returns the Commercial Mathematics chapter', () => {
    const chapter = getChapterById('commercial-math');
    expect(chapter).toBeDefined();
    expect(chapter?.name).toBe('Commercial Mathematics');
  });

  it('returns undefined for unknown chapter', () => {
    expect(getChapterById('not-real')).toBeUndefined();
  });
});

describe('filterQuestions', () => {
  it('filters by chapter', () => {
    const result = filterQuestions(questions, { chapterId: 'algebra' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((q) => q.chapterId === 'algebra')).toBe(true);
  });
});

describe('filterQuestions more', () => {
  it('filters by year', () => {
    const result = filterQuestions(questions, { year: 2024 });
    expect(result.every((q) => q.year === 2024)).toBe(true);
  });

  it('filters by search term', () => {
    const result = filterQuestions(questions, { search: 'tower' });
    expect(result.length).toBe(1);
    expect(result[0].topicId).toBe('heights-distances');
  });
});

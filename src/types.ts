export interface Topic {
  id: string;
  name: string;
}

export interface Chapter {
  id: string;
  name: string;
  topics: Topic[];
  expectedWeightage?: number;
}

export interface SolutionStep {
  title?: string;
  body: string;
}

export interface Question {
  id: string;
  chapterId: string;
  topicId: string;
  year?: number;
  marks: number;
  type: 'short' | 'long' | 'very-long';
  questionText: string;
  solution: SolutionStep[];
  formulas: string[];
  tips?: string;
}

export interface CameraExplanation {
  id: string;
  imageDataUrl: string;
  recognizedText: string;
  topic: string;
  steps: SolutionStep[];
  finalAnswer: string;
  marksDistribution: string;
  createdAt: number;
}

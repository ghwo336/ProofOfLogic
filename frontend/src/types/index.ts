export type Chapter = '순열과 조합' | '확률' | '통계';

export type Difficulty = '쉬움' | '보통' | '어려움';

export interface Problem {
  id: string;
  title: string;
  chapter: Chapter;
  imageUrl: string;
  difficulty: Difficulty;
}

export interface Step {
  step: number;
  correct: boolean | null;
  description?: string;
}

export interface AnalysisResult {
  steps: Step[];
  earliest_error_step: number | null;
  feedback: string;
  summary: string;
}

export interface Solution {
  id: string;
  problemId: string;
  imageUrl: string;
  status: 'PENDING' | 'DONE' | 'ERROR';
  result?: AnalysisResult;
}

export interface User {
  id: string;
  email: string;
  provider: 'google';
}

import type { Problem, AnalysisResult } from '@/types';

export const mockProblems: Problem[] = [
  // 순열과 조합
  {
    id: '1',
    title: '순열의 수 구하기',
    chapter: '순열과 조합',
    imageUrl: '/images/problems/permutation-1.png',
    difficulty: '쉬움',
  },
  {
    id: '2',
    title: '조합을 이용한 경우의 수',
    chapter: '순열과 조합',
    imageUrl: '/images/problems/combination-1.png',
    difficulty: '보통',
  },
  {
    id: '3',
    title: '중복순열과 중복조합',
    chapter: '순열과 조합',
    imageUrl: '/images/problems/permutation-2.png',
    difficulty: '어려움',
  },
  // 확률
  {
    id: '4',
    title: '확률의 덧셈정리',
    chapter: '확률',
    imageUrl: '/images/problems/probability-1.png',
    difficulty: '쉬움',
  },
  {
    id: '5',
    title: '조건부확률 구하기',
    chapter: '확률',
    imageUrl: '/images/problems/probability-2.png',
    difficulty: '보통',
  },
  {
    id: '6',
    title: '독립시행의 확률',
    chapter: '확률',
    imageUrl: '/images/problems/probability-3.png',
    difficulty: '어려움',
  },
  // 통계
  {
    id: '7',
    title: '평균과 분산 구하기',
    chapter: '통계',
    imageUrl: '/images/problems/statistics-1.png',
    difficulty: '쉬움',
  },
  {
    id: '8',
    title: '이항분포의 평균과 분산',
    chapter: '통계',
    imageUrl: '/images/problems/statistics-2.png',
    difficulty: '보통',
  },
  {
    id: '9',
    title: '정규분포와 표준화',
    chapter: '통계',
    imageUrl: '/images/problems/statistics-3.png',
    difficulty: '어려움',
  },
];

export const mockAnalysisResults: Record<string, AnalysisResult> = {
  '1': {
    steps: [
      { step: 1, correct: true, description: '주어진 조건을 정리: 5명 중 3명을 선택하여 나열' },
      { step: 2, correct: false, description: '5P3 = 5! / 3! = 20으로 계산' },
      { step: 3, correct: null, description: '답: 20' },
    ],
    earliest_error_step: 2,
    feedback:
      '순열 공식 적용에서 오류가 있습니다. 5P3 = 5! / (5-3)! = 5! / 2! = 120/2 = 60이 올바른 계산입니다. 분모가 3!이 아니라 (5-3)! = 2!이어야 합니다.',
    summary: '순열 공식의 분모를 잘못 적용했습니다',
  },
};

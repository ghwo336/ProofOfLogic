import { DataSource } from 'typeorm';
import { Problem, Chapter, Difficulty } from '../problem/entities/problem.entity';

const problems: Partial<Problem>[] = [
  // 순열과 조합
  {
    title: '순열의 수 구하기',
    chapter: Chapter.PERMUTATION_COMBINATION,
    content: '5명의 학생 중 3명을 선택하여 일렬로 세우는 경우의 수를 구하시오.',
    difficulty: Difficulty.EASY,
  },
  {
    title: '조합을 이용한 경우의 수',
    chapter: Chapter.PERMUTATION_COMBINATION,
    content: '남학생 4명과 여학생 3명 중에서 남학생 2명, 여학생 2명을 뽑아 위원회를 구성하는 경우의 수를 구하시오.',
    difficulty: Difficulty.MEDIUM,
  },
  {
    title: '중복순열과 중복조합',
    chapter: Chapter.PERMUTATION_COMBINATION,
    content: '서로 다른 4개의 문자 a, b, c, d에서 중복을 허락하여 3개를 택해 일렬로 배열하는 경우의 수를 구하시오.',
    difficulty: Difficulty.HARD,
  },
  // 확률
  {
    title: '확률의 덧셈정리',
    chapter: Chapter.PROBABILITY,
    content: '한 개의 주사위를 던질 때, 3의 배수 또는 4의 배수의 눈이 나올 확률을 구하시오.',
    difficulty: Difficulty.EASY,
  },
  {
    title: '조건부확률 구하기',
    chapter: Chapter.PROBABILITY,
    content: '주머니에 빨간 공 3개, 파란 공 5개가 들어있다. 공을 하나 꺼냈을 때 빨간 공이었다. 이 공을 다시 넣지 않고 두 번째 공을 꺼낼 때, 그 공도 빨간 공일 확률을 구하시오.',
    difficulty: Difficulty.MEDIUM,
  },
  {
    title: '독립시행의 확률',
    chapter: Chapter.PROBABILITY,
    content: '어떤 선수가 자유투를 성공시킬 확률이 3/4이다. 이 선수가 자유투를 5번 던질 때, 정확히 3번 성공할 확률을 구하시오.',
    difficulty: Difficulty.HARD,
  },
  // 통계
  {
    title: '평균과 분산 구하기',
    chapter: Chapter.STATISTICS,
    content: '확률변수 X의 확률분포표가 다음과 같을 때, E(X)와 V(X)를 구하시오.\n\nX: 1, 2, 3, 4\nP(X): 1/10, 2/10, 3/10, 4/10',
    difficulty: Difficulty.EASY,
  },
  {
    title: '이항분포의 평균과 분산',
    chapter: Chapter.STATISTICS,
    content: '확률변수 X가 이항분포 B(100, 0.3)을 따를 때, E(X)와 V(X)를 구하시오.',
    difficulty: Difficulty.MEDIUM,
  },
  {
    title: '정규분포와 표준화',
    chapter: Chapter.STATISTICS,
    content: '확률변수 X가 정규분포 N(60, 5²)을 따른다. P(55 ≤ X ≤ 70)의 값을 구하시오.\n(단, P(0 ≤ Z ≤ 1) = 0.3413, P(0 ≤ Z ≤ 2) = 0.4772)',
    difficulty: Difficulty.HARD,
  },
];

export async function seed(dataSource: DataSource): Promise<void> {
  const problemRepo = dataSource.getRepository(Problem);
  const count = await problemRepo.count();

  if (count === 0) {
    console.log('Seeding problems...');
    for (const p of problems) {
      await problemRepo.save(problemRepo.create(p));
    }
    console.log(`Seeded ${problems.length} problems`);
  } else {
    console.log(`Problems already exist (${count}), skipping seed`);
  }
}

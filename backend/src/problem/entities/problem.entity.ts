import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum Chapter {
  PERMUTATION_COMBINATION = '순열과 조합',
  PROBABILITY = '확률',
  STATISTICS = '통계',
}

export enum Difficulty {
  EASY = '쉬움',
  MEDIUM = '보통',
  HARD = '어려움',
}

@Entity('problems')
export class Problem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'enum', enum: Chapter })
  chapter: Chapter;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'enum', enum: Difficulty })
  difficulty: Difficulty;

  @CreateDateColumn()
  createdAt: Date;
}

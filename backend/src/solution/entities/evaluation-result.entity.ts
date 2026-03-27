import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Solution } from './solution.entity';

export interface StepAnalysis {
  step: number;
  correct: boolean | null;
  description?: string;
}

@Entity('evaluation_results')
export class EvaluationResult {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  solutionId: string;

  @Column({ type: 'int', nullable: true })
  earliestErrorStep: number | null;

  @Column({ type: 'text' })
  feedback: string;

  @Column({ type: 'text' })
  summary: string;

  @Column({ type: 'jsonb' })
  analysis: StepAnalysis[];

  @CreateDateColumn()
  createdAt: Date;

  @OneToOne(() => Solution, (solution) => solution.result)
  @JoinColumn({ name: 'solutionId' })
  solution: Solution;
}

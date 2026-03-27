import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Solution } from './entities/solution.entity';
import { EvaluationResult } from './entities/evaluation-result.entity';
import { SolutionController } from './solution.controller';
import { SolutionService } from './solution.service';
import { ProblemModule } from '../problem/problem.module';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Solution, EvaluationResult]),
    ProblemModule,
    AiModule,
  ],
  controllers: [SolutionController],
  providers: [SolutionService],
})
export class SolutionModule {}

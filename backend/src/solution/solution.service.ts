import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Solution, SolutionStatus } from './entities/solution.entity';
import { EvaluationResult } from './entities/evaluation-result.entity';
import { ProblemService } from '../problem/problem.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class SolutionService {
  private readonly logger = new Logger(SolutionService.name);

  constructor(
    @InjectRepository(Solution)
    private readonly solutionRepository: Repository<Solution>,
    @InjectRepository(EvaluationResult)
    private readonly evaluationResultRepository: Repository<EvaluationResult>,
    private readonly problemService: ProblemService,
    private readonly aiService: AiService,
  ) {}

  async create(
    userId: string,
    problemId: string,
    file: Express.Multer.File,
  ): Promise<Solution> {
    // 문제 존재 확인
    const problem = await this.problemService.findOne(problemId);

    // Solution 생성
    const solution = this.solutionRepository.create({
      userId,
      problemId,
      imageUrl: `/uploads/${file.filename}`,
      status: SolutionStatus.PENDING,
    });
    const savedSolution = await this.solutionRepository.save(solution);

    // AI 분석 (동기 처리 - Phase 1)
    try {
      const solutionImagePath = file.path;

      const analysisResult = await this.aiService.analyzeSolution(
        problem.content,
        solutionImagePath,
      );

      // EvaluationResult 저장
      const evaluationResult = this.evaluationResultRepository.create({
        solutionId: savedSolution.id,
        earliestErrorStep: analysisResult.earliest_error_step,
        feedback: analysisResult.feedback,
        summary: analysisResult.summary,
        analysis: analysisResult.steps,
      });
      await this.evaluationResultRepository.save(evaluationResult);

      // Solution 상태 업데이트
      savedSolution.status = SolutionStatus.DONE;
      await this.solutionRepository.save(savedSolution);
    } catch (error) {
      this.logger.error('Solution analysis failed', error);
      savedSolution.status = SolutionStatus.ERROR;
      await this.solutionRepository.save(savedSolution);
    }

    return this.findOne(savedSolution.id);
  }

  async findOne(id: string): Promise<Solution> {
    const solution = await this.solutionRepository.findOne({
      where: { id },
      relations: ['result', 'problem'],
    });
    if (!solution) {
      throw new NotFoundException(`Solution with id ${id} not found`);
    }
    return solution;
  }
}

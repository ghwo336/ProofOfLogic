import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Problem, Chapter } from './entities/problem.entity';

@Injectable()
export class ProblemService {
  constructor(
    @InjectRepository(Problem)
    private readonly problemRepository: Repository<Problem>,
  ) {}

  async findAll(chapter?: Chapter): Promise<Problem[]> {
    if (chapter) {
      return this.problemRepository.find({
        where: { chapter },
        order: { createdAt: 'ASC' },
      });
    }
    return this.problemRepository.find({ order: { createdAt: 'ASC' } });
  }

  async findOne(id: string): Promise<Problem> {
    const problem = await this.problemRepository.findOne({ where: { id } });
    if (!problem) {
      throw new NotFoundException(`Problem with id ${id} not found`);
    }
    return problem;
  }
}

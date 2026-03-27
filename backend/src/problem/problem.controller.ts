import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProblemService } from './problem.service';
import { Chapter } from './entities/problem.entity';

@Controller('problems')
export class ProblemController {
  constructor(private readonly problemService: ProblemService) {}

  @Get()
  findAll(@Query('chapter') chapter?: Chapter) {
    return this.problemService.findAll(chapter);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.problemService.findOne(id);
  }
}

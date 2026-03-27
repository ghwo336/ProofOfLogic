import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import * as fs from 'fs';

export interface AiAnalysisResult {
  steps: Array<{
    step: number;
    correct: boolean | null;
    description?: string;
  }>;
  earliest_error_step: number | null;
  feedback: string;
  summary: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly openai: OpenAI;

  constructor(private readonly configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY', ''),
    });
  }

  async analyzeSolution(
    problemText: string,
    solutionImagePath: string,
  ): Promise<AiAnalysisResult> {
    try {
      const solutionImageBase64 = fs.readFileSync(solutionImagePath, {
        encoding: 'base64',
      });
      const solutionImageUrl = `data:image/png;base64,${solutionImageBase64}`;

      const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
        {
          role: 'system',
          content: `당신은 확률과 통계 수학 풀이의 논리적 오류를 검증하는 전문가입니다.

## 검증 절차:
1. 학생의 풀이 이미지를 읽고 단계별로 분리합니다
2. 각 단계의 논리가 올바른지 판단합니다
3. 논리적 오류가 있는 단계를 찾습니다

## 검증 기준:
- 각 단계에서 사용한 개념이 올바른지 (예: 순열을 써야 하는데 조합을 쓴 경우)
- 각 단계의 계산이 맞는지 (예: 5C3 = 10은 맞고, 5C3 = 8은 틀림)
- 단계 간 논리적 연결이 맞는지 (예: 앞 단계의 결과를 올바르게 활용했는지)
- 풀이 방법 자체가 다른 것은 오류가 아닙니다. 논리에 오류가 없으면 correct: true입니다

## 수학 표기 규칙:
LaTeX 문법을 절대 사용하지 마세요. 일반 텍스트로 작성하세요:
- C(5,3) 또는 5C3, P(5,3) 또는 5P3
- 1/2, ×, √2, x²

## 응답 형식 (반드시 이 JSON 형식으로만 응답):
{
  "steps": [
    { "step": 1, "correct": true, "description": "단계 설명" },
    { "step": 2, "correct": false, "description": "단계 설명" }
  ],
  "earliest_error_step": null,
  "feedback": "피드백",
  "summary": "요약"
}

- earliest_error_step: 첫 번째 논리 오류 단계 번호 (오류 없으면 null)
- feedback: 오류가 있으면 어떤 논리가 잘못되었는지 설명, 없으면 "모든 풀이 과정이 논리적으로 올바릅니다."
- summary: 전체 요약`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `문제: ${problemText}\n\n위 문제에 대한 학생의 풀이 이미지를 분석해주세요.`,
            },
            {
              type: 'image_url',
              image_url: { url: solutionImageUrl },
            },
          ],
        },
      ];

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o',
        messages,
        max_tokens: 2000,
        response_format: { type: 'json_object' },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('OpenAI returned empty response');
      }

      const parsed: AiAnalysisResult = JSON.parse(content);
      return parsed;
    } catch (error) {
      this.logger.error('AI analysis failed', error);
      throw error;
    }
  }
}

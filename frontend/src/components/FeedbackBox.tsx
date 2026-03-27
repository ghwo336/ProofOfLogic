'use client';

import { AlertTriangle, Lightbulb, RefreshCw } from 'lucide-react';

interface FeedbackBoxProps {
  feedback: string;
  summary: string;
  earliestErrorStep: number | null;
  onRetry?: () => void;
}

export default function FeedbackBox({
  feedback,
  summary,
  earliestErrorStep,
  onRetry,
}: FeedbackBoxProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-purple-100">
      <div className="flex items-start gap-4 mb-8">
        <div className="bg-gradient-to-br from-red-500 to-pink-500 p-3 rounded-xl">
          <AlertTriangle className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="text-3xl font-medium text-gray-900 mb-2 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            상세 피드백
          </h3>
          <p className="text-gray-600 text-lg">{summary}</p>
        </div>
      </div>

      {earliestErrorStep && (
        <div className="bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-300 rounded-2xl p-6 mb-6 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-200 rounded-full blur-3xl opacity-30" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-full text-sm shadow-md">
                Step {earliestErrorStep}
              </span>
              <span className="text-red-700 font-medium">첫 오류 단계</span>
            </div>
            <p className="text-gray-800 text-lg leading-relaxed">{feedback}</p>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-300 rounded-2xl p-6 mb-6 shadow-md">
        <div className="flex items-start gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-xl">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="text-xl font-medium text-gray-900 mb-3">
              개선 방법
            </h4>
            <p className="text-gray-700 text-lg leading-relaxed">
              이 단계를 다시 확인하고, 올바른 공식과 계산 방법을 적용해보세요.
              수식의 부호와 계수를 주의깊게 확인하는 것이 중요합니다.
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onRetry}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-5 px-6 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:scale-[1.02] text-lg font-medium"
      >
        <RefreshCw className="w-6 h-6" />
        이 단계 다시 작성하기
      </button>
    </div>
  );
}

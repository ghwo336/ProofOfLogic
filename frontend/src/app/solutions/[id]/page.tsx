'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, XCircle, TrendingUp } from 'lucide-react';
import Navbar from '@/components/Navbar';
import StepList from '@/components/StepList';
import FeedbackBox from '@/components/FeedbackBox';
import { getSolution } from '@/lib/api';
import type { SolutionResponse } from '@/lib/api';

export default function SolutionResultPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [solution, setSolution] = useState<SolutionResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSolution(params.id)
      .then(setSolution)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 py-8 text-center text-gray-500">
          <p className="text-lg">결과를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!solution || !solution.result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            {solution?.status === 'ERROR'
              ? '분석 중 오류가 발생했습니다.'
              : '결과를 찾을 수 없습니다.'}
          </p>
        </div>
      </div>
    );
  }

  const result = solution.result;
  const steps = result.analysis;
  const hasError = result.earliestErrorStep !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => router.push('/problems')}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          문제 리스트로 돌아가기
        </button>

        {/* 문제 정보 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border-2 border-purple-100">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-medium text-gray-900">
              {solution.problem?.title ?? '문제'}
            </h2>
          </div>
        </div>

        {/* 요약 카드 */}
        <div
          className={`rounded-3xl shadow-2xl p-10 mb-10 relative overflow-hidden border-2 ${
            hasError
              ? 'bg-gradient-to-br from-red-50 via-pink-50 to-red-100 border-red-300'
              : 'bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 border-green-300'
          }`}
        >
          <div
            className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 ${
              hasError ? 'bg-red-300' : 'bg-green-300'
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl opacity-20 ${
              hasError ? 'bg-pink-300' : 'bg-emerald-300'
            }`}
          />

          <div className="relative flex items-start gap-8">
            <div
              className={`flex-shrink-0 p-5 rounded-2xl shadow-xl ${
                hasError
                  ? 'bg-gradient-to-br from-red-500 to-pink-500'
                  : 'bg-gradient-to-br from-green-500 to-emerald-500'
              }`}
            >
              {hasError ? (
                <XCircle className="w-16 h-16 text-white" />
              ) : (
                <CheckCircle2 className="w-16 h-16 text-white" />
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-medium text-gray-900 mb-4">
                {hasError ? '오류가 발견되었습니다' : '완벽합니다!'}
              </h2>
              {hasError && result.earliestErrorStep && (
                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 mb-4 inline-block border-2 border-red-200">
                  <p className="text-xl text-gray-800">
                    <strong className="text-red-600">첫 오류 단계:</strong> Step{' '}
                    {result.earliestErrorStep}
                  </p>
                </div>
              )}
              <p className="text-xl text-gray-700 leading-relaxed">
                {result.summary}
              </p>
            </div>
          </div>
        </div>

        {/* 풀이 단계 분석 */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-3xl font-medium text-gray-900 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              풀이 단계 분석
            </h3>
          </div>
          <StepList
            steps={steps}
            earliestErrorStep={result.earliestErrorStep}
          />
        </div>

        {/* 상세 피드백 */}
        {hasError && (
          <FeedbackBox
            feedback={result.feedback}
            summary={result.summary}
            earliestErrorStep={result.earliestErrorStep}
            onRetry={() => router.push(`/problems/${solution.problemId}`)}
          />
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Send, FileText } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ImageUploader from '@/components/ImageUploader';
import LoadingSpinner from '@/components/LoadingSpinner';
import { getProblem, submitSolution } from '@/lib/api';
import type { ProblemResponse } from '@/lib/api';

export default function ProblemDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [problem, setProblem] = useState<ProblemResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProblem(params.id)
      .then(setProblem)
      .catch(() => setProblem(null))
      .finally(() => setLoading(false));
  }, [params.id]);

  const handleSubmit = async () => {
    if (!selectedImage || !problem) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const solution = await submitSolution(problem.id, selectedImage);
      router.push(`/solutions/${solution.id}`);
    } catch (err) {
      setError('분석에 실패했습니다. 다시 시도해주세요.');
      setIsAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-500">
          <p className="text-lg">문제를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            문제를 찾을 수 없습니다.
          </p>
        </div>
      </div>
    );
  }

  const difficultyColor: Record<string, string> = {
    쉬움: 'from-green-400 to-emerald-500',
    보통: 'from-yellow-400 to-orange-500',
    어려움: 'from-red-400 to-pink-500',
  };

  const chapterColor: Record<string, string> = {
    '순열과 조합': 'from-violet-50 to-purple-50 text-violet-700 border-violet-200',
    확률: 'from-blue-50 to-cyan-50 text-blue-700 border-blue-200',
    통계: 'from-emerald-50 to-teal-50 text-emerald-700 border-emerald-200',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      <Navbar />

      {isAnalyzing && <LoadingSpinner />}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => router.push('/problems')}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          문제 리스트로 돌아가기
        </button>

        {/* 문제 정보 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-purple-100 relative overflow-hidden">
          <div
            className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${difficultyColor[problem.difficulty] || ''}`}
          />

          <div className="flex items-start gap-3 mb-6">
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-3 rounded-xl">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                <span
                  className={`px-3 py-1.5 bg-gradient-to-r ${chapterColor[problem.chapter] || ''} rounded-lg text-sm border`}
                >
                  {problem.chapter}
                </span>
              </div>
              <h1 className="text-3xl font-medium text-gray-900 mb-4">
                {problem.title}
              </h1>
            </div>
          </div>

          {/* 문제 내용 */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-gray-200 p-6">
            <p className="text-lg text-gray-800 leading-relaxed whitespace-pre-line">
              {problem.content}
            </p>
          </div>
        </div>

        {/* 풀이 제출 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-purple-100">
          <h2 className="text-2xl font-medium mb-2 text-gray-900">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              풀이 제출
            </span>
          </h2>
          <p className="text-gray-600 mb-8">
            문제를 풀고 작성한 풀이 과정을 사진으로 찍어 업로드하세요
          </p>

          <ImageUploader
            onImageSelect={setSelectedImage}
            selectedImage={selectedImage}
            onClearImage={() => setSelectedImage(null)}
          />
        </div>

        {error && (
          <div className="text-center mb-6">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {selectedImage && (
          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={isAnalyzing}
              className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-5 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl hover:scale-105 text-lg font-medium"
            >
              <Send className="w-6 h-6" />
              AI 분석 시작하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { useSearchParams, useRouter } from 'next/navigation';
import { BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ProblemCard from '@/components/ProblemCard';
import { selectedChapterAtom } from '@/store/atoms';
import { getProblems, saveToken } from '@/lib/api';
import type { ProblemResponse } from '@/lib/api';
import type { Chapter } from '@/types';

const tabs: Array<Chapter | '전체'> = ['전체', '순열과 조합', '확률', '통계'];

export default function ProblemsPage() {
  const [selectedChapter, setSelectedChapter] = useAtom(selectedChapterAtom);
  const [problems, setProblems] = useState<ProblemResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const router = useRouter();

  // OAuth 후 토큰 저장
  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      saveToken(token);
      router.replace('/problems');
    }
  }, [searchParams, router]);

  // 문제 목록 로드
  useEffect(() => {
    setLoading(true);
    getProblems(selectedChapter === '전체' ? undefined : selectedChapter)
      .then(setProblems)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedChapter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl mb-4 shadow-lg">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-medium text-gray-900 mb-3 bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
            확률과 통계
          </h2>
          <p className="text-xl text-gray-600">풀고 싶은 문제를 선택하세요</p>
        </div>

        {/* 단원 탭 */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-2xl shadow-lg border-2 border-purple-100 p-1.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedChapter(tab)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all ${
                  selectedChapter === tab
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 문제 카드 그리드 */}
        {loading ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">문제를 불러오는 중...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))}
          </div>
        )}

        {!loading && problems.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">해당 단원에 등록된 문제가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}

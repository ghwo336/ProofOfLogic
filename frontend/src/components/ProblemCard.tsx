'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Problem {
  id: string;
  title: string;
  chapter: string;
  content?: string;
  difficulty: string;
}

const difficultyColor: Record<string, string> = {
  쉬움: 'from-green-400 to-emerald-500',
  보통: 'from-yellow-400 to-orange-500',
  어려움: 'from-red-400 to-pink-500',
};

const difficultyBg: Record<string, string> = {
  쉬움: 'bg-green-50 border-green-200',
  보통: 'bg-yellow-50 border-yellow-200',
  어려움: 'bg-red-50 border-red-200',
};

const chapterColor: Record<string, string> = {
  '순열과 조합': 'from-violet-50 to-purple-50 text-violet-700 border-violet-200',
  확률: 'from-blue-50 to-cyan-50 text-blue-700 border-blue-200',
  통계: 'from-emerald-50 to-teal-50 text-emerald-700 border-emerald-200',
};

interface ProblemCardProps {
  problem: Problem;
}

export default function ProblemCard({ problem }: ProblemCardProps) {
  return (
    <Link
      href={`/problems/${problem.id}`}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer p-6 border-2 border-gray-100 hover:border-purple-300 hover:-translate-y-1 relative overflow-hidden block"
    >
      <div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${difficultyColor[problem.difficulty]}`}
      />

      {/* 문제 미리보기 */}
      <div className="w-full h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl mb-4 overflow-hidden p-4">
        <p className="text-sm text-gray-600 line-clamp-4 whitespace-pre-line">
          {problem.content || '문제 내용'}
        </p>
      </div>

      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900 group-hover:text-purple-600 transition-colors pr-2">
          {problem.title}
        </h3>
        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
      </div>

      <div className="flex items-center justify-between">
        <span
          className={`px-3 py-1.5 bg-gradient-to-r ${chapterColor[problem.chapter]} rounded-lg text-sm border`}
        >
          {problem.chapter}
        </span>
        <span className={`px-4 py-2 rounded-xl text-sm border-2 ${difficultyBg[problem.difficulty]}`}>
          <span
            className={`bg-gradient-to-r ${difficultyColor[problem.difficulty]} bg-clip-text text-transparent font-medium`}
          >
            {problem.difficulty}
          </span>
        </span>
      </div>
    </Link>
  );
}

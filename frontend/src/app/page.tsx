'use client';

import { useRouter } from 'next/navigation';
import { Brain, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (provider: string) => {
    window.location.href = `http://localhost:3001/auth/${provider}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
        <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" />
      </div>

      <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12 max-w-md w-full mx-4 border border-white/20">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <Brain className="w-16 h-16 text-purple-600" />
              <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
            </div>
          </div>
          <h1 className="text-4xl font-medium mb-3 bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
            Logic Math Arena
          </h1>
          <p className="text-lg text-gray-600">
            정답이 아니라 논리를 평가합니다
          </p>
          <p className="text-sm text-gray-500 mt-2">
            확률과 통계 풀이를 AI가 분석합니다
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleLogin('google')}
            className="w-full bg-white border-2 border-gray-200 text-gray-700 py-4 px-6 rounded-2xl hover:border-purple-300 hover:shadow-lg transition-all flex items-center justify-center gap-3 group"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="group-hover:text-purple-600 transition-colors font-medium">
              Google 로그인
            </span>
          </button>

        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          로그인하여 AI 수학 풀이 분석을 시작하세요
        </p>
      </div>
    </div>
  );
}

'use client';

import { Loader2, Sparkles, Brain } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-900/90 via-blue-900/90 to-cyan-900/90 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-12 max-w-md mx-4 text-center shadow-2xl border-2 border-purple-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 opacity-50" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-300 rounded-full blur-3xl opacity-30 animate-pulse" />

        <div className="relative">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse" />
              <div className="relative bg-gradient-to-br from-purple-500 to-blue-500 rounded-full p-6">
                <Brain className="w-12 h-12 text-white" />
              </div>
              <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -right-2 animate-bounce" />
            </div>
          </div>

          <Loader2 className="w-12 h-12 text-purple-600 animate-spin mx-auto mb-6" />

          <h3 className="text-2xl font-medium mb-3 text-gray-900">
            AI가 풀이를 분석하고 있습니다...
          </h3>
          <p className="text-gray-600 mb-4">약 3~5초 소요됩니다</p>

          <div className="flex items-center justify-center gap-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.1s]" />
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]" />
          </div>
        </div>
      </div>
    </div>
  );
}

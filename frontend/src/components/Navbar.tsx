'use client';

import Link from 'next/link';
import { Brain, User, Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/problems" className="flex items-center gap-3 group">
            <div className="relative">
              <Brain className="w-8 h-8 text-white" />
              <Sparkles className="w-4 h-4 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <h1 className="text-2xl font-medium text-white group-hover:scale-105 transition-transform">
              Logic Math Arena
            </h1>
          </Link>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all border border-white/30">
            <User className="w-5 h-5 text-white" />
            <span className="text-white">프로필</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

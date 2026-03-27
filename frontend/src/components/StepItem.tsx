'use client';

import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import type { Step } from '@/types';

interface StepItemProps {
  step: Step;
  isFirstError: boolean;
}

export default function StepItem({ step, isFirstError }: StepItemProps) {
  const getStatusIcon = () => {
    if (step.correct === true) {
      return <CheckCircle className="w-7 h-7 text-green-600" />;
    } else if (step.correct === false) {
      return <XCircle className="w-7 h-7 text-red-600" />;
    }
    return <AlertCircle className="w-7 h-7 text-yellow-600" />;
  };

  const getStatusColor = () => {
    if (step.correct === true) {
      return 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300';
    } else if (step.correct === false) {
      return isFirstError
        ? 'bg-gradient-to-br from-red-100 to-pink-100 border-red-400 ring-4 ring-red-300 shadow-xl'
        : 'bg-gradient-to-br from-red-50 to-pink-50 border-red-300';
    }
    return 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300';
  };

  const getStatusText = () => {
    if (step.correct === true) return '정상';
    if (step.correct === false) return '오류';
    return '불확실';
  };

  const getBadgeColor = () => {
    if (step.correct === true) {
      return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white';
    } else if (step.correct === false) {
      return 'bg-gradient-to-r from-red-500 to-pink-500 text-white';
    }
    return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white';
  };

  return (
    <div
      className={`border-2 rounded-2xl p-6 transition-all ${getStatusColor()} ${
        isFirstError ? 'scale-[1.02]' : 'hover:shadow-lg'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 bg-white p-2 rounded-xl shadow-md">
          {getStatusIcon()}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <h3 className="text-xl font-medium text-gray-900">
              Step {step.step}
            </h3>
            <span
              className={`px-4 py-1.5 rounded-full text-sm shadow-md ${getBadgeColor()}`}
            >
              {getStatusText()}
            </span>
            {isFirstError && (
              <span className="px-4 py-1.5 rounded-full text-sm bg-gradient-to-r from-red-600 to-pink-600 text-white animate-pulse shadow-lg">
                첫 오류
              </span>
            )}
          </div>
          {step.description && (
            <p className="text-gray-800 text-lg bg-white/50 rounded-lg p-4">
              {step.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

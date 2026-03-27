'use client';

import StepItem from './StepItem';
import type { Step } from '@/types';

interface StepListProps {
  steps: Step[];
  earliestErrorStep: number | null;
}

export default function StepList({ steps, earliestErrorStep }: StepListProps) {
  return (
    <div className="space-y-4">
      {steps.map((step) => (
        <StepItem
          key={step.step}
          step={step}
          isFirstError={earliestErrorStep === step.step}
        />
      ))}
    </div>
  );
}

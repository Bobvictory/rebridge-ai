'use client';

import { cn } from '@/lib/utils';
import { RiskLevel } from '@/lib/types';

interface ProgressStepsProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export function ProgressSteps({ steps, currentStep, className }: ProgressStepsProps) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isPending = index > currentStep;

        return (
          <div key={index} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  'transition-all duration-300',
                  isCompleted && 'bg-accent-success text-white',
                  isCurrent && 'bg-brand-primary text-white ring-4 ring-brand-primary/20',
                  isPending && 'bg-surface-tertiary text-text-muted border border-border'
                )}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={cn(
                  'text-xs mt-2 whitespace-nowrap',
                  isCurrent && 'text-brand-primary font-medium',
                  isCompleted && 'text-accent-success',
                  isPending && 'text-text-muted'
                )}
              >
                {step}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 mb-5 bg-surface-tertiary relative overflow-hidden">
                <div
                  className={cn(
                    'absolute inset-y-0 left-0 bg-accent-success transition-all duration-500',
                    isCompleted ? 'w-full' : 'w-0'
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className={cn(sizes[size], 'animate-spin', className)}>
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="60"
          strokeDashoffset="20"
          className="text-text-muted opacity-25"
        />
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="60"
          strokeDashoffset="20"
          className="text-brand-primary"
          style={{
            animation: 'spin 1s linear infinite',
            transformOrigin: 'center',
          }}
        />
      </svg>
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

interface AnalysisProgressProps {
  currentStepLabel: string;
  progress: number;
  step: number;
  totalSteps: number;
}

export function AnalysisProgress({ currentStepLabel, progress, step, totalSteps }: AnalysisProgressProps) {
  return (
    <div className="card-base">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <LoadingSpinner size="md" />
          <div>
            <div className="font-medium text-text-primary">AI 分析进行中...</div>
            <div className="text-sm text-text-secondary">{currentStepLabel}</div>
          </div>
        </div>
        <div className="text-sm text-text-muted">
          {step} / {totalSteps}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 bg-surface-tertiary rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-primary to-accent-purple
            transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between mt-2 text-xs text-text-muted">
        <span>开始分析</span>
        <span>{progress}%</span>
        <span>即将完成</span>
      </div>

      {/* Step Pills */}
      <div className="flex flex-wrap gap-2 mt-4">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-300',
              i < step - 1 && 'bg-accent-success/20 text-accent-success',
              i === step - 1 && 'bg-brand-primary/20 text-brand-primary ring-2 ring-brand-primary/30',
              i > step - 1 && 'bg-surface-tertiary text-text-muted'
            )}
          >
            {i < step - 1 ? '✓' : i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('shimmer rounded-lg', className)} />
  );
}

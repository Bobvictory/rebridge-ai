'use client';

import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'teal';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
  const variants = {
    default: 'bg-surface-tertiary text-text-secondary',
    success: 'bg-accent-success/15 text-accent-success',
    warning: 'bg-accent-warning/15 text-accent-warning',
    danger: 'bg-accent-danger/15 text-accent-danger',
    info: 'bg-accent-info/15 text-accent-info',
    purple: 'bg-accent-purple/15 text-accent-purple',
    teal: 'bg-accent-teal/15 text-accent-teal',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span className={cn(
      'inline-flex items-center rounded-full font-medium',
      variants[variant],
      sizes[size],
      className
    )}>
      {children}
    </span>
  );
}

interface ScoreBadgeProps {
  score: number;
  maxScore?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export function ScoreBadge({ score, maxScore = 10, size = 'md', showLabel = false, className }: ScoreBadgeProps) {
  const percentage = (score / maxScore) * 100;

  let color = 'text-accent-success bg-accent-success/15';
  if (percentage < 60) color = 'text-accent-danger bg-accent-danger/15';
  else if (percentage < 75) color = 'text-accent-warning bg-accent-warning/15';

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span className={cn(
      'inline-flex items-center rounded font-semibold',
      color,
      sizes[size],
      className
    )}>
      {score.toFixed(1)}
      {showLabel && <span className="text-xs font-normal ml-1 opacity-75">/ {maxScore}</span>}
    </span>
  );
}

interface RiskBadgeProps {
  level: 'low' | 'medium' | 'high';
  score?: number;
  className?: string;
}

export function RiskBadge({ level, score, className }: RiskBadgeProps) {
  const config = {
    low: { label: '低风险', color: 'bg-accent-success/15 text-accent-success', icon: '✓' },
    medium: { label: '中风险', color: 'bg-accent-warning/15 text-accent-warning', icon: '⚠' },
    high: { label: '高风险', color: 'bg-accent-danger/15 text-accent-danger', icon: '✕' },
  };

  const { label, color, icon } = config[level];

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium',
      color,
      className
    )}>
      <span>{icon}</span>
      <span>{label}</span>
      {score !== undefined && (
        <span className="opacity-75 text-xs">({score})</span>
      )}
    </span>
  );
}

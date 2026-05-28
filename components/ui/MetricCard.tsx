'use client';

import { cn, getScoreColor } from '@/lib/utils';

interface MetricCardProps {
  label: string;
  value: number | string;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  unit?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  change,
  trend = 'neutral',
  unit,
  icon,
  accentColor = '#6366F1',
  className,
}: MetricCardProps) {
  const getTrendColor = () => {
    if (trend === 'up') return 'text-accent-success';
    if (trend === 'down') return 'text-accent-danger';
    return 'text-text-muted';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  return (
    <div
      className={cn(
        'card-base card-hover relative overflow-hidden',
        className
      )}
    >
      {/* Accent Glow */}
      <div
        className="absolute top-0 left-0 w-1 h-full opacity-60"
        style={{ backgroundColor: accentColor }}
      />

      <div className="flex items-start justify-between mb-3">
        <span className="text-sm text-text-secondary">{label}</span>
        {icon && (
          <div
            className="p-2 rounded-lg opacity-80"
            style={{ backgroundColor: `${accentColor}20` }}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-text-primary">
          {value}
        </span>
        {unit && (
          <span className="text-sm text-text-muted mb-1">{unit}</span>
        )}
      </div>

      {change !== undefined && (
        <div className={cn('flex items-center gap-1 mt-2 text-xs', getTrendColor())}>
          <span>{getTrendIcon()}</span>
          <span>{Math.abs(change)}%</span>
          <span className="text-text-muted">vs 上期</span>
        </div>
      )}
    </div>
  );
}

// Skeleton loader for metric cards
export function MetricCardSkeleton() {
  return (
    <div className="card-base relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-border animate-pulse" />
      <div className="h-4 w-24 bg-surface-tertiary rounded animate-pulse mb-3" />
      <div className="h-8 w-16 bg-surface-tertiary rounded animate-pulse" />
      <div className="h-3 w-16 bg-surface-tertiary rounded animate-pulse mt-2" />
    </div>
  );
}

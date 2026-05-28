'use client';

import { cn } from '@/lib/utils';
import { RiskLevel } from '@/lib/types';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface AbilityRadarProps {
  data: Array<{
    dimension: string;
    fullMark: number;
    value: number;
    label: string;
  }>;
  className?: string;
}

export function AbilityRadar({ data, className }: AbilityRadarProps) {
  return (
    <div className={cn('w-full h-[300px]', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#2A3347" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: '#8B95A8', fontSize: 12 }}
            tickLine={false}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fill: '#5C6578', fontSize: 10 }}
            tickCount={5}
            stroke="#2A3347"
          />
          <defs>
            <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <Radar
            name="能力评分"
            dataKey="value"
            stroke="#6366F1"
            strokeWidth={2}
            fill="url(#radarGradient)"
            dot={{ r: 4, fill: '#6366F1', strokeWidth: 0 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#161B27',
              border: '1px solid #2A3347',
              borderRadius: '8px',
              color: '#F0F2F7',
            }}
            formatter={(value: number) => [value.toFixed(1), '评分']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Simple bar chart for rejection reasons
interface ReasonBarProps {
  reason: string;
  count: number;
  percentage: number;
  maxCount: number;
}

export function ReasonBar({ reason, count, percentage, maxCount }: ReasonBarProps) {
  const widthPercent = (count / maxCount) * 100;

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
          {reason}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{count}人</span>
          <span className="text-xs text-text-muted">{percentage.toFixed(1)}%</span>
        </div>
      </div>
      <div className="h-2 bg-surface-tertiary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-brand-primary to-accent-purple rounded-full
            transition-all duration-700 ease-out"
          style={{ width: `${widthPercent}%` }}
        />
      </div>
    </div>
  );
}

// Trend line chart data
interface TrendLineProps {
  data: Array<{
    week: string;
    value: number;
    label: string;
  }>;
  color?: string;
  label?: string;
  className?: string;
}

export function SimpleTrendLine({ data, color = '#6366F1', label = '数值', className }: TrendLineProps) {
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;

  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * 100,
    y: 100 - ((d.value - min) / range) * 80 - 10,
  }));

  const pathD = points.map((p, i) =>
    i === 0 ? `M ${p.x},${p.y}` : `L ${p.x},${p.y}`
  ).join(' ');

  const areaD = `${pathD} L 100,100 L 0,100 Z`;

  return (
    <div className={cn('w-full h-24 relative', className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map(y => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="100"
            y2={y}
            stroke="#2A3347"
            strokeWidth="0.2"
          />
        ))}

        {/* Area fill */}
        <defs>
          <linearGradient id={`areaGrad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={areaD} fill={`url(#areaGrad-${color.replace('#', '')})`} />

        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Dots */}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="1"
            fill={color}
          />
        ))}
      </svg>

      {/* Labels */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[8px] text-text-muted">
        {data.map((d, i) => (
          <span key={i}>{d.week}</span>
        ))}
      </div>
    </div>
  );
}

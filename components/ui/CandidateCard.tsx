'use client';

import { cn } from '@/lib/utils';
import { Candidate, CandidateStatus, RiskLevel } from '@/lib/types';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  Clock,
  MoreHorizontal,
  Eye,
  Trash2,
  Database,
  Send,
} from 'lucide-react';
import { formatRelativeTime, getRiskColor, getRiskBgColor, getInitials, getAvatarColor } from '@/lib/utils';

interface CandidateCardProps {
  candidate: Candidate;
  onClick?: () => void;
  onDelete?: () => void;
  onSendFeedback?: () => void;
  onAddToPool?: () => void;
  showActions?: boolean;
  compact?: boolean;
}

export function CandidateCard({
  candidate,
  onClick,
  onDelete,
  onSendFeedback,
  onAddToPool,
  showActions = true,
  compact = false,
}: CandidateCardProps) {
  const getStatusBadge = (status: CandidateStatus) => {
    const badges: Record<CandidateStatus, { label: string; color: string }> = {
      pending: { label: '待分析', color: 'bg-accent-warning/10 text-accent-warning' },
      analyzing: { label: '分析中', color: 'bg-accent-info/10 text-accent-info' },
      analyzed: { label: '已分析', color: 'bg-accent-purple/10 text-accent-purple' },
      feedback_sent: { label: '已反馈', color: 'bg-accent-success/10 text-accent-success' },
      pooled: { label: '人才池', color: 'bg-accent-teal/10 text-accent-teal' },
    };
    return badges[status];
  };

  const statusBadge = getStatusBadge(candidate.status);

  if (compact) {
    return (
      <div
        className="flex items-center gap-4 p-4 bg-surface-secondary border border-border rounded-card
          hover:border-border-light transition-all duration-150 cursor-pointer group"
        onClick={onClick}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
          style={{ backgroundColor: getAvatarColor(candidate.name) }}
        >
          {getInitials(candidate.name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-text-primary">{candidate.name}</span>
            <span className={`badge ${statusBadge.color}`}>{statusBadge.label}</span>
          </div>
          <div className="text-xs text-text-secondary mt-0.5">{candidate.position}</div>
        </div>
        {candidate.emotionRisk && (
          <span className={cn('badge', getRiskColor(candidate.emotionRisk.level))}>
            风险{candidate.emotionRisk.level === 'low' ? '低' : candidate.emotionRisk.level === 'medium' ? '中' : '高'}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="card-base card-hover group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
            style={{ backgroundColor: getAvatarColor(candidate.name) }}
          >
            {getInitials(candidate.name)}
          </div>
          <div>
            <div className="font-semibold text-text-primary">{candidate.name}</div>
            <div className="text-sm text-text-secondary">{candidate.position}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn('badge', statusBadge.color)}>{statusBadge.label}</span>
          {showActions && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {candidate.status === 'analyzed' && onSendFeedback && (
                <button
                  onClick={(e) => { e.stopPropagation(); onSendFeedback(); }}
                  className="p-1.5 rounded hover:bg-surface-tertiary text-text-muted hover:text-accent-success"
                  title="发送反馈"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
              {(candidate.status === 'analyzed' || candidate.status === 'feedback_sent') && onAddToPool && (
                <button
                  onClick={(e) => { e.stopPropagation(); onAddToPool(); }}
                  className="p-1.5 rounded hover:bg-surface-tertiary text-text-muted hover:text-accent-teal"
                  title="加入人才池"
                >
                  <Database className="w-4 h-4" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(); }}
                  className="p-1.5 rounded hover:bg-surface-tertiary text-text-muted hover:text-accent-danger"
                  title="删除"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tags */}
      {candidate.poolTags && candidate.poolTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {candidate.poolTags.slice(0, 4).map((tag, i) => (
            <span
              key={i}
              className="px-2 py-0.5 bg-surface-tertiary text-text-secondary text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {candidate.emotionRisk && (
          <div className={cn('p-2.5 rounded-lg text-center', getRiskBgColor(candidate.emotionRisk.level))}>
            <div className="text-xs text-text-muted mb-0.5">情绪风险</div>
            <div className={cn('font-semibold text-sm', getRiskColor(candidate.emotionRisk.level))}>
              {candidate.emotionRisk.level === 'low' ? '低' : candidate.emotionRisk.level === 'medium' ? '中' : '高'}
            </div>
          </div>
        )}
        {candidate.matchScore && (
          <div className="p-2.5 rounded-lg text-center bg-accent-teal/10">
            <div className="text-xs text-text-muted mb-0.5">匹配度</div>
            <div className="font-semibold text-sm text-accent-teal">{candidate.matchScore}%</div>
          </div>
        )}
        {candidate.abilityProfile && (
          <div className="p-2.5 rounded-lg text-center bg-brand-primary/10">
            <div className="text-xs text-text-muted mb-0.5">成长潜力</div>
            <div className="font-semibold text-sm text-brand-primary">
              {candidate.abilityProfile.growthPotential.toFixed(1)}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-text-muted">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {formatRelativeTime(candidate.updatedAt)}
        </div>
        <button
          onClick={onClick}
          className="flex items-center gap-1 text-brand-primary hover:text-brand-hover transition-colors"
        >
          查看详情
          <Eye className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

// Skeleton
export function CandidateCardSkeleton() {
  return (
    <div className="card-base">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-surface-tertiary animate-pulse" />
        <div>
          <div className="h-4 w-24 bg-surface-tertiary rounded animate-pulse mb-1" />
          <div className="h-3 w-16 bg-surface-tertiary rounded animate-pulse" />
        </div>
      </div>
      <div className="flex gap-1.5 mb-4">
        <div className="h-5 w-16 bg-surface-tertiary rounded-full animate-pulse" />
        <div className="h-5 w-20 bg-surface-tertiary rounded-full animate-pulse" />
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="h-14 bg-surface-tertiary rounded-lg animate-pulse" />
        <div className="h-14 bg-surface-tertiary rounded-lg animate-pulse" />
        <div className="h-14 bg-surface-tertiary rounded-lg animate-pulse" />
      </div>
      <div className="h-3 w-32 bg-surface-tertiary rounded animate-pulse" />
    </div>
  );
}

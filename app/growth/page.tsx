'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import { Badge, LoadingSpinner } from '@/components/ui';
import {
  Compass,
  Target,
  BookOpen,
  Trophy,
  Calendar,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Sparkles,
  Database,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GrowthPage() {
  const router = useRouter();
  const { candidates, currentCandidateId, selectCandidate, getCandidateGrowthPath, updateCandidate, showToast } = useApp();

  const [selectedWeek, setSelectedWeek] = useState(0);

  const analyzedCandidates = candidates.filter(
    c => c.status === 'analyzed' || c.status === 'feedback_sent' || c.status === 'pooled'
  );
  const selectedCandidate = currentCandidateId
    ? candidates.find(c => c.id === currentCandidateId)
    : analyzedCandidates[0];

  const growthPath = selectedCandidate ? getCandidateGrowthPath(selectedCandidate.id) : null;

  const handleAddToPool = () => {
    if (!selectedCandidate) return;
    updateCandidate(selectedCandidate.id, { status: 'pooled' });
    showToast('已加入人才池', 'success');
    router.push('/pool');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">成长路径</h1>
          <p className="text-text-secondary mt-1">
            基于能力画像定制的 30 天成长计划
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Candidate Selection */}
        <div className="space-y-6">
          <div className="card-base">
            <h3 className="font-semibold text-text-primary mb-4">选择候选人</h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {analyzedCandidates.map(c => (
                <div
                  key={c.id}
                  onClick={() => { selectCandidate(c.id); setSelectedWeek(0); }}
                  className={cn(
                    'p-3 rounded-btn cursor-pointer transition-all duration-150',
                    selectedCandidate?.id === c.id
                      ? 'bg-brand-primary/15 border border-brand-primary/30'
                      : 'hover:bg-surface-tertiary border border-transparent'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium text-sm"
                      style={{ backgroundColor: `hsl(${c.name.charCodeAt(0) * 15}, 60%, 50%)` }}
                    >
                      {c.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-text-primary">{c.name}</div>
                      <div className="text-xs text-text-muted">{c.position}</div>
                    </div>
                    {c.gaps && c.gaps.length > 0 && (
                      <Badge variant="warning" size="sm">
                        {c.gaps.length} 个 Gap
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gap Summary */}
          {selectedCandidate?.gaps && selectedCandidate.gaps.length > 0 && (
            <div className="card-base">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-accent-warning" />
                <h3 className="font-semibold text-text-primary">待提升方向</h3>
              </div>
              <div className="space-y-2">
                {selectedCandidate.gaps.map((gap, i) => (
                  <div key={i} className="p-3 bg-accent-warning/5 border border-accent-warning/20 rounded-btn">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-text-primary">
                        {gap.dimension === 'technical' ? '技术基础' :
                         gap.dimension === 'communication' ? '沟通表达' :
                         gap.dimension === 'projectDepth' ? '项目深度' :
                         gap.dimension === 'jobMatch' ? '岗位匹配' :
                         '成长潜力'}
                      </span>
                      <Badge variant={gap.score < 6 ? 'danger' : 'warning'} size="sm">
                        {gap.score.toFixed(1)}
                      </Badge>
                    </div>
                    <p className="text-xs text-text-secondary">{gap.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Growth Path Content */}
        <div className="lg:col-span-2 space-y-6">
          {!selectedCandidate || !growthPath ? (
            <div className="card-base flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 rounded-full bg-surface-tertiary flex items-center justify-center mb-4">
                <Compass className="w-8 h-8 text-text-muted" />
              </div>
              <p className="text-text-secondary mb-2">请先选择已分析的候选人</p>
              <p className="text-text-muted text-xs">
                AI 将根据候选人的能力画像，生成定制化的成长路径
              </p>
            </div>
          ) : (
            <>
              {/* Overall Summary */}
              <div className="card-base bg-gradient-to-br from-brand-primary/10 to-accent-purple/10 border-brand-primary/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary mb-2">
                      {selectedCandidate.name} 的成长规划
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {growthPath.overallSummary}
                    </p>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border/50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">{growthPath.recommendations.length}</div>
                    <div className="text-xs text-text-muted">提升方向</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-success">30</div>
                    <div className="text-xs text-text-muted">天成长计划</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-purple">
                      {selectedCandidate.abilityProfile?.growthPotential.toFixed(1) || '-'}
                    </div>
                    <div className="text-xs text-text-muted">成长潜力分</div>
                  </div>
                </div>
              </div>

              {/* Learning Paths */}
              <div className="card-base">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-accent-purple" />
                  <h3 className="font-semibold text-text-primary">学习路径推荐</h3>
                </div>
                <div className="space-y-4">
                  {growthPath.recommendations.map((rec, i) => (
                    <div key={i} className="p-4 bg-surface-tertiary rounded-card">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-brand-primary/20 text-brand-primary text-xs font-bold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <span className="font-medium text-text-primary">{rec.gap}</span>
                        </div>
                        <Badge
                          variant={rec.priority === 'high' ? 'danger' : 'warning'}
                          size="sm"
                        >
                          {rec.priority === 'high' ? '高优先级' : '中优先级'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-3">
                        {rec.learningPaths.map((lp, j) => (
                          <div key={j} className="flex items-start gap-2 p-2 bg-surface-secondary rounded-btn">
                            <BookOpen className="w-4 h-4 text-accent-info flex-shrink-0 mt-0.5" />
                            <div>
                              <div className="text-sm font-medium text-text-primary">{lp.title}</div>
                              <div className="text-xs text-text-muted">{lp.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 p-2 bg-accent-success/5 border border-accent-success/20 rounded-btn">
                        <Trophy className="w-4 h-4 text-accent-success flex-shrink-0" />
                        <span className="text-sm text-text-secondary">
                          建议项目：<span className="text-text-primary font-medium">{rec.suggestedProject}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 30 Day Plan */}
              <div className="card-base">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-accent-teal" />
                    <h3 className="font-semibold text-text-primary">30 天成长计划</h3>
                  </div>
                </div>

                {/* Week Selector */}
                <div className="flex gap-2 mb-4">
                  {growthPath.thirtyDayPlan.map((week, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedWeek(i)}
                      className={cn(
                        'flex-1 py-2 rounded-btn text-sm font-medium transition-all duration-150',
                        selectedWeek === i
                          ? 'bg-brand-primary text-white'
                          : 'bg-surface-tertiary text-text-secondary hover:text-text-primary'
                      )}
                    >
                      Week {week.week}
                    </button>
                  ))}
                </div>

                {/* Week Content */}
                {growthPath.thirtyDayPlan[selectedWeek] && (
                  <div className="p-4 bg-surface-tertiary rounded-card animate-fade-in">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-accent-teal/20 text-accent-teal flex items-center justify-center text-sm font-bold">
                        W{selectedWeek + 1}
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">
                          {growthPath.thirtyDayPlan[selectedWeek].theme}
                        </div>
                        <div className="text-xs text-text-muted">
                          {growthPath.thirtyDayPlan[selectedWeek].goals.length} 个目标
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="text-sm font-medium text-text-secondary mb-2">📋 本周目标</div>
                      {growthPath.thirtyDayPlan[selectedWeek].goals.map((goal, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                          <span className="text-sm text-text-primary">{goal}</span>
                        </div>
                      ))}
                    </div>

                    {growthPath.thirtyDayPlan[selectedWeek].resources.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-sm font-medium text-text-secondary mb-2">📚 学习资源</div>
                        <div className="flex flex-wrap gap-2">
                          {growthPath.thirtyDayPlan[selectedWeek].resources.map((r, i) => (
                            <span key={i} className="px-3 py-1 bg-surface-secondary rounded-full text-xs text-text-secondary">
                              {r.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Week Navigation */}
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => setSelectedWeek(Math.max(0, selectedWeek - 1))}
                    disabled={selectedWeek === 0}
                    className="btn-ghost flex items-center gap-1 disabled:opacity-30"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    上周
                  </button>
                  <button
                    onClick={() => setSelectedWeek(Math.min(3, selectedWeek + 1))}
                    disabled={selectedWeek === 3}
                    className="btn-ghost flex items-center gap-1 disabled:opacity-30"
                  >
                    下周
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={() => router.push('/feedback')}
                  className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2"
                >
                  返回反馈生成
                </button>
                <button
                  onClick={handleAddToPool}
                  className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
                >
                  <Database className="w-4 h-4" />
                  加入人才池
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

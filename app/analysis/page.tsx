'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import {
  AbilityRadar,
  CandidateCard,
  Badge,
  ScoreBadge,
  RiskBadge,
  Modal,
  AnalysisProgress,
} from '@/components/ui';
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  MessageSquare,
  Compass,
  ChevronRight,
  CheckCircle,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { cn, dimensionLabels, dimensionColors } from '@/lib/utils';
import { Candidate, AbilityDimensions, EmotionRisk, AbilityGap } from '@/lib/types';

export default function AnalysisPage() {
  const router = useRouter();
  const { candidates, currentCandidateId, selectCandidate, isAnalyzing, analysisProgress } = useApp();

  const analyzedCandidates = candidates.filter(
    c => c.status === 'analyzed' || c.status === 'feedback_sent' || c.status === 'pooled'
  );

  const selectedCandidate = currentCandidateId
    ? candidates.find(c => c.id === currentCandidateId)
    : analyzedCandidates[0];

  if (isAnalyzing && analysisProgress) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">AI 分析进行中</h1>
          <p className="text-text-secondary">正在处理候选人信息，请稍候...</p>
        </div>
        <AnalysisProgress
          currentStepLabel={analysisProgress.currentStepLabel}
          progress={analysisProgress.progress}
          step={analysisProgress.step}
          totalSteps={analysisProgress.totalSteps}
        />
      </div>
    );
  }

  if (!selectedCandidate) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <Brain className="w-16 h-16 text-text-muted mb-4" />
        <h2 className="text-xl font-semibold text-text-primary mb-2">暂无分析数据</h2>
        <p className="text-text-secondary mb-4">请先在候选人录入页面添加并分析候选人</p>
        <button onClick={() => router.push('/review')} className="btn-primary">
          前往录入
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">智能解析</h1>
          <p className="text-text-secondary mt-1">
            AI 能力画像 · 情绪风险分析 · 优劣势提取
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Candidate List */}
        <div className="card-base">
          <h3 className="font-semibold text-text-primary mb-4">已分析候选人</h3>
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {analyzedCandidates.map(c => (
              <div
                key={c.id}
                onClick={() => selectCandidate(c.id)}
                className={cn(
                  'p-3 rounded-btn cursor-pointer transition-all duration-150',
                  selectedCandidate?.id === c.id
                    ? 'bg-brand-primary/15 border border-brand-primary/30'
                    : 'hover:bg-surface-tertiary border border-transparent'
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    style={{ backgroundColor: `hsl(${c.name.charCodeAt(0) * 15}, 60%, 50%)` }}
                  >
                    {c.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-text-primary text-sm">{c.name}</div>
                    <div className="text-xs text-text-muted">{c.position}</div>
                  </div>
                  {c.emotionRisk && (
                    <RiskBadge level={c.emotionRisk.level} className="text-xs" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Result */}
        <div className="lg:col-span-2 space-y-6">
          {/* Radar Chart */}
          <div className="card-base">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-primary/15 flex items-center justify-center">
                <Brain className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-text-primary">能力雷达图</h2>
                <p className="text-xs text-text-muted">五维能力量化评估</p>
              </div>
            </div>

            {selectedCandidate.abilityProfile ? (
              <>
                <AbilityRadar
                  data={Object.entries(selectedCandidate.abilityProfile).map(([key, value]) => ({
                    dimension: dimensionLabels[key] || key,
                    fullMark: 10,
                    value,
                    label: dimensionLabels[key] || key,
                  }))}
                />

                {/* Dimension Cards */}
                <div className="grid grid-cols-5 gap-3 mt-6">
                  {(Object.entries(selectedCandidate.abilityProfile) as [keyof AbilityDimensions, number][]).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <ScoreBadge score={value} showLabel size="md" />
                      <div className="text-xs text-text-muted mt-1">
                        {dimensionLabels[key]}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-text-muted">
                暂无分析数据
              </div>
            )}
          </div>

          {/* Strengths & Gaps */}
          <div className="grid grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="card-base border-accent-success/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-accent-success/15 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-accent-success" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">核心优势</h3>
                  <p className="text-xs text-text-muted">Candidate Strengths</p>
                </div>
              </div>
              <div className="space-y-2">
                {selectedCandidate.strengths?.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-accent-success/5 rounded-btn">
                    <CheckCircle className="w-4 h-4 text-accent-success flex-shrink-0" />
                    <span className="text-sm text-text-primary">{s}</span>
                  </div>
                )) || (
                  <div className="text-sm text-text-muted">暂无数据</div>
                )}
              </div>
            </div>

            {/* Gaps */}
            <div className="card-base border-accent-warning/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-accent-warning/15 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-accent-warning" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">核心 Gap</h3>
                  <p className="text-xs text-text-muted">Areas for Improvement</p>
                </div>
              </div>
              <div className="space-y-2">
                {selectedCandidate.gaps?.map((gap, i) => (
                  <div key={i} className="p-2 bg-accent-warning/5 rounded-btn">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-text-primary">
                        {dimensionLabels[gap.dimension]}
                      </span>
                      <ScoreBadge score={gap.score} />
                    </div>
                    <p className="text-xs text-text-secondary">{gap.description}</p>
                  </div>
                )) || (
                  <div className="text-sm text-text-muted">暂无数据</div>
                )}
              </div>
            </div>
          </div>

          {/* Emotion Risk */}
          {selectedCandidate.emotionRisk && (
            <div className={cn(
              'card-base',
              selectedCandidate.emotionRisk.level === 'high' && 'border-accent-danger/30 bg-accent-danger/5',
              selectedCandidate.emotionRisk.level === 'medium' && 'border-accent-warning/30 bg-accent-warning/5',
              selectedCandidate.emotionRisk.level === 'low' && 'border-accent-success/30 bg-accent-success/5'
            )}>
              <div className="flex items-center gap-3 mb-4">
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center',
                  selectedCandidate.emotionRisk.level === 'high' && 'bg-accent-danger/15',
                  selectedCandidate.emotionRisk.level === 'medium' && 'bg-accent-warning/15',
                  selectedCandidate.emotionRisk.level === 'low' && 'bg-accent-success/15'
                )}>
                  <AlertTriangle className={cn(
                    'w-5 h-5',
                    selectedCandidate.emotionRisk.level === 'high' && 'text-accent-danger',
                    selectedCandidate.emotionRisk.level === 'medium' && 'text-accent-warning',
                    selectedCandidate.emotionRisk.level === 'low' && 'text-accent-success'
                  )} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary">情绪风险评估</h3>
                  <p className="text-xs text-text-muted">Emotion Safety Check</p>
                </div>
                <RiskBadge level={selectedCandidate.emotionRisk.level} score={selectedCandidate.emotionRisk.score} />
              </div>

              {selectedCandidate.emotionRisk.warnings.length > 0 && (
                <div className="mb-4">
                  <div className="text-sm font-medium text-text-primary mb-2">⚠️ 检测到的风险措辞</div>
                  <div className="space-y-1.5">
                    {selectedCandidate.emotionRisk.warnings.map((w, i) => (
                      <div key={i} className="text-sm text-accent-warning flex items-start gap-2">
                        <span>•</span>
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedCandidate.emotionRisk.suggestions.length > 0 && (
                <div>
                  <div className="text-sm font-medium text-text-primary mb-2">💡 优化建议</div>
                  <div className="space-y-1.5">
                    {selectedCandidate.emotionRisk.suggestions.map((s, i) => (
                      <div key={i} className="text-sm text-accent-success flex items-start gap-2">
                        <span>✓</span>
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/feedback')}
              className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              生成反馈
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => router.push('/growth')}
              className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4" />
              成长路径
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

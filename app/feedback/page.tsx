'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import { CandidateCard, Badge, LoadingSpinner } from '@/components/ui';
import {
  MessageSquare,
  Heart,
  Briefcase,
  TrendingUp,
  Copy,
  Download,
  Send,
  Check,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { FeedbackStyle } from '@/lib/types';

export default function FeedbackPage() {
  const router = useRouter();
  const { candidates, currentCandidateId, selectCandidate, generateCandidateFeedback, showToast } = useApp();

  const [selectedStyle, setSelectedStyle] = useState<FeedbackStyle>('warm');
  const [generatedFeedback, setGeneratedFeedback] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const analyzedCandidates = candidates.filter(
    c => c.status === 'analyzed' || c.status === 'feedback_sent' || c.status === 'pooled'
  );
  const selectedCandidate = currentCandidateId
    ? candidates.find(c => c.id === currentCandidateId)
    : analyzedCandidates[0];

  const feedbackStyles: { value: FeedbackStyle; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      value: 'warm',
      label: '温暖型',
      desc: '语气温和，强调人文关怀',
      icon: <Heart className="w-5 h-5" />,
    },
    {
      value: 'professional',
      label: '专业型',
      desc: '客观陈述，信息全面',
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      value: 'growth',
      label: '成长型',
      desc: '聚焦成长，给出具体建议',
      icon: <TrendingUp className="w-5 h-5" />,
    },
  ];

  const handleGenerate = async () => {
    if (!selectedCandidate) return;
    setIsGenerating(true);
    setGeneratedFeedback(null);
    try {
      const feedback = await generateCandidateFeedback(selectedCandidate.id, selectedStyle);
      setGeneratedFeedback(feedback);
    } catch (error) {
      showToast('生成失败，请重试', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (generatedFeedback) {
      navigator.clipboard.writeText(generatedFeedback);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      showToast('已复制到剪贴板', 'success');
    }
  };

  const handleDownload = () => {
    if (generatedFeedback) {
      const blob = new Blob([generatedFeedback], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `反馈_${selectedCandidate?.name}_${new Date().toLocaleDateString()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('下载成功', 'success');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">反馈生成</h1>
          <p className="text-text-secondary mt-1">
            为候选人生成个性化、有温度的求职反馈
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Candidate Selection & Style */}
        <div className="space-y-6">
          {/* Candidate List */}
          <div className="card-base">
            <h3 className="font-semibold text-text-primary mb-4">选择候选人</h3>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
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
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-medium text-sm"
                      style={{ backgroundColor: `hsl(${c.name.charCodeAt(0) * 15}, 60%, 50%)` }}
                    >
                      {c.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-text-primary">{c.name}</div>
                      <div className="text-xs text-text-muted">{c.position}</div>
                    </div>
                    {c.status === 'feedback_sent' && (
                      <Badge variant="success" size="sm">已发送</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Style Selection */}
          <div className="card-base">
            <h3 className="font-semibold text-text-primary mb-4">选择反馈风格</h3>
            <div className="space-y-3">
              {feedbackStyles.map((style) => (
                <button
                  key={style.value}
                  onClick={() => setSelectedStyle(style.value)}
                  className={cn(
                    'w-full p-4 rounded-card border transition-all duration-150 text-left',
                    selectedStyle === style.value
                      ? 'border-brand-primary bg-brand-primary/10'
                      : 'border-border hover:border-border-light hover:bg-surface-tertiary'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center',
                      selectedStyle === style.value ? 'bg-brand-primary text-white' : 'bg-surface-tertiary text-text-muted'
                    )}>
                      {style.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-text-primary">{style.label}</div>
                      <div className="text-xs text-text-muted">{style.desc}</div>
                    </div>
                    {selectedStyle === style.value && (
                      <div className="w-5 h-5 rounded-full bg-brand-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!selectedCandidate || isGenerating}
            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <LoadingSpinner size="sm" />
                AI 生成中...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                生成反馈
              </>
            )}
          </button>
        </div>

        {/* Right: Preview */}
        <div className="lg:col-span-2">
          <div className="card-base h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-primary/15 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-text-primary">反馈预览</h2>
                  <p className="text-xs text-text-muted">
                    {selectedCandidate ? `${selectedCandidate.name} · ${selectedStyle === 'warm' ? '温暖型' : selectedStyle === 'professional' ? '专业型' : '成长型'}反馈` : '请选择候选人和风格'}
                  </p>
                </div>
              </div>

              {generatedFeedback && (
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="btn-ghost flex items-center gap-1.5 text-sm"
                  >
                    {copied ? <Check className="w-4 h-4 text-accent-success" /> : <Copy className="w-4 h-4" />}
                    {copied ? '已复制' : '复制'}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="btn-ghost flex items-center gap-1.5 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    下载
                  </button>
                </div>
              )}
            </div>

            {isGenerating && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <LoadingSpinner size="lg" />
                <p className="text-text-secondary mt-4">正在生成个性化反馈...</p>
                <p className="text-text-muted text-xs mt-2">AI 正在结合能力画像和成长建议</p>
              </div>
            )}

            {!isGenerating && !generatedFeedback && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-surface-tertiary flex items-center justify-center mb-4">
                  <MessageSquare className="w-8 h-8 text-text-muted" />
                </div>
                <p className="text-text-secondary mb-2">点击上方按钮生成反馈</p>
                <p className="text-text-muted text-xs">
                  AI 将根据候选人的能力画像和成长建议，生成一封得体、有温度的反馈信
                </p>
              </div>
            )}

            {generatedFeedback && (
              <div className="bg-surface-tertiary rounded-card p-6 max-h-[500px] overflow-y-auto">
                <div className="prose prose-sm max-w-none">
                  {generatedFeedback.split('\n').map((line, i) => (
                    <p key={i} className={cn(
                      'text-sm leading-relaxed',
                      line === '' ? 'h-2' : 'text-text-primary'
                    )}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            {generatedFeedback && (
              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => router.push('/growth')}
                  className="flex-1 btn-secondary py-2.5 flex items-center justify-center gap-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  查看成长路径
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCopy}
                  className="flex-1 btn-primary py-2.5 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  模拟发送
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

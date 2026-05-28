'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import { CandidateCard } from '@/components/ui';
import {
  UserPlus,
  Sparkles,
  ChevronRight,
  Users,
} from 'lucide-react';
import { Candidate } from '@/lib/types';

export default function ReviewPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">候选人录入</h1>
          <p className="text-text-secondary mt-1">
            录入面试信息，AI 将自动完成能力分析与反馈生成
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CandidateEntryForm />
        <CandidateList />
      </div>
    </div>
  );
}

function CandidateEntryForm() {
  const router = useRouter();
  const { addCandidate, analyzeCandidate, showToast } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    interviewRecord: '',
    strengths: '',
    weaknesses: '',
    overall: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.position || !formData.interviewRecord) {
      showToast('请填写必填项（姓名、岗位、面试记录）', 'warning');
      return;
    }

    const newCandidate = addCandidate({
      name: formData.name,
      email: formData.email,
      position: formData.position,
      stage: 'rejected' as const,
      status: 'pending' as const,
      interviewRecord: formData.interviewRecord,
      hrEvaluation: {
        strengths: formData.strengths,
        weaknesses: formData.weaknesses,
        overall: formData.overall,
      },
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      position: '',
      interviewRecord: '',
      strengths: '',
      weaknesses: '',
      overall: '',
    });

    // Auto-start analysis
    setIsAnalyzing(true);
    await analyzeCandidate(newCandidate.id);
    setIsAnalyzing(false);

    router.push('/analysis');
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="card-base">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-brand-primary/15 flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-brand-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-text-primary">录入面试信息</h2>
          <p className="text-xs text-text-muted">填写候选人信息与面试评价</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              姓名 <span className="text-accent-danger">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="候选人姓名"
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              邮箱
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="可选"
              className="input-base"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">
            应聘岗位 <span className="text-accent-danger">*</span>
          </label>
          <select
            name="position"
            value={formData.position}
            onChange={handleInputChange}
            className="input-base"
          >
            <option value="">请选择岗位</option>
            <option value="算法工程师">算法工程师</option>
            <option value="前端开发工程师">前端开发工程师</option>
            <option value="后端开发工程师">后端开发工程师</option>
            <option value="数据分析师">数据分析师</option>
            <option value="NLP算法工程师">NLP算法工程师</option>
            <option value="产品经理">产品经理</option>
            <option value="UI设计师">UI设计师</option>
          </select>
        </div>

        {/* Interview Record */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">
            面试记录 <span className="text-accent-danger">*</span>
          </label>
          <textarea
            name="interviewRecord"
            value={formData.interviewRecord}
            onChange={handleInputChange}
            placeholder="粘贴面试对话记录或关键问答内容..."
            rows={5}
            className="input-base resize-none"
          />
          <div className="text-xs text-text-muted mt-1 text-right">
            {formData.interviewRecord.length} / 2000
          </div>
        </div>

        {/* HR Evaluation */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              优点评价
            </label>
            <textarea
              name="strengths"
              value={formData.strengths}
              onChange={handleInputChange}
              placeholder="候选人表现出的优势..."
              rows={3}
              className="input-base resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              不足评价
            </label>
            <textarea
              name="weaknesses"
              value={formData.weaknesses}
              onChange={handleInputChange}
              placeholder="候选人需要改进的地方..."
              rows={3}
              className="input-base resize-none"
            />
          </div>
        </div>

        {/* Overall */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">
            总体评价
          </label>
          <textarea
            name="overall"
            value={formData.overall}
            onChange={handleInputChange}
            placeholder="对候选人的综合评价结论..."
            rows={2}
            className="input-base resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isAnalyzing}
          className="w-full btn-primary py-3 flex items-center justify-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              AI 分析中...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              提交并开始 AI 分析
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Tips */}
      <div className="mt-6 p-4 bg-brand-primary/5 border border-brand-primary/20 rounded-btn">
        <div className="text-sm font-medium text-brand-primary mb-2">💡 提示</div>
        <ul className="text-xs text-text-secondary space-y-1">
          <li>• 面试记录越详细，分析结果越准确</li>
          <li>• 评价内容将用于生成个性化反馈，请尽量客观</li>
          <li>• AI 会自动检测情绪风险并提供优化建议</li>
        </ul>
      </div>
    </div>
  );
}

function CandidateList() {
  const { candidates, selectCandidate } = useApp();
  const router = useRouter();

  const analyzedCandidates = candidates.filter(
    c => c.status === 'analyzed' || c.status === 'feedback_sent' || c.status === 'pooled'
  );
  const pendingCandidates = candidates.filter(
    c => c.status === 'pending' || c.status === 'analyzing'
  );

  const handleView = (id: string) => {
    selectCandidate(id);
    router.push('/analysis');
  };

  return (
    <div className="space-y-6">
      {/* Pending */}
      {pendingCandidates.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-accent-warning rounded-full animate-pulse" />
            <h3 className="font-medium text-text-primary">待分析</h3>
            <span className="badge bg-accent-warning/15 text-accent-warning">
              {pendingCandidates.length}
            </span>
          </div>
          <div className="space-y-2">
            {pendingCandidates.map(c => (
              <div
                key={c.id}
                className="flex items-center gap-3 p-3 bg-surface-secondary border border-border rounded-card"
              >
                <div className="w-8 h-8 rounded-full bg-accent-warning/20 flex items-center justify-center text-accent-warning text-sm font-medium">
                  {c.name[0]}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-text-primary">{c.name}</div>
                  <div className="text-xs text-text-muted">{c.position}</div>
                </div>
                <div className="badge bg-accent-warning/15 text-accent-warning">待分析</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analyzed */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-text-muted" />
          <h3 className="font-medium text-text-primary">已分析候选人</h3>
          <span className="badge bg-surface-tertiary text-text-muted">
            {analyzedCandidates.length}
          </span>
        </div>
        <div className="space-y-3">
          {analyzedCandidates.slice(0, 6).map(c => (
            <CandidateCard
              key={c.id}
              candidate={c}
              compact
              showActions={false}
              onClick={() => handleView(c.id)}
            />
          ))}
        </div>
        {analyzedCandidates.length > 6 && (
          <button
            onClick={() => router.push('/analysis')}
            className="w-full mt-3 btn-secondary text-sm"
          >
            查看全部 {analyzedCandidates.length} 个候选人 →
          </button>
        )}
      </div>
    </div>
  );
}

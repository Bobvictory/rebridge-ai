'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import { Badge } from '@/components/ui';
import {
  Database,
  Search,
  Filter,
  StarOff,
  Mail,
  CheckCircle,
  UserPlus,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PoolPage() {
  const router = useRouter();
  const { candidates, updateCandidate, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [filterMatch, setFilterMatch] = useState<number>(0);

  const pooledCandidates = candidates.filter(c => c.status === 'pooled');
  const eligibleCandidates = candidates.filter(
    c => (c.status === 'analyzed' || c.status === 'feedback_sent') && c.poolTags && c.poolTags.length > 0
  );

  const allTags = Array.from(new Set(candidates.flatMap(c => c.poolTags || [])));

  const filteredCandidates = [...pooledCandidates, ...eligibleCandidates].filter(c => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!c.name.toLowerCase().includes(q) &&
          !c.position.toLowerCase().includes(q) &&
          !c.poolTags?.some(t => t.toLowerCase().includes(q))) return false;
    }
    if (filterTag && !c.poolTags?.includes(filterTag)) return false;
    if (filterMatch > 0 && (!c.matchScore || c.matchScore < filterMatch)) return false;
    return true;
  });

  const handleAddToPool = (id: string) => {
    updateCandidate(id, { status: 'pooled' });
    showToast('已加入人才池', 'success');
  };

  const handleRemoveFromPool = (id: string) => {
    updateCandidate(id, { status: 'feedback_sent' });
    showToast('已从人才池移除', 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">人才池</h1>
          <p className="text-text-secondary mt-1">管理待匹配人才，为未来岗位储备候选人</p>
        </div>
        <div className="badge bg-accent-teal/15 text-accent-teal px-3 py-1.5">
          <Database className="w-3.5 h-3.5 mr-1.5" />
          {pooledCandidates.length} 人在库
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '人才池总数', value: pooledCandidates.length, color: '#14B8A6' },
          { label: '待匹配候选人', value: eligibleCandidates.length, color: '#F59E0B' },
          { label: '高匹配度 (80%+)', value: filteredCandidates.filter(c => (c.matchScore || 0) >= 80).length, color: '#10B981' },
          { label: '本月新增', value: Math.floor(pooledCandidates.length * 0.4), color: '#6366F1' },
        ].map((stat, i) => (
          <div key={i} className="card-base" style={{ borderLeftColor: stat.color, borderLeftWidth: '3px' }}>
            <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
            <div className="text-sm text-text-muted">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="card-base">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="搜索候选人姓名、岗位、标签..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-base pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <div className="flex flex-wrap gap-1.5">
              {allTags.slice(0, 8).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(filterTag === tag ? null : tag)}
                  className={cn(
                    'px-2.5 py-1 rounded-full text-xs font-medium transition-all',
                    filterTag === tag ? 'bg-accent-teal text-white' : 'bg-surface-tertiary text-text-secondary hover:text-text-primary'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <select
            value={filterMatch}
            onChange={(e) => setFilterMatch(Number(e.target.value))}
            className="input-base w-40"
          >
            <option value={0}>全部匹配度</option>
            <option value={90}>90%+ 高匹配</option>
            <option value={80}>80%+ 良好</option>
            <option value={70}>70%+ 一般</option>
          </select>
        </div>
      </div>

      {filteredCandidates.length === 0 ? (
        <div className="card-base flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 rounded-full bg-surface-tertiary flex items-center justify-center mb-4">
            <Database className="w-8 h-8 text-text-muted" />
          </div>
          <p className="text-text-secondary mb-2">暂无匹配的候选人</p>
          <p className="text-text-muted text-xs">尝试调整筛选条件</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCandidates.map((candidate) => (
            <div key={candidate.id} className="card-base card-hover group relative">
              {candidate.status === 'pooled' && (
                <div className="absolute top-3 right-3">
                  <Badge variant="teal" size="sm">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    已入库
                  </Badge>
                </div>
              )}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: `hsl(${candidate.name.charCodeAt(0) * 15}, 60%, 50%)` }}
                >
                  {candidate.name[0]}
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <h3 className="font-semibold text-text-primary">{candidate.name}</h3>
                  <p className="text-sm text-text-secondary">{candidate.position}</p>
                  {candidate.matchScore && (
                    <div className="flex items-center gap-1 mt-1">
                      <div className="text-xs text-text-muted">匹配度</div>
                      <div className={cn(
                        'text-sm font-bold',
                        candidate.matchScore >= 80 ? 'text-accent-success' :
                        candidate.matchScore >= 70 ? 'text-accent-warning' : 'text-text-secondary'
                      )}>
                        {candidate.matchScore}%
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {candidate.poolTags && candidate.poolTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {candidate.poolTags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 bg-surface-tertiary text-text-secondary text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {candidate.recommendedPosition && (
                <div className="p-3 bg-brand-primary/5 border border-brand-primary/20 rounded-btn mb-4">
                  <div className="text-xs text-text-muted mb-1">推荐岗位</div>
                  <div className="text-sm font-medium text-brand-primary">{candidate.recommendedPosition}</div>
                </div>
              )}
              {candidate.abilityProfile && (
                <div className="grid grid-cols-5 gap-1 mb-4 text-center">
                  {Object.entries(candidate.abilityProfile).slice(0, 5).map(([key, value]) => (
                    <div key={key} className="p-1.5 bg-surface-tertiary rounded text-center">
                      <div className={cn(
                        'text-sm font-bold',
                        value >= 8 ? 'text-accent-success' : value >= 6 ? 'text-accent-warning' : 'text-accent-danger'
                      )}>
                        {value.toFixed(1)}
                      </div>
                      <div className="text-[9px] text-text-muted truncate">
                        {key === 'communication' ? '沟通' :
                         key === 'technical' ? '技术' :
                         key === 'projectDepth' ? '项目' :
                         key === 'jobMatch' ? '匹配' : '潜力'}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2 pt-2 border-t border-border/50">
                {candidate.status !== 'pooled' ? (
                  <button
                    onClick={() => handleAddToPool(candidate.id)}
                    className="flex-1 btn-secondary py-2 text-sm flex items-center justify-center gap-1.5"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    加入人才池
                  </button>
                ) : (
                  <button
                    onClick={() => handleRemoveFromPool(candidate.id)}
                    className="flex-1 btn-ghost py-2 text-sm flex items-center justify-center gap-1.5 text-accent-warning"
                  >
                    <StarOff className="w-3.5 h-3.5" />
                    移出
                  </button>
                )}
                <button
                  onClick={() => router.push(`/feedback?candidate=${candidate.id}`)}
                  className="flex-1 btn-primary py-2 text-sm flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  发送反馈
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {pooledCandidates.length === 0 && (
        <div className="card-base border-dashed border-2 border-border">
          <div className="text-center py-8">
            <Database className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <h3 className="font-semibold text-text-primary mb-2">你的招聘人才库是空的</h3>
            <p className="text-sm text-text-secondary mb-4">
              ReBridge 的核心理念是「Rejected ≠ Lost Talent」<br />
              将未录取但有潜力的候选人加入人才池，为未来岗位做准备
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs text-text-muted">
              <span className="px-2 py-1 bg-surface-tertiary rounded">沟通能力强</span>
              <span className="px-2 py-1 bg-surface-tertiary rounded">学习潜力高</span>
              <span className="px-2 py-1 bg-surface-tertiary rounded">方向对口</span>
              <span className="px-2 py-1 bg-surface-tertiary rounded">技术扎实</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

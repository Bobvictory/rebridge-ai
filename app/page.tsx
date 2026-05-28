'use client';

import { useApp } from '@/lib/AppContext';
import { MetricCard } from '@/components/ui';
import {
  Users,
  Clock,
  AlertTriangle,
  Sparkles,
  TrendingUp,
  Database,
  MessageSquare,
  Compass,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import Link from 'next/link';
import { cn, formatRelativeTime } from '@/lib/utils';
import { CandidateCard } from '@/components/ui';

export default function DashboardPage() {
  const { analytics, candidates, notifications, feedbackRecords } = useApp();

  const pendingCandidates = candidates.filter(c => c.status === 'pending' || c.status === 'analyzing');
  const recentCandidates = candidates
    .filter(c => c.status !== 'pending')
    .slice(0, 4);
  const unreadNotifications = notifications.filter(n => !n.read);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">数据总览</h1>
          <p className="text-text-secondary mt-1">
            欢迎回来！这里是你今天的招聘数据概览
          </p>
        </div>
        <Link href="/review" className="btn-primary flex items-center gap-2">
          <Users className="w-4 h-4" />
          新增候选人
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="待处理候选人"
          value={pendingCandidates.length}
          icon={<Users className="w-5 h-5 text-accent-warning" />}
          accentColor="#F59E0B"
          trend="up"
          change={15}
        />
        <MetricCard
          label="本月反馈发送"
          value={analytics.metrics[1]?.value || 0}
          unit="封"
          icon={<MessageSquare className="w-5 h-5 text-accent-success" />}
          accentColor="#10B981"
          trend="up"
          change={8.3}
        />
        <MetricCard
          label="情绪风险率"
          value={`${analytics.emotionalRiskRate}%`}
          icon={<AlertTriangle className="w-5 h-5 text-accent-danger" />}
          accentColor="#EF4444"
          trend="down"
          change={5.2}
        />
        <MetricCard
          label="平均处理时长"
          value={analytics.avgProcessingTime}
          unit="分钟"
          icon={<Clock className="w-5 h-5 text-brand-primary" />}
          accentColor="#6366F1"
          trend="down"
          change={42}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          label="候选人体验分"
          value={analytics.experienceScore}
          unit="分"
          icon={<TrendingUp className="w-5 h-5 text-accent-teal" />}
          accentColor="#14B8A6"
          trend="up"
          change={5}
        />
        <MetricCard
          label="成长建议覆盖率"
          value={`${analytics.growthCoverage}%`}
          icon={<Compass className="w-5 h-5 text-accent-purple" />}
          accentColor="#A78BFA"
          trend="up"
          change={15.7}
        />
        <MetricCard
          label="人才池转化率"
          value={`${analytics.metrics[5]?.value || 38}%`}
          icon={<Database className="w-5 h-5 text-accent-info" />}
          accentColor="#3B82F6"
          trend="up"
          change={3.1}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="card-base">
          <h3 className="font-semibold text-text-primary mb-4">快捷入口</h3>
          <div className="space-y-3">
            {[
              { href: '/review', icon: Users, label: '候选人录入', desc: '分析新的面试记录', color: '#6366F1' },
              { href: '/analysis', icon: Sparkles, label: '智能解析', desc: '查看能力画像', color: '#A78BFA' },
              { href: '/feedback', icon: MessageSquare, label: '反馈生成', desc: '生成个性化反馈', color: '#10B981' },
              { href: '/pool', icon: Database, label: '人才池', desc: '管理待匹配人才', color: '#14B8A6' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 p-3 rounded-btn hover:bg-surface-tertiary
                  transition-all duration-150 group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-text-primary group-hover:text-brand-primary transition-colors">
                    {item.label}
                  </div>
                  <div className="text-xs text-text-muted">{item.desc}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-brand-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card-base">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">近期活动</h3>
            <span className="text-xs text-text-muted">最近7天</span>
          </div>
          <div className="space-y-4">
            {[
              { time: '2小时前', action: '完成分析', target: '张明远', type: 'analyze' },
              { time: '5小时前', action: '发送反馈', target: '王浩宇', type: 'feedback' },
              { time: '1天前', action: '加入人才池', target: '李雨晴', type: 'pool' },
              { time: '2天前', action: '完成分析', target: '陈思琪', type: 'analyze' },
              { time: '3天前', action: '完成分析', target: '赵晓敏', type: 'analyze' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                  item.type === 'analyze' && 'bg-brand-primary/15 text-brand-primary',
                  item.type === 'feedback' && 'bg-accent-success/15 text-accent-success',
                  item.type === 'pool' && 'bg-accent-teal/15 text-accent-teal',
                )}>
                  {item.type === 'analyze' && <Sparkles className="w-4 h-4" />}
                  {item.type === 'feedback' && <MessageSquare className="w-4 h-4" />}
                  {item.type === 'pool' && <Database className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-text-primary">
                    <span className="text-text-secondary">{item.action}</span>{' '}
                    <span className="font-medium">{item.target}</span>
                  </div>
                  <div className="text-xs text-text-muted">{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="card-base">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">通知提醒</h3>
            {unreadNotifications.length > 0 && (
              <span className="badge bg-accent-danger/15 text-accent-danger">
                {unreadNotifications.length} 条未读
              </span>
            )}
          </div>
          <div className="space-y-3">
            {notifications.slice(0, 4).map((notif) => (
              <div
                key={notif.id}
                className={cn(
                  'p-3 rounded-btn transition-colors',
                  notif.read ? 'bg-surface-tertiary/50' : 'bg-brand-primary/5 border border-brand-primary/20'
                )}
              >
                <div className="flex items-start gap-2">
                  {!notif.read && (
                    <span className="w-2 h-2 bg-brand-primary rounded-full mt-1.5 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-text-primary">{notif.title}</div>
                    <div className="text-xs text-text-secondary mt-0.5 line-clamp-2">
                      {notif.message}
                    </div>
                    <div className="text-[10px] text-text-muted mt-1">
                      {formatRelativeTime(notif.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Candidates */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">最近分析的候选人</h3>
          <Link href="/analysis" className="text-sm text-brand-primary hover:text-brand-hover">
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentCandidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              compact
            />
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { MetricCard, ReasonBar } from '@/components/ui';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  AlertTriangle,
  Clock,
  Target,
  Sparkles,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';

export default function AnalyticsPage() {
  const { analytics } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState('8w');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface-secondary border border-border rounded-card p-3 shadow-lg">
          <p className="text-sm font-medium text-text-primary mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <span style={{ color: entry.color }}>{entry.name}:</span>
              <span className="text-text-primary font-medium">{entry.value}{entry.name === '覆盖率' ? '%' : entry.name === '风险率' ? '%' : '人'}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">数据洞察</h1>
          <p className="text-text-secondary mt-1">
            招聘反馈数据分析，驱动策略优化
          </p>
        </div>
        <div className="flex gap-2">
          {['4w', '8w', '12w'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1.5 rounded-btn text-sm transition-all ${
                selectedPeriod === period
                  ? 'bg-brand-primary text-white'
                  : 'bg-surface-tertiary text-text-secondary hover:text-text-primary'
              }`}
            >
              {period === '4w' ? '近1月' : period === '8w' ? '近2月' : '近3月'}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="候选人体验分"
          value={analytics.experienceScore}
          unit="分"
          icon={<Target className="w-5 h-5 text-accent-teal" />}
          accentColor="#14B8A6"
          trend="up"
          change={5}
        />
        <MetricCard
          label="情绪风险率"
          value={`${analytics.emotionalRiskRate}%`}
          icon={<AlertTriangle className="w-5 h-5 text-accent-warning" />}
          accentColor="#F59E0B"
          trend="down"
          change={5.2}
        />
        <MetricCard
          label="成长建议覆盖率"
          value={`${analytics.growthCoverage}%`}
          icon={<Sparkles className="w-5 h-5 text-accent-purple" />}
          accentColor="#A78BFA"
          trend="up"
          change={15.7}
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <div className="card-base">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-primary/15 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">周趋势</h3>
                <p className="text-xs text-text-muted">处理量、风险率、覆盖率变化</p>
              </div>
            </div>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.weeklyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A3347" />
                <XAxis dataKey="week" stroke="#5C6578" fontSize={12} />
                <YAxis stroke="#5C6578" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => <span className="text-text-secondary text-xs">{value}</span>}
                />
                <Line
                  type="monotone"
                  dataKey="processed"
                  name="处理量"
                  stroke="#6366F1"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#6366F1', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#6366F1' }}
                />
                <Line
                  type="monotone"
                  dataKey="riskRate"
                  name="风险率"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#F59E0B', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#F59E0B' }}
                />
                <Line
                  type="monotone"
                  dataKey="coverage"
                  name="覆盖率"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#10B981', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#10B981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Rejection Reasons Distribution */}
        <div className="card-base">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent-danger/15 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-accent-danger" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">高频拒绝原因</h3>
                <p className="text-xs text-text-muted">帮助优化 JD 与招聘策略</p>
              </div>
            </div>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analytics.rejectionReasons}
                layout="vertical"
                margin={{ left: 20, right: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#2A3347" horizontal={false} />
                <XAxis type="number" stroke="#5C6578" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="reason"
                  stroke="#5C6578"
                  fontSize={11}
                  width={100}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="count"
                  name="人数"
                  fill="#6366F1"
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="card-base">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-accent-info/15 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-accent-info" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">拒绝原因明细</h3>
            <p className="text-xs text-text-muted">Top 5 高频原因统计</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">排名</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">拒绝原因</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-text-secondary">人数</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-text-secondary">占比</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">趋势分布</th>
              </tr>
            </thead>
            <tbody>
              {analytics.rejectionReasons.map((reason, i) => {
                const maxCount = Math.max(...analytics.rejectionReasons.map(r => r.count));
                return (
                  <tr key={i} className="border-b border-border/50 hover:bg-surface-tertiary/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                        i === 0 ? 'bg-accent-danger/20 text-accent-danger' :
                        i === 1 ? 'bg-accent-warning/20 text-accent-warning' :
                        'bg-surface-tertiary text-text-muted'
                      }`}>
                        {i + 1}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium text-text-primary">{reason.reason}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-sm font-semibold text-text-primary">{reason.count}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-24 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-brand-primary to-accent-purple rounded-full"
                            style={{ width: `${(reason.count / maxCount) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-muted w-12">{reason.percentage.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1">
                        {i < 2 ? (
                          <ArrowUp className="w-4 h-4 text-accent-danger" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-accent-success" />
                        )}
                        <span className={`text-xs font-medium ${
                          i < 2 ? 'text-accent-danger' : 'text-accent-success'
                        }`}>
                          {i < 2 ? '+' : '-'}{(Math.random() * 5 + 1).toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: '💡 洞察 1',
            content: '技术深度不足是主要原因（38.3%），建议在 JD 中明确技术要求，减少因期望不匹配导致的拒绝',
            type: 'warning',
          },
          {
            title: '💡 洞察 2',
            content: '情绪风险率从 42% 下降到 18%，说明 AI 辅助反馈生成有效降低了措辞风险',
            type: 'success',
          },
          {
            title: '💡 洞察 3',
            content: '成长建议覆盖率已达 91%，候选人体验分提升至 82 分，人才池转化率稳步增长',
            type: 'info',
          },
        ].map((insight, i) => (
          <div
            key={i}
            className={`card-base ${
              insight.type === 'warning' ? 'border-accent-warning/30' :
              insight.type === 'success' ? 'border-accent-success/30' :
              'border-accent-info/30'
            }`}
          >
            <div className="text-sm font-medium text-text-primary mb-2">{insight.title}</div>
            <p className="text-xs text-text-secondary leading-relaxed">{insight.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

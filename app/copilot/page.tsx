'use client';

import { useState, useEffect, useRef } from 'react';
import { useApp } from '@/lib/AppContext';
import { Badge, LoadingSpinner } from '@/components/ui';
import {
  Bot,
  Send,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Copy,
  Check,
  MessageSquare,
  RefreshCw,
} from 'lucide-react';
import { cn, debounce } from '@/lib/utils';
import { CopilotSuggestion } from '@/lib/types';

export default function CopilotPage() {
  const { getCopilotSuggestions, showToast } = useApp();
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<CopilotSuggestion[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState<Array<{ input: string; suggestions: CopilotSuggestion[] }>>([]);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const analyzeInput = debounce(async (text: string) => {
    if (!text.trim()) {
      setSuggestions([]);
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await getCopilotSuggestions(text);
      setSuggestions(result);
    } catch (error) {
      showToast('分析失败', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  }, 500);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInput(value);
    analyzeInput(value);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    try {
      const result = await getCopilotSuggestions(input);
      setSuggestions(result);
      setHistory(prev => [...prev, { input, suggestions: result }]);
    } catch (error) {
      showToast('分析失败', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopySuggestion = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    setInput('');
    setSuggestions([]);
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-accent-warning" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-accent-success" />;
      case 'improvement':
        return <Lightbulb className="w-5 h-5 text-accent-info" />;
      default:
        return <MessageSquare className="w-5 h-5 text-text-muted" />
    }
  };

  const getSuggestionStyles = (type: string) => {
    switch (type) {
      case 'warning':
        return 'border-accent-warning/30 bg-accent-warning/5';
      case 'success':
        return 'border-accent-success/30 bg-accent-success/5';
      case 'improvement':
        return 'border-accent-info/30 bg-accent-info/5';
      default:
        return 'border-border bg-surface-tertiary';
    }
  };

  // Calculate risk score
  const overallRisk = suggestions.length > 0
    ? Math.round(suggestions.reduce((acc, s) => acc + s.riskScore, 0) / suggestions.length)
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">HR Copilot</h1>
          <p className="text-text-secondary mt-1">
            实时辅助你的措辞，降低沟通风险
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-brand-primary" />
          <span className="text-sm text-text-muted">AI 辅助 · 实时分析</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Copilot */}
        <div className="lg:col-span-2 space-y-6">
          {/* Input Area */}
          <div className="card-base">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-primary/15 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-text-primary">输入你的措辞</h2>
                  <p className="text-xs text-text-muted">AI 将实时分析情绪风险并提供优化建议</p>
                </div>
              </div>
              {input && (
                <button onClick={handleClear} className="btn-ghost text-sm flex items-center gap-1">
                  <RefreshCw className="w-3.5 h-3.5" />
                  清空
                </button>
              )}
            </div>

            <div className="relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="输入你想要撰写的反馈内容...

例如：
• 你不太适合这个岗位
• 技术能力不够
• 基础比较薄弱，需要继续学习
• 你的表现不够好"
                className="w-full h-40 p-4 bg-surface-tertiary border border-border rounded-card
                  text-text-primary placeholder:text-text-muted resize-none
                  focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/30
                  transition-all duration-150"
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-2">
                <span className="text-xs text-text-muted">
                  {input.length} / 500
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              {/* Risk Indicator */}
              {input && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">风险等级：</span>
                  <Badge
                    variant={
                      overallRisk < 30 ? 'success' :
                      overallRisk < 60 ? 'warning' : 'danger'
                    }
                    size="md"
                  >
                    {overallRisk < 30 ? '低风险 ✓' :
                     overallRisk < 60 ? '中风险 ⚠' : '高风险 ✗'}
                  </Badge>
                </div>
              )}

              <button
                onClick={handleSend}
                disabled={!input.trim() || isAnalyzing}
                className="btn-primary flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <LoadingSpinner size="sm" />
                    分析中...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    发送分析
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <div className="space-y-4 animate-slide-up">
              <h3 className="font-semibold text-text-primary flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-primary" />
                分析结果
              </h3>

              {suggestions.map((suggestion, i) => (
                <div
                  key={i}
                  className={cn('card-base border', getSuggestionStyles(suggestion.type))}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-0.5">
                      {getSuggestionIcon(suggestion.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className={cn(
                          'text-sm font-semibold',
                          suggestion.type === 'warning' && 'text-accent-warning',
                          suggestion.type === 'success' && 'text-accent-success',
                          suggestion.type === 'improvement' && 'text-accent-info',
                        )}>
                          {suggestion.type === 'warning' ? '风险警告' :
                           suggestion.type === 'success' ? '表达良好' : '改进建议'}
                        </span>
                        {suggestion.riskScore > 0 && (
                          <Badge variant={
                            suggestion.riskScore > 50 ? 'danger' :
                            suggestion.riskScore > 25 ? 'warning' : 'success'
                          } size="sm">
                            风险值 {suggestion.riskScore}
                          </Badge>
                        )}
                      </div>

                      {/* Original */}
                      <div className="mb-3">
                        <div className="text-xs text-text-muted mb-1">原文</div>
                        <div className="text-sm text-text-secondary bg-surface-secondary p-2 rounded">
                          {suggestion.original}
                        </div>
                      </div>

                      {/* Suggestion */}
                      {suggestion.suggestion && suggestion.suggestion !== '表达已经很好！继续保持。' && (
                        <div className="mb-2">
                          <div className="text-xs text-text-muted mb-1">优化建议</div>
                          <div className="text-sm text-text-primary bg-surface-secondary p-2 rounded">
                            {suggestion.suggestion}
                          </div>
                        </div>
                      )}

                      {/* Reason */}
                      {suggestion.reason && (
                        <div className="text-xs text-text-muted">
                          {suggestion.reason}
                        </div>
                      )}
                    </div>

                    {/* Copy Button */}
                    {suggestion.suggestion && suggestion.suggestion !== '表达已经很好！继续保持。' && (
                      <button
                        onClick={() => handleCopySuggestion(suggestion.suggestion)}
                        className="flex-shrink-0 p-1.5 rounded hover:bg-surface-tertiary text-text-muted hover:text-text-primary transition-colors"
                        title="复制建议"
                      >
                        {copied ? <Check className="w-4 h-4 text-accent-success" /> : <Copy className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Fix Templates */}
              <div className="card-base border-dashed border-2 border-border">
                <h4 className="text-sm font-medium text-text-primary mb-3">💡 快速修复模板</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { from: '能力不够', to: '在相关方向仍有提升空间' },
                    { from: '不适合', to: '与当前岗位匹配度不够高' },
                    { from: '基础薄弱', to: '基础需要进一步夯实' },
                    { from: '没有经验', to: '经验有待积累' },
                    { from: '表现不好', to: '表现有一定提升空间' },
                    { from: '不合格', to: '暂未达到岗位要求' },
                  ].map((template, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setInput(prev => prev.replace(template.from, template.to));
                        setSuggestions([]);
                      }}
                      className="p-2 text-left bg-surface-tertiary hover:bg-surface-elevated rounded-btn transition-colors"
                    >
                      <div className="text-xs text-accent-danger line-through">{template.from}</div>
                      <div className="text-xs text-accent-success">→ {template.to}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!suggestions.length && !input && (
            <div className="card-base flex flex-col items-center justify-center py-12">
              <Bot className="w-16 h-16 text-text-muted mb-4" />
              <p className="text-text-secondary mb-2">开始输入你的措辞</p>
              <p className="text-text-muted text-xs text-center">
                HR Copilot 会帮你检测措辞风险<br />
                并提供优化建议，让你的反馈更专业、更有温度
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Tips */}
          <div className="card-base">
            <h3 className="font-semibold text-text-primary mb-4">💡 使用技巧</h3>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="flex items-start gap-2">
                <span className="text-brand-primary font-bold">1.</span>
                <span>输入你的原始措辞，AI 会检测情绪风险</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-primary font-bold">2.</span>
                <span>查看具体警告和建议，针对性修改</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-primary font-bold">3.</span>
                <span>使用快速修复模板一键替换</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-primary font-bold">4.</span>
                <span>发送分析保存到历史记录</span>
              </div>
            </div>
          </div>

          {/* Common Risk Words */}
          <div className="card-base">
            <h3 className="font-semibold text-text-primary mb-4">⚠️ 高风险词汇</h3>
            <div className="flex flex-wrap gap-1.5">
              {['不适合', '能力差', '基础弱', '不合格', '表现差', '没经验', '有问题', '不合适', '失败', '不行'].map((word) => (
                <span
                  key={word}
                  className="px-2 py-1 bg-accent-danger/10 text-accent-danger text-xs rounded-full border border-accent-danger/20"
                >
                  {word}
                </span>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border/50">
              <div className="text-xs text-text-muted">
                建议替换：使用&quot;提升空间&quot;、&quot;有待积累&quot;、&quot;暂未达标&quot;等温和表达
              </div>
            </div>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="card-base">
              <h3 className="font-semibold text-text-primary mb-4">📜 分析历史</h3>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {history.slice().reverse().map((item, i) => (
                  <div
                    key={i}
                    className="p-3 bg-surface-tertiary rounded-btn cursor-pointer hover:bg-surface-elevated transition-colors"
                    onClick={() => setInput(item.input)}
                  >
                    <div className="text-xs text-text-primary line-clamp-2 mb-1">
                      &ldquo;{item.input}&rdquo;
                    </div>
                    <div className="text-[10px] text-text-muted">
                      {item.suggestions.length} 条建议
                      {item.suggestions.some(s => s.type === 'warning') && (
                        <span className="text-accent-warning ml-2">含风险警告</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Best Practices */}
          <div className="card-base bg-gradient-to-br from-accent-success/5 to-transparent border-accent-success/20">
            <h3 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-success" />
              最佳实践
            </h3>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-accent-success">✓</span>
                <span>使用具体案例而非笼统评价</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent-success">✓</span>
                <span>给出明确的成长方向和建议</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent-success">✓</span>
                <span>保持尊重和同理心</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent-success">✓</span>
                <span>表达对候选人的认可和期待</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent-success">✓</span>
                <span>保持语言简洁、专业</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

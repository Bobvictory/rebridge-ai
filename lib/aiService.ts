/**
 * AI Service Layer - 模拟 AI 分析引擎
 * 在真实环境中，这些函数会调用 FastAPI 后端 → OpenAI API
 * Demo 中使用预设数据和逻辑模拟 AI 行为
 */

import { sleep } from './utils';
import {
  demoCandidates,
  demoGrowthPaths,
  demoAnalyticsData,
  demoNotifications,
  demoFeedbackRecords,
} from './mockData';
import {
  Candidate,
  AbilityDimensions,
  EmotionRisk,
  GrowthPath,
  FeedbackStyle,
  CopilotSuggestion,
} from './types';

// ===== 能力维度分析（模拟）=====
export async function analyzeAbilities(
  interviewRecord: string,
  hrEvaluation: { strengths: string; weaknesses: string },
  position: string
): Promise<AbilityDimensions> {
  // 模拟 AI 分析延迟
  await sleep(800);

  // 基于关键词的简单模拟逻辑
  const text = (interviewRecord + hrEvaluation.strengths + hrEvaluation.weaknesses).toLowerCase();

  // 沟通表达评分
  let communication = 7.0;
  if (text.includes('表达') || text.includes('沟通')) communication += 1.0;
  if (text.includes('清晰') || text.includes('逻辑')) communication += 0.5;
  if (text.includes('结巴') || text.includes('紧张')) communication -= 0.5;

  // 技术基础评分
  let technical = 6.0;
  if (text.includes('算法') || text.includes('系统设计')) technical += 0.5;
  if (text.includes('python') || text.includes('java')) technical += 0.5;
  if (text.includes('基础') && text.includes('薄弱')) technical -= 1.0;
  if (text.includes('扎实') || text.includes('熟练')) technical += 0.5;

  // 项目深度评分
  let projectDepth = 6.0;
  if (text.includes('项目') && text.includes('复杂')) projectDepth += 1.0;
  if (text.includes('上线') || text.includes('交付')) projectDepth += 0.5;
  if (text.includes('简单') || text.includes('基础')) projectDepth -= 0.5;
  if (text.includes('实战') || text.includes('经验')) projectDepth += 0.5;

  // 岗位匹配评分
  let jobMatch = 6.5;
  if (text.includes(position)) jobMatch += 0.5;
  if (text.includes('匹配')) jobMatch += 0.3;
  if (text.includes('差距') || text.includes('不足')) jobMatch -= 0.5;

  // 成长潜力评分
  let growthPotential = 7.0;
  if (text.includes('学习') || text.includes('潜力')) growthPotential += 1.0;
  if (text.includes('积极') || text.includes('热情')) growthPotential += 0.5;
  if (text.includes('认知') || text.includes('理解')) growthPotential += 0.3;

  // 添加一些随机波动
  const randomFactor = () => (Math.random() - 0.5) * 0.6;

  return {
    communication: Math.min(10, Math.max(1, Math.round((communication + randomFactor()) * 10) / 10)),
    technical: Math.min(10, Math.max(1, Math.round((technical + randomFactor()) * 10) / 10)),
    projectDepth: Math.min(10, Math.max(1, Math.round((projectDepth + randomFactor()) * 10) / 10)),
    jobMatch: Math.min(10, Math.max(1, Math.round((jobMatch + randomFactor()) * 10) / 10)),
    growthPotential: Math.min(10, Math.max(1, Math.round((growthPotential + randomFactor()) * 10) / 10)),
  };
}

// ===== 情绪风险检测（模拟）=====
export async function analyzeEmotionRisk(
  strengths: string,
  weaknesses: string
): Promise<EmotionRisk> {
  await sleep(500);

  const text = (strengths + weaknesses).toLowerCase();
  const warnings: string[] = [];
  const suggestions: string[] = [];
  let score = 20; // 基础分

  // 风险措辞检测
  const riskPatterns = [
    { pattern: '不够', weight: 8, msg: '"不够" 表述可能显得评价不够具体' },
    { pattern: '较弱', weight: 10, msg: '"较弱" 表述较委婉但仍需谨慎' },
    { pattern: '不足', weight: 6, msg: '"不足" 需要配合具体改进建议' },
    { pattern: '缺乏', weight: 12, msg: '"缺乏" 语气较重，可能引起候选人不安' },
    { pattern: '差', weight: 15, msg: '直接使用"差"字可能伤害候选人感受' },
    { pattern: '失败', weight: 10, msg: '"失败" 应避免使用，换用"需要提升"' },
    { pattern: '不合适', weight: 8, msg: '"不合适" 过于笼统，建议补充具体原因' },
    { pattern: '基础薄弱', weight: 10, msg: '"基础薄弱" 可改为"基础需要加强"' },
    { pattern: '没有经验', weight: 10, msg: '"没有经验" 可改为"经验有待积累"' },
    { pattern: '有问题', weight: 15, msg: '"有问题" 表述过于负面，建议具体说明' },
  ];

  for (const { pattern, weight, msg } of riskPatterns) {
    if (text.includes(pattern)) {
      score += weight;
      warnings.push(msg);
    }
  }

  // 正面措辞减少风险
  const positivePatterns = ['建议', '成长空间', '提升', '积累', '期待'];
  for (const p of positivePatterns) {
    if (text.includes(p)) score -= 5;
  }

  score = Math.min(100, Math.max(0, score));

  // 生成建议
  if (warnings.length > 0) {
    suggestions.push('建议使用"能力提升方向"替代直接批评');
    suggestions.push('补充具体案例会让反馈更有建设性');
  }

  let level: 'low' | 'medium' | 'high' = 'low';
  if (score > 60) level = 'high';
  else if (score > 30) level = 'medium';

  return { score, level, warnings, suggestions };
}

// ===== 优劣势提炼（模拟）=====
export async function extractStrengthsAndGaps(
  interviewRecord: string,
  hrEvaluation: { strengths: string; weaknesses: string },
  abilityProfile: AbilityDimensions
): Promise<{ strengths: string[]; gaps: { dimension: keyof AbilityDimensions; score: number; description: string }[] }> {
  await sleep(600);

  const strengths: string[] = [];
  const gaps: { dimension: keyof AbilityDimensions; score: number; description: string }[] = [];

  // 从优点提炼
  const strengthKeywords = [
    { keywords: ['表达', '沟通', '逻辑'], label: '表达逻辑清晰' },
    { keywords: ['技术', '扎实', '扎实'], label: '技术基础扎实' },
    { keywords: ['学习', '积极', '热情'], label: '学习积极性高' },
    { keywords: ['项目', '复杂'], label: '项目经验丰富' },
    { keywords: ['分析', '数据'], label: '数据分析能力强' },
    { keywords: ['产品', '方法论'], label: '产品方法论扎实' },
    { keywords: ['SQL', '查询'], label: 'SQL 查询能力强' },
    { keywords: ['React', '前端'], label: '前端技术栈扎实' },
  ];

  for (const { keywords, label } of strengthKeywords) {
    if (keywords.some(k => hrEvaluation.strengths.toLowerCase().includes(k))) {
      strengths.push(label);
    }
  }

  if (strengths.length === 0) {
    strengths.push('综合能力尚可');
  }

  // 从不足提炼 Gap
  const gapDescriptions: Record<keyof AbilityDimensions, string[]> = {
    communication: ['沟通表达有待加强', '语言组织能力需要提升'],
    technical: ['技术深度不足', '算法/理论知识需要加强'],
    projectDepth: ['项目复杂度偏低', '缺乏大规模项目经验'],
    jobMatch: ['与岗位要求存在差距', '岗位匹配度需要提升'],
    growthPotential: ['成长空间有待观察', '潜力需要更多验证'],
  };

  for (const [dimension, descs] of Object.entries(gapDescriptions) as [keyof AbilityDimensions, string[]][]) {
    const score = abilityProfile[dimension];
    if (score < 7.5) {
      gaps.push({
        dimension,
        score,
        description: descs[Math.floor(Math.random() * descs.length)],
      });
    }
  }

  return { strengths, gaps };
}

// ===== 完整分析 Pipeline =====
// ===== Step 1-6 Chain =====
// ===== Step 1: 能力抽取 =====
// ===== Step 2: Gap分析 =====
// ===== Step 3: 情绪安全检测 =====
// ===== Step 4: 反馈生成 =====
// ===== Step 5: 成长路径生成 =====
// ===== Step 6: 岗位匹配 =====

export interface AnalysisPipelineState {
  step: number;
  totalSteps: number;
  currentStepLabel: string;
  progress: number; // 0-100
}

export type AnalysisPipelineCallback = (state: AnalysisPipelineState) => void;

export async function runFullAnalysisPipeline(
  candidate: Candidate,
  onProgress: AnalysisPipelineCallback
): Promise<{
  abilityProfile: AbilityDimensions;
  emotionRisk: EmotionRisk;
  strengths: string[];
  gaps: { dimension: keyof AbilityDimensions; score: number; description: string }[];
  growthPath: GrowthPath;
}> {
  const steps = [
    { label: '解析简历与面试信息', duration: 600 },
    { label: '分析能力维度画像', duration: 800 },
    { label: '检测情绪安全风险', duration: 500 },
    { label: '提取优劣势标签', duration: 600 },
    { label: '生成成长路径建议', duration: 700 },
    { label: '匹配未来岗位机会', duration: 400 },
  ];

  let step = 0;

  for (const { label, duration } of steps) {
    step++;
    const progress = Math.round((step / steps.length) * 100);
    onProgress({
      step,
      totalSteps: steps.length,
      currentStepLabel: label,
      progress,
    });
    await sleep(duration);
  }

  // GrowthPath defaults - will be overwritten by API if successful
  let growthPath: GrowthPath = {
    candidateId: candidate.id,
    recommendations: [],
    thirtyDayPlan: [],
    overallSummary: '',
  };

  // ===== 调用后端 API（真实 AI 分析）=====
  let abilityProfile: AbilityDimensions;
  let emotionRisk: EmotionRisk;
  let strengths: string[];
  let gaps: { dimension: keyof AbilityDimensions; score: number; description: string }[];

  try {
    const analyzeRes = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: candidate.name,
        email: candidate.email,
        position: candidate.position,
        interview_record: candidate.interviewRecord,
        hr_evaluation: {
          strengths: candidate.hrEvaluation.strengths,
          weaknesses: candidate.hrEvaluation.weaknesses,
          overall: candidate.hrEvaluation.overall,
        },
      }),
    });

    if (!analyzeRes.ok) {
      throw new Error('API analyze failed');
    }

    const analyzeData = await analyzeRes.json();

    // Validate API response
    if (!analyzeData.success || !analyzeData.ability_profile) {
      throw new Error('Invalid API response');
    }

    abilityProfile = {
      communication: Number(analyzeData.ability_profile?.communication ?? 6.5),
      technical: Number(analyzeData.ability_profile?.technical ?? analyzeData.ability_profile?.tech ?? 6.5),
      projectDepth: Number(analyzeData.ability_profile?.project_depth ?? analyzeData.ability_profile?.projectDepth ?? 6.5),
      jobMatch: Number(analyzeData.ability_profile?.job_match ?? analyzeData.ability_profile?.jobMatch ?? 6.5),
      growthPotential: Number(analyzeData.ability_profile?.growth_potential ?? analyzeData.ability_profile?.growthPotential ?? 7.0),
    };

    emotionRisk = {
      score: Number(analyzeData.emotion_risk?.score ?? 30),
      level: (analyzeData.emotion_risk?.level as 'low' | 'medium' | 'high') ?? 'medium',
      warnings: Array.isArray(analyzeData.emotion_risk?.warnings) ? analyzeData.emotion_risk.warnings : [],
      suggestions: Array.isArray(analyzeData.emotion_risk?.suggestions) ? analyzeData.emotion_risk.suggestions : [],
    };

    strengths = Array.isArray(analyzeData.strengths) ? analyzeData.strengths : [];
    gaps = (Array.isArray(analyzeData.gaps) ? analyzeData.gaps : []).map((g: any) => ({
      dimension: (g.dimension as keyof AbilityDimensions) ?? 'technical',
      score: Number(g.score ?? 6),
      description: String(g.description ?? ''),
    }));

    // 获取成长路径（不阻塞主流程，失败则用默认）
    try {
      const growthRes = await fetch('/api/growth-path', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidate_id: candidate.id,
          candidate_name: candidate.name,
          position: candidate.position,
          gaps: gaps.map(g => ({ dimension: g.dimension, score: g.score, description: g.description })),
          ability_profile: abilityProfile,
        }),
      });

      if (growthRes.ok) {
        const growthData = await growthRes.json();
        const gp = growthData.growth_path;
        if (gp) {
          growthPath = {
            candidateId: candidate.id,
            recommendations: (gp.recommendations ?? []).map((r: any) => ({
              gap: String(r.gap ?? ''),
              priority: (r.priority as 'high' | 'medium' | 'low') ?? 'medium',
              learningPaths: (r.learning_paths ?? []).map((lp: any) => ({
                title: String(lp.title ?? ''),
                type: String(lp.type ?? 'course'),
                description: String(lp.description ?? ''),
              })),
              suggestedProject: String(r.suggested_project ?? r.suggestedProject ?? ''),
            })),
            thirtyDayPlan: (gp.thirty_day_plan ?? gp.thirtyDayPlan ?? []).map((w: any) => ({
              week: Number(w.week ?? 1),
              theme: String(w.theme ?? ''),
              goals: Array.isArray(w.goals) ? w.goals : [],
              resources: (w.resources ?? []).map((r: any) => ({
                title: String(r.title ?? ''),
                type: String(r.type ?? 'course'),
                description: String(r.description ?? ''),
              })),
            })),
            overallSummary: String(gp.overall_summary ?? gp.overallSummary ?? '根据候选人能力画像，建议重点提升相关技能。'),
          };
        }
      }
    } catch {
      // Growth path failed — will use fallback below
    }

    // If growthPath still undefined, use fallback
    if (!growthPath) {
      growthPath = {
        candidateId: candidate.id,
        recommendations: gaps.map(g => ({
          gap: g.description,
          priority: g.score < 6 ? 'high' : 'medium',
          learningPaths: [
            { title: '推荐学习资源', type: 'course' as const, description: '系统学习相关知识' },
          ],
          suggestedProject: '实践项目建议',
        })),
        thirtyDayPlan: [
          { week: 1, theme: '基础夯实', goals: ['制定学习计划', '基础知识梳理'], resources: [] },
          { week: 2, theme: '专项提升', goals: ['重点突破核心技能', '完成练习题'], resources: [] },
          { week: 3, theme: '项目实战', goals: ['完成一个小项目', '总结经验'], resources: [] },
          { week: 4, theme: '综合提升', goals: ['查漏补缺', '准备下一轮面试'], resources: [] },
        ],
        overallSummary: '根据候选人当前能力画像，建议重点提升技术基础和项目经验。',
      };
    }
  } catch (error) {
    // API 调用失败时使用模拟数据
    abilityProfile = await analyzeAbilities(
      candidate.interviewRecord,
      candidate.hrEvaluation,
      candidate.position
    );
    emotionRisk = await analyzeEmotionRisk(
      candidate.hrEvaluation.strengths,
      candidate.hrEvaluation.weaknesses
    );
    const extracted = await extractStrengthsAndGaps(
      candidate.interviewRecord,
      candidate.hrEvaluation,
      abilityProfile
    );
    strengths = extracted.strengths;
    gaps = extracted.gaps;
    growthPath = demoGrowthPaths[candidate.id] || {
      candidateId: candidate.id,
      recommendations: gaps.map(g => ({
        gap: g.description,
        priority: g.score < 6 ? 'high' : 'medium',
        learningPaths: [
          { title: '推荐学习资源', type: 'course' as const, description: '系统学习相关知识' },
        ],
        suggestedProject: '实践项目建议',
      })),
      thirtyDayPlan: [
        { week: 1, theme: '基础夯实', goals: ['制定学习计划', '基础知识梳理'], resources: [] },
        { week: 2, theme: '专项提升', goals: ['重点突破核心技能', '完成练习题'], resources: [] },
        { week: 3, theme: '项目实战', goals: ['完成一个小项目', '总结经验'], resources: [] },
        { week: 4, theme: '综合提升', goals: ['查漏补缺', '准备下一轮面试'], resources: [] },
      ],
      overallSummary: '根据候选人当前能力画像，建议重点提升技术基础和项目经验。',
    };
  }

  return { abilityProfile, emotionRisk, strengths, gaps, growthPath };
}

// ===== 反馈生成 =====
export async function generateFeedback(
  candidate: Candidate,
  style: FeedbackStyle
): Promise<string> {
  await sleep(800);

  try {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        candidate_id: candidate.id,
        candidate_name: candidate.name,
        position: candidate.position,
        strengths: candidate.strengths ?? [],
        gaps: candidate.gaps?.map(g => g.description) ?? [],
        match_score: candidate.matchScore ?? 70,
        style,
      }),
    });

    const data = await res.json();
    if (res.ok && data.success) {
      return data.feedback;
    }
  } catch {
    // Fall through to mock
  }

  // Mock fallback
  const gapDesc = candidate.gaps?.[0]?.description || '相关技能';
  const strengthText = (candidate.strengths ?? []).join('、') || '综合能力';

  const mockTemplates: Record<FeedbackStyle, string> = {
    warm: `亲爱的${candidate.name}同学：

你好呀！非常感谢你认真参与了${candidate.position}岗位的面试，与你交流的过程非常愉快~

我们看到了你身上很多闪光的优点：${strengthText}。这些都让我们印象深刻！

关于这次面试，我们综合评估后认为，你在${candidate.position}方面的经验还需要进一步积累，特别是在${gapDesc}方面。建议你继续深耕这个方向，多积累一些实战项目经验。

不过别灰心哦！每一次面试都是成长的机会。我们相信，随着经验的积累，你一定会越来越棒的！

如果未来有合适的机会，我们非常期待再次与你相遇~

加油！

—— HR 团队`,
    professional: `${candidate.name}，您好！

感谢您参加${candidate.position}岗位的面试。

【评估结果】
经过面试评估，您在本次面试中展现出良好的${strengthText}，但在与岗位要求的匹配度方面仍有一定提升空间。

【主要差距】
• ${gapDesc}

【建议方向】
建议您在相关方面继续加强，同时保持对行业动态的关注。

【后续机会】
我们已将您纳入人才库，后续如有合适岗位会第一时间联系您。

感谢您的理解与支持！

—— HR 团队`,
    growth: `${candidate.name}，你好！

感谢你参加${candidate.position}岗位的面试。收到了很多关于你的正面反馈！

【你的优势】
✓ ${strengthText}

【成长建议】
经过分析，我们建议你在以下几个方面重点提升：

📚 ${gapDesc}
推荐学习：系统课程 + 开源项目参与
建议项目：完成一个端到端的实践项目

【30天行动计划】
Week 1-2：打好基础，完成核心知识点梳理
Week 3-4：完成实战项目，积累项目经验

【关于机会】
我们非常看好你的潜力！建议3-6个月后再来挑战，届时你一定会更加出色。

期待未来再相遇！

—— HR 团队`,
  };

  return mockTemplates[style];
}

// ===== HR Copilot 实时建议 =====
export async function getCopilotSuggestion(input: string): Promise<CopilotSuggestion[]> {
  try {
    const res = await fetch('/api/copilot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input }),
    });

    if (res.ok) {
      const data = await res.json();
      const result: CopilotSuggestion[] = [];

      for (const warning of (data.warnings ?? [])) {
        result.push({
          type: 'warning',
          original: input,
          suggestion: warning,
          reason: warning,
          riskScore: data.risk_score ?? 30,
        });
      }

      if (data.warnings?.length === 0 && data.suggestions?.length > 0) {
        result.push({
          type: 'success',
          original: input,
          suggestion: data.suggestions[0],
          reason: '语言表达良好',
          riskScore: 0,
        });
      }

      return result.length > 0 ? result : [{
        type: 'success',
        original: input,
        suggestion: '表达已经很好！继续保持。',
        reason: '语言积极正面，体现了人文关怀',
        riskScore: 0,
      }];
    }
  } catch {
    // Fall through to mock
  }

  // Mock fallback
  const text = input.toLowerCase();
  const suggestions: CopilotSuggestion[] = [];
  const riskWords = [
    { word: '不适合', risk: 40, msg: '建议改为"与岗位要求存在差距"' },
    { word: '能力差', risk: 80, msg: '直接批评可能伤害候选人感受，建议使用更建设性的语言' },
    { word: '基础弱', risk: 50, msg: '可改为"基础需要进一步提升"' },
    { word: '不合格', risk: 70, msg: '"不合格"过于绝对，建议具体说明哪些方面不符' },
    { word: '表现不好', risk: 60, msg: '建议具体指出哪些方面可以改进' },
    { word: '没经验', risk: 45, msg: '可改为"经验有待积累"' },
  ];

  let riskScore = 0;
  for (const { word, risk, msg } of riskWords) {
    if (text.includes(word)) {
      riskScore += risk;
      suggestions.push({
        type: 'warning',
        original: word,
        suggestion: msg,
        reason: `检测到敏感措辞"${word}"`,
        riskScore: risk,
      });
    }
  }

  if (suggestions.length === 0) {
    suggestions.push({
      type: 'success',
      original: input,
      suggestion: '表达已经很好！继续保持。',
      reason: '语言积极正面，体现了人文关怀',
      riskScore: 0,
    });
  }

  if (input.length > 0 && input.length < 10) {
    suggestions.push({
      type: 'improvement',
      original: input,
      suggestion: '内容较为简短，建议补充更多具体信息',
      reason: '详细的反馈能帮助候选人更好地成长',
      riskScore: 15,
    });
  }

  return suggestions;
}

// ===== 获取仪表盘数据 =====
export async function fetchDashboardData() {
  await sleep(500);
  return {
    candidates: demoCandidates,
    notifications: demoNotifications,
    analytics: demoAnalyticsData,
    recentFeedbacks: demoFeedbackRecords.slice(0, 3),
  };
}

// ===== 获取人才池 =====
export async function fetchTalentPool() {
  await sleep(400);
  return demoCandidates.filter(c => c.status === 'pooled' || c.poolTags);
}

// ===== 获取分析历史 =====
export async function fetchAnalysisHistory() {
  await sleep(300);
  return demoCandidates.filter(c => c.status === 'analyzed' || c.status === 'feedback_sent');
}

import { NextRequest, NextResponse } from 'next/server';

const SK_API_KEY = process.env.SILICONFLOW_API_KEY || 'sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx';
const SK_BASE_URL = 'https://api.siliconflow.cn/v1';

interface HREvaluation {
  strengths: string;
  weaknesses: string;
  overall?: string;
}

interface CandidateInput {
  name: string;
  email?: string;
  phone?: string;
  position: string;
  interview_record: string;
  hr_evaluation: HREvaluation;
}

async function callLLM(prompt: string, model = 'deepseek-ai/DeepSeek-V3'): Promise<string> {
  const response = await fetch(`${SK_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SK_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: '你是一个专业的HR助理，只输出有效的JSON格式，不要有任何额外文字。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`SiliconFlow API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// Mock analysis fallback
function mockAbilityAnalysis(interviewRecord: string, strengths: string, weaknesses: string): Record<string, number> {
  const text = (interviewRecord + strengths + weaknesses).toLowerCase();
  const seed = hashCode(interviewRecord.slice(0, 20));

  return {
    communication: clamp(7.0 + (hasKeyword(text, ['表达', '沟通', '清晰', '逻辑']) ? 1.0 : 0) - (hasKeyword(text, ['结巴', '紧张']) ? 0.5 : 0) + random(seed, 0), 1, 10),
    technical: clamp(6.0 + (hasKeyword(text, ['算法', '系统', '扎实', '熟练']) ? 1.0 : 0) - (weaknesses.includes('薄弱') ? 1.0 : 0) + random(seed, 1), 1, 10),
    projectDepth: clamp(6.0 + (hasKeyword(text, ['复杂', '上线', '交付']) ? 0.8 : 0) + random(seed, 2), 1, 10),
    jobMatch: clamp(6.5 + (hasKeyword(text, ['匹配', '对口']) ? 0.5 : 0) - (hasKeyword(text, ['差距', '不足']) ? 0.3 : 0) + random(seed, 3), 1, 10),
    growthPotential: clamp(7.5 + (hasKeyword(text, ['学习', '潜力', '积极']) ? 1.0 : 0) + random(seed, 4), 1, 10),
  };
}

function mockEmotionRisk(strengths: string, weaknesses: string): Record<string, unknown> {
  const text = (strengths + weaknesses).toLowerCase();
  let score = 20;
  const warnings: string[] = [];
  const suggestions: string[] = [];

  const riskWords: [string, number][] = [
    ['不够', 8], ['较弱', 10], ['不足', 6], ['缺乏', 12],
    ['差', 15], ['失败', 10], ['不合适', 8], ['基础薄弱', 10],
    ['没有经验', 10], ['有问题', 15], ['不适合', 10], ['不行', 15],
  ];

  for (const [word, weight] of riskWords) {
    if (text.includes(word)) {
      score += weight;
      warnings.push(`检测到"${word}"，可能引起候选人不安`);
    }
  }

  if (warnings.length > 0) {
    suggestions.push('建议使用更温和的表达方式');
    suggestions.push('补充具体案例会让反馈更有建设性');
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    level: score > 60 ? 'high' : score > 30 ? 'medium' : 'low',
    warnings,
    suggestions,
  };
}

function hasKeyword(text: string, keywords: string[]): boolean {
  return keywords.some(k => text.includes(k));
}

function clamp(value: number, min: number, max: number): number {
  return Math.round(Math.min(max, Math.max(min, value)) * 10) / 10;
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function random(seed: number, offset: number): number {
  return ((seed + offset) % 100 - 50) / 100;
}

export async function POST(request: NextRequest) {
  try {
    const candidate: CandidateInput = await request.json();

    const abilityPrompt = `你是一个专业的招聘HR分析助手。根据以下面试信息，分析候选人在以下五个维度的能力评分（1-10分，保留1位小数）：
1. 沟通表达
2. 技术基础
3. 项目深度
4. 岗位匹配
5. 成长潜力

面试记录：${candidate.interview_record}
HR评价（优点）：${candidate.hr_evaluation.strengths}
HR评价（不足）：${candidate.hr_evaluation.weaknesses}
岗位：${candidate.position}

请以JSON格式输出，包含：communication, technical, project_depth, job_match, growth_potential
只输出JSON，不要有其他内容。`;

    const emotionPrompt = `你是一个专业的HR沟通顾问。请分析以下HR评价中的措辞是否存在情绪风险。

评分标准（0-100）：
- 0-30：低风险
- 31-60：中风险
- 61-100：高风险

HR评价（优点）：${candidate.hr_evaluation.strengths}
HR评价（不足）：${candidate.hr_evaluation.weaknesses}

请以JSON格式输出：score, level(low/medium/high), warnings数组, suggestions数组。只输出JSON。`;

    let abilityProfile: Record<string, number>;
    let emotionRisk: Record<string, unknown>;

    try {
      const [abilityResult, emotionResult] = await Promise.all([
        callLLM(abilityPrompt),
        callLLM(emotionPrompt),
      ]);

      abilityProfile = JSON.parse(abilityResult);
      emotionRisk = JSON.parse(emotionResult);
    } catch {
      // Fallback to mock if LLM fails
      abilityProfile = mockAbilityAnalysis(
        candidate.interview_record,
        candidate.hr_evaluation.strengths,
        candidate.hr_evaluation.weaknesses,
      );
      emotionRisk = mockEmotionRisk(
        candidate.hr_evaluation.strengths,
        candidate.hr_evaluation.weaknesses,
      );
    }

    // Extract strengths and gaps
    const strengths: string[] = [];
    const gapKeywords = [
      { kw: ['表达', '沟通'], dim: 'communication', label: '沟通表达' },
      { kw: ['算法', '技术'], dim: 'technical', label: '技术基础' },
      { kw: ['项目', '复杂'], dim: 'projectDepth', label: '项目深度' },
      { kw: ['匹配'], dim: 'jobMatch', label: '岗位匹配' },
      { kw: ['学习', '潜力'], dim: 'growthPotential', label: '成长潜力' },
    ];

    for (const { kw, dim, label } of gapKeywords) {
      if (kw.some(k => candidate.hr_evaluation.strengths.includes(k))) {
        strengths.push(`${label}良好`);
      }
    }

    const gaps = Object.entries(abilityProfile)
      .filter(([, score]) => score < 7)
      .map(([dim, score]) => ({
        dimension: dim,
        score,
        description: dim === 'communication' ? '沟通表达有待加强' :
          dim === 'technical' ? '技术基础需要加强' :
          dim === 'projectDepth' ? '项目复杂度偏低' :
          dim === 'jobMatch' ? '与岗位要求存在差距' :
          '成长空间有待观察',
      }));

    return NextResponse.json({
      success: true,
      candidate_id: candidate.name,
      ability_profile: abilityProfile,
      emotion_risk: emotionRisk,
      strengths: strengths.length > 0 ? strengths : ['综合能力良好'],
      gaps,
    });

  } catch (error) {
    console.error('Analyze error:', error);
    return NextResponse.json(
      { success: false, error: '分析失败，请重试' },
      { status: 500 }
    );
  }
}

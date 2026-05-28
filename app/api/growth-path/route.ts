import { NextRequest, NextResponse } from 'next/server';

const SK_API_KEY = process.env.SILICONFLOW_API_KEY || 'sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx';
const SK_BASE_URL = 'https://api.siliconflow.cn/v1';

interface GrowthPathRequest {
  candidate_id: string;
  candidate_name: string;
  position: string;
  gaps: Array<{ dimension: string; score: number; description: string }>;
  ability_profile: Record<string, number>;
}

function safeParseJSON(raw: string): Record<string, unknown> {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

async function callLLM(prompt: string): Promise<string> {
  const response = await fetch(`${SK_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SK_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'deepseek-ai/DeepSeek-V3',
      messages: [
        { role: 'system', content: '你是一个职业发展顾问，只输出有效的JSON格式，不要有任何额外文字，不要用markdown包裹。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 2500,
    }),
  });

  if (!response.ok) {
    throw new Error(`SiliconFlow API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

function mockGrowthPath(name: string, position: string, gaps: Array<{ dimension: string; score: number; description: string }>): Record<string, unknown> {
  const recommendations = gaps.map(gap => ({
    gap: gap.description,
    priority: gap.score < 6 ? 'high' : 'medium',
    learning_paths: [
      { title: '系统课程学习', type: 'course', description: '在线平台系统课程' },
      { title: '实战项目练习', type: 'project', description: '动手完成真实项目' },
    ],
    suggested_project: `完成一个${position}相关的完整项目`,
  }));

  return {
    candidate_id: name,
    recommendations,
    thirty_day_plan: [
      { week: 1, theme: '基础夯实', goals: ['制定学习计划', '基础知识梳理', '完成练习题'], resources: [{ title: '官方文档', type: 'article', description: '技术文档' }] },
      { week: 2, theme: '专项提升', goals: ['重点突破核心技能', '完成专项练习', '理解底层原理'], resources: [{ title: '进阶课程', type: 'course', description: '进阶内容' }] },
      { week: 3, theme: '项目实战', goals: ['完成一个小项目', '总结项目经验', '优化代码质量'], resources: [{ title: '开源项目', type: 'project', description: '参与贡献' }] },
      { week: 4, theme: '综合提升', goals: ['查漏补缺', '模拟面试训练', '准备下一轮面试'], resources: [{ title: '面试题库', type: 'article', description: '高频面试题' }] },
    ],
    overall_summary: `根据${name}的能力画像，建议重点提升技术基础和项目经验。通过系统的学习和实践，预计3-6个月后可达到${position}岗位要求。`,
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: GrowthPathRequest = await request.json();

    const gapsText = body.gaps.map(g => `方向：${g.dimension}，描述：${g.description}，分数：${g.score}`).join('；');

    const prompt = `你是一个职业发展顾问。请用中文回答。基于以下候选人的不足之处，为其制定成长路径。

候选人：${body.candidate_name}
应聘岗位：${body.position}
不足之处：${gapsText}
能力画像：${JSON.stringify(body.ability_profile)}

请用中文输出JSON，格式如下（不要用markdown包裹，不要包含任何英文）：
{"recommendations":[{"gap":"不足描述（中文）","priority":"high/medium/low","learning_paths":[{"title":"标题（中文）","type":"course/book/project/article","description":"描述（中文）"}],"suggested_project":"项目建议（中文）"}],"thirty_day_plan":[{"week":1,"theme":"主题（中文）","goals":["目标1（中文）"],"resources":[{"title":"资源名称（中文）","type":"course","description":"描述（中文）"}]}],"overall_summary":"总结（中文）"}
只输出JSON，所有内容必须是中文，不要有其他内容。`;

    let growthPath: Record<string, unknown>;

    try {
      const result = await callLLM(prompt);
      growthPath = safeParseJSON(result);
    } catch {
      growthPath = mockGrowthPath(body.candidate_name, body.position, body.gaps);
    }

    return NextResponse.json({
      success: true,
      growth_path: growthPath,
    });

  } catch (error) {
    console.error('Growth path error:', error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

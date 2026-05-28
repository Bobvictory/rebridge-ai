import { NextRequest, NextResponse } from 'next/server';

const SK_API_KEY = process.env.SILICONFLOW_API_KEY || 'sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx';
const SK_BASE_URL = 'https://api.siliconflow.cn/v1';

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
        { role: 'system', content: '你是一个HR Copilot助手，只输出有效的JSON格式。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 1000,
    }),
  });

  if (!response.ok) {
    throw new Error(`SiliconFlow API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

function mockCopilot(text: string): Record<string, unknown> {
  const t = text.toLowerCase();
  let score = 0;
  const warnings: string[] = [];
  const suggestions: string[] = [];

  const riskWords: [string, string][] = [
    ['不适合', '建议改为"与岗位要求存在差距"'],
    ['能力差', '直接批评可能伤害候选人感受，建议使用更建设性的语言'],
    ['基础弱', '可改为"基础需要进一步提升"'],
    ['不合格', '"不合格"过于绝对，建议具体说明哪些方面不符'],
    ['表现不好', '建议具体指出哪些方面可以改进'],
    ['没经验', '可改为"经验有待积累"'],
  ];

  for (const [word, suggest] of riskWords) {
    if (t.includes(word)) {
      score += 20;
      warnings.push(`检测到"${word}"——${suggest}`);
    }
  }

  if (score > 60) {
    suggestions.push('建议使用更温和、更建设性的表达方式');
  } else if (score > 30) {
    suggestions.push('整体表达尚可，可以更具体一些');
  } else if (warnings.length === 0) {
    suggestions.push('表达已经很好！继续保持。');
  }

  return {
    risk_score: Math.min(100, Math.max(0, score)),
    warnings,
    suggestions,
  };
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    const prompt = `你是一个HR Copilot助手。请分析以下HR正在撰写的措辞：

输入："${text}"

请分析：
1. 是否存在情绪风险（0-100），越高风险越大
2. 是否有不当措辞需要修改
3. 提供优化建议

请以JSON格式输出：
{
  "risk_score": 风险分数(0-100),
  "warnings": ["警告列表"],
  "suggestions": ["建议列表"]
}

只输出JSON，不要有其他内容。`;

    let result: Record<string, unknown>;

    try {
      const llmResult = await callLLM(prompt);
      result = JSON.parse(llmResult);
    } catch {
      result = mockCopilot(text);
    }

    return NextResponse.json(result);

  } catch (error) {
    console.error('Copilot error:', error);
    return NextResponse.json(
      { risk_score: 0, warnings: [], suggestions: ['分析失败，请重试'] },
      { status: 500 }
    );
  }
}

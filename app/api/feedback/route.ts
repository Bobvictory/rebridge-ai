import { NextRequest, NextResponse } from 'next/server';

const SK_API_KEY = process.env.SILICONFLOW_API_KEY || 'sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx';
const SK_BASE_URL = 'https://api.siliconflow.cn/v1';

interface FeedbackRequest {
  candidate_id: string;
  candidate_name: string;
  position: string;
  strengths: string[];
  gaps: string[];
  match_score: number;
  style: 'warm' | 'professional' | 'growth';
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
        { role: 'system', content: '你是一个高情商的HR沟通专家。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 1500,
    }),
  });

  if (!response.ok) {
    throw new Error(`SiliconFlow API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

function mockFeedback(name: string, position: string, strengths: string[], gaps: string[], style: string): string {
  const strengthText = strengths.slice(0, 3).join('、') || '综合能力';
  const gapText = gaps[0] || '相关技能';

  const templates: Record<string, string> = {
    warm: `亲爱的${name}同学：

你好呀！非常感谢你认真参与了${position}岗位的面试，与你交流的过程非常愉快~

我们看到了你身上很多闪光的优点：${strengthText}。这些都让我们印象深刻！

关于这次面试，我们综合评估后认为，你在${position}方面的经验还需要进一步积累，特别是在${gapText}方面。建议你继续深耕这个方向，多积累一些实战项目经验。

不过别灰心哦！每一次面试都是成长的机会。我们相信，随着经验的积累，你一定会越来越棒的！

如果未来有合适的机会，我们非常期待再次与你相遇~

加油！

—— HR 团队`,
    professional: `${name}，您好！

感谢您参加${position}岗位的面试。

【评估结果】
经过面试评估，您在本次面试中展现出良好的${strengthText}，但在与岗位要求的匹配度方面仍有一定提升空间。

【主要差距】
• ${gapText}

【建议方向】
建议您在相关方面继续加强，同时保持对行业动态的关注。

【后续机会】
我们已将您纳入人才库，后续如有合适岗位会第一时间联系您。

感谢您的理解与支持！

—— HR 团队`,
    growth: `${name}，你好！

感谢你参加${position}岗位的面试。收到了很多关于你的正面反馈！

【你的优势】
✓ ${strengthText}

【成长建议】
经过分析，我们建议你在以下几个方面重点提升：

📚 ${gapText}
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

  return templates[style] || templates.warm;
}

export async function POST(request: NextRequest) {
  try {
    const body: FeedbackRequest = await request.json();

    const styleDesc = body.style === 'warm' ? '温暖型' : body.style === 'professional' ? '专业型' : '成长型';

    const prompt = `你是一个高情商的HR沟通专家。请为以下候选人生成一封求职反馈信。

风格：${styleDesc}
岗位：${body.position}
候选人姓名：${body.candidate_name}
核心优势：${body.strengths.join('、')}
核心不足：${body.gaps.join('、')}
岗位匹配度：${body.match_score}/10

要求：
1. 开头表达感谢，称呼候选人
2. 肯定候选人的1-2个具体优点
3. 客观说明未通过的原因（要具体，不要笼统）
4. 给出建设性的成长建议
5. 表达对候选人未来的期待
6. 结尾友好祝福
7. 不要使用任何消极、否定、绝对化的措辞

请直接生成反馈信内容，不要用markdown包裹。`;

    let feedback: string;

    try {
      feedback = await callLLM(prompt);
    } catch {
      feedback = mockFeedback(
        body.candidate_name,
        body.position,
        body.strengths,
        body.gaps,
        body.style,
      );
    }

    return NextResponse.json({
      success: true,
      feedback,
      style: body.style,
      candidate_id: body.candidate_id,
    });

  } catch (error) {
    console.error('Feedback error:', error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

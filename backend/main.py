"""
ReBridge AI Backend - FastAPI Server
AI Candidate Experience Copilot API
"""

import os
import json
from typing import Optional, List, Any
from datetime import datetime
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from dotenv import load_dotenv

load_dotenv()

# ===== Pydantic Models =====

class HREvaluation(BaseModel):
    strengths: str
    weaknesses: str
    overall: str = ""

class CandidateInput(BaseModel):
    name: str
    email: str = ""
    phone: str = ""
    position: str
    interview_record: str
    hr_evaluation: HREvaluation

class FeedbackRequest(BaseModel):
    candidate_id: str
    candidate_name: str
    position: str
    strengths: List[str]
    gaps: List[str]
    match_score: float = 0.0
    style: str = Field(default="warm", pattern="^(warm|professional|growth)$")

class CopilotInput(BaseModel):
    text: str

class GrowthPathRequest(BaseModel):
    candidate_id: str
    candidate_name: str
    position: str
    gaps: List[dict]
    ability_profile: dict

# ===== Prompt Templates =====

ABILITY_ANALYSIS_PROMPT = """你是一个专业的招聘HR分析助手。根据以下面试信息，分析候选人在以下五个维度的能力评分（1-10分，保留1位小数）：
1. 沟通表达
2. 技术基础
3. 项目深度
4. 岗位匹配
5. 成长潜力

请以JSON格式输出分析结果，包含以下字段：
- communication: 沟通表达分数
- technical: 技术基础分数
- project_depth: 项目深度分数
- job_match: 岗位匹配分数
- growth_potential: 成长潜力分数

面试记录：{interview_record}

HR评价（优点）：{strengths}

HR评价（不足）：{weaknesses}

岗位：{position}

请只输出JSON，不要有其他内容。"""

EMOTION_RISK_PROMPT = """你是一个专业的HR沟通顾问。请分析以下HR评价中的措辞是否存在情绪风险。

评分标准（0-100）：
- 0-30：低风险
- 31-60：中风险
- 61-100：高风险

请分析以下内容，识别具体的风险措辞，并给出优化建议。

HR评价（优点）：{strengths}

HR评价（不足）：{weaknesses}

请以JSON格式输出：
- score: 风险评分 (0-100)
- level: low/medium/high
- warnings: 风险措辞列表
- suggestions: 优化建议列表

请只输出JSON，不要有其他内容。"""

FEEDBACK_GENERATION_PROMPT = """你是一个高情商的HR沟通专家。请为以下候选人生成一封求职反馈信。

风格：{style}
岗位：{position}
候选人姓名：{name}
核心优势：{strengths}
核心不足：{gaps}
岗位匹配度：{match_score}/10

风格说明：
- 温暖型（warm）：语气温和，强调人文关怀，用"同学"称呼，适合校招生
- 专业型（professional）：客观陈述，信息全面，用"您"称呼，适合社招
- 成长型（growth）：聚焦候选人成长，给出具体建议和资源，适合有潜力的候选人

要求：
1. 开头表达感谢，称呼候选人
2. 肯定候选人的1-2个具体优点
3. 客观说明未通过的原因（要具体，不要笼统）
4. 给出建设性的成长建议
5. 表达对候选人未来的期待
6. 结尾友好祝福
7. 不要使用任何消极、否定、绝对化的措辞
8. 邮件总长度控制在300-500字

请生成一封完整、得体、有温度的反馈信。"""

GROWTH_PATH_PROMPT = """你是一个职业发展顾问。基于以下候选人的不足之处，为其制定成长路径。

候选人：{name}
应聘岗位：{position}
不足之处：{gaps}
能力画像：{ability_profile}

请生成：
1. 针对每个不足的具体学习资源推荐（每项包含：title, type, description）
2. 一个30天成长计划，分4周，每周包含：theme, goals, resources
3. 适合练手的项目建议

请以JSON格式输出，结构如下：
{{
  "recommendations": [
    {{
      "gap": "不足描述",
      "priority": "high/medium/low",
      "learning_paths": [
        {{"title": "资源标题", "type": "course/book/project/article", "description": "描述"}}
      ],
      "suggested_project": "项目建议"
    }}
  ],
  "thirty_day_plan": [
    {{
      "week": 1,
      "theme": "主题",
      "goals": ["目标1", "目标2"],
      "resources": [{{"title": "资源", "type": "类型", "description": "描述"}}]
    }}
  ],
  "overall_summary": "总体总结"
}}

请只输出JSON，不要有其他内容。"""

COPILOT_PROMPT = """你是一个HR Copilot助手。请分析以下HR正在撰写的措辞：

输入："{text}"

请分析：
1. 是否存在情绪风险（0-100），越高风险越大
2. 是否有不当措辞需要修改
3. 提供优化建议

请以JSON格式输出：
{{
  "risk_score": 风险分数,
  "warnings": ["警告列表"],
  "suggestions": ["建议列表"]
}}

请只输出JSON，不要有其他内容。"""

# ===== Helper Functions =====

SK_API_KEY = "sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx"
SK_BASE_URL = "https://api.siliconflow.cn/v1"

def get_llm_client():
    """Get SiliconFlow-compatible LLM client."""
    try:
        from openai import OpenAI
        return OpenAI(
            api_key=SK_API_KEY,
            base_url=SK_BASE_URL,
        )
    except ImportError:
        return None

async def call_llm(prompt: str, client=None) -> str:
    """Call LLM with prompt via SiliconFlow."""
    if client is None:
        client = get_llm_client()

    if client is None:
        raise HTTPException(status_code=503, detail="LLM client not available")

    response = client.chat.completions.create(
        model="deepseek-ai/DeepSeek-V3",
        messages=[
            {"role": "system", "content": "你是一个专业的HR助理，只输出有效的JSON格式。"},
            {"role": "user", "content": prompt}
        ],
        temperature=0.7,
        max_tokens=2000,
    )
    return response.choices[0].message.content

# ===== Mock Data for Demo =====

def mock_ability_analysis(interview_record: str, strengths: str, weaknesses: str, position: str) -> dict:
    """Generate mock ability analysis based on keywords."""
    text = (interview_record + strengths + weaknesses).lower()

    comm = 7.0 + (1.0 if any(w in text for w in ['表达', '沟通', '清晰', '逻辑']) else 0) - (0.5 if any(w in text for w in ['结巴', '紧张']) else 0)
    tech = 6.0 + (0.5 if any(w in text for w in ['算法', '系统', '扎实', '熟练']) else 0) - (1.0 if '薄弱' in weaknesses else 0)
    proj = 6.0 + (0.5 if any(w in text for w in ['复杂', '上线', '交付']) else 0)
    match = 6.5 + (0.3 if any(w in text for w in ['匹配', '对口']) else 0) - (0.5 if any(w in text for w in ['差距', '不足']) else 0)
    growth = 7.5 + (1.0 if any(w in text for w in ['学习', '潜力', '积极']) else 0)

    return {
        "communication": round(min(10, max(1, comm + (hash(interview_record[:10]) % 100 - 50) / 100)), 1),
        "technical": round(min(10, max(1, tech + (hash(interview_record[:10]) % 100 - 50) / 100)), 1),
        "project_depth": round(min(10, max(1, proj + (hash(interview_record[:10]) % 100 - 50) / 100)), 1),
        "job_match": round(min(10, max(1, match + (hash(interview_record[:10]) % 100 - 50) / 100)), 1),
        "growth_potential": round(min(10, max(1, growth + (hash(interview_record[:10]) % 100 - 50) / 100)), 1),
    }

def mock_emotion_risk(strengths: str, weaknesses: str) -> dict:
    """Generate mock emotion risk analysis."""
    text = (strengths + weaknesses).lower()
    score = 20
    warnings = []
    suggestions = []

    risk_words = [
        ('不够', 8), ('较弱', 10), ('不足', 6), ('缺乏', 12),
        ('差', 15), ('失败', 10), ('不合适', 8), ('基础薄弱', 10),
        ('没有经验', 10), ('有问题', 15), ('不适合', 10), ('不行', 15),
    ]

    for word, weight in risk_words:
        if word in text:
            score += weight
            warnings.append(f'检测到措辞"{word}"，可能引起候选人不安')

    if score > 60:
        level = "high"
    elif score > 30:
        level = "medium"
    else:
        level = "low"

    if warnings:
        suggestions.append("建议使用更温和的表达方式")
        suggestions.append("补充具体案例会让反馈更有建设性")

    return {
        "score": min(100, max(0, score)),
        "level": level,
        "warnings": warnings,
        "suggestions": suggestions,
    }

def mock_feedback(name: str, position: str, strengths: List[str], gaps: List[str],
                   match_score: float, style: str) -> str:
    """Generate mock feedback."""
    strength_text = "、".join(strengths[:3]) if strengths else "综合能力"
    gap_text = gaps[0] if gaps else "相关技能"
    gap_text2 = gaps[1] if len(gaps) > 1 else "实战经验"

    templates = {
        "warm": f"""亲爱的{name}同学：

你好呀！非常感谢你认真参与了{position}岗位的面试，与你交流的过程非常愉快~

我们看到了你身上很多闪光的优点：{strength_text}。这些都让我们印象深刻！

关于这次面试，我们综合评估后认为，你在{position}方面的经验还需要进一步积累，
特别是在{gap_text}方面。建议你继续深耕这个方向，多积累一些实战项目经验。

不过别灰心哦！每一次面试都是成长的机会。我们相信，随着经验的积累，你一定会越来越棒的！

如果未来有合适的机会，我们非常期待再次与你相遇~

加油！

—— HR 团队""",

        "professional": f"""{name}，您好！

感谢您参加{position}岗位的面试。

【评估结果】
经过面试评估，您在本次面试中展现出良好的{strength_text}，但在与岗位要求的匹配度方面仍有一定提升空间。

【主要差距】
• {gap_text}
• {gap_text2}

【建议方向】
建议您在相关方面继续加强，同时保持对行业动态的关注。

【后续机会】
我们已将您纳入人才库，后续如有合适岗位会第一时间联系您。

感谢您的理解与支持！

—— HR 团队""",

        "growth": f"""{name}，你好！

感谢你参加{position}岗位的面试。收到了很多关于你的正面反馈！

【你的优势】
✓ {strength_text}

【成长建议】
经过分析，我们建议你在以下几个方面重点提升：

📚 {gap_text}
推荐学习：系统课程 + 开源项目参与
建议项目：完成一个端到端的实践项目

📚 {gap_text2}
推荐学习：专项训练营
建议项目：参加竞赛锻炼

【30天行动计划】
Week 1-2：打好基础，完成核心知识点梳理
Week 3-4：完成实战项目，积累项目经验

【关于机会】
我们非常看好你的潜力！建议3-6个月后再来挑战，届时你一定会更加出色。

期待未来再相遇！

—— HR 团队""",
    }

    return templates.get(style, templates["warm"])

def mock_growth_path(name: str, position: str, gaps: List[dict], ability_profile: dict) -> dict:
    """Generate mock growth path."""
    recommendations = []
    for gap in gaps:
        recommendations.append({
            "gap": gap.get("description", "相关能力待提升"),
            "priority": "high" if gap.get("score", 5) < 6 else "medium",
            "learning_paths": [
                {"title": "系统课程学习", "type": "course", "description": "在线平台系统课程"},
                {"title": "实战项目练习", "type": "project", "description": "动手完成真实项目"},
                {"title": "相关书籍阅读", "type": "book", "description": "经典书籍深入学习"},
            ],
            "suggested_project": f"完成一个{position}相关的完整项目",
        })

    return {
        "candidate_id": name,
        "recommendations": recommendations,
        "thirty_day_plan": [
            {
                "week": 1,
                "theme": "基础夯实",
                "goals": ["制定学习计划", "基础知识梳理", "完成练习题"],
                "resources": [
                    {"title": "官方文档", "type": "article", "description": "技术文档"},
                ],
            },
            {
                "week": 2,
                "theme": "专项提升",
                "goals": ["重点突破核心技能", "完成专项练习", "理解底层原理"],
                "resources": [
                    {"title": "进阶课程", "type": "course", "description": "进阶内容"},
                ],
            },
            {
                "week": 3,
                "theme": "项目实战",
                "goals": ["完成一个小项目", "总结项目经验", "优化代码质量"],
                "resources": [
                    {"title": "开源项目", "type": "project", "description": "参与贡献"},
                ],
            },
            {
                "week": 4,
                "theme": "综合提升",
                "goals": ["查漏补缺", "模拟面试训练", "准备下一轮面试"],
                "resources": [
                    {"title": "面试题库", "type": "article", "description": "高频面试题"},
                ],
            },
        ],
        "overall_summary": f"根据{name}的能力画像，建议重点提升技术基础和项目经验。通过系统的学习和实践，预计3-6个月后可达到{position}岗位要求。",
    }

def mock_copilot(text: str) -> dict:
    """Generate mock copilot analysis."""
    t = text.lower()
    score = 0
    warnings = []
    suggestions = []

    risk_words = [
        ('不适合', '建议改为"与岗位要求存在差距"'),
        ('能力差', '直接批评可能伤害候选人感受，建议使用更建设性的语言'),
        ('基础弱', '可改为"基础需要进一步提升"'),
        ('不合格', '"不合格"过于绝对，建议具体说明哪些方面不符'),
        ('表现不好', '建议具体指出哪些方面可以改进'),
        ('没经验', '可改为"经验有待积累"'),
    ]

    for word, suggest in risk_words:
        if word in t:
            score += 20
            warnings.append(f'检测到措辞"{word}"，{suggest}')

    if score > 60:
        suggestions.append("建议使用更温和、更建设性的表达方式")
    elif score > 30:
        suggestions.append("整体表达尚可，可以更具体一些")
    else:
        suggestions.append("表达已经很好！继续保持。")

    return {
        "risk_score": min(100, max(0, score)),
        "warnings": warnings,
        "suggestions": suggestions,
    }

# ===== FastAPI App =====

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 ReBridge AI Backend Started")
    print("📡 API available at: http://localhost:8000")
    print("📖 Docs at: http://localhost:8000/docs")
    yield
    print("👋 ReBridge AI Backend Shutdown")

app = FastAPI(
    title="ReBridge AI API",
    description="AI Candidate Experience Copilot - 后端 API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===== API Routes =====

@app.get("/")
async def root():
    return {
        "name": "ReBridge AI API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs",
    }

@app.get("/health")
async def health():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/api/analyze")
async def analyze_candidate(candidate: CandidateInput):
    """
    完整分析 Pipeline：
    1. 能力维度分析
    2. 情绪风险检测
    3. 优劣势提取
    """
    try:
        client = get_llm_client()
        use_llm = client is not None

        if use_llm:
            # Real LLM analysis
            ability_prompt = ABILITY_ANALYSIS_PROMPT.format(
                interview_record=candidate.interview_record,
                strengths=candidate.hr_evaluation.strengths,
                weaknesses=candidate.hr_evaluation.weaknesses,
                position=candidate.position,
            )
            ability_result = await call_llm(ability_prompt, client)
            ability_profile = json.loads(ability_result)

            emotion_prompt = EMOTION_RISK_PROMPT.format(
                strengths=candidate.hr_evaluation.strengths,
                weaknesses=candidate.hr_evaluation.weaknesses,
            )
            emotion_result = await call_llm(emotion_prompt, client)
            emotion_risk = json.loads(emotion_result)
        else:
            # Mock analysis
            ability_profile = mock_ability_analysis(
                candidate.interview_record,
                candidate.hr_evaluation.strengths,
                candidate.hr_evaluation.weaknesses,
                candidate.position,
            )
            emotion_risk = mock_emotion_risk(
                candidate.hr_evaluation.strengths,
                candidate.hr_evaluation.weaknesses,
            )

        # Extract strengths and gaps
        strengths = []
        gaps = []

        if candidate.hr_evaluation.strengths:
            for kw in ['表达', '沟通', '技术', '学习', '分析', '产品', '项目']:
                if kw in candidate.hr_evaluation.strengths:
                    strengths.append(f"{kw}能力良好")

        if ability_profile.get("technical", 7) < 7:
            gaps.append({
                "dimension": "technical",
                "score": ability_profile.get("technical", 5),
                "description": "技术基础需要加强",
            })
        if ability_profile.get("project_depth", 7) < 7:
            gaps.append({
                "dimension": "project_depth",
                "score": ability_profile.get("project_depth", 5),
                "description": "项目经验需要丰富",
            })

        return {
            "success": True,
            "candidate_id": candidate.name,
            "ability_profile": ability_profile,
            "emotion_risk": emotion_risk,
            "strengths": strengths or ["综合能力良好"],
            "gaps": gaps or [],
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/feedback")
async def generate_feedback(request: FeedbackRequest):
    """生成个性化反馈"""
    try:
        client = get_llm_client()
        use_llm = client is not None

        if use_llm:
            feedback_prompt = FEEDBACK_GENERATION_PROMPT.format(
                style=request.style,
                position=request.position,
                name=request.candidate_name,
                strengths=", ".join(request.strengths),
                gaps=", ".join(request.gaps),
                match_score=request.match_score,
            )
            feedback = await call_llm(feedback_prompt, client)
        else:
            feedback = mock_feedback(
                request.candidate_name,
                request.position,
                request.strengths,
                request.gaps,
                request.match_score,
                request.style,
            )

        return {
            "success": True,
            "feedback": feedback,
            "style": request.style,
            "candidate_id": request.candidate_id,
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/growth-path")
async def generate_growth_path(request: GrowthPathRequest):
    """生成成长路径"""
    try:
        client = get_llm_client()
        use_llm = client is not None

        if use_llm:
            growth_prompt = GROWTH_PATH_PROMPT.format(
                name=request.candidate_name,
                position=request.position,
                gaps=json.dumps(request.gaps),
                ability_profile=json.dumps(request.ability_profile),
            )
            result = await call_llm(growth_prompt, client)
            growth_path = json.loads(result)
        else:
            growth_path = mock_growth_path(
                request.candidate_name,
                request.position,
                request.gaps,
                request.ability_profile,
            )

        return {
            "success": True,
            "growth_path": growth_path,
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/copilot")
async def copilot_suggest(input: CopilotInput):
    """HR Copilot 实时建议"""
    try:
        client = get_llm_client()
        use_llm = client is not None

        if use_llm:
            prompt = COPILOT_PROMPT.format(text=input.text)
            result = await call_llm(prompt, client)
            return json.loads(result)
        else:
            return mock_copilot(input.text)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/analytics")
async def get_analytics():
    """获取分析统计数据"""
    return {
        "experience_score": 82,
        "emotional_risk_rate": 31,
        "growth_coverage": 91,
        "avg_processing_time": 2.3,
        "metrics": [
            {"label": "本月处理候选人", "value": 47, "change": 12.5, "trend": "up"},
            {"label": "反馈发送量", "value": 43, "change": 8.3, "trend": "up"},
            {"label": "情绪风险率", "value": 31, "change": -5.2, "trend": "down"},
            {"label": "平均处理时长", "value": 2.3, "change": -42.0, "trend": "down"},
        ],
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

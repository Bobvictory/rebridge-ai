# ReBridge AI - 候选人体验智能平台

> **Rejected ≠ End** — AI Candidate Experience Copilot

帮 HR 在规模化招聘中，为未录取候选人提供可解释、有成长路径、可持续连接的面试体验。

---

## 产品亮点

- **可解释拒绝** — 从模糊评语到可量化能力画像
- **情绪安全反馈** — AI 检测措辞风险，确保候选人体面
- **成长型体验** — 拒绝后仍提供个性化成长路径
- **人才关系延续** — 人才池沉淀 + 未来岗位匹配
- **HR Copilot** — 实时输入建议，降低沟通负担
- **数据驱动优化** — 分析高频拒绝原因，反哺招聘策略

---

## 功能模块

| 模块 | 描述 |
|------|------|
| 数据总览 | 招聘反馈仪表盘，核心指标一览 |
| 候选人录入 | 录入面试信息，触发 AI 分析 Pipeline |
| 智能解析 | 能力雷达图、情绪风险评估、优劣势提取 |
| 反馈生成 | 温暖型 / 专业型 / 成长型 三种风格可选 |
| 成长路径 | Gap → Learning Path + 30天成长计划 |
| 人才池 | 候选人标签化管理、未来岗位推荐 |
| 数据洞察 | 拒绝原因分布、周趋势分析、洞察报告 |
| HR Copilot | 实时措辞风险检测与优化建议 |

---

## 技术架构

```
┌─────────────────────────────────────────────────┐
│                  Frontend (Next.js)               │
│  React + Tailwind + Recharts + Lucide Icons     │
└─────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────┐
│                  Backend (FastAPI)                │
│  OpenAI GPT-4o-mini + Chain-of-Thought Prompts   │
└─────────────────────────────────────────────────┘
```

---

## 快速启动

### 前端 (Next.js)

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

> AI 分析默认使用内置 Demo 数据。如需真实 AI 能力，请配置 `.env.local` 中的 `SILICONFLOW_API_KEY`。

### 本地后端 (FastAPI) - 可选

```bash
cd backend

# 创建虚拟环境
python3 -m venv venv
source venv/bin/activate  # macOS/Linux

# 安装依赖
pip install -r requirements.txt

# 启动服务器
uvicorn main:app --reload

# API 文档: http://localhost:8000/docs
```

---

## 部署到 Vercel（公网可访问）

### 方式一：GitHub 导入（推荐）

1. 在 GitHub 创建新仓库，上传项目代码
2. 访问 https://vercel.com，登录后点击 **New Project**
3. 导入你的 GitHub 仓库
4. 在 **Environment Variables** 中添加：
   - `SILICONFLOW_API_KEY` = `sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx`
5. 点击 **Deploy**，等待部署完成
6. 获得公网 URL，例如：`https://your-project.vercel.app`

### 方式二：Vercel CLI

```bash
npm i -g vercel
cd /path/to/rebridge-ai
vercel login
vercel
# 按提示操作，登录后按 y 确认
vercel --prod  # 生产环境部署
```

### 部署后功能

- 前端页面：公网可访问
- AI 分析：调用 SiliconFlow DeepSeek V3 模型（已内置 API Key）
- 反馈生成：真实 AI 生成
- 成长路径：真实 AI 生成
- HR Copilot：真实 AI 风险检测

---

## 项目结构

```
rebridge-ai/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Dashboard 首页
│   ├── review/            # 候选人录入
│   ├── analysis/          # 智能解析
│   ├── feedback/          # 反馈生成
│   ├── growth/            # 成长路径
│   ├── pool/              # 人才池
│   ├── analytics/         # 数据洞察
│   ├── copilot/           # HR Copilot
│   └── api/               # Next.js API Routes
│       ├── analyze/       # AI 能力分析
│       ├── feedback/      # AI 反馈生成
│       ├── growth-path/  # AI 成长路径
│       └── copilot/       # AI Copilot
├── components/             # React 组件
│   ├── layout/            # 布局组件
│   └── ui/                # UI 组件库
├── lib/                    # 工具库
│   ├── types.ts           # TypeScript 类型定义
│   ├── utils.ts           # 工具函数
│   ├── mockData.ts        # Demo 预设数据
│   ├── aiService.ts       # AI 服务调用层
│   └── AppContext.tsx     # 全局状态管理
├── backend/                # FastAPI 后端（可选）
│   ├── main.py            # API 服务
│   └── requirements.txt   # Python 依赖
├── SPEC.md                # 产品规格文档
└── README.md
```

---

## AI 分析 Pipeline

```
面试记录 + HR评价
        │
        ▼
┌───────────────┐
│ Step 1: 能力抽取 │  → 五维能力评分 (1-10)
└───────────────┘
        │
        ▼
┌───────────────┐
│ Step 2: Gap分析 │  → 具体不足项 + 量化分数
└───────────────┘
        │
        ▼
┌───────────────────┐
│ Step 3: 情绪安全检测 │  → 风险评分 + 警告 + 建议
└───────────────────┘
        │
        ▼
┌─────────────────┐
│ Step 4: 反馈生成 │  → 三种风格可选
└─────────────────┘
        │
        ▼
┌───────────────────┐
│ Step 5: 成长路径生成 │  → Gap → Learning Path + 30天计划
└───────────────────┘
        │
        ▼
┌─────────────────┐
│ Step 6: 岗位匹配 │  → 人才池推荐
└─────────────────┘
```

---

## 设计语言

- **主题**: 深色企业级 SaaS + 人文关怀暖色调
- **色彩**: 品牌紫 `#6366F1` + 成功绿 `#10B981` + 警示黄 `#F59E0B` + 危险红 `#EF4444`
- **字体**: Inter (主字体) + JetBrains Mono (代码/数据)
- **图表**: 雷达图、折线图、柱状图

---

## License

MIT

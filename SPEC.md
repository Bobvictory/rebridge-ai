# ReBridge AI - 产品规格说明书

## 1. Concept & Vision

**ReBridge AI（Rejected ≠ End）** 是一款面向企业 HR 的 AI 招聘体验优化平台。核心理念是将"被拒"从关系终点转变为人才持续经营的起点。通过 AI 解析面试表现、生成情感安全的个性化反馈、推荐成长路径、沉淀未来人才池，为 HR 提供从"无法反馈"到"有温度地拒绝"的一站式解决方案。

产品调性：**专业温暖、清晰高效、数据驱动**。视觉上呈现为企业级 SaaS 风格，但融入柔和色彩与人文关怀元素，避免冷冰冰的工具感。

---

## 2. Design Language

### 2.1 Aesthetic Direction
企业级 SaaS × 人文关怀：深色导航栏 + 明亮内容区，主色调传递专业与温暖的双重气质。参考 Linear + Notion 的极简克制，结合暖色调传递温度感。

### 2.2 Color Palette
```
--bg-primary:      #0F1117   (主背景，深色)
--bg-secondary:   #161B27   (卡片/面板背景)
--bg-tertiary:    #1E2536   (输入框/悬浮背景)
--border:         #2A3347   (边框)
--text-primary:   #F0F2F7   (主文字)
--text-secondary: #8B95A8   (次要文字)
--text-muted:     #5C6578   (占位/禁用)

--accent-primary: #6366F1   (品牌紫，主交互色)
--accent-hover:  #818CF8   (悬浮态)
--accent-glow:   rgba(99,102,241,0.15)

--success:       #10B981   (正向/优势)
--warning:       #F59E0B   (中风险/Gap)
--danger:        #EF4444   (高风险/错误)
--info:          #3B82F6   (信息提示)
--purple-light:  #A78BFA   (成长/潜力标签)
--teal:          #14B8A6   (人才池)
```

### 2.3 Typography
- **标题**: Inter (Google Fonts), font-weight: 600-700
- **正文**: Inter, font-weight: 400-500
- **代码/数据**: JetBrains Mono
- **中文回退**: -apple-system, system-ui, sans-serif

### 2.4 Spatial System
- 基础单位: 4px
- 组件内边距: 16px / 24px / 32px
- 卡片圆角: 12px
- 按钮圆角: 8px
- 卡片间距: 16px / 24px

### 2.5 Motion Philosophy
- 页面切换: opacity + translateY(8px), 300ms ease-out
- 卡片悬浮: scale(1.01) + box-shadow 增强, 200ms
- 数据加载: skeleton shimmer + pulse
- 图表动画: 渐进绘制, 600ms ease-out
- 按钮点击: scale(0.97), 100ms
- 模态框: opacity + scale(0.95→1), 250ms

### 2.6 Visual Assets
- 图标库: Lucide React (一致性强，线宽统一)
- 图表库: Recharts (雷达图、柱状图、折线图、饼图)
- 装饰: CSS 渐变光晕、网格背景纹理

---

## 3. Layout & Structure

### 3.1 整体布局
```
┌─────────────────────────────────────────────┐
│  TopNav: Logo + 全局搜索 + 通知 + 用户头像   │
├──────────┬──────────────────────────────────┤
│          │                                  │
│ Sidebar  │         Main Content Area        │
│ (固定)   │         (响应式)                  │
│          │                                  │
│ 240px    │         flex-1                  │
│          │                                  │
└──────────┴──────────────────────────────────┘
```

### 3.2 页面列表
1. **Dashboard** - 数据总览首页
2. **Candidate Review** - 候选人信息录入与分析
3. **AI Analysis** - 智能解析结果展示（能力雷达图、优势/Gap、情绪分析）
4. **Feedback Generator** - 反馈生成与发送
5. **Growth Navigator** - 成长路径推荐
6. **Talent Pool** - 人才池管理
7. **Analytics** - 数据洞察仪表盘
8. **HR Copilot** - 实时辅助建议

### 3.3 响应式策略
- Desktop (>1200px): 侧边栏固定 + 多列布局
- Tablet (768-1200px): 侧边栏收起为图标模式
- Mobile (<768px): 底部 Tab 导航

---

## 4. Features & Interactions

### 4.1 Dashboard
- **指标卡片**: 待处理候选人数、本月反馈数、情绪风险率、平均生成时长
- **近期活动**: 时间线展示最近操作
- **快捷入口**: 4个核心模块入口
- **实时通知**: 情绪风险警告、数据异常提醒

### 4.2 Candidate Review（候选人录入）
- **表单输入区**:
  - 候选人基本信息（姓名、邮箱、应聘岗位）
  - JD 粘贴/上传（支持多行文本）
  - 面试记录文本框
  - 面试官评价（优点 + 不足分栏）
- **Analyze 按钮**: 点击后触发完整 AI 分析 Pipeline
- **加载状态**: 分步显示 "解析 JD... → 分析面试... → 检测风险... → 生成画像..."
- **Error Handling**: 输入验证（必填项）+ 网络错误重试

### 4.3 AI Analysis（解析结果）
- **能力雷达图**: 5维能力（沟通表达、技术基础、项目深度、岗位匹配、成长潜力）
- **优劣势对比**: 双列卡片 + 颜色区分
- **情绪风险评分**: 0-100 + 风险等级标签（低/中/高）
- **Gap 分析**: 具体不足项 + 量化分数
- **一键进入**: 生成反馈 / 推荐成长路径

### 4.4 Feedback Generator（反馈生成）
- **风格选择**: 温暖型 / 专业型 / 成长型（三选一单选）
- **预览区**: 实时显示生成的反馈内容
- **发送方式**: 复制 / 下载 TXT / 模拟发送（前端状态）
- **历史记录**: 本地存储已生成反馈

### 4.5 Growth Navigator（成长路径）
- **Gap → Learning Path 映射**: 每个不足项对应具体学习资源
- **30天成长计划**: Week1-4 日历视图
- **推荐项目**: 实践任务建议
- **资源链接**: 假链接展示（课程/书籍/项目）

### 4.6 Talent Pool（人才池）
- **候选人卡片**: 标签化展示（沟通强 / 技术一般 / 高潜力等）
- **岗位匹配度**: 百分比推荐分
- **搜索过滤**: 按技能、岗位、潜力筛选
- **批量操作**: 选中 + 发送通知 / 标记优先级

### 4.7 Analytics（数据洞察）
- **核心指标**: 候选人体验分、情绪风险率、覆盖率、生成时长对比
- **拒绝原因分布**: 横向柱状图
- **趋势折线图**: 按周/月维度
- **表格详情**: Top 拒绝原因 + 占比

### 4.8 HR Copilot（智能辅助）
- **实时输入**: HR 输入措辞 → AI 实时分析
- **风险提示**: 情绪风险 + 优化建议
- **语法检查**: 专业性/礼貌度评估

---

## 5. Component Inventory

### 5.1 Navigation
- **Sidebar**: Logo + 菜单项(icon+label) + Active态 + Hover态 + 收起态
- **TopNav**: Logo + SearchBar + NotificationBell + AvatarDropdown

### 5.2 Cards
- **MetricCard**: 数值 + 标签 + 趋势箭头 + 颜色编码
- **CandidateCard**: 头像占位 + 姓名 + 岗位 + 标签组 + 操作按钮
- **AnalysisCard**: 标题 + 内容区 + 颜色编码边框

### 5.3 Charts
- **RadarChart**: 5维能力可视化，渐变填充
- **BarChart**: 拒绝原因分布
- **LineChart**: 趋势变化
- **DonutChart**: 风险分布

### 5.4 Forms
- **TextArea**: 多行输入，支持字符计数
- **Select**: 单选风格选择器
- **Button**: Primary / Secondary / Ghost / Danger 四种变体

### 5.5 Feedback
- **Toast**: 成功/警告/错误/信息 四种
- **Badge**: 状态标签（风险等级、能力标签）
- **Progress**: 分步加载进度指示
- **Skeleton**: 内容加载占位

### 5.6 Modal
- **ConfirmModal**: 确认对话框
- **DetailModal**: 详情展示弹窗

---

## 6. Technical Approach

### 6.1 前端架构
- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS v3
- **图表**: Recharts
- **图标**: Lucide React
- **状态**: React Context + useState (本地 demo 用)
- **动画**: Tailwind animate + CSS transitions

### 6.2 后端架构
- **框架**: FastAPI
- **LLM**: OpenAI GPT-4o-mini (成本优先)
- **Prompt Strategy**: Chain-of-Thought 分步处理
  1. 能力抽取 (JSON structured output)
  2. Gap 分析
  3. 情绪安全检测
  4. 反馈生成 (3种风格)
  5. 成长路径生成
  6. 岗位匹配推荐

### 6.3 数据模型
```typescript
Candidate {
  id, name, email, position,
  interviewRecord, hrEvaluation,
  status: 'pending' | 'analyzed' | 'feedback_sent' | 'pooled'
}

AbilityProfile {
  candidateId, dimensions: {
    communication: number,
    technical: number,
    projectDepth: number,
    jobMatch: number,
    growthPotential: number
  }
}

EmotionRisk {
  score: number,        // 0-100
  level: 'low' | 'medium' | 'high',
  warnings: string[]
}

GrowthPath {
  candidateId,
  gaps: Gap[],
  recommendations: Recommendation[],
  thirtyDayPlan: WeekPlan[]
}

TalentPool {
  id, candidateId, tags: string[],
  matchScore: number,
  recommendedPosition: string,
  lastUpdated: Date
}

FeedbackRecord {
  id, candidateId, style: 'warm' | 'professional' | 'growth',
  content: string, createdAt: Date
}
```

### 6.4 API Endpoints
```
POST /api/analyze         - 完整分析 Pipeline
POST /api/feedback        - 生成反馈
POST /api/growth-path     - 生成成长路径
POST /api/talent-pool     - 人才池管理
GET  /api/analytics       - 数据统计
POST /api/copilot/suggest - HR Copilot 建议
```

### 6.5 部署
- 前端: Vercel (Next.js)
- 后端: Railway / Render (FastAPI)
- 数据库: Supabase (PostgreSQL)

---

## 7. Demo Data Strategy

为 Demo 展示准备丰富的预设数据：
- 10+ 条真实感候选人记录（不同岗位、不同风险等级）
- 各能力维度的多样化组合
- 多种反馈风格示例
- 完整的成长路径案例
- 模拟的时序数据（过去8周）

---

## 8. 创新点总结

1. **Explainable Rejection**: 从模糊评语 → 可量化能力画像
2. **Emotion-safe Communication**: 情绪安全检测 + 措辞优化建议
3. **Growth-oriented Experience**: 拒绝后仍提供成长路径
4. **Talent Relationship Continuity**: 人才池沉淀 + 未来匹配
5. **HR Copilot**: 实时输入建议，降低 HR 心理负担
6. **Analytics-driven Optimization**: 数据反哺招聘策略

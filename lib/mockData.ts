import {
  Candidate,
  FeedbackRecord,
  AnalyticsData,
  GrowthPath,
  AbilityDimensions,
  EmotionRisk,
  Notification,
} from './types';

// ===== Demo Candidates =====
export const demoCandidates: Candidate[] = [
  {
    id: 'c001',
    name: '张明远',
    email: 'zhangmy@techmail.com',
    position: '算法工程师',
    stage: 'rejected',
    status: 'analyzed',
    interviewRecord: `面试官：你好，今天我们进行算法岗位的面试。首先请你介绍一下你做过的项目。

候选人：好的，我在研究生期间主要做推荐系统的研究，参与过一个基于协同过滤的图书推荐项目，使用 Python 实现了基于物品的协同过滤算法，在 MovieLens 数据集上达到了 78% 的准确率。

面试官：能详细说说你的算法实现思路吗？

候选人：我是通过计算物品相似度，然后根据用户历史行为进行推荐。主要用了余弦相似度。

面试官：你对深度学习在推荐系统中的应用有了解吗？

候选人：了解一些，比如 YouTube 的 Deep Neural Networks for YouTube Recommendations，但我没有实际部署过。

面试官：好的，那我们聊一下系统设计。如果让你设计一个实时推荐系统，你会考虑哪些方面？

候选人：我觉得首先要考虑延迟，还有数据一致性...（思考中）其实我没有实际做过大型系统的设计。`,
    hrEvaluation: {
      strengths: '表达清晰，逻辑较好，对推荐系统有基础认知，学习态度积极',
      weaknesses: '算法基础偏弱，缺乏系统设计经验，深度学习实践不足',
      overall: '基础尚可但与高级算法岗要求有差距，建议积累后再尝试',
    },
    abilityProfile: {
      communication: 8.5,
      technical: 5.2,
      projectDepth: 5.7,
      jobMatch: 6.1,
      growthPotential: 8.2,
    },
    emotionRisk: {
      score: 45,
      level: 'medium',
      warnings: ['"算法基础偏弱" 表述较为笼统，建议补充具体案例', '"缺乏系统设计经验" 可能引起候选人不适'],
      suggestions: ['建议用"在系统设计方面仍有成长空间"替代"缺乏经验"', '可补充说明候选人在哪些方面有潜力'],
    },
    strengths: ['表达逻辑清晰', '学习积极性高', '推荐系统基础扎实', '态度端正认真'],
    gaps: [
      { dimension: 'technical', score: 5.2, description: '算法理论深度不足，对高级算法和优化方法了解有限' },
      { dimension: 'projectDepth', score: 5.7, description: '项目复杂度偏低，缺乏大规模数据处理经验' },
      { dimension: 'jobMatch', score: 6.1, description: '与高级算法岗要求存在一定差距，需要更多实战锻炼' },
    ],
    poolTags: ['沟通强', '学习潜力高', '算法基础薄弱', '推荐系统方向'],
    matchScore: 78,
    recommendedPosition: '产品运营实习生',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'c002',
    name: '李雨晴',
    email: 'liyuqing@devmail.com',
    position: '前端开发工程师',
    stage: 'rejected',
    status: 'pooled',
    interviewRecord: `面试官：请介绍一下你熟悉的前端技术栈。

候选人：我主要使用 React 开发，做过几个中后台管理系统的项目。熟悉 Hooks、Context、Redux 等状态管理方案。

面试官：你在项目中遇到过什么技术挑战？怎么解决的？

候选人：有一次遇到页面性能问题，加载很慢。我使用了 React.memo 和 useMemo 进行了优化，将首屏渲染时间从 3s 降到了 800ms。

面试官：能说说 React 的虚拟 DOM 原理吗？

候选人：虚拟 DOM 是 JS 对象表示的 DOM 结构，通过对比新旧虚拟 DOM 找出差异，最小化真实 DOM 操作。

面试官：你对 TypeScript 的类型系统了解程度如何？

候选人：我平时写 TS 比较多，能熟练使用泛型、接口、类型别名，对高级类型也有一定了解。`,
    hrEvaluation: {
      strengths: 'React 经验扎实，性能优化意识强，表达能力强',
      weaknesses: '计算机基础（网络、操作系统）相对薄弱',
      overall: '前端技能良好，适合中台类岗位',
    },
    abilityProfile: {
      communication: 9.0,
      technical: 7.5,
      projectDepth: 7.2,
      jobMatch: 8.0,
      growthPotential: 7.8,
    },
    emotionRisk: {
      score: 28,
      level: 'low',
      warnings: [],
      suggestions: [],
    },
    strengths: ['React 技术栈扎实', '性能优化经验', 'TypeScript 能力强', '表达逻辑清晰'],
    gaps: [
      { dimension: 'technical', score: 7.5, description: '计算机基础知识（操作系统、计算机网络）需要加强' },
    ],
    poolTags: ['前端强', 'React专家', '高潜力', '可转中台'],
    matchScore: 88,
    recommendedPosition: '前端开发工程师（业务中台）',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'c003',
    name: '王浩宇',
    email: 'wanghao@datawork.io',
    position: '数据分析师',
    stage: 'rejected',
    status: 'feedback_sent',
    interviewRecord: `面试官：请介绍一下你的数据分析经验。

候选人：我在上一份实习中负责用户行为数据分析，使用 SQL 提取数据，用 Python 进行处理，最后用 Tableau 做可视化。

面试官：SQL 你的掌握程度如何？写过比较复杂的查询吗？

候选人：我写过很多多表 JOIN 的查询，也用过窗口函数做一些排名统计。

面试官：如果要分析一个功能上线后的效果，你会怎么做？

候选人：首先确定核心指标，比如 DAU、留存、转化率等，然后做 A/B 测试，对比实验组和对照组的差异，用统计方法检验显著性。

面试官：你会用什么工具做数据可视化？

候选人：用 Tableau 比较多，也用过 ECharts 和 Python 的 matplotlib。`,
    hrEvaluation: {
      strengths: '数据分析流程熟悉，SQL 能力强，统计思维好',
      weaknesses: '机器学习建模经验较少，业务理解需要加强',
      overall: '基础扎实，适合偏数据提取和报表的分析岗',
    },
    abilityProfile: {
      communication: 7.2,
      technical: 6.8,
      projectDepth: 6.5,
      jobMatch: 7.5,
      growthPotential: 7.5,
    },
    emotionRisk: {
      score: 22,
      level: 'low',
      warnings: [],
      suggestions: [],
    },
    strengths: ['SQL 能力强', '统计分析扎实', 'A/B Testing 理解到位', '工具使用熟练'],
    gaps: [
      { dimension: 'technical', score: 6.8, description: '机器学习建模经验较少，需要补充预测模型实战' },
      { dimension: 'projectDepth', score: 6.5, description: '项目多为标准分析流程，缺少端到端的数据产品经验' },
    ],
    poolTags: ['SQL强', '数据分析', '统计好', '可推荐业务分析'],
    matchScore: 82,
    recommendedPosition: '数据分析师（业务分析方向）',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'c004',
    name: '陈思琪',
    email: 'chensiqi@aimail.ai',
    position: 'NLP算法工程师',
    stage: 'rejected',
    status: 'analyzed',
    interviewRecord: `面试官：请介绍一下你在 NLP 方向的研究。

候选人：我的研究方向是文本分类，使用 BERT 模型在新闻数据集上做过分类实验，准确率达到 92%。

面试官：能详细说说 BERT 的原理和你的微调方法吗？

候选人：BERT 是基于 Transformer 的双向编码器，使用 Masked Language Model 和 Next Sentence Prediction 预训练。我对预训练模型做了分类层的微调。

面试官：你对大语言模型（LLM）有了解吗？有没有用过 LangChain 或 RAG？

候选人：我了解 GPT 的原理，但没有实际部署过 RAG 系统。不过我对提示工程比较熟悉。

面试官：如果让你设计一个智能客服系统，你会怎么设计？

候选人：首先需要一个意图识别模型分类用户意图，然后对接知识库或 LLM 生成回复。可以用 Few-shot Learning 做冷启动。`,
    hrEvaluation: {
      strengths: 'NLP 基础扎实，BERT 微调经验丰富，对 LLM 有认知',
      weaknesses: '工程能力有待验证，没有完整项目交付经验',
      overall: '研究方向对口，工程化能力需要观察',
    },
    abilityProfile: {
      communication: 7.0,
      technical: 8.2,
      projectDepth: 6.0,
      jobMatch: 7.8,
      growthPotential: 8.5,
    },
    emotionRisk: {
      score: 52,
      level: 'medium',
      warnings: ['"工程能力有待验证" 表达较为模糊', '"没有完整项目交付经验" 可能让候选人感到压力'],
      suggestions: ['建议改为"期待看到更完整的项目展示"', '可强调研究方向的潜力'],
    },
    strengths: ['NLP 基础扎实', 'BERT 微调经验', '对 LLM 有认知', '技术好奇心强'],
    gaps: [
      { dimension: 'projectDepth', score: 6.0, description: '缺少完整的项目交付经验，需要从研究走向工程落地' },
      { dimension: 'communication', score: 7.0, description: '技术表达尚可，但在跨团队协作方面经验不足' },
    ],
    poolTags: ['NLP强', '研究方向对口', '高潜力', '工程待提升'],
    matchScore: 72,
    recommendedPosition: 'NLP算法工程师（校招/实习）',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'c005',
    name: '刘子轩',
    email: 'liuzx@backend.dev',
    position: '后端开发工程师',
    stage: 'rejected',
    status: 'pending',
    interviewRecord: '',
    hrEvaluation: {
      strengths: '',
      weaknesses: '',
      overall: '',
    },
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'c006',
    name: '赵晓敏',
    email: 'zhaoxm@pmail.com',
    position: '产品经理',
    stage: 'rejected',
    status: 'analyzed',
    interviewRecord: `面试官：请介绍一下你最满意的一个产品经历。

候选人：我做过一个校园二手交易平台的项目，从需求分析到上线全程负责。我们做了用户调研，定义了 MVP 功能集，通过敏捷开发在两个月内上线了第一版。

面试官：你们怎么做的需求优先级排序？

候选人：我们用 KANO 模型划分需求类型，结合用户访谈结果和开发成本，用 ICE 评分做优先级排序。

面试官：如果产品上线后数据不好，你会怎么排查？

候选人：首先看数据埋点是否正确，然后拆分用户路径找到流失节点，做用户访谈了解真实原因，最后制定优化方案。

面试官：你怎么理解 AI 对产品经理工作的影响？

候选人：AI 可以帮助做用户调研分析、生成 PRD 初稿、做竞品分析等。产品经理需要学会用好 AI 工具，提升效率。`,
    hrEvaluation: {
      strengths: '产品方法论扎实，有独立负责项目经验，数据思维好',
      weaknesses: '技术理解偏浅，行业认知需要加强',
      overall: '产品能力突出，技术短板可通过学习弥补',
    },
    abilityProfile: {
      communication: 9.2,
      technical: 4.5,
      projectDepth: 8.0,
      jobMatch: 8.5,
      growthPotential: 8.0,
    },
    emotionRisk: {
      score: 18,
      level: 'low',
      warnings: [],
      suggestions: [],
    },
    strengths: ['产品方法论扎实', '项目管理能力', '数据思维好', 'AI 认知积极'],
    gaps: [
      { dimension: 'technical', score: 4.5, description: '技术理解需要加强，特别是对 AI/数据产品的技术边界认知' },
    ],
    poolTags: ['产品力强', '沟通极佳', '高潜力', 'AI产品方向'],
    matchScore: 85,
    recommendedPosition: 'AI产品经理 / 产品经理',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

// ===== Demo Growth Paths =====
export const demoGrowthPaths: Record<string, GrowthPath> = {
  c001: {
    candidateId: 'c001',
    recommendations: [
      {
        gap: '算法理论深度不足',
        priority: 'high',
        learningPaths: [
          { title: '《算法导论》重点章节', type: 'book', description: '重点阅读动态规划、图算法、复杂度分析章节' },
          { title: 'LeetCode 算法训练', type: 'project', description: '完成 200 道高频算法题，重点刷动态规划、图论' },
          { title: 'Stanford CS161 课程', type: 'course', description: '算法设计与分析系统课程' },
        ],
        suggestedProject: '实现一个实时推荐系统，支持百万级用户',
      },
      {
        gap: '系统设计能力薄弱',
        priority: 'high',
        learningPaths: [
          { title: '《Designing Data-Intensive Applications》', type: 'book', description: '深入理解分布式系统、数据存储设计' },
          { title: '系统设计面试指南', type: 'course', description: '视频课程覆盖热门系统设计题' },
        ],
        suggestedProject: '设计并实现一个高并发短链接服务',
      },
      {
        gap: '深度学习实战不足',
        priority: 'medium',
        learningPaths: [
          { title: '吴恩达深度学习课程', type: 'course', description: '系统学习深度学习基础' },
          { title: '推荐系统实战项目', type: 'project', description: '使用 TensorFlow 实现完整的推荐系统' },
        ],
        suggestedProject: '基于深度学习的推荐算法实现',
      },
    ],
    thirtyDayPlan: [
      {
        week: 1,
        theme: '算法基础夯实',
        goals: ['完成动态规划专项训练（30题）', '理解常见排序和查找算法复杂度', '完成两篇系统设计学习笔记'],
        resources: [
          { title: 'LeetCode 动态规划专题', type: 'course', description: '系统刷题' },
          { title: 'DDIA 第一部分', type: 'book', description: '数据模型与查询语言' },
        ],
      },
      {
        week: 2,
        theme: '系统设计入门',
        goals: ['学习分布式系统基础概念', '理解 CAP 定理和一致性模型', '完成系统设计练习 3 题'],
        resources: [
          { title: 'System Design Primer', type: 'course', description: 'GitHub 开源学习资源' },
          { title: '短链接系统设计', type: 'article', description: '实战案例分析' },
        ],
      },
      {
        week: 3,
        theme: '深度学习与推荐系统',
        goals: ['完成吴恩达 DL 课程前 3 周', '理解协同过滤原理', '实现基于物品的协同过滤算法'],
        resources: [
          { title: 'Deep Learning Specialization', type: 'course', description: 'Andrew Ng 课程' },
          { title: '推荐系统实践', type: 'book', description: '项亮《推荐系统实践》' },
        ],
      },
      {
        week: 4,
        theme: '综合项目实战',
        goals: ['完成推荐系统项目开发', '撰写项目文档和技术总结', '准备算法面试冲刺'],
        resources: [
          { title: '推荐系统实战项目', type: 'project', description: '端到端实现' },
          { title: 'Mock Interview', type: 'course', description: '模拟面试训练' },
        ],
      },
    ],
    overallSummary: '候选人沟通表达能力强，学习潜力高，建议聚焦算法基础和系统设计能力提升，3-6 个月后可冲击更高级别岗位。',
  },
};

// ===== Demo Feedback Records =====
export const demoFeedbackRecords: FeedbackRecord[] = [
  {
    id: 'f001',
    candidateId: 'c002',
    candidateName: '李雨晴',
    style: 'warm',
    content: `亲爱的李雨晴同学：

你好！感谢你认真参与了本次前端开发工程师岗位的面试，与你交流的过程非常愉快。

我们非常欣赏你在 React 技术栈上的扎实功底，以及你在性能优化方面展现出的敏锐洞察力。你对 TypeScript 类型系统的熟练运用也给我们留下了深刻印象。

经过综合评估，我们认为你在前端开发方面的潜力非常不错，但与当前岗位的匹配度还有进一步提升的空间。特别是在计算机基础知识方面（如操作系统、网络协议等），还需要更多的学习和实践。

我们建议你持续加强这些方面的能力，同时保持对前端技术的热情。非常欢迎你在未来有更充分的准备后，再次申请我们的岗位。

再次感谢你的时间和努力，祝你在职业发展道路上一切顺利！

[前程似锦]

—— HR 团队`,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    status: 'sent',
  },
  {
    id: 'f002',
    candidateId: 'c003',
    candidateName: '王浩宇',
    style: 'growth',
    content: `王浩宇同学：

你好！感谢你参加数据分析师岗位的面试。

经过面试评估，我们认为你在 SQL 查询、统计分析以及 A/B 测试方面具备良好的基础，这些技能在数据分析工作中非常重要。

同时，我们也注意到你在机器学习建模和端到端数据产品开发方面还有提升空间。建议你在以下几个方面继续努力：

📚 推荐学习方向：
• 机器学习基础：Scikit-learn 实战，掌握分类、回归、聚类等基础模型
• 数据工程：学习 Spark 或 Flink，提升大数据处理能力
• 业务理解：多接触真实的业务场景，理解数据如何驱动决策

💡 建议实践项目：
• 构建一个完整的数据分析看板，从数据采集到可视化全流程
• 参加 Kaggle 竞赛，提升建模实战能力

我们相信，通过持续学习和实践，你的数据分析能力会不断提升。未来如有合适的岗位，我们非常愿意再次与你沟通。

加油，期待你的成长！

—— HR 团队`,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    status: 'sent',
  },
];

// ===== Demo Analytics Data =====
export const demoAnalyticsData: AnalyticsData = {
  experienceScore: 82,
  emotionalRiskRate: 31,
  growthCoverage: 91,
  avgProcessingTime: 2.3,
  metrics: [
    { label: '本月处理候选人', value: 47, change: 12.5, trend: 'up', unit: '人' },
    { label: '反馈发送量', value: 43, change: 8.3, trend: 'up', unit: '封' },
    { label: '情绪风险率', value: 31, change: -5.2, trend: 'down', unit: '%' },
    { label: '平均处理时长', value: 2.3, change: -42.0, trend: 'down', unit: '分钟' },
    { label: '成长建议覆盖率', value: 91, change: 15.7, trend: 'up', unit: '%' },
    { label: '人才池转化率', value: 38, change: 3.1, trend: 'up', unit: '%' },
  ],
  rejectionReasons: [
    { reason: '算法/技术深度不足', count: 18, percentage: 38.3 },
    { reason: '项目复杂度偏低', count: 12, percentage: 25.5 },
    { reason: '岗位匹配度不够', count: 8, percentage: 17.0 },
    { reason: '沟通表达能力欠缺', count: 5, percentage: 10.6 },
    { reason: '计算机基础薄弱', count: 4, percentage: 8.5 },
  ],
  weeklyTrends: [
    { week: 'W1', processed: 8, riskRate: 42, coverage: 75 },
    { week: 'W2', processed: 11, riskRate: 38, coverage: 82 },
    { week: 'W3', processed: 9, riskRate: 35, coverage: 88 },
    { week: 'W4', processed: 12, riskRate: 31, coverage: 91 },
    { week: 'W5', processed: 14, riskRate: 28, coverage: 94 },
    { week: 'W6', processed: 11, riskRate: 25, coverage: 95 },
    { week: 'W7', processed: 16, riskRate: 22, coverage: 97 },
    { week: 'W8', processed: 13, riskRate: 18, coverage: 98 },
  ],
};

// ===== Demo Notifications =====
export const demoNotifications: Notification[] = [
  {
    id: 'n001',
    type: 'risk_alert',
    title: '情绪风险警告',
    message: '张明远的反馈存在中风险措辞，建议修改后发送',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'n002',
    type: 'reminder',
    title: '待处理提醒',
    message: '刘子轩的面试评估已录入，请尽快完成分析',
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: 'n003',
    type: 'success',
    title: '反馈已发送',
    message: '王浩宇的反馈已成功发送，候选人体验评分 88 分',
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: 'n004',
    type: 'info',
    title: '人才匹配提醒',
    message: '李雨晴与前端中台岗位匹配度达 88%，已推荐',
    read: true,
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
  },
];

// ===== Demo JD Templates =====
export const demoJDs = [
  {
    id: 'jd001',
    title: '算法工程师（高级）',
    department: 'AI Lab',
    requirements: [
      '硕士及以上学历，计算机相关专业',
      '扎实的算法和数据结构基础',
      '熟悉至少一种深度学习框架（PyTorch/TensorFlow）',
      '有推荐系统、NLP 或 CV 相关经验优先',
      '3年以上相关工作经验',
    ],
    responsibilities: [
      '设计和研发公司核心 AI 算法',
      '优化算法性能，提升业务指标',
      '跟踪前沿技术，推进技术创新',
    ],
    preferredSkills: ['Python', 'C++', '分布式系统', 'GPU 编程'],
  },
  {
    id: 'jd002',
    title: '前端开发工程师',
    department: '产品技术部',
    requirements: [
      '本科及以上学历，计算机相关专业',
      '精通 React/Vue 等主流前端框架',
      '熟悉 TypeScript，有良好的代码规范',
      '了解前端工程化、性能优化相关知识',
    ],
    responsibilities: [
      '负责前端业务开发',
      '优化前端架构，提升开发效率',
      '参与技术方案设计和评审',
    ],
    preferredSkills: ['React', 'TypeScript', 'Node.js', 'Webpack'],
  },
];

// ===== AI Prompt Templates =====
export const promptTemplates = {
  abilityAnalysis: `你是一个专业的招聘HR分析助手。根据以下面试信息，分析候选人在以下五个维度的能力评分（1-10分，保留1位小数）：
1. 沟通表达
2. 技术基础
3. 项目深度
4. 岗位匹配
5. 成长潜力

面试记录：{interviewRecord}
HR评价：{hrEvaluation}
岗位：{position}

请以JSON格式输出分析结果。`,

  emotionRisk: `你是一个专业的HR沟通顾问。请分析以下HR评价中的措辞是否存在情绪风险（0-100分，越高风险越大）：
0-30：低风险
31-60：中风险
61-100：高风险

HR评价（优点）：{strengths}
HR评价（不足）：{weaknesses}

请识别具体的风险措辞，并给出优化建议。以JSON格式输出。`,

  feedbackGeneration: `你是一个高情商的HR沟通专家。请为以下候选人生成一封求职反馈信。

风格：{style}
岗位：{position}
候选人姓名：{name}
核心优势：{strengths}
核心不足：{gaps}
岗位匹配度：{matchScore}/10

风格说明：
- 温暖型：语气温和，强调人文关怀
- 专业型：客观陈述，信息全面准确
- 成长型：聚焦候选人成长，给出具体建议

请生成一封完整、得体、有温度的反馈信，以中文输出。`,

  growthPath: `你是一个职业发展顾问。基于以下候选人的不足之处，为其制定成长路径。

候选人：{name}
应聘岗位：{position}
不足之处：{gaps}
能力画像：{abilityProfile}

请生成：
1. 针对每个不足的具体学习资源推荐
2. 一个30天成长计划（分4周）
3. 适合练手的项目建议

请以JSON格式输出。`,

  copilotSuggest: `你是一个HR Copilot助手。请分析以下HR正在撰写的措辞：

输入："{input}"

请分析：
1. 是否存在情绪风险（0-100）
2. 是否有不当措辞
3. 提供优化建议

以JSON格式输出。`,
};

// ===== Core Types =====

export type CandidateStatus = 'pending' | 'analyzing' | 'analyzed' | 'feedback_sent' | 'pooled';

export type FeedbackStyle = 'warm' | 'professional' | 'growth';

export type RiskLevel = 'low' | 'medium' | 'high';

export type CandidateStage = 'interview' | 'review' | 'rejected' | 'offer' | 'hired';

export type Priority = 'high' | 'medium' | 'low';

// ===== Ability Dimensions =====
export interface AbilityDimensions {
  communication: number;   // 沟通表达
  technical: number;      // 技术基础
  projectDepth: number;   // 项目深度
  jobMatch: number;       // 岗位匹配
  growthPotential: number; // 成长潜力
}

export interface AbilityGap {
  dimension: keyof AbilityDimensions;
  score: number;
  description: string;
}

// ===== Emotion Analysis =====
export interface EmotionRisk {
  score: number;       // 0-100
  level: RiskLevel;
  warnings: string[];
  suggestions: string[];
}

// ===== Candidate =====
export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  position: string;         // 应聘岗位
  stage: CandidateStage;
  status: CandidateStatus;

  // Input Data
  interviewRecord: string;   // 面试记录
  hrEvaluation: {
    strengths: string;        // 优点
    weaknesses: string;      // 不足
    overall: string;         // 总体评价
  };

  // Analysis Output
  abilityProfile?: AbilityDimensions;
  emotionRisk?: EmotionRisk;
  strengths?: string[];      // 核心优势列表
  gaps?: AbilityGap[];       // 能力差距列表

  // Feedback
  feedbackStyle?: FeedbackStyle;
  generatedFeedback?: string;

  // Growth
  growthPath?: GrowthPath;

  // Talent Pool
  poolTags?: string[];
  matchScore?: number;
  recommendedPosition?: string;

  // Meta
  createdAt: Date;
  updatedAt: Date;
  avatar?: string;
}

// ===== Growth Path =====
export interface LearningResource {
  title: string;
  type: 'course' | 'book' | 'project' | 'article';
  url?: string;
  description: string;
}

export interface WeeklyPlan {
  week: number;
  theme: string;
  goals: string[];
  resources: LearningResource[];
}

export interface Recommendation {
  gap: string;
  priority: Priority;
  learningPaths: LearningResource[];
  suggestedProject: string;
}

export interface GrowthPath {
  candidateId: string;
  recommendations: Recommendation[];
  thirtyDayPlan: WeeklyPlan[];
  overallSummary: string;
}

// ===== Feedback Record =====
export interface FeedbackRecord {
  id: string;
  candidateId: string;
  candidateName: string;
  style: FeedbackStyle;
  content: string;
  createdAt: Date;
  status: 'draft' | 'sent';
}

// ===== Analytics =====
export interface AnalyticsMetric {
  label: string;
  value: number;
  change: number;       // 相比上期百分比
  trend: 'up' | 'down' | 'neutral';
  unit?: string;
}

export interface RejectionReason {
  reason: string;
  count: number;
  percentage: number;
}

export interface WeeklyTrend {
  week: string;
  processed: number;
  riskRate: number;
  coverage: number;
}

export interface AnalyticsData {
  metrics: AnalyticsMetric[];
  rejectionReasons: RejectionReason[];
  weeklyTrends: WeeklyTrend[];
  experienceScore: number;
  emotionalRiskRate: number;
  growthCoverage: number;
  avgProcessingTime: number;  // 分钟
}

// ===== HR Copilot =====
export interface CopilotSuggestion {
  type: 'warning' | 'improvement' | 'success';
  original: string;
  suggestion: string;
  reason: string;
  riskScore: number;
}

// ===== Job Description =====
export interface JobDescription {
  id: string;
  title: string;
  department: string;
  requirements: string[];
  responsibilities: string[];
  preferredSkills: string[];
}

// ===== Notification =====
export interface Notification {
  id: string;
  type: 'risk_alert' | 'reminder' | 'success' | 'info';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

// ===== Sidebar Nav Item =====
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
}

// ===== Analysis Pipeline =====
export interface AnalysisPipelineState {
  step: number;
  totalSteps: number;
  currentStepLabel: string;
  progress: number; // 0-100
}

export type AnalysisPipelineCallback = (state: AnalysisPipelineState) => void;

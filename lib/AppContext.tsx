'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  Candidate,
  Notification,
  FeedbackRecord,
  AnalyticsData,
  AnalysisPipelineState,
  FeedbackStyle,
  GrowthPath,
  AbilityDimensions,
  EmotionRisk,
  AbilityGap,
  CopilotSuggestion,
} from '@/lib/types';
import {
  demoCandidates,
  demoNotifications,
  demoAnalyticsData,
  demoFeedbackRecords,
} from '@/lib/mockData';
import {
  runFullAnalysisPipeline,
  generateFeedback,
  getCopilotSuggestion,
} from '@/lib/aiService';
import { generateId } from '@/lib/utils';

interface AppState {
  // Data
  candidates: Candidate[];
  notifications: Notification[];
  analytics: AnalyticsData;
  feedbackRecords: FeedbackRecord[];

  // UI State
  currentCandidateId: string | null;
  isAnalyzing: boolean;
  analysisProgress: AnalysisPipelineState | null;
  toasts: Toast[];

  // Actions
  addCandidate: (candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>) => Candidate;
  updateCandidate: (id: string, updates: Partial<Candidate>) => void;
  deleteCandidate: (id: string) => void;
  selectCandidate: (id: string | null) => void;

  // Analysis
  analyzeCandidate: (id: string) => Promise<void>;

  // Feedback
  generateCandidateFeedback: (candidateId: string, style: FeedbackStyle) => Promise<string>;

  // Copilot
  getCopilotSuggestions: (input: string) => Promise<CopilotSuggestion[]>;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;

  // Toasts
  showToast: (message: string, type: Toast['type']) => void;

  // Getters
  getCandidate: (id: string) => Candidate | undefined;
  getCandidateGrowthPath: (id: string) => GrowthPath | undefined;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [candidates, setCandidates] = useState<Candidate[]>(demoCandidates);
  const [notifications, setNotifications] = useState<Notification[]>(demoNotifications);
  const [analytics] = useState<AnalyticsData>(demoAnalyticsData);
  const [feedbackRecords, setFeedbackRecords] = useState<FeedbackRecord[]>(demoFeedbackRecords);
  const [currentCandidateId, setCurrentCandidateId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState<AnalysisPipelineState | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toast helper
  const showToast = useCallback((message: string, type: Toast['type']) => {
    const id = generateId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  // Candidate CRUD
  const addCandidate = useCallback((data: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>): Candidate => {
    const now = new Date();
    const newCandidate: Candidate = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setCandidates(prev => [newCandidate, ...prev]);
    showToast('候选人信息已录入', 'success');
    return newCandidate;
  }, [showToast]);

  const updateCandidate = useCallback((id: string, updates: Partial<Candidate>) => {
    setCandidates(prev => prev.map(c =>
      c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
    ));
  }, []);

  const deleteCandidate = useCallback((id: string) => {
    setCandidates(prev => prev.filter(c => c.id !== id));
    if (currentCandidateId === id) {
      setCurrentCandidateId(null);
    }
    showToast('候选人已删除', 'info');
  }, [currentCandidateId, showToast]);

  const selectCandidate = useCallback((id: string | null) => {
    setCurrentCandidateId(id);
  }, []);

  const getCandidate = useCallback((id: string) => {
    return candidates.find(c => c.id === id);
  }, [candidates]);

  const getCandidateGrowthPath = useCallback((id: string) => {
    const c = candidates.find(c => c.id === id);
    return c?.growthPath;
  }, [candidates]);

  // Analysis Pipeline
  const analyzeCandidate = useCallback(async (id: string) => {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    setIsAnalyzing(true);
    setCurrentCandidateId(id);

    try {
      const result = await runFullAnalysisPipeline(candidate, (progress) => {
        setAnalysisProgress(progress);
      });

      // Update candidate with analysis results
      updateCandidate(id, {
        status: 'analyzed',
        abilityProfile: result.abilityProfile,
        emotionRisk: result.emotionRisk,
        strengths: result.strengths,
        gaps: result.gaps,
        growthPath: result.growthPath,
      });

      // Add notification if risk is high
      if (result.emotionRisk.level === 'high' || result.emotionRisk.level === 'medium') {
        addNotification({
          type: 'risk_alert',
          title: '情绪风险提醒',
          message: `${candidate.name}的反馈存在${result.emotionRisk.level === 'high' ? '高' : '中'}风险措辞，建议查看后修改`,
        });
      }

      showToast('分析完成！已生成能力画像与成长路径', 'success');
    } catch (error) {
      showToast('分析失败，请重试', 'error');
    } finally {
      setIsAnalyzing(false);
      setAnalysisProgress(null);
    }
  }, [candidates, updateCandidate, showToast]);

  // Feedback Generation
  const generateCandidateFeedback = useCallback(async (candidateId: string, style: FeedbackStyle): Promise<string> => {
    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) throw new Error('Candidate not found');

    const feedbackContent = await generateFeedback(candidate, style);

    // Save feedback record
    const record: FeedbackRecord = {
      id: generateId(),
      candidateId,
      candidateName: candidate.name,
      style,
      content: feedbackContent,
      createdAt: new Date(),
      status: 'draft',
    };
    setFeedbackRecords(prev => [record, ...prev]);

    // Update candidate
    updateCandidate(candidateId, {
      status: 'feedback_sent',
      feedbackStyle: style,
      generatedFeedback: feedbackContent,
    });

    // Add success notification
    addNotification({
      type: 'success',
      title: '反馈已生成',
      message: `已为${candidate.name}生成${style === 'warm' ? '温暖型' : style === 'professional' ? '专业型' : '成长型'}反馈`,
    });

    showToast('反馈生成成功！', 'success');
    return feedbackContent;
  }, [candidates, updateCandidate, showToast]);

  // Copilot
  const getCopilotSuggestions = useCallback((input: string) => {
    return getCopilotSuggestion(input);
  }, []);

  // Notifications
  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const addNotification = useCallback((data: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const newNotification: Notification = {
      ...data,
      id: generateId(),
      read: false,
      createdAt: new Date(),
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const value: AppState = {
    candidates,
    notifications,
    analytics,
    feedbackRecords,
    currentCandidateId,
    isAnalyzing,
    analysisProgress,
    toasts,
    addCandidate,
    updateCandidate,
    deleteCandidate,
    selectCandidate,
    analyzeCandidate,
    generateCandidateFeedback,
    getCopilotSuggestions,
    markNotificationRead,
    markAllNotificationsRead,
    addNotification,
    showToast,
    getCandidate,
    getCandidateGrowthPath,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

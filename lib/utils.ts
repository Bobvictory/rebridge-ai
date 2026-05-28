import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatDateShort(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days < 7) return `${days} 天前`;
  return formatDateShort(date);
}

export function getRiskColor(level: 'low' | 'medium' | 'high'): string {
  const colors = {
    low: 'text-accent-success bg-accent-success/10',
    medium: 'text-accent-warning bg-accent-warning/10',
    high: 'text-accent-danger bg-accent-danger/10',
  };
  return colors[level];
}

export function getRiskBgColor(level: 'low' | 'medium' | 'high'): string {
  const colors = {
    low: 'from-accent-success/20 to-accent-success/5',
    medium: 'from-accent-warning/20 to-accent-warning/5',
    high: 'from-accent-danger/20 to-accent-danger/5',
  };
  return colors[level];
}

export function getScoreColor(score: number): string {
  if (score >= 8) return 'text-accent-success';
  if (score >= 6) return 'text-accent-warning';
  return 'text-accent-danger';
}

export function getScoreBgColor(score: number): string {
  if (score >= 8) return 'bg-accent-success/10 border-accent-success/30';
  if (score >= 6) return 'bg-accent-warning/10 border-accent-warning/30';
  return 'bg-accent-danger/10 border-accent-danger/30';
}

export function getProgressColor(percentage: number): string {
  if (percentage >= 80) return '#10B981';
  if (percentage >= 60) return '#F59E0B';
  return '#EF4444';
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const dimensionLabels: Record<string, string> = {
  communication: '沟通表达',
  technical: '技术基础',
  projectDepth: '项目深度',
  jobMatch: '岗位匹配',
  growthPotential: '成长潜力',
};

export const dimensionColors: Record<string, string> = {
  communication: '#3B82F6',
  technical: '#6366F1',
  projectDepth: '#8B5CF6',
  jobMatch: '#A78BFA',
  growthPotential: '#14B8A6',
};

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getAvatarColor(name: string): string {
  const colors = [
    '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B',
    '#10B981', '#3B82F6', '#EF4444', '#14B8A6',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

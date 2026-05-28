'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Brain,
  MessageSquare,
  Compass,
  Database,
  BarChart3,
  Bot,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { id: 'dashboard', label: '数据总览', icon: LayoutDashboard, href: '/' },
  { id: 'review', label: '候选人录入', icon: Users, href: '/review' },
  { id: 'analysis', label: '智能解析', icon: Brain, href: '/analysis' },
  { id: 'feedback', label: '反馈生成', icon: MessageSquare, href: '/feedback' },
  { id: 'growth', label: '成长路径', icon: Compass, href: '/growth' },
  { id: 'pool', label: '人才池', icon: Database, href: '/pool' },
  { id: 'analytics', label: '数据洞察', icon: BarChart3, href: '/analytics' },
  { id: 'copilot', label: 'HR Copilot', icon: Bot, href: '/copilot' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-surface-secondary border-r border-border z-40',
        'flex flex-col transition-all duration-300',
        collapsed ? 'w-[72px]' : 'w-[240px]'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-primary to-accent-purple flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-bold text-text-primary whitespace-nowrap">
                ReBridge AI
              </span>
              <span className="text-[10px] text-text-muted whitespace-nowrap">
                Rejected ≠ End
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-btn transition-all duration-150',
                'group relative',
                isActive
                  ? 'bg-brand-primary/15 text-brand-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-tertiary'
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-brand-primary rounded-full" />
              )}
              <item.icon className={cn(
                'w-5 h-5 flex-shrink-0 transition-transform duration-150',
                !isActive && 'group-hover:scale-110'
              )} />
              {!collapsed && (
                <span className="text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Button */}
      <div className="p-3 border-t border-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'w-full flex items-center justify-center gap-2 px-3 py-2 rounded-btn',
            'text-text-muted hover:text-text-primary hover:bg-surface-tertiary',
            'transition-all duration-150'
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-xs">收起</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

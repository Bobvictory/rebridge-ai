'use client';

import { useState } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  Check,
  AlertTriangle,
  Info,
  CheckCircle,
  X,
} from 'lucide-react';
import { cn, formatRelativeTime } from '@/lib/utils';
import { useApp } from '@/lib/AppContext';
import { Notification } from '@/lib/types';

export function TopBar() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'risk_alert':
        return <AlertTriangle className="w-4 h-4 text-accent-warning" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-accent-success" />;
      case 'info':
        return <Info className="w-4 h-4 text-accent-info" />;
      case 'reminder':
        return <Bell className="w-4 h-4 text-accent-purple" />;
    }
  };

  return (
    <header className="h-16 bg-surface-secondary/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Search */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="搜索候选人、岗位..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-surface-tertiary border border-border rounded-btn
            text-sm text-text-primary placeholder:text-text-muted
            focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/30
            transition-all duration-150"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={cn(
              'relative p-2 rounded-btn transition-all duration-150',
              'hover:bg-surface-tertiary',
              showNotifications && 'bg-surface-tertiary'
            )}
          >
            <Bell className="w-5 h-5 text-text-secondary" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent-danger rounded-full
                flex items-center justify-center text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-96 bg-surface-secondary border border-border
                rounded-card shadow-lg z-50 overflow-hidden animate-slide-up">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold text-sm">通知中心</h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-brand-primary hover:text-brand-hover"
                    >
                      全部已读
                    </button>
                  )}
                </div>
                <div className="max-h-[360px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-text-muted text-sm">
                      暂无通知
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={cn(
                          'px-4 py-3 border-b border-border/50 cursor-pointer',
                          'hover:bg-surface-tertiary transition-colors',
                          !notif.read && 'bg-brand-primary/5'
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">{getNotificationIcon(notif.type)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{notif.title}</span>
                              {!notif.read && (
                                <span className="w-2 h-2 bg-brand-primary rounded-full" />
                              )}
                            </div>
                            <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">
                              {notif.message}
                            </p>
                            <span className="text-[10px] text-text-muted mt-1 block">
                              {formatRelativeTime(notif.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <div className="text-sm font-medium">HR 管理员</div>
            <div className="text-xs text-text-muted">招聘运营部</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-primary to-accent-purple
            flex items-center justify-center text-white font-semibold text-sm">
            H
          </div>
        </div>
      </div>
    </header>
  );
}

// Toast Component
export function ToastContainer() {
  const { toasts } = useApp();

  const getToastStyles = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-accent-success/30 bg-accent-success/10';
      case 'error':
        return 'border-accent-danger/30 bg-accent-danger/10';
      case 'warning':
        return 'border-accent-warning/30 bg-accent-warning/10';
      default:
        return 'border-accent-info/30 bg-accent-info/10';
    }
  };

  const getToastIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-accent-success" />;
      case 'error':
        return <X className="w-5 h-5 text-accent-danger" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-accent-warning" />;
      default:
        return <Info className="w-5 h-5 text-accent-info" />;
    }
  };

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'flex items-center gap-3 px-4 py-3 rounded-card border shadow-lg',
            'animate-slide-up backdrop-blur-sm',
            getToastStyles(toast.type)
          )}
        >
          {getToastIcon(toast.type)}
          <span className="text-sm font-medium text-text-primary">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}

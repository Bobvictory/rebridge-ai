'use client';

import { Sidebar } from './Sidebar';
import { TopBar, ToastContainer } from './TopBar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-primary grid-pattern">
      <Sidebar />
      <div className="ml-[240px] transition-all duration-300">
        <TopBar />
        <main className="p-6 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/lib/AppContext';
import { AppLayout } from '@/components/layout';

export const metadata: Metadata = {
  title: 'ReBridge AI - 候选人体验智能平台',
  description: 'AI Candidate Experience Copilot - 帮 HR 在规模化招聘中，为未录取候选人提供可解释、有成长路径、可持续连接的面试体验。',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🤝</text></svg>',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <AppProvider>
          <AppLayout>
            {children}
          </AppLayout>
        </AppProvider>
      </body>
    </html>
  );
}

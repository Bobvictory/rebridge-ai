import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#6366F1',
          hover: '#818CF8',
          muted: '#3730A3',
        },
        surface: {
          primary: '#0F1117',
          secondary: '#161B27',
          tertiary: '#1E2536',
          elevated: '#232B3E',
        },
        border: {
          DEFAULT: '#2A3347',
          light: '#3A4559',
        },
        text: {
          primary: '#F0F2F7',
          secondary: '#8B95A8',
          muted: '#5C6578',
        },
        accent: {
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          info: '#3B82F6',
          purple: '#A78BFA',
          teal: '#14B8A6',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
        'glow-primary': '0 0 20px rgba(99,102,241,0.2)',
        'glow-success': '0 0 20px rgba(16,185,129,0.15)',
        'glow-warning': '0 0 20px rgba(245,158,11,0.15)',
        'glow-danger': '0 0 20px rgba(239,68,68,0.15)',
      },
    },
  },
  plugins: [],
}
export default config

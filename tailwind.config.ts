import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#090d16',
        foreground: '#f8fafc',
        glass: {
          light: 'rgba(255, 255, 255, 0.05)',
          medium: 'rgba(255, 255, 255, 0.08)',
          border: 'rgba(255, 255, 255, 0.12)',
          'border-highlight': 'rgba(6, 182, 212, 0.5)',
        },
        brand: {
          cyan: '#06b6d4',
          teal: '#14b8a6',
          purple: '#a855f7',
          indigo: '#6366f1',
          pink: '#ec4899',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient':
          'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
        'glow-cyan':
          'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.25), transparent 70%)',
        'glow-purple':
          'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2), transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'soundwave-1': 'soundwave 1.2s ease-in-out infinite alternate',
        'soundwave-2': 'soundwave 0.8s ease-in-out 0.2s infinite alternate',
        'soundwave-3': 'soundwave 1.4s ease-in-out 0.4s infinite alternate',
        'soundwave-4': 'soundwave 0.9s ease-in-out 0.1s infinite alternate',
        'soundwave-5': 'soundwave 1.1s ease-in-out 0.3s infinite alternate',
        'soundwave-6': 'soundwave 0.7s ease-in-out 0.5s infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        soundwave: {
          '0%': { height: '4px' },
          '100%': { height: '24px' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-hover': '0 12px 40px 0 rgba(6, 182, 212, 0.2)',
        'glow-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.5)',
        'glow-purple': '0 0 25px -5px rgba(168, 85, 247, 0.5)',
      },
    },
  },
  plugins: [],
};

export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14213D',
          dark: '#0A1120',
          light: '#1E2D4F',
          muted: '#475569',
          border: 'rgba(20, 33, 61, 0.12)',
        },
        paper: {
          DEFAULT: '#FBF8F2',
          warm: '#F7F3EB',
          card: '#FFFFFF',
          dark: '#EDE7DC',
          border: '#E5DED2',
          hover: '#F3EDE1',
        },
        marigold: {
          DEFAULT: '#F2A93B',
          hover: '#E09626',
          light: '#FEF6E9',
          dark: '#C47F15',
          border: '#F8CCA4',
        },
        growth: {
          DEFAULT: '#2F7D5C',
          hover: '#25654A',
          light: '#EDF7F2',
          dark: '#1C4B37',
          border: '#B6DFC9',
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'paper-sm': '0 1px 3px rgba(20, 33, 61, 0.05), 0 1px 2px rgba(20, 33, 61, 0.03)',
        'paper': '0 4px 16px -2px rgba(20, 33, 61, 0.06), 0 2px 6px -1px rgba(20, 33, 61, 0.03)',
        'paper-lg': '0 12px 32px -4px rgba(20, 33, 61, 0.08), 0 4px 12px -2px rgba(20, 33, 61, 0.04)',
        'marigold-glow': '0 4px 20px -2px rgba(242, 169, 59, 0.35)',
        'growth-glow': '0 4px 20px -2px rgba(47, 125, 92, 0.35)',
      },
    },
  },
  plugins: [],
}

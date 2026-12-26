/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#14B8A6',
          hover: '#0D9488',
          subtle: '#CCFBF1',
          muted: '#0F766E',
          strong: '#115E59',
        },
        ink: {
          50: '#F4F7FA',
          100: '#DCE3EC',
          400: '#7C8BA1',
          600: '#475569',
          950: '#0B1120',
        },
        success: { DEFAULT: '#10B981', bg: '#DCFCE7' },
        warning: { DEFAULT: '#F59E0B', bg: '#FEF3C7' },
        danger:  { DEFAULT: '#EF4444', bg: '#FEE2E2' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '8px',
        card: '10px',
        lg: '14px',
      },
      boxShadow: {
        focus: '0 0 0 3px rgba(20,184,166,.22)',
      },
    },
  },
  plugins: [],
};

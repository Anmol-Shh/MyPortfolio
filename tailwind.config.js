/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    screens: {
      'xs': '320px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1440px',
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#FAFAF8',
          subtle: '#F3F2EE',
        },
        charcoal: {
          DEFAULT: '#0C0C0B',
          elevated: '#141413',
          subtle: '#1B1B19',
        },
        ink: {
          DEFAULT: '#111110',
          secondary: '#575651',
          muted: '#87857E',
        },
        accent: {
          DEFAULT: '#1D4ED8',
          dark: '#60A5FA',
        },
      },
      fontSize: {
        'fluid-base': ['clamp(0.9375rem, 1.1vw, 1.0625rem)', { lineHeight: '1.7' }],
      },
      minHeight: {
        screen: '100dvh',
      },
    },
  },
  plugins: [],
}

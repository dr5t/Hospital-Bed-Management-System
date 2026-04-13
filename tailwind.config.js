/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Clinical Horizon Core Palette
        primary: {
          DEFAULT: '#004983',
          container: '#d9e2ff',
        },
        'on-primary': '#ffffff',
        secondary: {
          DEFAULT: '#51606f',
          container: '#d4e4f6',
        },
        'on-secondary': '#ffffff',
        tertiary: {
          DEFAULT: '#006874',
          container: '#97f0ff',
          fixed: '#97f0ff',
        },
        'on-tertiary': '#ffffff',
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        'on-error': '#ffffff',
        background: '#f8f9fa',
        'on-background': '#191c1e',
        surface: {
          DEFAULT: '#f8f9fa',
          variant: '#e1e2ec',
          container: {
            lowest: '#ffffff',
            low: '#f3f4f5',
            DEFAULT: '#edeeef',
            high: '#e7e8e9',
            highest: '#e1e3e4',
          }
        },
        'on-surface': '#191c1e',
        'on-surface-variant': '#44474f',
        outline: {
          DEFAULT: '#74777f',
          variant: '#c4c6d0',
        }
      },
      fontFamily: {
        headline: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'horizon': '0 8px 32px rgba(0, 73, 131, 0.08)',
        'horizon-lg': '0 16px 48px rgba(0, 73, 131, 0.12)',
        'horizon-error': '0 8px 24px rgba(186, 26, 26, 0.15)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      animation: {
        'pop-in': 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        popIn: {
          'from': { opacity: '0', transform: 'scale(0.95) translateY(10px)' },
          'to': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        }
      }
    },
  },
  plugins: [],
}

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#004983',
          container: '#d9e2ff',
          'fixed': '#d3e4ff',
          'fixed-dim': '#a3c9ff',
        },
        'on-primary': '#ffffff',
        'on-primary-container': '#001945',
        'on-primary-fixed': '#001c38',
        'on-primary-fixed-variant': '#004882',
        
        secondary: {
          DEFAULT: '#51606f',
          container: '#d4e4f6',
          'fixed': '#d4e4f6',
          'fixed-dim': '#b9c8da',
        },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#0e1c2a',
        'on-secondary-fixed': '#0d1d2a',
        'on-secondary-fixed-variant': '#394857',
        
        tertiary: {
          DEFAULT: '#006874',
          container: '#97f0ff',
          'fixed': '#97f0ff',
          'fixed-dim': '#57d5fc',
        },
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#001f26',
        'on-tertiary-fixed': '#001f28',
        'on-tertiary-fixed-variant': '#004e59',
        
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        'on-error': '#ffffff',
        'on-error-container': '#410002',
        
        background: '#f8f9fa',
        'on-background': '#191c1e',
        surface: {
          DEFAULT: '#f8f9fa',
          bright: '#f8f9fa',
          dim: '#d9dadb',
          variant: '#e1e2ec',
          tint: '#27609d',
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
        },
        'inverse-surface': '#2e3132',
        'inverse-on-surface': '#f0f1f2',
        'inverse-primary': '#a3c9ff',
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

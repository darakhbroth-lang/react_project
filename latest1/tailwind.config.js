/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1B2B22',
          50: '#EEF1EE',
          100: '#D6DED6',
          400: '#4C6153',
          700: '#233327',
          900: '#141F19',
        },
        parchment: {
          DEFAULT: '#F1EDE4',
          50: '#FBFAF7',
          100: '#F1EDE4',
          200: '#E7DFD0',
        },
        sage: {
          DEFAULT: '#8DA290',
          400: '#8DA290',
          600: '#6B8370',
        },
        clay: {
          DEFAULT: '#C98B7A',
          600: '#B5745F',
        },
        gold: {
          DEFAULT: '#B99A5B',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Work Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '2px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(27,43,34,0.06), 0 8px 24px rgba(27,43,34,0.06)',
      },
    },
  },
  plugins: [],
}

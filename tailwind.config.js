/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          50: '#eef5f1',
          100: '#d7e8de',
          200: '#b1d1bf',
          500: '#276a4f',
          600: '#1f543e',
          700: '#194533',
          800: '#143628',
          900: '#0e261c',
        },
        harvest: {
          50: '#fbf6ec',
          100: '#f5e8cc',
          300: '#e4be73',
          400: '#d8a64d',
          500: '#c9933b',
          600: '#ad7a29',
        },
        stonebg: '#F6F4EE',
        linen: '#FBFAF6',
        ink: '#171E1B',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

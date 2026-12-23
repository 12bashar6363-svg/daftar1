/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#eef3fa',
          100: '#d6e2f2',
          200: '#adc4e4',
          300: '#7e9ed0',
          400: '#4f74ac',
          500: '#2f548a',
          600: '#1d3f6d',
          700: '#142e52',
          800: '#0B1F3A',
          900: '#071426',
          950: '#040c18',
        },
        gold: {
          50: '#fdf9ec',
          100: '#f9efd0',
          200: '#f2dd9e',
          300: '#e9c666',
          400: '#e0b23e',
          500: '#d4a017',
          600: '#b8860b',
          700: '#96690c',
          800: '#7a520f',
          900: '#614310',
        },
      },
    },
  },
  plugins: [],
};

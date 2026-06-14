/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#EEF2FF',
          100: '#D1D9F0',
          200: '#A3B3E0',
          600: '#2D4A8A',
          700: '#1E3570',
          800: '#132460',
          900: '#0A1840',
        },
        gold: {
          300: '#F5D98A',
          400: '#E8C046',
          500: '#D4A017',
          600: '#B8860B',
        },
        cream: '#FDF8EE',
        herb:  '#2D6A4F',
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
    },
  },
  plugins: [],
}

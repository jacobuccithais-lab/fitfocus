/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f6f2ff',
          100: '#ebe2ff',
          200: '#d8c2ff',
          300: '#bf97ff',
          400: '#a266ff',
          500: '#8738ff',
          600: '#7424f2',
          700: '#5f1ed1',
          800: '#4d1aa8',
          900: '#3f1787'
        }
      },
      boxShadow: {
        soft: '0 12px 30px rgba(0,0,0,.12)'
      }
    },
  },
  plugins: [],
};

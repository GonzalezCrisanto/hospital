/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9eeff',
          200: '#bce0ff',
          300: '#8ac8ff',
          400: '#52a9ff',
          500: '#2288f6',
          600: '#136bd5',
          700: '#1255ac',
          800: '#14498e',
          900: '#173f76',
        },
      },
      boxShadow: {
        panel: '0 12px 30px -18px rgba(15, 38, 81, 0.35)',
      },
    },
  },
  plugins: [],
}


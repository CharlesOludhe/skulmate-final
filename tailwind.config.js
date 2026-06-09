/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 42px rgba(37, 99, 235, 0.28)',
        soft: '0 18px 70px rgba(2, 6, 23, 0.18)',
      },
      colors: {
        ink: {
          950: '#04070d',
          900: '#07101a',
          850: '#0a1420',
          800: '#0e1a28',
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0D',
        gold: {
          300: '#F7DF9C',
          400: '#E8C166',
          500: '#D4A43C',
          600: '#B08222',
        },
      },
    },
  },
  plugins: [],
};

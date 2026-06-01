/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#e8f0fe',
          100: '#dce8ff',
          500: '#3f72af',
          600: '#2d6a9f',
          700: '#1a4a7a',
        },
        accent: {
          500: '#e07b39',
          600: '#c9621e',
        },
        error: {
          500: '#c62828',
          100: '#ffebee',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

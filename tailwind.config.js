/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          600: '#0056D2',
          700: '#0049B5',
        },
        orange: {
          600: '#FF6B00',
          700: '#E65F00',
        },
        gray: {
          100: '#F4F7FA',
        },
        primary: '#0056D2',
        accent: '#FF6B00',
        secondary: '#F4F7FA',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0056D2',
        accent: '#FF6B00',
        secondary: '#F4F7FA',
      },
    },
  },
  plugins: [],
}

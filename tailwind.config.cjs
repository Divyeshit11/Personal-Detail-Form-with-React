/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0b72ff',
          light: '#66a3ff',
          dark: '#084fc4',
        },
      },
    },
  },
  plugins: [],
}

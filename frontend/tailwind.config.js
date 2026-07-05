/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0f1115',
        surfaceLight: '#171a21',
        accent: '#6366f1'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}

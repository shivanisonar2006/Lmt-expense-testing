/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables toggleable dark mode
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#090a0f',
          card: 'rgba(17, 20, 32, 0.6)',
          border: 'rgba(255, 255, 255, 0.06)'
        },
        light: {
          bg: '#f8fafc',
          card: 'rgba(255, 255, 255, 0.7)',
          border: 'rgba(0, 0, 0, 0.05)'
        },
        violet: {
          primary: '#8b5cf6',
          glow: 'rgba(139, 92, 246, 0.3)'
        },
        cyan: {
          primary: '#06b6d4',
          glow: 'rgba(6, 182, 212, 0.3)'
        },
        rose: {
          primary: '#f43f5e',
          glow: 'rgba(244, 63, 94, 0.3)'
        }
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      backdropBlur: {
        xs: '2px'
      }
    },
  },
  plugins: [],
}

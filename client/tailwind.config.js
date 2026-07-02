/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#070A12',
        panel: '#101522',
        mist: '#B7C4D6',
        wave: '#24D6A6',
        coral: '#FF6B6B',
        sun: '#FFD166'
      },
      boxShadow: {
        glow: '0 0 28px rgba(36, 214, 166, 0.24)'
      },
      keyframes: {
        equalize: {
          '0%, 100%': { transform: 'scaleY(.35)' },
          '50%': { transform: 'scaleY(1)' }
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' }
        }
      },
      animation: {
        equalize: 'equalize .9s ease-in-out infinite',
        spinSlow: 'spinSlow 12s linear infinite'
      }
    }
  },
  plugins: []
};

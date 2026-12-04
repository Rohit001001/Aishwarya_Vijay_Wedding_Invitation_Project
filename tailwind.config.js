/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF2F4',
          100: '#FBE4E7',
          200: '#F7CBD2',
          300: '#EFA4B0',
          400: '#DC6C82',
          500: '#B8324D',
          600: '#8B1E2D',
          700: '#6E1F2E',
          800: '#521723',
          900: '#42131E',
          950: '#26090F',
        },
        gold: {
          50: '#FDFBF2',
          100: '#FAF5DC',
          200: '#F4E9BA',
          300: '#EBD890',
          400: '#E1C461',
          500: '#D4AF37',
          600: '#B5965A',
          700: '#947525',
          800: '#7A5E23',
          900: '#654C21',
          950: '#3C2B0E',
        },
        sandalwood: {
          50: '#FDFBF7',
          100: '#FBF8F1',
          200: '#F6EFE0',
          300: '#EDE0C5',
          400: '#DECBA3',
          500: '#CAB180',
          600: '#B59765',
        },
        haldi: {
          50: '#FEF9E7',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'royal': '0 10px 30px -5px rgba(110, 31, 46, 0.3)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.45)',
        'gold-glow-lg': '0 0 50px rgba(212, 175, 55, 0.6)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}

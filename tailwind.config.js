/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#6D1F3A',
          50: '#FBF2F5',
          100: '#F6E4EB',
          200: '#ECC9D7',
          300: '#DDA2BC',
          400: '#C7749B',
          500: '#B04B7B',
          600: '#8E2850',
          700: '#6D1F3A', // Primary Brand
          800: '#54172C',
          900: '#3D1020',
          950: '#260813',
        },
        rose: {
          soft: '#D9A0AE',
          light: '#F8EEF1',
          blush: '#EFCFD7',
          deep: '#B87284',
        },
        gold: {
          light: '#DFBF8E',
          DEFAULT: '#C9A46C', // Champagne Gold
          dark: '#A68249',
          pale: '#F4ECE1',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          light: '#FFFDFB',
          warm: '#F4EFEA',
          muted: '#EAE3DA',
        },
        charcoal: {
          DEFAULT: '#252126',
          light: '#3D3840',
          dark: '#181519',
          muted: '#5A545E',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(109, 31, 58, 0.08), 0 0 1px 1px rgba(109, 31, 58, 0.05)',
        'luxury-hover': '0 30px 60px -15px rgba(109, 31, 58, 0.16), 0 0 1px 1px rgba(201, 164, 108, 0.2)',
        'gold-glow': '0 0 25px rgba(201, 164, 108, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      }
    },
  },
  plugins: [],
}

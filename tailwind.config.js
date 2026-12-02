/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ==========================================
        // BRAND PRIMARY PALETTE (Official Guidelines)
        // ==========================================
        obsidian: {
          DEFAULT: '#0D0D0D', // "A rich, almost-black tone that brings depth, sophistication and a strong contemporary presence."
          rich: '#0D0D0D',
          light: '#1A1A1A',
        },
        charcoal: {
          DEFAULT: '#343333', // "A refined dark neutral that feels softer than black while maintaining a sophisticated, understated character."
          refined: '#343333',
          light: '#4A4848',
          dark: '#1F1E1E',
          muted: '#5C5A5A',
        },
        stone: {
          DEFAULT: '#CBC7B6', // "A soft, muted beige with warm undertones that adds warmth, elegance and a sense of understated luxury."
          warm: '#CBC7B6',
          canvas: '#E7E2D5',
          light: '#F0ECE1',
          dark: '#ABA696',
        },
        white: '#FFFFFF', // "A clean, timeless neutral that creates clarity, openness and balance within the identity."

        // ==========================================
        // BRAND SECONDARY PALETTE (Official Guidelines)
        // ==========================================
        burgundy: {
          DEFAULT: '#4A0404', // Requested button & brand primary accent
          heritage: '#4A0404',
          50: '#FDF2F2',
          100: '#FDE8E8',
          200: '#FBD5D5',
          300: '#F8B4B4',
          400: '#7E0A0A',
          500: '#610606',
          600: '#4A0404', // #4A0404 exact
          700: '#3D0303',
          800: '#300202', // Hover state
          900: '#200101',
          950: '#150101',
        },
        brandBtn: {
          DEFAULT: '#4A0404',
          hover: '#300202',
          active: '#240101',
        },
        ivory: {
          DEFAULT: '#FFFFFF', // Modern black and white theme
          warm: '#FAFAFA',
          light: '#FFFFFF',
          muted: '#F5F5F5',
        },
        rose: {
          DEFAULT: '#C7A8A2', // "A muted, sophisticated rose with warm neutral undertones, adding softness, femininity and a contemporary sense of refinement."
          dusty: '#C7A8A2',
          light: '#F6EFEE',
          soft: '#D9C1BC',
          deep: '#A37E77',
        },
        sage: {
          DEFAULT: '#A6A275', // "A soft, earthy green with warm olive undertones that brings a natural, sophisticated and quietly elegant quality."
          muted: '#A6A275',
          light: '#ECEAE0',
          soft: '#BEBB96',
          dark: '#7A764F',
        },
        bluegrey: {
          DEFAULT: '#ACB5BD', // "A cool, muted neutral that introduces softness and balance while giving the identity a fresh, contemporary feel."
          soft: '#ACB5BD',
          light: '#EEF1F4',
          muted: '#8C97A1',
          dark: '#68737D',
        },

        // Complementary Accent Aliases
        gold: {
          light: '#E7E2D5',
          DEFAULT: '#CBC7B6', // Warm Stone
          dark: '#A6A275',    // Muted Sage
          pale: '#F5EFE3',    // Warm Ivory
        },
        ecru: {
          DEFAULT: '#E7E2D5',
          light: '#F5EFE3',
          dark: '#CBC7B6',
          border: '#CBC7B6',
        },
        guideline: {
          slate: '#ACB5BD',
          slateDark: '#343333',
          olive: '#A6A275',
          oliveDark: '#58171F',
          red: '#58171F',
          ecru: '#E7E2D5',
        }
      },
      // 2026 brand typography system.
      //   heading   → Gotham (bold/regular)
      //   sans/body → Work Sans
      //   editorial → Playfair Display (accents only)
      //   script    → Alex Brush (signature only)
      // Legacy alias keys are kept so old markup keeps resolving to the
      // correct brand family instead of introducing another font.
      fontFamily: {
        heading: ['"Gotham"', '"Jost"', '"Futura"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        serif: ['"Gotham"', '"Jost"', '"Futura"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        gotham: ['"Gotham"', '"Jost"', '"Futura"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        futura: ['"Gotham"', '"Jost"', 'sans-serif'],
        sans: ['"Work Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        work: ['"Work Sans"', 'sans-serif'],
        mono: ['"Work Sans"', 'sans-serif'],
        proxima: ['"Work Sans"', 'sans-serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'Times New Roman', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'Times New Roman', 'serif'],
        playfair: ['"Playfair Display"', 'Georgia', 'Times New Roman', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        alex: ['"Alex Brush"', 'cursive'],
        signature: ['"Alex Brush"', 'cursive'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(88, 23, 31, 0.1), 0 0 1px 1px rgba(88, 23, 31, 0.05)',
        'luxury-hover': '0 30px 60px -15px rgba(88, 23, 31, 0.2), 0 0 1px 1px rgba(203, 199, 182, 0.4)',
        'burgundy-glow': '0 0 25px rgba(88, 23, 31, 0.35)',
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

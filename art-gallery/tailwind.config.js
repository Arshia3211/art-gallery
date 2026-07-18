/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#050505',
          900: '#0B0B0B',
          800: '#111111',
          700: '#181818',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F1D97A',
          dim: '#8A722A',
        },
        violet: '#A855F7',
        azure: '#3B82F6',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      backgroundImage: {
        'gold-glow': 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.15), transparent 70%)',
        'violet-glow': 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.15), transparent 70%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
      },
    },
  },
  plugins: [],
}

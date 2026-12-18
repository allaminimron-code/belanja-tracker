/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Nuansa kayu coklat
        wood: {
          50: '#FBF7F2',
          100: '#F5EDE2',
          200: '#E9D9C3',
          300: '#D9BE9C',
          400: '#C69E72',
          500: '#B07F4A',
          600: '#96663A',
          700: '#7A5230',
          800: '#5F4026',
          900: '#4A3220',
        },
        // Nuansa krem
        cream: {
          50: '#FFFDF9',
          100: '#FDF8F1',
          200: '#F8EFE1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s ease-out',
      },
    },
  },
  plugins: [],
};

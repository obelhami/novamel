/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
        arabic: ['"Scheherazade New"', 'serif'],
      },
      colors: {
        novamel: {
          cream: '#F5EDD6',
          forest: '#1A3D1F',
          gold: '#C8860A',
          ivory: '#FFFDF5',
        }
      }
    },
  },
  plugins: [],
}
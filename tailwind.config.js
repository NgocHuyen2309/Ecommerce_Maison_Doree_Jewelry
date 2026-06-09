/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFFBF5',
        ivory: '#F7F3ED',
        'warm-white': '#FEFCF9',
        gold: '#B8860B',
        'gold-light': '#D4A853',
        'gold-dark': '#8B6914',
        charcoal: '#1C1C1C',
        'charcoal-soft': '#3A3A3A',
        taupe: '#A69080',
        'taupe-light': '#C4B5A5',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

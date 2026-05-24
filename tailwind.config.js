/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'scoop-dark': '#1a1a1a',
        'scoop-gray': '#2d2d2d',
        'scoop-red': '#c0392b',
        'scoop-light': '#f5f5f0',
        'scoop-cream': '#f0ede8',
      },
      fontFamily: {
        'script': ['Playfair Display', 'serif'],
        'sans': ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

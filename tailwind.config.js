/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Syne', 'sans-serif'],
        'mono': ['DM Mono', 'Fira Code', 'monospace'],
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        'bg-primary': '#080808',
        'bg-secondary': '#0d0d0d',
        'bg-card': '#111111',
        'accent-gold': '#E8C97A',
        'accent-warm': '#d4845a',
        'text-primary': '#f0ede8',
        'text-secondary': '#9a9690',
        'text-muted': '#5a5652',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-green': 'pulse-green 2s ease infinite',
      },
    },
  },
  plugins: [],
}

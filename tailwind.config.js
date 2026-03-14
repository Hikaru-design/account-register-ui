/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './register.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'bg-primary': '#0f1419',
        'bg-card': '#1a2332',
        'bg-input': '#252f3f',
        'border': '#2d3a4d',
        'text-primary': '#e8edf4',
        'text-secondary': '#8b9cb3',
      },
    },
  },
  plugins: [],
}

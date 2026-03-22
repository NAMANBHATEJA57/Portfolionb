/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#faf7f2',
          'tint-1': '#fdfbf8',
        },
        blue: {
          '200-verylight': '#dfe7ff',
          '500-base': '#2f5bff',
          '600-shade': '#2449cc',
          'opacity-10': 'rgba(47,91,255,0.1)',
          'opacity-20': 'rgba(47,91,255,0.2)'
        },
        neutral: {
          'opacity-4': 'rgba(0,0,0,0.04)',
          'opacity-6': 'rgba(0,0,0,0.06)',
          500: '#8c8c8c',
          700: '#5e5e5e',
          900: '#1f1f1f'
        }
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        instrument: ['Instrument Serif', 'serif'],
        square: ['Square Peg', 'cursive'],
      }
    },
  },
  plugins: [],
}

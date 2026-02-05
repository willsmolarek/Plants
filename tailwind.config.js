/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        // Nature Palette - Earthier, richer greens
        nature: {
          50: '#f7f9f5',  // Off-white paper like
          100: '#e8f0e5',
          200: '#d1e3cd',
          300: '#aecaca', // Sage
          400: '#7fa685',
          500: '#588b61', // Main Green
          600: '#436e4d',
          700: '#36583e',
          800: '#2c4633',
          900: '#263a2c',
          950: '#131f17',
        },
        earth: {
          100: '#fdf6f0',
          200: '#FAEBD7', // Antique White
          500: '#e07a5f', // Terracotta
          600: '#d16d54',
          800: '#9c523f',
        }
      },
      backgroundImage: {
        'paper-texture': "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
      },
      borderRadius: {
        'organic': '2rem 1.5rem 2rem 1.5rem', // Asymmetric corners
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        // Azul de la marca @olme (#4B6587) y su escala
        brand: {
          50: '#F2F5F9', 100: '#E1E8F1', 200: '#C3D1E3', 300: '#9DB4D3', 400: '#7C9CC4',
          500: '#5D7FA8', 600: '#4B6587', 700: '#3D526E', 800: '#2E3E54', 900: '#1F2A3A'
        },
        ink: { 950: '#0A0F1A', 900: '#0F1626', 800: '#162033' },
        paper: '#F7F6F2'
      },
      backgroundColor: theme => ({ ...theme('colors'), primary: '#4B6587', customwhite: '#F7F6F2' }),
      keyframes: {
        aparecer: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'none' } },
        parpadeo: { '0%, 100%': { opacity: 0.2 }, '50%': { opacity: 1 } }
      },
      animation: {
        aparecer: 'aparecer .5s ease-out both',
        parpadeo: 'parpadeo 1.2s ease-in-out infinite'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
}

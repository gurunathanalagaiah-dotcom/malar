/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#CC2200',
        secondary: '#FF6600',
        accent: '#FFD700',
        'premium-red': '#B71C1C',
        'premium-orange': '#FF6F00',
        background: '#FFF8F0',
        'alt-section': '#FFF3E8',
        'card-bg': '#FFFFFF',
        'text-primary': '#1A1A1A',
        'text-secondary': '#666666',
        border: 'rgba(0,0,0,0.08)',
      },
      fontFamily: {
        tamil: ['Noto Sans Tamil', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 20px 60px rgba(0,0,0,0.08)',
        'hover': '0 30px 80px rgba(0,0,0,0.12)',
        'glow': '0 0 30px rgba(255,102,0,0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,102,0,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255,102,0,0.6)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

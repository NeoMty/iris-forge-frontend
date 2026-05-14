import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds - Ishtar-inspired clean archive
        'archive-black': '#151515',
        'archive-charcoal': '#1B1B1B',
        'archive-panel': '#202124',
        'archive-elevated': '#25272B',
        'archive-divider': '#3A3A3A',
        
        // Text - Off-white and gray (NOT yellow/orange)
        'text-primary': '#E2E2E2',
        'text-body': '#D8D8D8',
        'text-secondary': '#B8B8B8',
        'text-muted': '#8F9297',
        'text-disabled': '#666A70',
        
        // Accents - Use sparingly! Orange/bronze for small touches only
        'iris-gold': '#C89B3C',
        'bronze-muted': '#A97834',
        'forge-dim': '#8F6A2D',
        
        // Links & Interactive - Soft blue-cyan
        'iris-blue': '#8BBEDB',
        'cyan-soft': '#78B7C9',
        'blue-muted': '#6F9DB7',
        
        // Mythic Status
        'mythic-friendly': '#76C7A0',
        'mythic-unknown': '#C0A15A',
        'mythic-hostile': '#C76B63',
        'divine-presence': '#A98BD6',
        'primordial': '#6A4A5A',
        
        // Skin tones (for Iris portrait in loading screen)
        'skin-base': '#C89B6D',
        'skin-light': '#D4A574',
        'hair-dark': '#2C1810',
        'hair-brown': '#3D2817',
        
        // Rainbow colors (for tessera fragments)
        'rainbow-violet': '#9D4EDD',
        'rainbow-purple': '#7B2CBF',
        'rainbow-blue': '#4895EF',
        'rainbow-cyan': '#4CC9F0',
        'rainbow-green': '#06FFA5',
        'rainbow-yellow': '#FFD60A',
        'rainbow-orange': '#FF6B35',
        'rainbow-red': '#FF006E',
        'rainbow-pink': '#F72585',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        handwritten: ['Patrick Hand', 'cursive'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.7' }],
        'lg': ['1.125rem', { lineHeight: '1.7' }],
        'xl': ['1.25rem', { lineHeight: '1.7' }],
        '2xl': ['1.5rem', { lineHeight: '1.6' }],
        '3xl': ['1.875rem', { lineHeight: '1.5' }],
        '4xl': ['2.25rem', { lineHeight: '1.4' }],
        '5xl': ['3rem', { lineHeight: '1.3' }],
      },
      maxWidth: {
        'reading': '800px',
        'archive': '1400px',
      },
      spacing: {
        'reading': '2.5rem',
      },
      borderRadius: {
        'archive': '8px',
      },
      animation: {
        'tessera-assemble': 'tessera-assemble 3s ease-out forwards',
        'bronze-glow': 'bronze-glow 1s ease-out 2s forwards',
        'pulse-out': 'pulse-out 1.5s ease-out 2.5s forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-delayed': 'fade-in 0.5s ease-out 3.5s forwards',
        'radar-spin': 'radar-spin 4s linear infinite',
        'pulse-gentle': 'pulse-gentle 2s ease-in-out infinite',
      },
      keyframes: {
        'tessera-assemble': {
          '0%': { 
            opacity: '0', 
            transform: 'scale(0.3)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'scale(1)' 
          },
        },
        'bronze-glow': {
          '0%': { 
            opacity: '0', 
            boxShadow: '0 0 0 rgba(200, 155, 60, 0)' 
          },
          '50%': { 
            opacity: '1', 
            boxShadow: '0 0 30px rgba(200, 155, 60, 0.6)' 
          },
          '100%': { 
            opacity: '0.7', 
            boxShadow: '0 0 15px rgba(200, 155, 60, 0.3)' 
          },
        },
        'pulse-out': {
          '0%': { 
            opacity: '0', 
            transform: 'scale(0.8)' 
          },
          '50%': { 
            opacity: '1', 
            transform: 'scale(1.2)' 
          },
          '100%': { 
            opacity: '0', 
            transform: 'scale(2)' 
          },
        },
        'fade-in': {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(10px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0)' 
          },
        },
        'radar-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-gentle': {
          '0%, 100%': { 
            opacity: '1', 
            transform: 'scale(1)' 
          },
          '50%': { 
            opacity: '0.6', 
            transform: 'scale(1.2)' 
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;

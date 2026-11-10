import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
        newspaper: ['Playfair Display', 'Times New Roman', 'serif'],
      },
      colors: {
        // Desk / Wood
        wood: {
          50: '#fdf6ee',
          100: '#f8e8d0',
          200: '#eed4a5',
          300: '#e1b870',
          400: '#d49a45',
          500: '#c07d2a',
          600: '#a66320',
          700: '#8a4d1c',
          800: '#70401c',
          900: '#5c351a',
        },
        // Terminal / Trading
        terminal: {
          bg: '#0a0e17',
          surface: '#111827',
          border: '#1f2937',
          green: '#00ff88',
          greenDim: '#00cc6a',
          red: '#ff4466',
          redDim: '#cc2244',
          amber: '#ffaa00',
          blue: '#3b82f6',
          text: '#e2e8f0',
          muted: '#64748b',
        },
        // Newspaper
        paper: {
          bg: '#f5f0e8',
          aged: '#ede5d0',
          border: '#c8b89a',
          ink: '#1a1208',
          headline: '#0f0a04',
          body: '#2d2010',
        },
        // Crisis levels
        crisis: {
          easy: '#22c55e',
          medium: '#eab308',
          hard: '#f97316',
          extreme: '#ef4444',
          legendary: '#a855f7',
        },
      },
      backgroundImage: {
        'wood-grain': "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #8B5E3C 0%, #A0693C 15%, #7B4F2D 30%, #9B6035 45%, #8B5E3C 60%, #A5714A 75%, #8B5E3C 100%)",
        'paper-texture': "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(139,90,43,0.05) 27px, rgba(139,90,43,0.05) 28px)",
        'terminal-grid': "linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)",
      },
      animation: {
        'screen-flicker': 'flicker 0.15s infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'type': 'typing 2s steps(30) forwards',
        'fade-in': 'fadeIn 0.5s ease-in-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.97' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0,255,136,0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(0,255,136,0.6), 0 0 40px rgba(0,255,136,0.2)' },
        },
      },
      boxShadow: {
        'newspaper': '4px 4px 15px rgba(0,0,0,0.4), 2px 2px 8px rgba(0,0,0,0.3)',
        'newspaper-hover': '8px 8px 25px rgba(0,0,0,0.5), 4px 4px 15px rgba(0,0,0,0.4)',
        'terminal': '0 0 30px rgba(0,255,136,0.1), inset 0 0 30px rgba(0,0,0,0.5)',
        'screen-glow': '0 0 20px rgba(0,255,136,0.2)',
        'crisis': '0 0 20px rgba(239,68,68,0.3)',
      },
    },
  },
  plugins: [],
}

export default config

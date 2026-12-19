import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        grove: { DEFAULT: '#1f7a1f', light: '#2ecc40', dark: '#0f4f0f' },
        sunset: { DEFAULT: '#ff7a18', light: '#ff9a3c', dark: '#d95a00' },
        gold: { DEFAULT: '#f5c518', light: '#ffd84a' },
        concrete: { DEFAULT: '#0b0b0b', 100: '#1a1a1a', 200: '#252525', 300: '#333333' },
      },
      fontFamily: {
        display: ['"Rubik Mono One"', 'Bangers', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 10px rgba(46, 204, 64, 0.35)',
        'neon-strong': '0 0 18px rgba(46, 204, 64, 0.55)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;

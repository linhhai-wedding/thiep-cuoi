import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#fff7eb',
        'cream-surface': '#ece4d8',
        burgundy: {
          DEFAULT: '#511419',
          primary: '#511419',
          deep: '#590310',
          soft: '#7a252d',
        },
        gold: {
          DEFAULT: '#b58b2f',
          light: '#d6b25e',
          dark: '#8d681c',
        },
      },
      fontFamily: {
        script: ['"The Nautigal"', 'cursive'],
        display: ['"Viaoda Libre"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Lora', 'serif'],
        lora: ['Lora', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        polaroid: '0 14px 30px -10px rgba(81, 20, 25, 0.28), 0 4px 10px -4px rgba(0, 0, 0, 0.12)',
        wax: '0 6px 14px rgba(45, 5, 10, 0.45), inset 0 2px 4px rgba(255, 224, 150, 0.45)',
        envelope: '0 18px 36px -12px rgba(81, 20, 25, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;

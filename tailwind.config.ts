import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-ink':      '#0D1321',
        'brand-paper':    '#F7F8FC',
        'brand-amber':    '#F5A623',
        'brand-midnight': '#0E1E3D',
        'brand-gold':     '#FFCA28',
        'brand-teal':     '#2EC4B6',
        'brand-violet':   '#7B5EA7',
        'brand-rose':     '#E05C6F',
      },
      fontFamily: {
        tight: ['var(--font-inter-tight)', 'Inter Tight', 'sans-serif'],
        sans:  ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

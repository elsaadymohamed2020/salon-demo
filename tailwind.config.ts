import type { Config } from 'tailwindcss';

/* "Stone & Ink" tokens. Every colour is an RGB triplet CSS variable (see globals.css),
   so one set of utilities serves both the light (default) and espresso themes. */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-tajawal)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['var(--display)', 'serif'],
      },
      colors: {
        canvas: v('canvas'),
        inset: v('inset'),
        surface: v('surface'),
        raised: v('raised'),
        ink: v('ink'),
        muted: v('muted'),
        subtle: v('subtle'),
        line: { DEFAULT: v('line'), strong: v('line-strong') },
        accent: { DEFAULT: v('accent'), soft: v('accent-soft') },
        sel: v('sel'),
        'on-sel': v('on-sel'),
        red: { DEFAULT: v('red') },
        wa: v('wa'),
        live: v('live'),
      },
      fontSize: {
        caption: ['0.75rem', '1.1rem'],
        small: ['0.8125rem', '1.3rem'],
        body: ['0.9375rem', '1.6rem'],
        h4: ['1.125rem', '1.7rem'],
        h3: ['1.375rem', '1.9rem'],
      },
      borderRadius: { sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '20px', '3xl': '28px', btn: '999px' },
      boxShadow: {
        float: '0 30px 70px -40px rgb(0 0 0 / 0.38)',
        glow: '0 0 0 1px rgb(var(--sel)), 0 14px 30px -20px rgb(0 0 0 / 0.4)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      maxWidth: { site: '1280px' },
      keyframes: {
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        'scroll-cue': { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(220%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
      },
      animation: {
        'spin-slow': 'spin-slow 22s linear infinite',
        'scroll-cue': 'scroll-cue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

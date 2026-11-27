import type { Config } from 'tailwindcss';

/* Quiet-luxury tokens: ivory + warm taupe, soft-black type, champagne accent, hairline rules. */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const tone = (name: string) => ({ DEFAULT: v(name), em: v(`${name}-em`), soft: v(`${name}-soft`) });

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
        accent: tone('accent'),
        amber: { DEFAULT: v('amber'), soft: v('amber-soft') },
        red: { DEFAULT: v('red') },
        wa: v('wa'),
        'on-em': v('on-em'),
      },
      /* Type scale: display > h1 > h2 > h3 > h4 > body > small > caption */
      fontSize: {
        caption: ['0.75rem', '1rem'],
        small: ['0.8125rem', '1.25rem'],
        body: ['0.9375rem', '1.5rem'],
        h4: ['1.125rem', '1.625rem'],
        h3: ['1.375rem', '1.875rem'],
        h2: ['1.75rem', '2.25rem'],
        h1: ['2.25rem', '2.75rem'],
      },
      /* Radius scale: 6 / 10 / 14 / 20, aliased for existing components */
      /* Radius scale: almost square; arches only for portraits */
      borderRadius: { sm: '2px', md: '4px', lg: '6px', xl: '8px', btn: '999px', card: '4px' },
      boxShadow: {
        card: 'none',
        pop: '0 1px 0 rgb(var(--line))',
        float: '0 24px 60px -30px rgb(33 28 24 / 0.35)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      maxWidth: { site: '1200px' },
    },
  },
  plugins: [],
};

export default config;

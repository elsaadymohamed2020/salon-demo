import type { Config } from 'tailwindcss';

/* Design tokens follow GitHub's Primer (same system as biologist-platform):
   neutral surfaces, hairline borders, green for action, blue for links, amber/red for status. */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const tone = (name: string) => ({ DEFAULT: v(name), em: v(`${name}-em`), soft: v(`${name}-soft`) });

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-vazir)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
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
        green: tone('green'),
        blue: tone('blue'),
        amber: tone('amber'),
        red: tone('red'),
        purple: tone('purple'),
        teal: tone('teal'),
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
      borderRadius: { sm: '6px', md: '10px', lg: '14px', xl: '20px', btn: '6px', card: '14px' },
      /* Three shadow levels: card < pop < float */
      boxShadow: {
        card: '0 1px 2px rgb(1 4 9 / 0.3)',
        pop: '0 0 0 1px rgb(var(--line-strong) / 0.7), 0 16px 48px -12px rgb(1 4 9 / 0.55)',
        float: '0 24px 64px -16px rgb(1 4 9 / 0.6)',
        glow: '0 8px 28px rgb(var(--green-em) / 0.42)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      maxWidth: { site: '1120px' },
    },
  },
  plugins: [],
};

export default config;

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
      borderRadius: { btn: '8px', card: '12px' },
      boxShadow: {
        pop: '0 0 0 1px rgb(var(--line-strong) / 0.7), 0 16px 48px -12px rgb(1 4 9 / 0.55)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      maxWidth: { site: '1120px' },
    },
  },
  plugins: [],
};

export default config;

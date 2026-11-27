'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { useTheme } from '@/context/ThemeContext';

export default function Nav() {
  const { lang, toggleLang, t, nm } = useLang();
  const { theme, toggleTheme } = useTheme();
  const links = [
    { href: '#services', label: t('navServices') },
    { href: '#gallery', label: t('navGallery') },
    { href: '#reviews', label: t('navReviews') },
    { href: '#booking', label: t('navBooking') },
  ];
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-inset/90 backdrop-blur-md">
      <div className="wrap flex h-14 items-center justify-between">
        <div className="flex items-center gap-2.5 font-semibold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-btn bg-green-em text-base font-bold text-white">
            {CONFIG.brandMark}
          </span>
          <span>{nm(CONFIG.brandShort)}</span>
        </div>
        <div className="hidden gap-5 text-sm text-muted md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            title={theme === 'dark' ? '☀️' : '🌙'}
            className="flex h-8 w-8 items-center justify-center rounded-btn border border-line-strong text-muted transition-colors hover:bg-raised hover:text-ink"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            className="h-8 rounded-btn border border-line-strong px-3 text-[0.83rem] font-semibold text-muted transition-colors hover:bg-raised hover:text-ink"
          >
            {lang === 'ar' ? 'English' : 'عربي'}
          </button>
        </div>
      </div>
    </nav>
  );
}

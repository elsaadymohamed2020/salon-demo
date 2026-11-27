'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Nav() {
  const { lang, toggleLang, t, nm } = useLang();
  const { theme, toggleTheme } = useTheme();
  const links = [
    { href: '#services', label: t('navServices') },
    { href: '#gallery', label: t('navGallery') },
    { href: '#team', label: t('navTeam') },
    { href: '#reviews', label: t('navReviews') },
    { href: '#booking', label: t('navBooking') },
  ];
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-[1.45rem] leading-none text-ink">
          {nm(CONFIG.brandShort)}
        </a>
        <div className="hidden gap-9 text-[0.82rem] text-muted md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </Button>
          <Button variant="outline" size="sm" onClick={toggleLang}>
            {lang === 'ar' ? 'English' : 'عربي'}
          </Button>
        </div>
      </div>
    </nav>
  );
}

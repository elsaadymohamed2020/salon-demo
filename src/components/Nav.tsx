'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { useTheme } from '@/context/ThemeContext';
import { useIntro } from '@/components/providers';
import Magnetic from '@/components/magic/magnetic';
import { SideSwitch } from '@/components/admin/AdminShell';
import { cn } from '@/lib/utils';
import { EASE, waLink } from '@/lib/motion';

const SPY_IDS = ['top', 'services', 'offers', 'about', 'gallery', 'team', 'reviews', 'shop', 'journal', 'booking', 'bot', 'visit'];

/* Highlights the nav link of the section crossing the middle of the viewport. */
function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}

/* Centered wordmark: brand name over a small spaced tagline. */
export function Wordmark({ className }: { className?: string }) {
  const { nm } = useLang();
  return (
    <a href="#top" aria-label={nm(CONFIG.salonName)} className={cn('flex flex-col items-center leading-none text-ink', className)}>
      <span className="wordmark font-display text-[clamp(1.15rem,5.4vw,1.5rem)] leading-none sm:text-[2rem]">{nm(CONFIG.brandShort)}</span>
      <span className="caps mt-1.5 text-[0.62rem] text-subtle">{nm(CONFIG.brandTag)}</span>
    </a>
  );
}

export default function Nav() {
  const { lang, toggleLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { ready } = useIntro();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SPY_IDS);
  const wa = waLink(CONFIG.whatsappNumber, t('waGreet'));

  const links = [
    { id: 'top', label: t('navHome') },
    { id: 'services', label: t('navServices') },
    { id: 'offers', label: t('navOffers') },
    { id: 'gallery', label: t('navGallery') },
    { id: 'team', label: t('navTeam') },
    { id: 'shop', label: t('navShop') },
    { id: 'reviews', label: t('navReviews') },
    { id: 'journal', label: t('navJournal') },
    { id: 'visit', label: t('navVisit') },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function goFromMenu(e: MouseEvent, id: string) {
    e.preventDefault();
    document.documentElement.style.overflow = '';
    setOpen(false);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
  }

  const themeBtn = (
    <button
      type="button"
      onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
      aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-muted transition-colors hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 16, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -16, opacity: 0, rotate: 60 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {theme === 'dark' ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  const langBtn = (
    <button
      type="button"
      onClick={toggleLang}
      className="h-9 rounded-full border border-line-strong px-4 text-[0.76rem] text-ink transition-colors hover:border-ink"
    >
      {lang === 'ar' ? 'English' : 'عربي'}
    </button>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        className={cn(
          'sticky top-0 z-50 bg-inset/95 backdrop-blur-xl transition-shadow duration-500',
          scrolled && 'shadow-[0_10px_30px_-24px_rgb(0_0_0/0.5)]',
        )}
      >
        {/* Row 1: actions · wordmark · contact */}
        <div
          className={cn(
            'wrap grid grid-cols-[1fr_auto_1fr] items-center gap-2 transition-[height] duration-500 sm:gap-4',
            scrolled ? 'h-[64px] lg:h-[70px]' : 'h-[72px] lg:h-[88px]',
          )}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t('menu')}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
            {/* Phones: theme sits beside the menu so both sides of the logo stay balanced. */}
            <span className="sm:hidden">{themeBtn}</span>
            <Magnetic className="hidden lg:inline-block">
              <a href="#booking" className="btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-small font-medium">
                <CalendarDays size={15} strokeWidth={1.75} /> {t('navBooking')}
              </a>
            </Magnetic>
            <SideSwitch active="site" className="hidden w-[230px] lg:flex" />
          </div>

          <Wordmark />

          <div className="flex items-center justify-end gap-1">
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              aria-label="WhatsApp"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-ink sm:flex"
            >
              <MessageCircle size={17} strokeWidth={1.5} />
            </a>
            <span className="hidden sm:block">{themeBtn}</span>
            <span className="ms-1 hidden sm:block">{langBtn}</span>
            {/* Phones: compact language switch showing the other language. */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'ar' ? 'English' : 'عربي'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-[0.78rem] font-medium text-ink transition-colors hover:border-ink sm:hidden"
            >
              {lang === 'ar' ? 'EN' : 'ع'}
            </button>
            <a
              href="#booking"
              aria-label={t('navBooking')}
              className="btn-primary ms-1 flex h-10 w-10 items-center justify-center rounded-full sm:hidden"
            >
              <CalendarDays size={16} />
            </a>
          </div>
        </div>

        {/* Row 2: section links on a hairline band (desktop) */}
        <div className="hidden border-y border-line bg-canvas/70 lg:block">
          <div className="wrap flex h-12 items-center justify-center gap-1">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={cn(
                  'relative px-4 py-2 text-[0.84rem] transition-colors duration-300',
                  active === l.id ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-4 -bottom-px h-px bg-ink"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Mobile / tablet full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('menu')}
            className="fixed inset-0 z-[80] flex flex-col bg-canvas lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="wrap relative grid h-[72px] grid-cols-[1fr_auto_1fr] items-center">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t('close')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink"
                autoFocus
              >
                <X size={18} strokeWidth={1.5} />
              </button>
              <Wordmark />
              <span />
            </div>
            <nav className="wrap relative flex flex-1 flex-col justify-center">
              {[...links.slice(1), { id: 'booking', label: t('navBooking') }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => goFromMenu(e, l.id)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-line py-3 font-display text-[1.9rem] leading-tight text-ink"
                >
                  <span className="num font-sans text-caption text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span className="transition-colors group-hover:text-accent">{l.label}</span>
                  <ArrowUpRight size={18} strokeWidth={1.25} className="ms-auto self-center text-subtle rtl:-scale-x-100" />
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="wrap relative flex items-center justify-between gap-3 pb-8 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <SideSwitch active="site" className="flex-1" />
              {langBtn}
              <a href={wa} target="_blank" rel="noopener" aria-label={t('ctaWa')} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-wa text-white">
                <MessageCircle size={16} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

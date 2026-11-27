'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { useTheme } from '@/context/ThemeContext';
import { useIntro } from '@/components/providers';
import Magnetic from '@/components/magic/magnetic';
import { cn } from '@/lib/utils';
import { EASE, waLink } from '@/lib/motion';

const SPY_IDS = ['top', 'services', 'about', 'gallery', 'team', 'reviews', 'booking', 'bot', 'visit'];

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

export default function Nav() {
  const { lang, toggleLang, t, nm } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { ready } = useIntro();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SPY_IDS);

  const links = [
    { id: 'services', label: t('navServices') },
    { id: 'about', label: t('navAbout') },
    { id: 'gallery', label: t('navGallery') },
    { id: 'team', label: t('navTeam') },
    { id: 'reviews', label: t('navReviews') },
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
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-muted transition-colors hover:text-accent"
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
      className="h-10 rounded-full border border-line-strong px-4 text-[0.78rem] text-ink transition-colors hover:border-accent hover:text-accent"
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
          'sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled ? 'border-line/80 bg-canvas/75 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <a href="#top" className="group flex items-center gap-3" aria-label={nm(CONFIG.salonName)}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/50 font-display text-[1.35rem] leading-none text-accent transition-colors duration-500 group-hover:bg-sel group-hover:text-on-sel">
              {nm(CONFIG.brandMark)}
            </span>
            <span className="font-display text-[1.35rem] leading-none text-ink">{nm(CONFIG.brandShort)}</span>
          </a>

          <div className="hidden items-center lg:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={cn(
                  'relative px-3.5 py-2 text-[0.84rem] transition-colors duration-300',
                  active === l.id ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {themeBtn}
            <span className="hidden sm:block">{langBtn}</span>
            <Magnetic className="ms-1.5 hidden sm:inline-block">
              <a href="#booking" className="btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-small font-medium">
                {t('navBooking')}
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t('menu')}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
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
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(var(--accent)/0.12),transparent)]" />
            <div className="wrap relative flex h-[72px] items-center justify-between">
              <span className="font-display text-[1.35rem] text-ink">{nm(CONFIG.brandShort)}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t('close')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink"
                autoFocus
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="wrap relative flex flex-1 flex-col justify-center">
              {[...links, { id: 'booking', label: t('navBooking') }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => goFromMenu(e, l.id)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-line py-3.5 font-display text-[2.1rem] leading-tight text-ink"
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
              {langBtn}
              <a
                href={waLink(CONFIG.whatsappNumber, t('waGreet'))}
                target="_blank"
                rel="noopener"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-wa px-5 text-small text-white"
              >
                <MessageCircle size={16} /> {t('ctaWa')}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

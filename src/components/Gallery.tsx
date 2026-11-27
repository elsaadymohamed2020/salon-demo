'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

/* Bento lookbook. `cap` indexes the shared caption list in i18n; `span` shapes the mosaic. */
const IMGS = [
  { src: '/images/g-hair.jpg', cap: 0, span: 'col-span-2 md:row-span-2' },
  { src: '/images/g-nails2.jpg', cap: 3, span: 'row-span-2' },
  { src: '/images/g-blowdry.jpg', cap: 1, span: '' },
  { src: '/images/g-nails.jpg', cap: 2, span: '' },
  { src: '/images/g-makeup.jpg', cap: 4, span: '' },
  { src: '/images/g-facial.jpg', cap: 5, span: '' },
  { src: '/images/g-spa.jpg', cap: 6, span: '' },
  { src: '/images/g-bride.jpg', cap: 7, span: '' },
];

export default function Gallery() {
  const { t, lang, dir } = useLang();
  const caps = t('gal');
  const [idx, setIdx] = useState<number | null>(null);
  const [swipeDir, setSwipeDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const go = useCallback((step: number) => {
    setSwipeDir(step);
    setIdx((i) => (i === null ? i : (i + step + IMGS.length) % IMGS.length));
  }, []);

  function open(i: number) {
    lastFocus.current = document.activeElement as HTMLElement;
    setSwipeDir(1);
    setIdx(i);
  }
  const close = useCallback(() => {
    setIdx(null);
    lastFocus.current?.focus();
  }, []);

  // Keyboard + scroll lock while the lightbox is open. Arrow keys follow reading direction.
  useEffect(() => {
    if (idx === null) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(dir === 'rtl' ? -1 : 1);
      if (e.key === 'ArrowLeft') go(dir === 'rtl' ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [idx === null, dir, go, close]); // eslint-disable-line react-hooks/exhaustive-deps

  const cur = idx === null ? null : IMGS[idx];
  const sign = dir === 'rtl' ? -1 : 1;

  return (
    <section id="gallery" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead eyebrow={t('galEyebrow')} title={t('galTitle')} em={t('galEm')} sub={t('galSub')} className="mb-14 md:mb-20" />
        <div className="grid auto-rows-[44vw] grid-cols-2 gap-3 md:auto-rows-[clamp(150px,17vw,240px)] md:grid-cols-4 md:gap-4">
          {IMGS.map((img, i) => (
            <BlurFade key={img.src} delay={(i % 4) * 0.07} className={cn('h-full', img.span)}>
              <button
                type="button"
                onClick={() => open(i)}
                data-cursor={t('view')}
                aria-label={`${t('view')}: ${caps[img.cap][lang]}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-raised"
              >
                <img
                  src={img.src}
                  alt={caps[img.cap][lang]}
                  width={1000}
                  height={668}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:opacity-0"
                />
                <span className="absolute inset-x-0 bottom-0 p-3 text-start font-display text-[1rem] leading-snug text-white transition-all duration-500 md:p-5 md:text-[1.25rem] [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                  {caps[img.cap][lang]}
                </span>
                <span
                  aria-hidden
                  className="glass absolute end-3 top-3 hidden h-10 w-10 scale-75 items-center justify-center rounded-full text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 md:flex"
                >
                  <Plus size={16} />
                </span>
              </button>
            </BlurFade>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {cur && idx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={caps[cur.cap][lang]}
            className="fixed inset-0 z-[85] flex flex-col items-center justify-center bg-black/90 px-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={t('close')}
              className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#e6cd99] hover:text-[#e6cd99] md:end-8 md:top-8"
            >
              <X size={18} />
            </button>

            <div className="relative flex w-full max-w-5xl items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="popLayout" initial={false} custom={swipeDir * sign}>
                <motion.img
                  key={idx}
                  src={cur.src}
                  alt={caps[cur.cap][lang]}
                  custom={swipeDir * sign}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d * 60, scale: 0.97 }),
                    center: { opacity: 1, x: 0, scale: 1 },
                    exit: (d: number) => ({ opacity: 0, x: d * -60, scale: 0.97 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.55, ease: EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    const dx = info.offset.x * sign;
                    if (dx < -60) go(1);
                    else if (dx > 60) go(-1);
                  }}
                  className="max-h-[74vh] w-auto max-w-full cursor-grab select-none rounded-xl object-contain shadow-float active:cursor-grabbing"
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            <div className="mt-6 flex w-full max-w-5xl items-center justify-between gap-4 text-white" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('prev')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#e6cd99] hover:text-[#e6cd99]"
              >
                <ChevronLeft size={18} className="rtl:-scale-x-100" />
              </button>
              <div className="text-center">
                <div className="font-display text-[1.3rem]">{caps[cur.cap][lang]}</div>
                <div className="num mt-1 text-caption text-white/60">
                  {String(idx + 1).padStart(2, '0')} / {String(IMGS.length).padStart(2, '0')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('next')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#e6cd99] hover:text-[#e6cd99]"
              >
                <ChevronRight size={18} className="rtl:-scale-x-100" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

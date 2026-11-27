'use client';

import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const DIST = [
  { stars: 5, pct: 91 },
  { stars: 4, pct: 7 },
  { stars: 3, pct: 2 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

/* Featured-quote carousel. Autoplay is driven by the active progress bar's CSS animation:
   when it ends we advance, and pausing it (hover, off-screen, reduced motion) pauses autoplay. */
export default function Testimonials() {
  const { t, lang, dir } = useLang();
  const list = t('reviews');
  const [idx, setIdx] = useState(0);
  const [d, setD] = useState(1);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' });
  const paused = hover || !inView;
  const sign = dir === 'rtl' ? -1 : 1;
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';

  const go = useCallback(
    (step: number) => {
      setD(step);
      setIdx((i) => (i + step + list.length) % list.length);
    },
    [list.length],
  );

  const r = list[idx];

  return (
    <section id="reviews" className="relative overflow-hidden py-24 md:py-36">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-16 end-[4%] select-none font-display text-[22rem] leading-none text-accent/[0.06]"
      >
        ”
      </span>
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-24">
        <div>
          <SectionHead align="start" eyebrow={t('revEyebrow')} title={t('revTitle')} em={t('revEm')} sub={t('revSub')} />
          <BlurFade delay={0.15}>
            <div className="gold-border mt-10 rounded-3xl bg-surface/60 p-7">
              <div className="flex items-end gap-4">
                <span className="font-display text-[3.8rem] leading-none text-gold">{(4.9).toLocaleString(locale)}</span>
                <div className="pb-2">
                  <div className="flex gap-0.5" aria-label="4.9 / 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <div className="mt-1.5 text-caption text-subtle">{t('basedOn')}</div>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {DIST.map((row, i) => (
                  <li key={row.stars} className="flex items-center gap-3 text-caption text-muted">
                    <span className="num w-3 shrink-0">{row.stars.toLocaleString(locale)}</span>
                    <Star size={11} className="shrink-0 fill-current text-subtle" />
                    <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-raised">
                      <motion.span
                        className="absolute inset-y-0 start-0 rounded-full bg-accent"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.08 }}
                      />
                    </span>
                    <span className="num w-9 shrink-0 text-end">{row.pct.toLocaleString(locale)}{lang === 'ar' ? '٪' : '%'}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>

        <div
          ref={ref}
          className="flex flex-col justify-center"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <div className="relative min-h-[300px] md:min-h-[320px]">
            <AnimatePresence mode="wait" custom={d * sign} initial={false}>
              <motion.figure
                key={idx}
                custom={d * sign}
                variants={{
                  enter: (k: number) => ({ opacity: 0, x: k * 40, filter: 'blur(6px)' }),
                  center: { opacity: 1, x: 0, filter: 'blur(0px)' },
                  exit: (k: number) => ({ opacity: 0, x: k * -40, filter: 'blur(6px)' }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  const dx = info.offset.x * sign;
                  if (dx < -50) go(1);
                  else if (dx > 50) go(-1);
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="mb-8 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="font-display text-[clamp(1.6rem,3.3vw,2.6rem)] leading-[1.55] text-ink">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 bg-accent-soft font-display text-xl text-accent">
                    {r.name.trim().charAt(0)}
                  </span>
                  <span>
                    <b className="block text-body text-ink">{r.name}</b>
                    <span className="text-caption text-subtle">{t('revEyebrow')}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center gap-5">
            <div className="flex flex-1 gap-2">
              {list.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${i + 1} / ${list.length}`}
                  aria-current={i === idx}
                  onClick={() => {
                    setD(i > idx ? 1 : -1);
                    setIdx(i);
                  }}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-line transition-colors group-hover:bg-line-strong">
                    {i < idx && <span className="absolute inset-0 bg-accent/50" />}
                    {i === idx && (
                      <span
                        key={`fill-${idx}`}
                        className="rev-fill absolute inset-y-0 start-0 bg-accent"
                        style={{ animationPlayState: paused ? 'paused' : 'running' }}
                        onAnimationEnd={() => go(1)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <span className="num text-caption text-subtle">
              {String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <div className="flex gap-2">
              {[
                { step: -1, Icon: ChevronLeft, label: t('prev') },
                { step: 1, Icon: ChevronRight, label: t('next') },
              ].map(({ step, Icon, label }) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => go(step)}
                  aria-label={label}
                  className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:bg-accent hover:text-on-em',
                  )}
                >
                  <Icon size={18} className="rtl:-scale-x-100" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

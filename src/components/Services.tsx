'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { CATS } from '@/data/services';
import { useStore } from '@/store/salon-store';
import { bestOffer, offerLabel } from '@/lib/campaigns';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

/* Editorial "menu": a priced list with a sticky preview frame that cross-fades to whichever
   service is hovered or focused. Clicking any row jumps straight to choosing a time. */
export default function Services() {
  const { t, nm, fmtPrice } = useLang();
  const { chooseService } = useBooking();
  const { services, campaigns } = useStore(); // live prices and offers from the dashboard
  const [cat, setCat] = useState('all');
  const [hoverId, setHoverId] = useState<number | null>(null);

  const list = services.filter((s) => cat === 'all' || s.cat === cat);
  const preview = list.find((s) => s.id === hoverId) ?? list[0];
  const cats = [{ id: 'all', ar: t('all'), en: t('all') }, ...CATS];
  const catName = (id: string) => nm(CATS.find((c) => c.id === id) ?? { ar: '', en: '' });

  return (
    <section id="services" className="relative py-24 md:py-36">
      <div className="wrap">
        <div className="mb-12 flex flex-col items-center gap-10 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            align="start"
            eyebrow={t('svcEyebrow')}
            title={t('svcTitle')}
            em={t('svcEm')}
            sub={t('svcSub')}
            className="text-center lg:text-start [&_p]:mx-auto lg:[&_p]:mx-0"
          />
          <BlurFade delay={0.1} className="w-full max-w-full overflow-x-auto no-scrollbar lg:w-auto">
            <div role="tablist" aria-label={t('svcEyebrow')} className="mx-auto flex w-max gap-1 rounded-full border border-line bg-surface/60 p-1">
              {cats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={cat === c.id}
                  onClick={() => {
                    setCat(c.id);
                    setHoverId(null);
                  }}
                  className="relative whitespace-nowrap rounded-full px-4 py-2 text-small transition-colors"
                >
                  {cat === c.id && (
                    <motion.span
                      layoutId="svc-tab"
                      className="absolute inset-0 rounded-full bg-sel"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className={cn('relative z-10', cat === c.id ? 'text-on-sel' : 'text-muted hover:text-ink')}>
                    {nm(c)}
                  </span>
                </button>
              ))}
            </div>
          </BlurFade>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_440px] xl:gap-24">
          <ul className="border-t border-line">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((s, i) => (
                <motion.li
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: Math.min(i * 0.04, 0.3) } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <button
                    type="button"
                    data-cursor={t('bookThis')}
                    onMouseEnter={() => setHoverId(s.id)}
                    onFocus={() => setHoverId(s.id)}
                    onClick={() => chooseService(s.id, true)}
                    className="group relative flex w-full items-center gap-4 border-b border-line py-4 text-start md:gap-6 md:py-6"
                  >
                    <span className="num hidden w-7 shrink-0 font-display text-small text-subtle md:block">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-raised lg:hidden">
                      <img src={s.img} alt="" width={128} height={128} loading="lazy" className="h-full w-full object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-display text-[clamp(1.2rem,2.3vw,1.8rem)] leading-snug text-ink transition-colors duration-500 group-hover:text-accent">
                          {nm(s)}
                        </span>
                        {s.badge && (
                          <span className="rounded-full border border-accent/40 px-2.5 py-0.5 text-[0.68rem] leading-[1.5] text-accent">
                            {nm(s.badge)}
                          </span>
                        )}
                      </span>
                      <span className="num mt-1 flex items-center gap-1.5 text-caption text-subtle">
                        <Clock size={12} strokeWidth={1.5} aria-hidden /> {s.dur} {t('min')}
                        <span aria-hidden>·</span> {catName(s.cat)}
                      </span>
                    </span>
                    <span aria-hidden className="hidden h-px w-[min(14vw,140px)] border-t border-dotted border-line-strong md:block" />
                    {(() => {
                      const o = bestOffer(s, campaigns);
                      return (
                        <span className="num flex shrink-0 flex-col items-end whitespace-nowrap leading-tight">
                          {o && (
                            <span className="mb-0.5 flex items-center gap-1.5">
                              <span className="rounded-full bg-sel px-1.5 py-px text-[0.62rem] font-medium text-on-sel">{offerLabel(o.campaign, fmtPrice)}</span>
                              <span className="text-caption text-subtle line-through">{fmtPrice(s.price)}</span>
                            </span>
                          )}
                          <span className="text-[0.98rem] text-ink md:text-[1.08rem]">{fmtPrice(o ? o.price : s.price)}</span>
                        </span>
                      );
                    })()}
                    <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 group-hover:border-sel group-hover:bg-sel group-hover:text-on-sel sm:flex">
                      <ArrowRight size={16} className="rtl:-scale-x-100" />
                    </span>
                    <span
                      aria-hidden
                      className="absolute -bottom-px start-0 h-px w-0 bg-accent transition-all duration-700 ease-out group-hover:w-full"
                    />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {/* Sticky preview (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-raised shadow-float">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={preview.id}
                    src={preview.img}
                    alt={nm(preview)}
                    width={800}
                    height={600}
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={preview.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-x-0 bottom-0 p-7 text-white"
                  >
                    <div className="caps text-[0.72rem] text-white/75">{catName(preview.cat)}</div>
                    <div className="mt-1.5 font-display text-[1.9rem] leading-tight">{nm(preview)}</div>
                    <div className="num mt-3 flex items-center gap-3 text-small text-white/80">
                      {(() => {
                        const o = bestOffer(preview, campaigns);
                        return o ? (
                          <span className="flex items-center gap-2">
                            <span className="line-through opacity-60">{fmtPrice(preview.price)}</span>
                            <span className="text-white">{fmtPrice(o.price)}</span>
                            <span className="rounded-full bg-white px-1.5 text-[0.66rem] font-medium text-[#141312]">{offerLabel(o.campaign, fmtPrice)}</span>
                          </span>
                        ) : (
                          <span>{fmtPrice(preview.price)}</span>
                        );
                      })()}
                      <span aria-hidden className="h-3 w-px bg-white/30" />
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} strokeWidth={1.5} /> {preview.dur} {t('min')}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <button
                type="button"
                onClick={() => chooseService(preview.id, true)}
                className="btn-primary mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-full text-[0.95rem] font-medium"
              >
                {t('bookThis')} — {nm(preview)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

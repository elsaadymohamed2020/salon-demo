'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATS, SERVICES } from '@/data/services';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Services() {
  const { t, nm, fmtPrice } = useLang();
  const { service, chooseService } = useBooking();
  const [activeCat, setActiveCat] = useState('all');
  const list = SERVICES.filter((s) => activeCat === 'all' || s.cat === activeCat);
  const cats = [{ id: 'all', ar: t('all'), en: t('all') }, ...CATS];

  return (
    <section id="services" className="py-16 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow={t('svcEyebrow')} title={t('svcTitle')} sub={t('svcSub')} className="mb-12 md:mb-16" />
        <BlurFade delay={0.1} className="mb-10 flex flex-wrap justify-center gap-x-7 gap-y-2 md:mb-14">
          {cats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCat(c.id)}
              className={cn(
                'border-b pb-1.5 text-[0.9rem] transition-colors',
                activeCat === c.id ? 'border-accent text-ink' : 'border-transparent text-subtle hover:text-ink',
              )}
            >
              {nm(c)}
            </button>
          ))}
        </BlurFade>
        <motion.div layout className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
          <AnimatePresence mode="popLayout">
            {list.map((s, i) => (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i * 0.04, 0.3), duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <button
                  type="button"
                  onClick={() => chooseService(s.id, true)}
                  aria-pressed={service?.id === s.id}
                  className="group flex h-full w-full flex-col text-start"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-raised">
                    <img
                      src={s.img}
                      alt={nm(s)}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover [filter:saturate(0.82)_sepia(0.1)] transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    />
                    {s.badge && (
                      <span className="absolute start-0 top-3 bg-canvas px-3 py-1 text-[0.7rem] font-medium leading-[1.4] text-accent">
                        {nm(s.badge)}
                      </span>
                    )}
                  </div>
                  <div
                    className={cn(
                      'flex flex-1 flex-col gap-2.5 border-b pb-4 pt-4 transition-colors',
                      service?.id === s.id ? 'border-accent' : 'border-line group-hover:border-line-strong',
                    )}
                  >
                    <h3 className="line-clamp-2 min-h-[3.4em] font-display text-[1.12rem] leading-[1.7] text-ink">{nm(s)}</h3>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <b className="num whitespace-nowrap text-[0.98rem] font-medium leading-[1.5] text-ink">{fmtPrice(s.price)}</b>
                      <span className="num inline-flex items-center gap-1 whitespace-nowrap text-[0.78rem] leading-[1.5] text-subtle">
                        <Clock size={12} strokeWidth={1.5} aria-hidden /> {s.dur} {t('min')}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

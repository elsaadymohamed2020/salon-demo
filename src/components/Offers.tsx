'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock, Copy, Ticket } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import { useStore } from '@/store/salon-store';
import { applyOffer, campaignStatus, daysLeft, offerLabel } from '@/lib/campaigns';
import SectionHead from '@/components/SectionHead';
import { EASE } from '@/lib/motion';

/* Website side of Campaigns: every active campaign marked "on website" becomes an offer card.
   Booking a service from here (or anywhere) applies the discount automatically. */
export default function Offers() {
  const { t, nm, fmtPrice, lang } = useLang();
  const store = useStore();
  const { chooseService } = useBooking();
  const [copied, setCopied] = useState<string | null>(null);
  const offers = store.campaigns.filter((c) => c.site && campaignStatus(c) === 'active');
  if (!store.ready || offers.length === 0) return null;

  return (
    <section id="offers" className="relative overflow-hidden bg-inset py-24 md:py-32">
      <div className="wrap">
        <SectionHead eyebrow={t('offEyebrow')} title={t('offTitle')} em={t('offEm')} sub={t('offSub')} className="mb-12 md:mb-16" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence initial={false}>
            {offers.map((c, i) => {
              const items = c.serviceIds.map((id) => store.serviceById(id)).filter(Boolean) as NonNullable<ReturnType<typeof store.serviceById>>[];
              const left = daysLeft(c);
              return (
                <motion.article
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                  className="group flex flex-col overflow-hidden rounded-[28px] bg-surface shadow-[0_1px_0_rgb(var(--line))] transition-shadow duration-500 hover:shadow-float"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img src={c.img} alt="" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                    <motion.span
                      initial={{ rotate: -12, scale: 0.8 }}
                      whileInView={{ rotate: -6, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.3 + i * 0.08 }}
                      className="num absolute end-5 top-5 flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full bg-surface text-ink shadow-float"
                    >
                      <span className="font-display text-[1.45rem] leading-none">{offerLabel(c, fmtPrice)}</span>
                    </motion.span>
                    <div className="absolute inset-x-5 bottom-4 text-white">
                      <h3 className="font-display text-[1.7rem] leading-tight">{nm(c.name)}</h3>
                      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-caption backdrop-blur-md">
                        <Clock size={12} /> {t('daysLeft').replace('{n}', left.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US'))}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-small leading-[1.8] text-muted">{nm(c.blurb)}</p>
                    <ul className="mt-4 divide-y divide-line border-y border-line">
                      {items.map((s) => (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => chooseService(s.id, true)}
                            data-cursor={t('bookOffer')}
                            className="group/row flex w-full items-center gap-3 py-2.5 text-start"
                          >
                            <img src={s.img} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" />
                            <span className="min-w-0 flex-1 truncate text-small text-ink transition-colors group-hover/row:text-accent">{nm(s)}</span>
                            <span className="num whitespace-nowrap text-caption text-subtle line-through">{fmtPrice(s.price)}</span>
                            <span className="num whitespace-nowrap text-small font-medium text-ink">{fmtPrice(applyOffer(s.price, c))}</span>
                            <ArrowRight size={14} className="shrink-0 text-subtle transition-transform group-hover/row:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/row:-translate-x-0.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(c.code).catch(() => {});
                          setCopied(c.id);
                          setTimeout(() => setCopied((x) => (x === c.id ? null : x)), 1600);
                        }}
                        className="num inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line-strong px-2.5 py-1.5 text-caption text-ink transition-colors hover:border-ink"
                        dir="ltr"
                      >
                        <Ticket size={13} /> {copied === c.id ? t('copied') : c.code}
                        {copied !== c.id && <Copy size={11} className="opacity-60" />}
                      </button>
                      <button type="button" onClick={() => items[0] && chooseService(items[0].id, true)} className="btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-caption font-medium">
                        {t('bookOffer')} <ArrowRight size={13} className="rtl:-scale-x-100" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

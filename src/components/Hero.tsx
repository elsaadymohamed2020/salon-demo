'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { nextOpenSlot } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useMounted } from '@/lib/useMounted';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const mounted = useMounted();
  const ns = mounted ? nextOpenSlot() : null;
  const pops = SERVICES.filter((s) => s.pop);
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(t('waGreet'))}`;

  return (
    <header id="top" className="relative">
      <div className="wrap grid items-center gap-14 pb-16 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-20 md:pb-28 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="text-center md:text-start"
        >
          <div className="eyebrow">{t('eyebrow').replace(/^[^A-Za-z0-9\u0600-\u06FF]+/, '')}</div>
          <h1 className="font-display text-[clamp(2.5rem,6.4vw,5rem)] leading-[1.3] text-ink">
            {t('heroTitle1')} <em className="not-italic text-accent">{t('heroTitleEm')}</em>
            <br />
            {t('heroTitle2')}
          </h1>
          <p className="mx-auto mt-7 max-w-[44ch] text-[1.08rem] leading-[1.95] text-muted md:mx-0">{t('lead')}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-start">
            <a
              href="#booking"
              className="inline-flex h-12 items-center rounded-btn bg-accent-em px-9 text-body font-medium text-on-em transition-opacity hover:opacity-85"
            >
              {t('ctaBook')}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 border-b border-line-strong pb-1 text-body text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <MessageCircle size={16} strokeWidth={1.5} /> {t('ctaWa')}
            </a>
          </div>
          <dl className="mt-14 grid grid-cols-3 border-t border-line pt-7 text-center md:text-start">
            {[
              ['+8', t('stat1')],
              ['+2400', t('stat2')],
              ['4.9', t('stat3')],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="num font-display text-[2rem] leading-none text-ink"><bdi dir="ltr">{n}</bdi></dt>
                <dd className="mt-2 text-[0.78rem] text-subtle">{l}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1.1, ease: EASE }}
          className="mx-auto w-full max-w-[460px]"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] bg-raised">
            <img
              src="/images/hero-lux.jpg"
              alt={nm(CONFIG.salonName)}
              width={1200}
              height={1500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative mx-5 -mt-10 border border-line bg-surface p-6 md:mx-8">
            <div className="mb-1 text-[0.72rem] text-accent">{t('cardTitle')} · {t('cardSub')}</div>
            <div className="num mb-4 font-display text-[1.25rem] text-ink">
              {ns ? `${fmtDate(ns.d)} — ${ns.s.label}` : '…'}
            </div>
            <div className="mb-1 text-[0.78rem] text-subtle">{t('popular')}</div>
            {pops.map((s) => (
              <div key={s.id} className="flex justify-between gap-3 border-t border-line py-2 text-small">
                <span className="text-muted">{nm(s)}</span>
                <b className="num whitespace-nowrap text-ink">{fmtPrice(s.price)}</b>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  );
}

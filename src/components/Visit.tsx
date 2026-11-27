'use client';

import { motion } from 'framer-motion';
import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { useMounted } from '@/lib/useMounted';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import { cn } from '@/lib/utils';
import { waLink } from '@/lib/motion';

const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;

export default function Visit() {
  const { t, nm, lang } = useLang();
  const mounted = useMounted();
  const now = mounted ? new Date() : null;
  const today = now?.getDay() ?? -1;
  const closedToday = (CONFIG.closedWeekdays as readonly number[]).includes(today);
  const hour = now ? now.getHours() + now.getMinutes() / 60 : 0;
  const isOpen = !!now && !closedToday && hour >= CONFIG.openHour && hour < CONFIG.closeHour;
  // Egypt's week starts on Saturday; English list starts Monday.
  const order = lang === 'ar' ? [6, 0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6, 0];

  return (
    <section id="visit" className="relative py-24 md:py-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHead align="start" eyebrow={t('visitEyebrow')} title={t('visitTitle')} em={t('visitEm')} sub={t('visitSub')} />

          <BlurFade delay={0.1}>
            <div className="mt-10 rounded-3xl border border-line bg-surface/60 p-6 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 font-display text-[1.3rem] text-ink">
                  <Clock size={18} strokeWidth={1.5} className="text-accent" /> {t('hoursTitle')}
                </span>
                {mounted && (
                  <span
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-caption',
                      isOpen ? 'border-live/40 text-live' : 'border-line-strong text-muted',
                    )}
                  >
                    <span className="relative flex h-2 w-2">
                      {isOpen && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-70" />}
                      <span className={cn('relative inline-flex h-2 w-2 rounded-full', isOpen ? 'bg-live' : 'bg-subtle')} />
                    </span>
                    {isOpen ? t('openNow') : t('closedNow')}
                    <span className="num text-subtle" dir="ltr">
                      · {isOpen ? `${t('closesAt')} ${hh(CONFIG.closeHour)}` : `${t('opensAt')} ${hh(CONFIG.openHour)}`}
                    </span>
                  </span>
                )}
              </div>
              <ul className="divide-y divide-line">
                {order.map((d) => {
                  const closed = (CONFIG.closedWeekdays as readonly number[]).includes(d);
                  const isToday = d === today;
                  return (
                    <li
                      key={d}
                      className={cn(
                        'flex items-center justify-between py-2.5 text-small transition-colors',
                        isToday ? 'text-ink' : 'text-muted',
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        {t('days')[d]}
                        {isToday && (
                          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.66rem] text-accent">{t('today')}</span>
                        )}
                      </span>
                      <span className={cn('num', isToday && 'text-accent')} dir="ltr">
                        {closed ? t('closed') : `${hh(CONFIG.openHour)} — ${hh(CONFIG.closeHour)}`}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </BlurFade>

          <BlurFade delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <span className="flex items-center gap-2 text-small text-muted">
                <MapPin size={16} strokeWidth={1.5} className="text-accent" /> {nm(CONFIG.city)}
              </span>
              <a
                href={waLink(CONFIG.whatsappNumber, t('waGreet'))}
                target="_blank"
                rel="noopener"
                className="btn-line h-12 px-6 text-small"
              >
                <MessageCircle size={16} strokeWidth={1.5} /> {t('ctaWa')}
              </a>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.15}>
          <MapCard city={nm(CONFIG.city)} pinText={t('getPin')} waUrl={waLink(CONFIG.whatsappNumber, t('waGreet'))} locTitle={t('locTitle')} />
        </BlurFade>
      </div>
    </section>
  );
}

/* Stylised, abstract city map with a pulsing pin (no third-party map embed). */
function MapCard({ city, pinText, waUrl, locTitle }: { city: string; pinText: string; waUrl: string; locTitle: string }) {
  return (
    <div className="gold-border relative aspect-square overflow-hidden rounded-[30px] bg-inset sm:aspect-[5/4] lg:aspect-square">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="blocks" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
            <path d="M0 0H40M0 0V40" stroke="rgb(var(--line))" strokeWidth="1" fill="none" />
          </pattern>
          <radialGradient id="map-glow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.18" />
            <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="url(#blocks)" />
        <path d="M-20 300 C 80 250, 140 330, 230 270 S 360 200, 430 230" stroke="rgb(var(--accent) / 0.25)" strokeWidth="18" fill="none" strokeLinecap="round" />
        <g stroke="rgb(var(--line-strong))" fill="none" strokeLinecap="round">
          <path d="M-10 120 L 420 60" strokeWidth="6" />
          <path d="M60 -10 L 150 420" strokeWidth="5" />
          <path d="M260 -10 L 230 420" strokeWidth="4" />
          <path d="M-10 210 L 420 170" strokeWidth="3" />
          <path d="M330 -10 L 400 420" strokeWidth="2" />
        </g>
        <rect x="290" y="96" width="60" height="44" rx="6" fill="rgb(var(--accent) / 0.08)" />
        <rect x="70" y="150" width="46" height="60" rx="6" fill="rgb(var(--accent) / 0.06)" />
        <rect width="400" height="400" fill="url(#map-glow)" />
      </svg>

      <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-full">
        <motion.span
          aria-hidden
          className="absolute left-1/2 top-full h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
          animate={{ scale: [0.4, 1.6], opacity: [0.8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
        <div className="animate-float">
          <div className="flex h-14 w-14 items-center justify-center rounded-full rounded-ee-none bg-accent text-on-em shadow-glow [transform:rotate(45deg)] rtl:[transform:rotate(45deg)]">
            <MapPin size={22} className="[transform:rotate(-45deg)]" />
          </div>
        </div>
      </div>

      <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl p-4 sm:inset-x-6 sm:bottom-6 sm:p-5">
        <div className="min-w-0">
          <div className="caps text-[0.7rem] text-accent">{locTitle}</div>
          <div className="mt-0.5 truncate font-display text-[1.35rem] text-ink">{city}</div>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener"
          className="btn-gold inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-small font-medium"
        >
          <MapPin size={15} /> <span className="hidden sm:inline">{pinText}</span>
        </a>
      </div>
    </div>
  );
}

'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import Reveal from '@/components/Reveal';

export default function Visit() {
  const { t, nm } = useLang();
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(t('waGreet'))}`;
  const cards = [
    { icon: '🕐', title: t('hoursTitle'), text: t('hoursLine') },
    { icon: '📍', title: t('locTitle'), text: t('locText') },
    { icon: '💬', title: t('visitWaTitle'), text: t('visitWaText') },
  ];
  return (
    <section id="visit" className="py-14">
      <div className="wrap">
        <Reveal className="mb-9 text-center">
          <div className="mb-1.5 text-sm font-semibold text-green">{t('visitEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('visitTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('visitSub')}</p>
        </Reveal>
        <div className="grid gap-3.5 sm:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <div className="box h-full p-5 text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-btn bg-green-soft text-[1.25rem]">
                  {c.icon}
                </div>
                <b className="mb-1 block text-[0.98rem] text-ink">{c.title}</b>
                <p className="text-[0.86rem] text-muted">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="mt-6 text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex h-11 items-center gap-2 rounded-btn border border-line-strong bg-surface px-6 text-[0.95rem] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-raised"
          >
            💬 {t('ctaWa')} — <span className="num" dir="ltr">{nm(CONFIG.city)}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { Clock, MapPin, MessageCircle } from 'lucide-react';
import BlurFade from '@/components/magic/blur-fade';

export default function Visit() {
  const { t, nm } = useLang();
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(t('waGreet'))}`;
  const cards = [
    { icon: Clock, title: t('hoursTitle'), text: t('hoursLine') },
    { icon: MapPin, title: t('locTitle'), text: t('locText') },
    { icon: MessageCircle, title: t('visitWaTitle'), text: t('visitWaText') },
  ];
  return (
    <section id="visit" className="py-20">
      <div className="wrap">
        <BlurFade className="mb-9 text-center">
          <div className="mb-1.5 text-small font-semibold text-green">{t('visitEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('visitTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('visitSub')}</p>
        </BlurFade>
        <div className="grid gap-3.5 sm:grid-cols-3">
          {cards.map((c, i) => (
            <BlurFade key={c.title} delay={i * 0.09} className="h-full">
              <div className="box h-full p-5 text-center shadow-card transition-shadow hover:shadow-pop">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-sm bg-green-soft text-green">
                  <c.icon size={20} />
                </div>
                <b className="mb-1 block text-h4 text-ink">{c.title}</b>
                <p className="text-small text-muted">{c.text}</p>
              </div>
            </BlurFade>
          ))}
        </div>
        <BlurFade delay={0.2} className="mt-6 text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex h-11 items-center gap-2 rounded-sm border border-line-strong bg-surface px-6 text-body font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-raised"
          >
            <MessageCircle size={16} /> {t('ctaWa')} — <span className="num" dir="ltr">{nm(CONFIG.city)}</span>
          </a>
        </BlurFade>
      </div>
    </section>
  );
}

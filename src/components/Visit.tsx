'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { Clock, MapPin, MessageCircle } from 'lucide-react';
import SectionHead from '@/components/SectionHead';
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
    <section id="visit" className="bg-inset pb-14 pt-16 md:pb-20 md:pt-28">
      <div className="wrap">
        <SectionHead eyebrow={t('visitEyebrow')} title={t('visitTitle')} sub={t('visitSub')} className="mb-12 md:mb-16" />
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {cards.map((c, i) => (
            <BlurFade key={c.title} delay={i * 0.08} className="h-full">
              <div className="text-center">
                <c.icon size={22} strokeWidth={1.25} className="mx-auto mb-4 text-accent" aria-hidden />
                <b className="mb-2 block font-display text-[1.3rem] font-normal text-ink">{c.title}</b>
                <p className="mx-auto max-w-[34ch] text-[0.92rem] leading-[1.9] text-muted">{c.text}</p>
              </div>
            </BlurFade>
          ))}
        </div>
        <BlurFade delay={0.2} className="mt-12 text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex h-12 items-center gap-2 rounded-btn border border-line-strong px-8 text-body text-ink transition-colors hover:border-ink"
          >
            <MessageCircle size={16} strokeWidth={1.5} /> {t('ctaWa')} — <span className="num" dir="ltr">{nm(CONFIG.city)}</span>
          </a>
        </BlurFade>
      </div>
    </section>
  );
}

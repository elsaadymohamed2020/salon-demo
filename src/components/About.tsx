'use client';

import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="py-16 md:py-32">
      <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-24">
        <BlurFade>
          <div className="aspect-[4/5] overflow-hidden bg-raised">
            <img
              src="/images/about-lux.jpg"
              alt={t('aboutTitle')}
              width={1200}
              height={1500}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-baseline gap-3 text-muted">
            <b className="num font-display text-[1.6rem] font-normal text-ink">4.9</b>
            <span className="text-[0.82rem]">{t('stat3')}</span>
          </div>
        </BlurFade>
        <div>
          <SectionHead align="start" eyebrow={t('aboutEyebrow')} title={t('aboutTitle')} sub={t('aboutText')} />
          <BlurFade delay={0.12}>
            <ul className="mt-10 border-t border-line">
              {t('aboutPoints').map((p) => (
                <li key={p} className="border-b border-line py-4 text-body text-ink">
                  {p}
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useLang } from '@/context/LangContext';
import Reveal from '@/components/Reveal';

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="py-14">
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-line">
            <img
              src="/images/about.jpg"
              alt={t('aboutTitle')}
              width={1200}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 start-3 rounded-btn border border-line bg-inset/85 px-4 py-2 backdrop-blur-sm">
              <b className="num text-lg font-semibold text-green">4.9★</b>
              <span className="ms-2 text-xs text-muted">{t('stat3')}</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="mb-1.5 text-sm font-semibold text-green">{t('aboutEyebrow')}</div>
          <h2 className="mb-3 text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('aboutTitle')}</h2>
          <p className="mb-6 max-w-[52ch] text-muted">{t('aboutText')}</p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {t('aboutPoints').map((p) => (
              <li key={p} className="flex items-start gap-2 text-[0.92rem] text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-soft text-[0.7rem] font-bold text-green">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

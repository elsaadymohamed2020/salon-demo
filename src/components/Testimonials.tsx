'use client';

import { useLang } from '@/context/LangContext';
import Reveal from '@/components/Reveal';

export default function Testimonials() {
  const { t } = useLang();
  const list = t('reviews');
  // Two copies of the same list: the marquee animates the track by exactly 50%.
  const doubled = [...list, ...list];
  return (
    <section id="reviews" className="border-y border-line bg-inset py-14">
      <div className="wrap">
        <Reveal className="mb-9 text-center">
          <div className="mb-1.5 text-sm font-semibold text-green">{t('revEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('revTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('revSub')}</p>
        </Reveal>
      </div>
      <Reveal>
        <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="marquee-track">
            {doubled.map((r, i) => (
              <div key={i} className="box w-[290px] shrink-0 p-5 me-3">
                <div className="mb-2 text-[0.85rem] tracking-wide text-amber">★★★★★</div>
                <p className="mb-3 text-[0.9rem] leading-relaxed text-ink">{r.text}</p>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-soft text-[0.8rem] font-bold text-green">
                    {r.name.trim().charAt(0)}
                  </span>
                  <b className="text-[0.85rem] text-muted">{r.name}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

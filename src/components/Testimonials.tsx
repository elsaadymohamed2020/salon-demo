'use client';

import { useLang } from '@/context/LangContext';
import BlurFade from '@/components/magic/blur-fade';
import Marquee from '@/components/magic/marquee';

export default function Testimonials() {
  const { t } = useLang();
  const list = t('reviews');
  return (
    <section id="reviews" className="border-y border-line bg-inset py-20">
      <div className="wrap">
        <BlurFade className="mb-9 text-center">
          <div className="mb-1.5 text-small font-semibold text-green">{t('revEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('revTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('revSub')}</p>
        </BlurFade>
      </div>
      <BlurFade delay={0.1}>
        <Marquee className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {list.map((r, i) => (
            <div key={i} className="box w-[290px] shrink-0 p-5">
              <div className="mb-2 text-small tracking-wide text-amber">★★★★★</div>
              <p className="mb-3 text-body leading-relaxed text-ink">{r.text}</p>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-soft text-small font-bold text-green">
                  {r.name.trim().charAt(0)}
                </span>
                <b className="text-small text-muted">{r.name}</b>
              </div>
            </div>
          ))}
        </Marquee>
      </BlurFade>
    </section>
  );
}

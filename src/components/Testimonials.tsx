'use client';

import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';

export default function Testimonials() {
  const { t } = useLang();
  const list = t('reviews');
  return (
    <section id="reviews" className="py-16 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow={t('revEyebrow')} title={t('revTitle')} sub={t('revSub')} className="mb-12 md:mb-16" />
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          {list.map((r, i) => (
            <BlurFade key={i} delay={(i % 3) * 0.08}>
              <figure className="h-full border-t border-line-strong pt-6">
                <div className="mb-4 text-[0.8rem] tracking-[0.3em] text-accent" aria-label="5/5">★★★★★</div>
                <blockquote className="font-display text-[1.2rem] leading-[1.9] text-ink">{r.text}</blockquote>
                <figcaption className="mt-5 text-[0.82rem] text-subtle">{r.name}</figcaption>
              </figure>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useLang } from '@/context/LangContext';
import BlurFade from '@/components/magic/blur-fade';

export default function Features() {
  const { t } = useLang();
  return (
    <section className="pb-16 md:pb-28">
      <div className="wrap">
        <div className="grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4 md:gap-12">
          {t('feats').map((f, i) => (
            <BlurFade key={f[1]} delay={i * 0.08} className="h-full">
              <div className="text-center">
                <b className="mb-2 block font-display text-[1.25rem] font-normal text-ink">{f[1]}</b>
                <p className="text-[0.9rem] leading-[1.9] text-muted">{f[2]}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

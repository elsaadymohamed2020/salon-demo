'use client';

import { useLang } from '@/context/LangContext';
import BlurFade from '@/components/magic/blur-fade';

export default function Features() {
  const { t } = useLang();
  return (
    <section className="pb-20">
      <div className="wrap">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
          {t('feats').map((f, i) => (
            <BlurFade key={f[1]} delay={i * 0.08} className="h-full">
              <div className="box h-full p-5 text-center shadow-card transition-shadow hover:shadow-pop">
                <div className="mb-2 text-[1.6rem]">{f[0]}</div>
                <b className="mb-1 block text-body text-ink">{f[1]}</b>
                <p className="text-small text-muted">{f[2]}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

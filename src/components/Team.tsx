'use client';

import { useLang } from '@/context/LangContext';
import BlurFade from '@/components/magic/blur-fade';

const IMGS = ['/images/team-1.jpg', '/images/team-2.jpg', '/images/team-3.jpg', '/images/team-4.jpg'];

export default function Team() {
  const { t } = useLang();
  const team = t('team');
  return (
    <section id="team" className="py-20">
      <div className="wrap">
        <BlurFade className="mb-12 text-center">
          <div className="mb-1.5 text-small font-semibold text-green">{t('teamEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('teamTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('teamSub')}</p>
        </BlurFade>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {team.map((m, i) => (
            <BlurFade key={m.name} delay={i * 0.08} className="h-full">
              <figure className="group h-full overflow-hidden rounded-lg border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={IMGS[i]}
                    alt={m.name}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="p-4 text-center">
                  <b className="block text-body font-semibold text-ink">{m.name}</b>
                  <span className="mt-0.5 block text-small text-green">{m.role}</span>
                  <span className="mt-1 block text-caption text-subtle">{m.exp}</span>
                </figcaption>
              </figure>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

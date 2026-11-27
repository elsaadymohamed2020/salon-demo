'use client';

import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';

const IMGS = ['/images/team-1.jpg', '/images/team-2.jpg', '/images/team-3.jpg', '/images/team-4.jpg'];

export default function Team() {
  const { t } = useLang();
  const team = t('team');
  return (
    <section id="team" className="bg-inset py-16 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow={t('teamEyebrow')} title={t('teamTitle')} sub={t('teamSub')} className="mb-14 md:mb-20" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {team.map((m, i) => (
            <BlurFade key={m.name} delay={i * 0.08} className="h-full">
              <figure className="text-center">
                <div className="aspect-[3/4] overflow-hidden rounded-t-[999px] bg-raised">
                  <img
                    src={IMGS[i]}
                    alt={m.name}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="pt-6">
                  <b className="block font-display text-[1.3rem] font-normal leading-[1.5] text-ink">{m.name}</b>
                  <span className="mt-1 block text-[0.82rem] text-accent">{m.role}</span>
                  <span className="mt-1 block text-[0.78rem] text-subtle">{m.exp}</span>
                </figcaption>
              </figure>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

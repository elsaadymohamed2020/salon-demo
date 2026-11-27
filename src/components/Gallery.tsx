'use client';

import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';

const IMGS = [
  { src: '/images/g-hair.jpg', cap: 0 },
  { src: '/images/g-blowdry.jpg', cap: 1 },
  { src: '/images/g-nails.jpg', cap: 2 },
  { src: '/images/g-nails2.jpg', cap: 3 },
  { src: '/images/g-makeup.jpg', cap: 4 },
  { src: '/images/g-facial.jpg', cap: 5 },
  { src: '/images/g-spa.jpg', cap: 6 },
  { src: '/images/g-bride.jpg', cap: 7 },
];

export default function Gallery() {
  const { t, lang } = useLang();
  const caps = t('gal');
  return (
    <section id="gallery" className="bg-inset py-16 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow={t('galEyebrow')} title={t('galTitle')} sub={t('galSub')} className="mb-12 md:mb-16" />
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-12">
          {IMGS.map((img, i) => (
            <BlurFade key={img.src} delay={(i % 4) * 0.06}>
              <figure className="group">
                <div className="aspect-[3/4] overflow-hidden bg-raised">
                  <img
                    src={img.src}
                    alt={caps[img.cap][lang]}
                    width={1000}
                    height={668}
                    loading="lazy"
                    className="h-full w-full object-cover [filter:saturate(0.82)_sepia(0.1)] transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 text-[0.85rem] text-muted">{caps[img.cap][lang]}</figcaption>
              </figure>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

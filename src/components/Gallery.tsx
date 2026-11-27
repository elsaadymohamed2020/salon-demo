'use client';

import { useLang } from '@/context/LangContext';
import Reveal from '@/components/Reveal';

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
    <section id="gallery" className="border-y border-line bg-inset py-14">
      <div className="wrap">
        <Reveal className="mb-9 text-center">
          <div className="mb-1.5 text-sm font-semibold text-green">{t('galEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('galTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('galSub')}</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {IMGS.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 70}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-card border border-line">
                <img
                  src={img.src}
                  alt={caps[img.cap][lang]}
                  width={1000}
                  height={668}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-8 text-[0.8rem] font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {caps[img.cap][lang]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

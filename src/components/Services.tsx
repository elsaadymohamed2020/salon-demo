'use client';

import { useState } from 'react';
import { CATS, SERVICES } from '@/data/services';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import Reveal from '@/components/Reveal';

export default function Services() {
  const { t, nm, fmtPrice } = useLang();
  const { service, chooseService } = useBooking();
  const [activeCat, setActiveCat] = useState('all');
  const list = SERVICES.filter((s) => activeCat === 'all' || s.cat === activeCat);
  const cats = [{ id: 'all', ar: t('all'), en: t('all') }, ...CATS];

  return (
    <section id="services" className="py-14">
      <div className="wrap">
        <Reveal className="mb-9 text-center">
          <div className="mb-1.5 text-sm font-semibold text-green">{t('svcEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('svcTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('svcSub')}</p>
        </Reveal>
        <Reveal className="mb-7 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCat(c.id)}
              className={`rounded-btn border px-4 py-1.5 text-sm transition-colors ${
                activeCat === c.id
                  ? 'border-line-strong bg-raised font-semibold text-ink'
                  : 'border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {nm(c)}
            </button>
          ))}
        </Reveal>
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 70} className="h-full">
              <button
                type="button"
                onClick={() => chooseService(s.id, true)}
                className={`group relative block h-full w-full overflow-hidden rounded-card border text-start transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_36px_rgb(0_0_0/0.4)] active:scale-[0.98] ${
                  service?.id === s.id
                    ? 'border-green ring-2 ring-green/50'
                    : 'border-line hover:border-line-strong'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={s.img}
                    alt={nm(s)}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                </div>
                {s.badge && (
                  <span className="absolute end-2.5 top-2.5 rounded-full bg-amber-soft/95 px-2.5 py-0.5 text-[0.68rem] font-semibold text-amber backdrop-blur-sm">
                    {nm(s.badge)}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pb-3 pt-12">
                  <h3 className="text-[0.95rem] font-semibold text-white">{nm(s)}</h3>
                  <div className="mt-0.5 flex items-baseline justify-between gap-2">
                    <span className="num text-[0.72rem] text-white/70">⏱ {s.dur} {t('min')}</span>
                    <b className="num text-[1.02rem] font-semibold text-[#7ee2a8]">{fmtPrice(s.price)}</b>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

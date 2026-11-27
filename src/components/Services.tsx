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
        <div className="mb-7 flex flex-wrap justify-center gap-2">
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
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3.5">
          {list.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => chooseService(s.id, true)}
              className={`relative rounded-card border bg-surface p-5 text-start transition-all duration-300 ease-out hover:-translate-y-1 hover:border-green/60 hover:shadow-[0_10px_30px_rgb(0_0_0/0.28)] ${
                service?.id === s.id ? 'border-green' : 'border-line'
              }`}
            >
              {s.badge && (
                <span className="absolute end-3 top-3 rounded-full bg-amber-soft px-2.5 py-0.5 text-[0.68rem] font-semibold text-amber">
                  {nm(s.badge)}
                </span>
              )}
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-btn bg-green-soft text-[1.25rem]">
                {s.icon}
              </div>
              <h3 className="mb-0.5 text-[0.98rem] font-semibold text-ink">{nm(s)}</h3>
              <div className="num text-xs text-subtle">⏱ {s.dur} {t('min')}</div>
              <div className="num mt-2 text-[1.05rem] font-semibold text-green">{fmtPrice(s.price)}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useLang } from '@/context/LangContext';

export default function Features() {
  const { t } = useLang();
  return (
    <section className="pb-14">
      <div className="wrap">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
          {t('feats').map((f) => (
            <div key={f[1]} className="box p-5 text-center">
              <div className="mb-2 text-[1.6rem]">{f[0]}</div>
              <b className="mb-1 block text-[0.95rem] text-ink">{f[1]}</b>
              <p className="text-[0.83rem] text-muted">{f[2]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { nextOpenSlot } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useMounted } from '@/lib/useMounted';

export default function Hero() {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const mounted = useMounted();
  const ns = mounted ? nextOpenSlot() : null;
  const pops = SERVICES.filter((s) => s.pop);
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(t('waGreet'))}`;

  return (
    <header className="glow relative overflow-hidden py-14 md:py-16">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
        <div className="text-center md:text-start">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-soft px-3.5 py-1 text-xs font-semibold text-green">
            {t('eyebrow')}
          </span>
          <h1 className="mb-3.5 text-[clamp(1.9rem,5vw,2.9rem)] font-bold text-ink">
            {t('heroTitle1')} <em className="not-italic text-green">{t('heroTitleEm')}</em>
            <br />
            {t('heroTitle2')}
          </h1>
          <p className="mx-auto mb-7 max-w-[46ch] text-[1.02rem] text-muted md:mx-0">{t('lead')}</p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#booking"
              className="inline-flex h-11 items-center gap-2 rounded-btn bg-green-em px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-green"
            >
              {t('ctaBook')}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex h-11 items-center gap-2 rounded-btn border border-line-strong bg-surface px-6 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-raised"
            >
              💬 {t('ctaWa')}
            </a>
          </div>
          <div className="mt-9 flex justify-center gap-8 md:justify-start">
            <div>
              <b className="num block text-xl font-semibold text-ink">+8</b>
              <span className="text-xs text-subtle">{t('stat1')}</span>
            </div>
            <div>
              <b className="num block text-xl font-semibold text-ink">+2,400</b>
              <span className="text-xs text-subtle">{t('stat2')}</span>
            </div>
            <div>
              <b className="num block text-xl font-semibold text-ink">4.9★</b>
              <span className="text-xs text-subtle">{t('stat3')}</span>
            </div>
          </div>
        </div>

        <div className="box mx-auto w-full max-w-[360px] p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-soft text-[1.2rem]">
              💇‍♀️
            </div>
            <div>
              <b className="block text-[0.95rem] text-ink">{t('cardTitle')}</b>
              <small className="text-subtle">{t('cardSub')}</small>
            </div>
          </div>
          <div className="mb-3 rounded-btn bg-green-soft px-3.5 py-2.5 text-[0.88rem] text-green">
            {ns ? (
              <>
                {t('cardTitle')}: <b className="num">{fmtDate(ns.d)} — {ns.s.label}</b>
              </>
            ) : (
              '…'
            )}
          </div>
          <div className="flex justify-between py-1.5 text-[0.86rem]">
            <b className="text-ink">{t('popular')}</b>
          </div>
          {pops.map((s) => (
            <div key={s.id} className="flex justify-between border-b border-dashed border-line px-0.5 py-2 text-[0.86rem] last:border-none">
              <span className="text-muted">{s.icon} {nm(s)}</span>
              <b className="num text-ink">{fmtPrice(s.price)}</b>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

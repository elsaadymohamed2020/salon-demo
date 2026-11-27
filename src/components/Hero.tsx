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
    <header className="relative overflow-hidden">
      <div className="hero-media" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div className="text-center md:text-start">
          <span
            className="hero-anim mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-inset/70 px-3.5 py-1 text-xs font-semibold text-green backdrop-blur-sm"
            style={{ animationDelay: '60ms' }}
          >
            {t('eyebrow')}
          </span>
          <h1
            className="hero-anim mb-3.5 text-[clamp(2rem,5.2vw,3.1rem)] font-bold text-ink"
            style={{ animationDelay: '160ms' }}
          >
            {t('heroTitle1')} <em className="not-italic text-green">{t('heroTitleEm')}</em>
            <br />
            {t('heroTitle2')}
          </h1>
          <p
            className="hero-anim mx-auto mb-7 max-w-[46ch] text-[1.02rem] text-muted md:mx-0"
            style={{ animationDelay: '280ms' }}
          >
            {t('lead')}
          </p>
          <div
            className="hero-anim flex flex-wrap justify-center gap-3 md:justify-start"
            style={{ animationDelay: '400ms' }}
          >
            <a
              href="#booking"
              className="inline-flex h-11 items-center gap-2 rounded-btn bg-green-em px-6 text-[0.95rem] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green hover:shadow-[0_8px_24px_rgb(var(--green-em)/0.4)]"
            >
              {t('ctaBook')}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex h-11 items-center gap-2 rounded-btn border border-line-strong bg-inset/70 px-6 text-[0.95rem] font-semibold text-ink backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-raised"
            >
              💬 {t('ctaWa')}
            </a>
          </div>
          <div
            className="hero-anim mt-9 flex justify-center gap-8 md:justify-start"
            style={{ animationDelay: '520ms' }}
          >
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

        <div
          className="hero-anim box mx-auto w-full max-w-[360px] bg-inset/85 p-5 shadow-[0_16px_50px_rgb(0_0_0/0.35)] backdrop-blur-md"
          style={{ animationDelay: '360ms' }}
        >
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

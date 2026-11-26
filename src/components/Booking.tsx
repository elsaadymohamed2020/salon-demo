'use client';

import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { fmtMinutes } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import { useMounted } from '@/lib/useMounted';

export default function Booking() {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const mounted = useMounted();
  const b = useBooking();

  return (
    <section id="booking" className="pb-14">
      <div className="wrap">
        <div className="rounded-card border border-line bg-inset px-4 py-10 sm:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('bookTitle')}</h2>
            <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('bookSub')}</p>
          </div>

          <div className="mb-7 flex flex-wrap justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                  b.step === n && !b.confirmed
                    ? 'border-green-em bg-green-em text-white'
                    : 'border-line text-subtle'
                }`}
              >
                <span
                  className={`num flex h-5 w-5 items-center justify-center rounded-full text-[0.7rem] ${
                    b.step === n && !b.confirmed ? 'bg-white/20 text-white' : 'bg-raised text-muted'
                  }`}
                >
                  {n}
                </span>
                {t(`step${n}` as 'step1')}
              </span>
            ))}
          </div>

          <div className="box mx-auto max-w-[640px] p-5 sm:p-6">
            {b.confirmed ? (
              <div className="py-3 text-center">
                <div className="mx-auto mb-3.5 flex h-16 w-16 items-center justify-center rounded-full bg-green-soft text-[1.8rem] text-green">
                  ✓
                </div>
                <h3 className="mb-1 text-lg font-semibold text-ink">{t('doneTitle')}</h3>
                <p className="mb-4 text-[0.88rem] text-muted">{t('doneText')}</p>
                <div className="mb-4 rounded-btn border border-line bg-inset p-4 text-start">
                  <SummaryRow label={t('svc')} value={`${b.service!.icon} ${nm(b.service!)}`} />
                  <SummaryRow label={t('dt')} value={b.confirmed.when} />
                  <SummaryRow label={t('price')} value={fmtPrice(b.service!.price)} last />
                </div>
                <a
                  href={b.confirmed.waUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-11 items-center gap-2 rounded-btn bg-green-em px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-green"
                >
                  💬 {t('sendWa')}
                </a>
                <div>
                  <button
                    type="button"
                    onClick={b.resetBooking}
                    className="mt-3 h-10 rounded-btn border border-line-strong px-5 text-[0.88rem] font-semibold text-muted transition-colors hover:bg-raised hover:text-ink"
                  >
                    {t('newBooking')}
                  </button>
                </div>
                <p className="mt-3.5 text-[0.72rem] text-subtle">{t('demoNote')}</p>
              </div>
            ) : b.step === 1 ? (
              <div>
                <h3 className="mb-1 text-[1.02rem] font-semibold text-ink">{t('pickService')}</h3>
                <div className="mb-4 text-[0.83rem] text-muted">{t('pickServiceHint')}</div>
                <div className="slim-scroll flex max-h-[340px] flex-col gap-2 overflow-auto pe-1">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => b.chooseService(s.id)}
                      className={`flex w-full items-center justify-between gap-2.5 rounded-btn border px-4 py-2.5 text-start transition-colors ${
                        b.service?.id === s.id
                          ? 'border-green bg-green-soft'
                          : 'border-line bg-canvas hover:border-line-strong'
                      }`}
                    >
                      <span>
                        <b className="block text-[0.92rem] text-ink">{s.icon} {nm(s)}</b>
                        <small className="num text-[0.75rem] text-subtle">⏱ {s.dur} {t('min')}</small>
                      </span>
                      <span className="num whitespace-nowrap font-semibold text-green">{fmtPrice(s.price)}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-5 flex justify-between gap-2.5">
                  <span />
                  <button
                    type="button"
                    disabled={!b.service}
                    onClick={() => b.goStep(2)}
                    className="h-10 rounded-btn bg-green-em px-6 text-[0.9rem] font-semibold text-white transition-colors hover:bg-green disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t('next')}
                  </button>
                </div>
              </div>
            ) : b.step === 2 ? (
              <div>
                <h3 className="mb-1 text-[1.02rem] font-semibold text-ink">{t('pickDate')}</h3>
                <div className="mb-4 text-[0.83rem] text-muted">
                  {b.service!.icon} {nm(b.service!)} — <span className="num">{fmtPrice(b.service!.price)}</span>
                </div>
                <div className="slim-scroll mb-4 flex gap-2 overflow-x-auto pb-2">
                  {b.dates.map((d, i) => (
                    <button
                      key={d.toDateString()}
                      type="button"
                      onClick={() => b.pickDate(i)}
                      className={`min-w-16 shrink-0 rounded-btn border px-1.5 py-2 text-center transition-colors ${
                        b.dateIdx === i
                          ? 'border-green bg-green-soft'
                          : 'border-line bg-canvas hover:border-line-strong'
                      }`}
                    >
                      <small className="block text-[0.68rem] text-subtle">{fmtDate(d).split(' ')[0]}</small>
                      <b className="num block text-[1.02rem] text-ink">{d.getDate()}</b>
                      <small className="block text-[0.68rem] text-subtle">{t('months')[d.getMonth()]}</small>
                    </button>
                  ))}
                </div>
                <h3 className="mb-2 mt-1.5 text-[1.02rem] font-semibold text-ink">{t('pickTime')}</h3>
                {mounted ? (
                  <div dir="ltr" className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-2">
                    {b.slots.map((s) => (
                      <button
                        key={s.m}
                        type="button"
                        disabled={s.booked}
                        onClick={() => b.pickSlot(s.m)}
                        className={`num rounded-btn border px-1 py-2 text-center text-[0.83rem] font-semibold transition-colors ${
                          s.booked
                            ? 'cursor-not-allowed border-line bg-inset text-subtle opacity-40 line-through'
                            : b.slot === s.m
                              ? 'border-green-em bg-green-em text-white'
                              : 'border-line bg-canvas text-ink hover:border-line-strong'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-subtle">…</div>
                )}
                <div className="mt-5 flex justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => b.goStep(1)}
                    className="h-10 rounded-btn border border-line-strong px-5 text-[0.9rem] font-semibold text-muted transition-colors hover:bg-raised hover:text-ink"
                  >
                    {t('back')}
                  </button>
                  <button
                    type="button"
                    disabled={b.slot == null}
                    onClick={() => b.goStep(3)}
                    className="h-10 rounded-btn bg-green-em px-6 text-[0.9rem] font-semibold text-white transition-colors hover:bg-green disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t('next')}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="mb-1 text-[1.02rem] font-semibold text-ink">{t('yourData')}</h3>
                <div className="mb-4 text-[0.83rem] text-muted">{t('summary')}</div>
                <div className="mb-4 rounded-btn border border-line bg-inset p-4">
                  <SummaryRow label={t('svc')} value={`${b.service!.icon} ${nm(b.service!)}`} />
                  <SummaryRow
                    label={t('dt')}
                    value={`${fmtDate(b.dates[b.dateIdx] ?? b.dates[0])} — ${b.slot != null ? fmtMinutes(b.slot) : ''}`}
                  />
                  <SummaryRow label={t('price')} value={fmtPrice(b.service!.price)} last />
                </div>
                <div className="mb-4 flex items-start gap-2.5 rounded-btn border border-amber/25 bg-amber-soft px-3.5 py-3 text-[0.82rem] text-amber">
                  💳 <span>{nm(CONFIG.depositNote)}</span>
                </div>
                <div className="mb-3.5">
                  <label className="mb-1.5 block text-[0.82rem] font-semibold text-ink">{t('nameLabel')}</label>
                  <input
                    value={b.name}
                    onChange={(e) => b.setName(e.target.value)}
                    placeholder={t('namePh')}
                    className="field"
                  />
                  {b.errs.name && <span className="mt-1 block text-xs text-red">{t('errName')}</span>}
                </div>
                <div className="mb-3.5">
                  <label className="mb-1.5 block text-[0.82rem] font-semibold text-ink">{t('phoneLabel')}</label>
                  <input
                    dir="ltr"
                    inputMode="numeric"
                    value={b.phone}
                    onChange={(e) => b.setPhone(e.target.value)}
                    placeholder={t('phonePh')}
                    className="field text-end"
                  />
                  {b.errs.phone && <span className="mt-1 block text-xs text-red">{t('errPhone')}</span>}
                </div>
                <div className="mt-5 flex justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => b.goStep(2)}
                    className="h-10 rounded-btn border border-line-strong px-5 text-[0.9rem] font-semibold text-muted transition-colors hover:bg-raised hover:text-ink"
                  >
                    {t('back')}
                  </button>
                  <button
                    type="button"
                    onClick={b.confirmBooking}
                    className="h-10 rounded-btn bg-green-em px-6 text-[0.9rem] font-semibold text-white transition-colors hover:bg-green"
                  >
                    {t('confirmBtn')} ✓
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 py-2 text-[0.86rem] ${last ? '' : 'border-b border-dashed border-line'}`}>
      <span className="text-muted">{label}</span>
      <b className="num text-ink">{value}</b>
    </div>
  );
}

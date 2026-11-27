'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, CreditCard, MessageCircle } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { fmtMinutes } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import { useMounted } from '@/lib/useMounted';
import { Button } from '@/components/ui/button';
import BlurFade from '@/components/magic/blur-fade';

export default function Booking() {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const mounted = useMounted();
  const b = useBooking();

  return (
    <section id="booking" className="py-20">
      <div className="wrap">
        <div className="rounded-xl border border-line bg-inset px-4 py-12 sm:px-8">
          <BlurFade className="mb-8 text-center">
            <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('bookTitle')}</h2>
            <p className="mx-auto mt-2 max-w-[52ch] text-muted">{t('bookSub')}</p>
          </BlurFade>

          <div className="mb-7 flex flex-wrap justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-caption font-semibold transition-colors ${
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

          <div className="box mx-auto max-w-[640px] p-5 shadow-card sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={b.confirmed ? 'done' : `step-${b.step}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {b.confirmed ? (
                  <div className="py-3 text-center">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
                      className="mx-auto mb-3.5 flex h-16 w-16 items-center justify-center rounded-full bg-green-soft text-green"
                    >
                      <Check size={30} strokeWidth={3} />
                    </motion.div>
                    <h3 className="mb-1 text-h4 font-semibold text-ink">{t('doneTitle')}</h3>
                    <p className="mb-4 text-small text-muted">{t('doneText')}</p>
                    <div className="mb-4 rounded-sm border border-line bg-inset p-4 text-start">
                      <SummaryRow label={t('svc')} value={`${b.service!.icon} ${nm(b.service!)}`} />
                      <SummaryRow label={t('dt')} value={b.confirmed.when} />
                      <SummaryRow label={t('price')} value={fmtPrice(b.service!.price)} last />
                    </div>
                    <Button className="w-full sm:w-auto" onClick={() => window.open(b.confirmed!.waUrl, '_blank', 'noopener')}>
                      <MessageCircle size={16} /> {t('sendWa')}
                    </Button>
                    <div>
                      <Button variant="outline" size="sm" className="mt-3" onClick={b.resetBooking}>
                        {t('newBooking')}
                      </Button>
                    </div>
                    <p className="mt-3.5 text-caption text-subtle">{t('demoNote')}</p>
                  </div>
                ) : b.step === 1 ? (
                  <div>
                    <h3 className="mb-1 text-h4 font-semibold text-ink">{t('pickService')}</h3>
                    <div className="mb-4 text-small text-muted">{t('pickServiceHint')}</div>
                    <div className="slim-scroll flex max-h-[340px] flex-col gap-2 overflow-auto pe-1">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => b.chooseService(s.id)}
                          className={`flex w-full items-center justify-between gap-2.5 rounded-sm border px-4 py-2.5 text-start transition-colors ${
                            b.service?.id === s.id
                              ? 'border-green bg-green-soft'
                              : 'border-line bg-canvas hover:border-line-strong'
                          }`}
                        >
                          <span>
                            <b className="block text-body text-ink">{s.icon} {nm(s)}</b>
                            <small className="num text-caption text-subtle">⏱ {s.dur} {t('min')}</small>
                          </span>
                          <span className="num whitespace-nowrap font-semibold text-green">{fmtPrice(s.price)}</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-5 flex justify-between gap-2.5">
                      <span />
                      <Button disabled={!b.service} onClick={() => b.goStep(2)}>
                        {t('next')}
                      </Button>
                    </div>
                  </div>
                ) : b.step === 2 ? (
                  <div>
                    <h3 className="mb-1 text-h4 font-semibold text-ink">{t('pickDate')}</h3>
                    <div className="mb-4 text-small text-muted">
                      {b.service!.icon} {nm(b.service!)} — <span className="num">{fmtPrice(b.service!.price)}</span>
                    </div>
                    <div className="slim-scroll mb-4 flex gap-2 overflow-x-auto pb-2">
                      {b.dates.map((d, i) => (
                        <button
                          key={d.toDateString()}
                          type="button"
                          onClick={() => b.pickDate(i)}
                          className={`min-w-16 shrink-0 rounded-sm border px-1.5 py-2 text-center transition-colors ${
                            b.dateIdx === i
                              ? 'border-green bg-green-soft'
                              : 'border-line bg-canvas hover:border-line-strong'
                          }`}
                        >
                          <small className="block text-[0.68rem] text-subtle">{fmtDate(d).split(' ')[0]}</small>
                          <b className="num block text-h4 text-ink">{d.getDate()}</b>
                          <small className="block text-[0.68rem] text-subtle">{t('months')[d.getMonth()]}</small>
                        </button>
                      ))}
                    </div>
                    <h3 className="mb-2 mt-1.5 text-h4 font-semibold text-ink">{t('pickTime')}</h3>
                    {mounted ? (
                      <div dir="ltr" className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-2">
                        {b.slots.map((s) => (
                          <button
                            key={s.m}
                            type="button"
                            disabled={s.booked}
                            onClick={() => b.pickSlot(s.m)}
                            className={`num rounded-sm border px-1 py-2 text-center text-small font-semibold transition-colors ${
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
                      <Button variant="outline" onClick={() => b.goStep(1)}>
                        {t('back')}
                      </Button>
                      <Button disabled={b.slot == null} onClick={() => b.goStep(3)}>
                        {t('next')}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="mb-1 text-h4 font-semibold text-ink">{t('yourData')}</h3>
                    <div className="mb-4 text-small text-muted">{t('summary')}</div>
                    <div className="mb-4 rounded-sm border border-line bg-inset p-4">
                      <SummaryRow label={t('svc')} value={`${b.service!.icon} ${nm(b.service!)}`} />
                      <SummaryRow
                        label={t('dt')}
                        value={`${fmtDate(b.dates[b.dateIdx] ?? b.dates[0])} — ${b.slot != null ? fmtMinutes(b.slot) : ''}`}
                      />
                      <SummaryRow label={t('price')} value={fmtPrice(b.service!.price)} last />
                    </div>
                    <div className="mb-4 flex items-start gap-2.5 rounded-sm border border-amber/25 bg-amber-soft px-3.5 py-3 text-small text-amber">
                      <CreditCard size={16} className="mt-0.5 shrink-0" /> <span>{nm(CONFIG.depositNote)}</span>
                    </div>
                    <div className="mb-3.5">
                      <label className="mb-1.5 block text-small font-semibold text-ink">{t('nameLabel')}</label>
                      <input
                        value={b.name}
                        onChange={(e) => b.setName(e.target.value)}
                        placeholder={t('namePh')}
                        className="field"
                      />
                      {b.errs.name && <span className="mt-1 block text-caption text-red">{t('errName')}</span>}
                    </div>
                    <div className="mb-3.5">
                      <label className="mb-1.5 block text-small font-semibold text-ink">{t('phoneLabel')}</label>
                      <input
                        dir="ltr"
                        inputMode="numeric"
                        value={b.phone}
                        onChange={(e) => b.setPhone(e.target.value)}
                        placeholder={t('phonePh')}
                        className="field text-end"
                      />
                      {b.errs.phone && <span className="mt-1 block text-caption text-red">{t('errPhone')}</span>}
                    </div>
                    <div className="mt-5 flex justify-between gap-2.5">
                      <Button variant="outline" onClick={() => b.goStep(2)}>
                        {t('back')}
                      </Button>
                      <Button onClick={b.confirmBooking}>{t('confirmBtn')} <Check size={16} /></Button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 py-2 text-small ${last ? '' : 'border-b border-dashed border-line'}`}>
      <span className="text-muted">{label}</span>
      <b className="num text-ink">{value}</b>
    </div>
  );
}

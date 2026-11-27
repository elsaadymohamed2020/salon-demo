'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  Check,
  Clock,
  LayoutDashboard,
  Star,
  CreditCard,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  Sunrise,
  Ticket,
  Timer,
  User,
} from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { CATS, type Service } from '@/data/services';
import { staffById } from '@/data/staff';
import { staffFor } from '@/lib/availability';
import { useStore } from '@/store/salon-store';
import { bestOffer, offerLabel } from '@/lib/campaigns';
import { toISO } from '@/lib/dates';
import { fmtMinutes } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import { useMounted } from '@/lib/useMounted';
import { Button } from '@/components/ui/button';
import SectionHead from '@/components/SectionHead';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

/* Builds and downloads an .ics file so the confirmed slot lands in the client's calendar. */
function downloadIcs(service: Service, start: Date, title: string, location: string) {
  const pad = (n: number) => String(n).padStart(2, '0');
  const local = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const esc = (s: string) => s.replace(/[,;\\]/g, (m) => `\\${m}`);
  const end = new Date(start.getTime() + service.dur * 60000);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Salon Demo//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${start.getTime()}-${service.id}@salon-demo`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${local(start)}`,
    `DTEND:${local(end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'appointment.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export default function Booking() {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const mounted = useMounted();
  const b = useBooking();
  const store = useStore();
  const [bcat, setBcat] = useState('all');
  const charged = b.offer ? b.offer.price : b.service?.price ?? 0;
  const stylist = b.confirmed ? staffById(b.confirmed.staffId) : b.staffId !== 'any' ? staffById(b.staffId) : undefined;

  const current = b.confirmed ? 4 : b.step;
  const steps = [t('step1'), t('step2'), t('step3')];
  const date = b.dates[b.dateIdx] ?? b.dates[0];
  const start = (() => {
    if (b.slot == null || !date) return null;
    const d = new Date(date);
    d.setHours(Math.floor(b.slot / 60), b.slot % 60, 0, 0);
    return d;
  })();

  const groups = [
    { key: 'morning', label: t('morning'), Icon: Sunrise, slots: b.slots.filter((s) => s.m < 12 * 60) },
    { key: 'afternoon', label: t('afternoon'), Icon: Sun, slots: b.slots.filter((s) => s.m >= 12 * 60 && s.m < 17 * 60) },
    { key: 'evening', label: t('evening'), Icon: Moon, slots: b.slots.filter((s) => s.m >= 17 * 60) },
  ];
  const svcList = store.services.filter((s) => bcat === 'all' || s.cat === bcat);

  return (
    <section id="booking" className="relative overflow-hidden py-24 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_30%,rgb(var(--accent)/0.10),transparent_70%)]"
      />
      <div className="wrap relative">
        <SectionHead eyebrow={t('bookEyebrow')} title={t('bookTitle')} em={t('bookEm')} sub={t('bookSub')} className="mb-14 md:mb-20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1, ease: EASE }}
          className="hairline-frame mx-auto max-w-[1100px] rounded-[30px] bg-surface p-2.5 shadow-float sm:p-3"
        >
          <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-[minmax(0,1fr)_360px]">
            {/* ---------- Steps ---------- */}
            <div className="min-w-0 rounded-[22px] bg-canvas/70 p-5 sm:p-8 md:p-10">
              <Stepper steps={steps} current={current} onGo={(n) => !b.confirmed && b.goStep(n)} />

              {b.service && !b.confirmed && (
                <div className="mb-7 flex items-center gap-3 rounded-2xl border border-line bg-surface p-2.5 pe-4 lg:hidden">
                  <img src={b.service.img} alt="" width={96} height={96} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <b className="block truncate text-small text-ink">{nm(b.service)}</b>
                    <span className="num text-caption text-subtle">
                      {start ? `${fmtDate(date)} — ${fmtMinutes(b.slot!)}` : `${b.service.dur} ${t('min')}`}
                    </span>
                  </div>
                  <b className="num whitespace-nowrap text-small text-accent">{fmtPrice(charged)}</b>
                </div>
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={b.confirmed ? 'done' : `step-${b.step}`}
                  initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {b.confirmed && b.service ? (
                    <Done
                      dashHref={`/admin/calendar?date=${toISO(date)}&appt=${b.confirmed.apptId}`}
                      onWa={() => window.open(b.confirmed!.waUrl, '_blank', 'noopener')}
                      onCal={() => start && downloadIcs(b.service!, start, `${nm(b.service!)} — ${nm(CONFIG.salonName)}`, nm(CONFIG.city))}
                      onNew={() => {
                        setBcat('all');
                        b.resetBooking();
                      }}
                      rows={[
                        [t('svc'), nm(b.service)],
                        [t('dt'), b.confirmed.when],
                        [t('stylistLbl'), stylist ? nm(stylist.name) : '—'],
                        [t('price'), fmtPrice(charged)],
                      ]}
                    />
                  ) : b.step === 1 ? (
                    <div>
                      <StepTitle title={t('pickService')} hint={t('pickServiceHint')} />
                      <div className="no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1">
                        {[{ id: 'all', ar: t('all'), en: t('all') }, ...CATS].map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setBcat(c.id)}
                            className={cn(
                              'shrink-0 rounded-full border px-4 py-1.5 text-caption transition-colors',
                              bcat === c.id ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:border-line-strong hover:text-ink',
                            )}
                          >
                            {nm(c)}
                          </button>
                        ))}
                      </div>
                      <div className="slim-scroll grid max-h-[440px] gap-2.5 overflow-y-auto p-1 pe-2 sm:grid-cols-2">
                        {svcList.map((s) => {
                          const sel = b.service?.id === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => b.chooseService(s.id)}
                              onDoubleClick={() => {
                                b.chooseService(s.id);
                                b.goStep(2);
                              }}
                              aria-pressed={sel}
                              className={cn(
                                'group relative flex items-center gap-3.5 rounded-2xl border p-2.5 pe-4 text-start transition-all duration-300',
                                sel ? 'border-accent bg-accent-soft shadow-glow' : 'border-line bg-surface/60 hover:border-line-strong',
                              )}
                            >
                              <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-raised">
                                <img src={s.img} alt="" width={128} height={128} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <b className="block text-[0.92rem] font-medium leading-snug text-ink">{nm(s)}</b>
                                <span className="num mt-1 flex items-center gap-1 text-caption text-subtle">
                                  <Clock size={11} strokeWidth={1.5} /> {s.dur} {t('min')}
                                </span>
                              </span>
                              {(() => {
                                const o = bestOffer(s, store.campaigns);
                                return (
                                  <span className="num flex flex-col items-end whitespace-nowrap leading-tight">
                                    {o && <span className="text-[0.68rem] text-subtle line-through">{fmtPrice(s.price)}</span>}
                                    <span className="text-small font-medium text-accent">{fmtPrice(o ? o.price : s.price)}</span>
                                  </span>
                                );
                              })()}
                              <AnimatePresence>
                                {sel && (
                                  <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                                    className="absolute -top-1.5 end-[-0.375rem] flex h-6 w-6 items-center justify-center rounded-full bg-sel text-on-sel"
                                  >
                                    <Check size={13} strokeWidth={3} />
                                  </motion.span>
                                )}
                              </AnimatePresence>
                            </button>
                          );
                        })}
                      </div>
                      <StepNav>
                        <span />
                        <Button disabled={!b.service} onClick={() => b.goStep(2)} className="px-8">
                          {t('next')} <ArrowRight size={16} className="rtl:-scale-x-100" />
                        </Button>
                      </StepNav>
                    </div>
                  ) : b.step === 2 ? (
                    <div>
                      <StepTitle title={t('pickStylist')} />
                      <div className="no-scrollbar -mx-1 mb-8 flex gap-2.5 overflow-x-auto px-1 pb-1">
                        {[{ id: 'any' as const }, ...(b.service ? staffFor(b.service) : [])].map((st) => {
                          const sel = b.staffId === st.id;
                          const person = st.id === 'any' ? null : staffById(st.id);
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => b.pickStaff(st.id)}
                              aria-pressed={sel}
                              className={cn(
                                'flex shrink-0 items-center gap-3 rounded-full border py-1.5 pe-4 ps-1.5 text-start transition-colors duration-300',
                                sel ? 'border-sel bg-sel text-on-sel' : 'border-line text-ink hover:border-line-strong',
                              )}
                            >
                              {person ? (
                                <img src={person.img} alt="" width={80} height={80} className="h-10 w-10 rounded-full object-cover" />
                              ) : (
                                <span className={cn('flex h-10 w-10 items-center justify-center rounded-full', sel ? 'bg-on-sel/15' : 'bg-accent-soft text-accent')}>
                                  <Star size={16} strokeWidth={1.6} />
                                </span>
                              )}
                              <span>
                                <b className="block whitespace-nowrap text-small font-medium">{person ? nm(person.name) : t('anyStylist')}</b>
                                <span className={cn('num block text-[0.7rem]', sel ? 'opacity-75' : 'text-subtle')}>
                                  {person ? `★ ${person.rating} · ${nm(person.role)}` : t('anyHint')}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <StepTitle title={t('pickDate')} />
                      <div className="no-scrollbar -mx-1 mb-8 flex gap-2.5 overflow-x-auto px-1 pb-1">
                        {b.dates.map((d, i) => {
                          const sel = b.dateIdx === i;
                          return (
                            <button
                              key={d.toDateString()}
                              type="button"
                              onClick={() => b.pickDate(i)}
                              className={cn(
                                'relative flex w-[74px] shrink-0 flex-col items-center rounded-2xl border py-3 transition-colors duration-300',
                                sel ? 'border-sel text-on-sel' : 'border-line text-ink hover:border-line-strong',
                              )}
                            >
                              {sel && (
                                <motion.span
                                  layoutId="date-pill"
                                  className="absolute inset-0 rounded-2xl bg-sel"
                                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                />
                              )}
                              <span className={cn('relative text-[0.68rem]', sel ? 'opacity-80' : 'text-subtle')}>{fmtDate(d).split(' ')[0]}</span>
                              <span className="num relative font-display text-[1.7rem] leading-tight">{d.getDate()}</span>
                              <span className={cn('relative text-[0.68rem]', sel ? 'opacity-80' : 'text-subtle')}>{t('months')[d.getMonth()]}</span>
                            </button>
                          );
                        })}
                      </div>

                      <StepTitle title={t('pickTime')} />
                      {mounted ? (
                        b.slots.some((s) => !s.booked) ? (
                          <div className="space-y-6">
                            {groups.map(
                              (g) =>
                                g.slots.length > 0 && (
                                  <div key={g.key}>
                                    <div className="mb-2.5 flex items-center gap-2 text-caption text-subtle">
                                      <g.Icon size={14} strokeWidth={1.5} className="text-accent" /> {g.label}
                                    </div>
                                    <div className="grid grid-cols-[repeat(auto-fill,minmax(78px,1fr))] gap-2">
                                      {g.slots.map((s) => {
                                        const sel = b.slot === s.m;
                                        return (
                                          <button
                                            key={s.m}
                                            type="button"
                                            disabled={s.booked}
                                            onClick={() => b.pickSlot(s.m)}
                                            className={cn(
                                              'num relative rounded-xl border py-2.5 text-center text-small font-medium transition-colors duration-300',
                                              s.booked
                                                ? 'cursor-not-allowed border-dashed border-line text-subtle/60 line-through'
                                                : sel
                                                  ? 'border-sel text-on-sel'
                                                  : 'border-line text-ink hover:border-accent hover:text-accent',
                                            )}
                                          >
                                            {sel && (
                                              <motion.span
                                                layoutId="slot-pill"
                                                className="absolute inset-0 rounded-xl bg-sel"
                                                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                                              />
                                            )}
                                            <span className="relative">{s.label}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ),
                            )}
                          </div>
                        ) : (
                          <div className="rounded-2xl border border-dashed border-line-strong py-10 text-center text-small text-muted">
                            {t('noSlots')}
                          </div>
                        )
                      ) : (
                        <div className="py-8 text-center text-subtle">…</div>
                      )}
                      <StepNav>
                        <Button variant="outline" onClick={() => b.goStep(1)}>
                          {t('back')}
                        </Button>
                        <Button disabled={b.slot == null} onClick={() => b.goStep(3)} className="px-8">
                          {t('next')} <ArrowRight size={16} className="rtl:-scale-x-100" />
                        </Button>
                      </StepNav>
                    </div>
                  ) : (
                    <div>
                      <StepTitle title={t('yourData')} hint={t('summary')} />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FloatField
                          icon={<User size={16} strokeWidth={1.5} />}
                          label={t('nameLabel')}
                          placeholder={t('namePh')}
                          value={b.name}
                          onChange={b.setName}
                          error={b.errs.name ? t('errName') : undefined}
                          autoComplete="name"
                        />
                        <FloatField
                          icon={<Phone size={16} strokeWidth={1.5} />}
                          label={t('phoneLabel')}
                          placeholder={t('phonePh')}
                          value={b.phone}
                          onChange={b.setPhone}
                          error={b.errs.phone ? t('errPhone') : undefined}
                          ltr
                          inputMode="tel"
                          autoComplete="tel"
                        />
                      </div>
                      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-accent/25 bg-accent-soft px-4 py-3.5 text-small text-accent">
                        <CreditCard size={17} strokeWidth={1.5} className="mt-0.5 shrink-0" />
                        <span>{nm(CONFIG.depositNote)}</span>
                      </div>
                      <StepNav>
                        <Button variant="outline" onClick={() => b.goStep(2)}>
                          {t('back')}
                        </Button>
                        <Button onClick={b.confirmBooking} className="px-8">
                          {t('confirmBtn')} <Check size={16} />
                        </Button>
                      </StepNav>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ---------- Live ticket (desktop) ---------- */}
            <aside className="relative hidden overflow-hidden rounded-[22px] bg-inset lg:flex lg:flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-raised">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={b.service?.id ?? 'none'}
                    src={b.service?.img ?? '/images/about-lux.jpg'}
                    alt=""
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="caps text-[0.7rem] text-white/75">{t('yourBooking')}</div>
                  <div className="mt-1 font-display text-[1.6rem] leading-tight">{b.service ? nm(b.service) : t('notChosen')}</div>
                </div>
              </div>

              <dl className="space-y-3.5 px-6 pb-2 pt-6 text-small">
                <TicketRow icon={<CalendarDays size={15} strokeWidth={1.5} />} label={t('dateLbl')} value={b.service && b.step > 1 ? fmtDate(date) : '—'} />
                <TicketRow icon={<Clock size={15} strokeWidth={1.5} />} label={t('timeLbl')} value={b.slot != null ? fmtMinutes(b.slot) : '—'} />
                <TicketRow
                  icon={<Timer size={15} strokeWidth={1.5} />}
                  label={t('duration')}
                  value={b.service ? `${b.service.dur} ${t('min')}` : '—'}
                />
                <TicketRow icon={<Star size={15} strokeWidth={1.5} />} label={t('stylistLbl')} value={stylist ? nm(stylist.name) : b.service ? t('anyStylist') : '—'} />
                {b.name.trim() && <TicketRow icon={<User size={15} strokeWidth={1.5} />} label={t('nameLabel')} value={b.name.trim()} />}
                {b.offer && (
                  <TicketRow icon={<Ticket size={15} strokeWidth={1.5} />} label={t('offerLbl')} value={`${nm(b.offer.campaign.name)} ${offerLabel(b.offer.campaign, fmtPrice)}`} />
                )}
              </dl>

              {/* Perforation */}
              <div className="relative my-5 flex items-center" aria-hidden>
                <span className="absolute -start-3 h-6 w-6 rounded-full bg-surface" />
                <span className="mx-6 h-px flex-1 border-t border-dashed border-line-strong" />
                <span className="absolute -end-3 h-6 w-6 rounded-full bg-surface" />
              </div>

              <div className="flex items-end justify-between px-6">
                <span className="text-small text-muted">{t('total')}</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${b.service?.id ?? 'none'}-${charged}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="num font-display text-[2rem] leading-none text-em"
                  >
                    {b.service ? (
                      <span className="flex flex-col items-end">
                        {b.offer && <span className="font-sans text-caption text-subtle line-through">{fmtPrice(b.service.price)}</span>}
                        {fmtPrice(charged)}
                      </span>
                    ) : (
                      '—'
                    )}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="mt-auto flex items-center gap-2 px-6 pb-6 pt-8 text-caption text-subtle">
                <ShieldCheck size={15} strokeWidth={1.5} className="text-accent" /> {t('secure')}
              </div>
            </aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- pieces ---------------- */

function Stepper({ steps, current, onGo }: { steps: string[]; current: number; onGo: (n: number) => void }) {
  return (
    <ol className="mb-9 flex items-center gap-3">
      {steps.map((s, i) => {
        const n = i + 1;
        const done = current > n;
        const active = current === n;
        return (
          <li key={s} className={cn('flex items-center gap-3', n < steps.length && 'flex-1')}>
            <button
              type="button"
              disabled={!done || current === 4}
              onClick={() => onGo(n)}
              className="flex items-center gap-2.5 disabled:cursor-default"
            >
              <span
                className={cn(
                  'num relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-small transition-colors duration-500',
                  active && 'border-sel bg-sel text-on-sel',
                  done && 'border-accent text-accent',
                  !active && !done && 'border-line-strong text-subtle',
                )}
              >
                {done ? <Check size={15} strokeWidth={2.5} /> : n}
                {active && <span className="absolute -inset-1 animate-ping rounded-full border border-accent/40 [animation-duration:2.2s]" />}
              </span>
              <span className={cn('hidden text-small sm:inline', active ? 'text-ink' : 'text-subtle')}>{s}</span>
            </button>
            {n < steps.length && (
              <span className="relative h-px flex-1 overflow-hidden bg-line">
                <motion.span
                  className="absolute inset-y-0 start-0 bg-accent"
                  initial={false}
                  animate={{ width: done ? '100%' : '0%' }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function StepTitle({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-5">
      <h3 className="font-display text-[1.6rem] leading-tight text-ink">{title}</h3>
      {hint && <p className="mt-1 text-small text-muted">{hint}</p>}
    </div>
  );
}

function StepNav({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">{children}</div>;
}

function TicketRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="flex items-center gap-2 text-muted">
        <span className="text-accent">{icon}</span> {label}
      </dt>
      <dd className="num truncate text-end text-ink">{value}</dd>
    </div>
  );
}

function FloatField({
  icon,
  label,
  placeholder,
  value,
  onChange,
  error,
  ltr,
  inputMode,
  autoComplete,
}: {
  icon: ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  ltr?: boolean;
  inputMode?: 'tel' | 'text';
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="relative block">
        <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-subtle">{icon}</span>
        <input
          dir={ltr ? 'ltr' : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-label={label}
          className={cn(
            'peer h-[60px] w-full rounded-2xl border bg-surface/60 pe-4 ps-11 pt-5 text-[0.95rem] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-accent focus:shadow-[0_0_0_4px_rgb(var(--accent)/0.15)] focus:placeholder:text-subtle/70',
            ltr && 'rtl:text-right',
            error ? 'border-red' : 'border-line-strong',
          )}
        />
        <span className="pointer-events-none absolute start-11 top-1/2 -translate-y-1/2 text-[0.92rem] text-subtle transition-all duration-300 peer-focus:top-[18px] peer-focus:text-[0.7rem] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-[18px] peer-[:not(:placeholder-shown)]:text-[0.7rem]">
          {label}
        </span>
      </label>
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 block ps-1 text-caption text-red"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function Done({
  dashHref,
  onWa,
  onCal,
  onNew,
  rows,
}: {
  dashHref: string;
  onWa: () => void;
  onCal: () => void;
  onNew: () => void;
  rows: [string, string][];
}) {
  const { t } = useLang();
  const sparks = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = 64 + (i % 3) * 20;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: 3 + (i % 3) * 2 };
  });
  return (
    <div className="relative py-2 text-center">
      <div className="relative mx-auto mb-6 h-20 w-20">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
          {sparks.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-sel"
              style={{ width: p.s, height: p.s, marginLeft: -p.s / 2, marginTop: -p.s / 2 }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{ x: p.x, y: p.y, opacity: [0, 1, 0], scale: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
            />
          ))}
        </div>
        <svg viewBox="0 0 80 80" className="h-20 w-20 text-accent">
          <motion.circle
            cx="40"
            cy="40"
            r="38"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
          <motion.path
            d="M25 41 l10 10 l20 -22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.55 }}
          />
        </svg>
      </div>
      <h3 className="font-display text-[2.2rem] leading-tight text-ink">{t('doneTitle')}</h3>
      <p className="mx-auto mt-2 max-w-[44ch] text-small text-muted">{t('doneText')}</p>

      <div className="mx-auto mt-7 max-w-[440px] rounded-2xl border border-line bg-surface/60 px-5 py-2 text-start">
        {rows.map(([k, v], i) => (
          <div key={k} className={cn('flex justify-between gap-3 py-2.5 text-small', i < rows.length - 1 && 'border-b border-dashed border-line')}>
            <span className="text-muted">{k}</span>
            <b className="num text-end text-ink">{v}</b>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button variant="wa" onClick={onWa}>
          <MessageCircle size={16} /> {t('sendWa')}
        </Button>
        <Button variant="outline" onClick={onCal}>
          <CalendarPlus size={16} strokeWidth={1.5} /> {t('addCal')}
        </Button>
      </div>
      <button type="button" onClick={onNew} className="mt-5 text-small text-muted underline decoration-line-strong underline-offset-4 hover:text-accent">
        {t('newBooking')}
      </button>
      <Link
        href={dashHref}
        className="mx-auto mt-6 flex max-w-[440px] items-center gap-3 rounded-2xl border border-dashed border-line-strong px-4 py-3 text-start transition-colors hover:border-ink"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sel text-on-sel">
          <LayoutDashboard size={16} strokeWidth={1.6} />
        </span>
        <span className="min-w-0 flex-1">
          <b className="block text-small font-medium text-ink">{t('inDashboard')}</b>
          <span className="text-caption text-subtle">{t('openDashboard')}</span>
        </span>
        <ArrowRight size={16} className="shrink-0 text-ink rtl:-scale-x-100" />
      </Link>
      <p className="mt-4 text-caption text-subtle">{t('demoNote')}</p>
    </div>
  );
}

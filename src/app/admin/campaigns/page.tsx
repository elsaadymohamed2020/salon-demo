'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarRange,
  Check,
  Copy,
  Crown,
  Globe,
  Megaphone,
  Minus,
  Pause,
  Play,
  Plus,
  Send,
  Sparkles,
  Ticket,
  UserMinus,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { CATS } from '@/data/services';
import { useStore } from '@/store/salon-store';
import { addDays, fromISO, toISO, todayISO } from '@/lib/dates';
import {
  applyOffer,
  audienceSize,
  campaignStats,
  campaignStatus,
  daysLeft,
  genCode,
  offerLabel,
  TOTAL_CONTACTS,
  type Audience,
  type Campaign,
  type CampaignStatus,
} from '@/lib/campaigns';
import { priceOf } from '@/lib/metrics';
import { ChannelIcon, Initials, Modal, PageHead, Skeleton, Switch, useAdmin, useToast } from '@/components/admin/ui';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const STATUS_CLS: Record<CampaignStatus, string> = {
  active: 'bg-emerald-500 text-white',
  scheduled: 'bg-sky-500 text-white',
  ended: 'bg-black/50 text-white',
  paused: 'bg-amber-500 text-white',
};
const AUD_ICON: Record<Audience, typeof Users> = { all: Users, vip: Crown, inactive: UserMinus, new: UserPlus, interest: Sparkles };

/* ---------------- Card ---------------- */
function CampaignCard({ c, now, i }: { c: Campaign; now: number; i: number }) {
  const { a, nm, fmtPrice, locale, lang } = useAdmin();
  const store = useStore();
  const toast = useToast();
  const status = campaignStatus(c);
  const st = campaignStats(c, store.appts, priceOf(store.services), now);
  const funnel = [
    { k: a.cmp.sent, v: st.sent },
    { k: a.cmp.read, v: st.read },
    { k: a.cmp.clicks, v: st.clicks },
    { k: a.cmp.booked, v: st.booked },
  ];
  const max = Math.max(st.sent, 1);
  const fmtD = (iso: string) => fromISO(iso).toLocaleDateString(locale, { day: 'numeric', month: 'short' });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
      className="overflow-hidden rounded-3xl border border-line bg-surface"
    >
      <div className="relative h-36 overflow-hidden">
        <img src={c.img} alt="" className={cn('h-full w-full object-cover', status === 'ended' && 'grayscale')} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className={cn('absolute start-4 top-4 rounded-full px-2.5 py-0.5 text-[0.7rem] font-medium', STATUS_CLS[status])}>{a.cmp.status[status]}</span>
        <span className="num absolute end-4 top-3 flex h-14 w-14 items-center justify-center rounded-full bg-surface font-display text-[1.1rem] text-ink shadow-float">
          {offerLabel(c, fmtPrice)}
        </span>
        <div className="absolute inset-x-4 bottom-3 text-white">
          <h3 className="font-display text-[1.45rem] leading-tight">{nm(c.name)}</h3>
          <p className="truncate text-caption text-white/80">{nm(c.blurb)}</p>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-caption text-muted">
          <span className="num flex items-center gap-1.5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <CalendarRange size={13} /> {fmtD(c.start)} – {fmtD(c.end)}
          </span>
          {status === 'active' && (
            <span className="num rounded-full bg-raised px-2 py-0.5 text-ink">
              {a.cmp.left} {daysLeft(c).toLocaleString(locale)} {a.cmp.days}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            {(() => {
              const I = AUD_ICON[c.audience];
              return <I size={13} />;
            })()}
            {a.cmp.audience[c.audience]}
          </span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(c.code).catch(() => {});
              toast(`${a.cmp.code}: ${c.code}`);
            }}
            className="num inline-flex items-center gap-1 rounded-md border border-dashed border-line-strong px-1.5 py-0.5 font-medium text-ink hover:border-ink"
            dir="ltr"
          >
            <Ticket size={12} /> {c.code} <Copy size={11} className="opacity-60" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {c.serviceIds.map((id) => {
            const s = store.serviceById(id);
            if (!s) return null;
            return (
              <span key={id} className="num inline-flex items-center gap-1.5 rounded-full bg-raised py-0.5 pe-2.5 ps-1 text-[0.72rem] text-ink">
                <img src={s.img} alt="" className="h-5 w-5 rounded-full object-cover" />
                {nm(s)} <span className="text-subtle line-through">{fmtPrice(s.price)}</span> {fmtPrice(applyOffer(s.price, c))}
              </span>
            );
          })}
        </div>

        {/* Funnel */}
        <div className="grid grid-cols-4 gap-2">
          {funnel.map((f, k) => (
            <div key={f.k}>
              <div className="flex h-16 items-end overflow-hidden rounded-lg bg-raised">
                <motion.div
                  className={cn('w-full rounded-lg', k === 3 ? 'bg-sel' : 'bg-accent/40')}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(st.sent ? 6 : 0, (f.v / max) * 100)}%` }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.2 + k * 0.08 }}
                />
              </div>
              <div className="num mt-1.5 text-small font-medium text-ink">{f.v.toLocaleString(locale)}</div>
              <div className="text-[0.66rem] text-subtle">{f.k}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <div>
            <div className="num font-display text-[1.3rem] leading-none text-ink">{fmtPrice(st.revenue)}</div>
            <div className="mt-1 text-[0.68rem] text-subtle">{a.cmp.revenue}</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              {c.whatsapp && <ChannelIcon channel="whatsapp" size={22} />}
              {c.site && <ChannelIcon channel="website" size={22} />}
            </span>
            {status !== 'ended' && (
              <button
                type="button"
                onClick={() => store.updateCampaign(c.id, { paused: !c.paused })}
                className="btn-line h-9 px-3.5 text-caption"
              >
                {c.paused ? <Play size={13} /> : <Pause size={13} />} {c.paused ? a.cmp.resume : a.cmp.pause}
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-raised/60 px-3.5 py-2.5">
          <span className="flex items-center gap-2 text-small text-ink">
            <Globe size={15} className="text-accent" /> {a.cmp.onSite}
          </span>
          <div className="flex items-center gap-3">
            {c.site && status === 'active' && (
              <Link href="/#offers" className="inline-flex items-center gap-1 text-caption text-muted hover:text-ink">
                {a.cmp.viewOnSite} <ArrowUpRight size={12} className="rtl:-scale-x-100" />
              </Link>
            )}
            <Switch on={c.site} onChange={(v) => store.updateCampaign(c.id, { site: v })} label={a.cmp.onSite} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ---------------- Builder ---------------- */
type Draft = {
  name: string;
  blurb: string;
  type: 'percent' | 'fixed';
  value: number;
  serviceIds: number[];
  start: string;
  end: string;
  audience: Audience;
  whatsapp: boolean;
  site: boolean;
  message: string;
  code: string;
};

function Builder({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { a, nm, fmtPrice, lang, locale } = useAdmin();
  const store = useStore();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Draft | null>(null);
  const [phase, setPhase] = useState<'edit' | 'sending' | 'done'>('edit');
  const [count, setCount] = useState(0);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setPhase('edit');
    setCount(0);
    setD({
      name: '',
      blurb: '',
      type: 'percent',
      value: 20,
      serviceIds: [],
      start: todayISO(),
      end: toISO(addDays(new Date(), 14)),
      audience: 'all',
      whatsapp: true,
      site: true,
      message: a.cmp.defaultMsg,
      code: '',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!d) return null;
  const set = (patch: Partial<Draft>) => setD((x) => (x ? { ...x, ...patch } : x));
  const cats = d.serviceIds.map((id) => store.serviceById(id)?.cat ?? '');
  const size = audienceSize(d.audience, cats);
  const code = d.code || genCode(d.name || 'SALON');
  const svcNames = d.serviceIds.map((id) => nm(store.serviceById(id) ?? { ar: '', en: '' })).join(lang === 'ar' ? ' و' : ', ');
  const offerTxt = a.cmp.offerOn.replace('{v}', d.type === 'percent' ? `${d.value}%` : fmtPrice(d.value)).replace('{s}', svcNames || '…');
  const sample = store.clients[2];
  const preview = d.message
    .replaceAll('{name}', sample ? nm(sample.name).split(' ')[0] : '')
    .replaceAll('{offer}', offerTxt)
    .replaceAll('{salon}', nm(CONFIG.salonName))
    .replaceAll('{code}', code)
    .replaceAll('{end}', fromISO(d.end).toLocaleDateString(locale, { day: 'numeric', month: 'long' }))
    .replaceAll('{link}', 'lumiere.demo/#offers');
  const canNext = step === 0 ? d.name.trim().length > 1 && d.serviceIds.length > 0 && d.value > 0 : step === 1 ? d.whatsapp || d.site : true;

  function insertVar(v: string) {
    const el = msgRef.current;
    if (!el || !d) return;
    const s0 = el.selectionStart ?? d.message.length;
    const s1 = el.selectionEnd ?? s0;
    set({ message: d.message.slice(0, s0) + v + d.message.slice(s1) });
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s0 + v.length, s0 + v.length);
    });
  }

  function launch() {
    if (!d) return;
    const firstImg = store.serviceById(d.serviceIds[0])?.img ?? '/images/hero-lux.jpg';
    const sent = d.whatsapp ? size : 0;
    store.addCampaign({
      id: `u-cmp-${Date.now().toString(36)}`,
      name: { ar: d.name.trim(), en: d.name.trim() },
      blurb: { ar: d.blurb.trim() || offerTxt, en: d.blurb.trim() || offerTxt },
      type: d.type,
      value: d.value,
      serviceIds: d.serviceIds,
      audience: d.audience,
      whatsapp: d.whatsapp,
      site: d.site,
      start: d.start,
      end: d.end,
      code,
      img: firstImg,
      message: d.message,
      user: true,
      launchedAt: Date.now(),
      base: { sent, read: 0, clicks: 0, booked: 0, revenue: 0 },
    });
    if (!d.whatsapp) {
      setPhase('done');
      return;
    }
    setPhase('sending');
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 2200);
      setCount(Math.round(sent * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => setPhase('done'), 300);
    };
    requestAnimationFrame(tick);
  }

  const field = 'h-11 w-full rounded-xl border border-line-strong bg-surface px-3 text-small text-ink outline-none transition-colors focus:border-ink';
  const label = 'mb-2 block text-caption font-medium text-muted';

  return (
    <Modal open={open} onClose={onClose} title={a.cmp.new}>
      {phase !== 'edit' ? (
        <div className="py-6 text-center">
          <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(var(--line))" strokeWidth="4" />
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#25D366"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: phase === 'done' ? 1 : size ? count / size : 1 }}
              />
            </svg>
            <AnimatePresence mode="wait">
              {phase === 'done' ? (
                <motion.span key="ok" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <Check size={28} strokeWidth={3} />
                </motion.span>
              ) : (
                <motion.span key="send" animate={{ x: [0, 4, 0], y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.9 }}>
                  <Send size={30} className="text-[#25D366] rtl:-scale-x-100" />
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <h3 className="mt-6 font-display text-[1.7rem] text-ink">{phase === 'done' ? a.cmp.launched : a.cmp.sending}</h3>
          {d.whatsapp && (
            <p className="num mt-2 text-body text-muted">
              {a.cmp.sentTo} <b className="text-ink">{count.toLocaleString(locale)}</b> / {size.toLocaleString(locale)} {a.cmp.clientsWord}
            </p>
          )}
          {phase === 'done' && (
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {d.site && (
                <Link href="/#offers" className="btn-line h-11 px-5 text-small">
                  {a.cmp.viewOnSite} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
                </Link>
              )}
              <button type="button" onClick={onClose} className="btn-primary h-11 rounded-full px-6 text-small font-medium">
                {a.cmp.done}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Stepper */}
          <ol className="mb-6 grid grid-cols-4 gap-2">
            {a.cmp.steps.map((s, i) => (
              <li key={s}>
                <button type="button" disabled={i > step} onClick={() => setStep(i)} className="w-full text-start disabled:cursor-default">
                  <span className="block h-1 overflow-hidden rounded-full bg-line">
                    <motion.span className="block h-full bg-sel" animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.5, ease: EASE }} />
                  </span>
                  <span className={cn('mt-1.5 block text-[0.7rem]', i <= step ? 'text-ink' : 'text-subtle')}>
                    {i + 1}. {s}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3, ease: EASE }} className="space-y-5">
              {step === 0 && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={label} htmlFor="cb-name">
                        {a.cmp.name}
                      </label>
                      <input id="cb-name" data-autofocus value={d.name} onChange={(e) => set({ name: e.target.value })} placeholder={a.cmp.namePh} className={field} />
                    </div>
                    <div>
                      <label className={label} htmlFor="cb-blurb">
                        {a.cmp.blurb}
                      </label>
                      <input id="cb-blurb" value={d.blurb} onChange={(e) => set({ blurb: e.target.value })} placeholder={a.cmp.blurbPh} className={field} />
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
                    <div>
                      <span className={label}>{a.cmp.type}</span>
                      <div className="flex gap-1 rounded-full border border-line bg-surface p-1 text-small">
                        {(['percent', 'fixed'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => set({ type: t, value: t === 'percent' ? 20 : 100 })}
                            className={cn('rounded-full px-3.5 py-1.5 transition-colors', d.type === t ? 'bg-sel text-on-sel' : 'text-muted hover:text-ink')}
                          >
                            {t === 'percent' ? a.cmp.percent : a.cmp.fixed}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className={label}>{a.cmp.value}</span>
                      <div className="flex items-center gap-2">
                        <button type="button" aria-label="-" onClick={() => set({ value: Math.max(d.type === 'percent' ? 5 : 50, d.value - (d.type === 'percent' ? 5 : 50)) })} className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink">
                          <Minus size={15} />
                        </button>
                        <span className="num min-w-[84px] text-center font-display text-[1.6rem] text-ink">{d.type === 'percent' ? `${d.value}%` : fmtPrice(d.value)}</span>
                        <button type="button" aria-label="+" onClick={() => set({ value: Math.min(d.type === 'percent' ? 70 : 1000, d.value + (d.type === 'percent' ? 5 : 50)) })} className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink">
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className={label}>{a.cmp.services}</span>
                    <div className="slim-scroll max-h-56 space-y-3 overflow-y-auto pe-1">
                      {CATS.map((cat) => (
                        <div key={cat.id}>
                          <div className="mb-1.5 text-[0.7rem] text-subtle">{nm(cat)}</div>
                          <div className="flex flex-wrap gap-1.5">
                            {store.services
                              .filter((s) => s.cat === cat.id)
                              .map((s) => {
                                const on = d.serviceIds.includes(s.id);
                                return (
                                  <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => set({ serviceIds: on ? d.serviceIds.filter((x) => x !== s.id) : [...d.serviceIds, s.id] })}
                                    className={cn('num rounded-full border px-3 py-1 text-caption transition-colors', on ? 'border-sel bg-sel text-on-sel' : 'border-line text-ink hover:border-ink')}
                                  >
                                    {nm(s)}
                                    {on && <span className="ms-1.5 opacity-75">{fmtPrice(applyOffer(s.price, { type: d.type, value: d.value } as Campaign))}</span>}
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={label} htmlFor="cb-start">
                        {a.cmp.from}
                      </label>
                      <input id="cb-start" type="date" value={d.start} onChange={(e) => set({ start: e.target.value || todayISO() })} className={field} />
                    </div>
                    <div>
                      <label className={label} htmlFor="cb-end">
                        {a.cmp.to}
                      </label>
                      <input id="cb-end" type="date" value={d.end} min={d.start} onChange={(e) => set({ end: e.target.value || d.end })} className={field} />
                    </div>
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(Object.keys(a.cmp.audience) as Audience[]).map((aud) => {
                      const I = AUD_ICON[aud];
                      const on = d.audience === aud;
                      return (
                        <button
                          key={aud}
                          type="button"
                          onClick={() => set({ audience: aud })}
                          className={cn('flex items-start gap-3 rounded-2xl border p-3.5 text-start transition-colors', on ? 'border-ink bg-raised' : 'border-line hover:border-line-strong')}
                        >
                          <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full', on ? 'bg-sel text-on-sel' : 'bg-accent-soft text-accent')}>
                            <I size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <b className="block text-small font-medium text-ink">{a.cmp.audience[aud]}</b>
                            <span className="block text-[0.7rem] leading-snug text-subtle">{a.cmp.audienceHint[aud]}</span>
                          </span>
                          <span className="num shrink-0 text-small font-medium text-ink">{audienceSize(aud, cats).toLocaleString(locale)}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line-strong p-3.5">
                    <div className="flex -space-x-2 rtl:space-x-reverse">
                      {store.clients.slice(0, 5).map((c) => (
                        <span key={c.id} className="rounded-full ring-2 ring-canvas">
                          <Initials name={nm(c.name)} size={30} />
                        </span>
                      ))}
                    </div>
                    <p className="num text-small text-muted">
                      <b className="font-display text-[1.3rem] font-normal text-ink">{size.toLocaleString(locale)}</b> {a.cmp.recipients}{' '}
                      <span className="text-subtle">/ {TOTAL_CONTACTS.toLocaleString(locale)}</span>
                    </p>
                  </div>
                  <div>
                    <span className={label}>{a.cmp.channels}</span>
                    <div className="space-y-2">
                      {[
                        { k: 'whatsapp' as const, txt: a.cmp.sendWa, on: d.whatsapp },
                        { k: 'website' as const, txt: a.cmp.showSite, on: d.site },
                      ].map((ch) => (
                        <div key={ch.k} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3">
                          <span className="flex items-center gap-2.5 text-small text-ink">
                            <ChannelIcon channel={ch.k} size={26} /> {ch.txt}
                          </span>
                          <Switch on={ch.on} label={ch.txt} onChange={(v) => set(ch.k === 'whatsapp' ? { whatsapp: v } : { site: v })} />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="cb-msg">
                      {a.cmp.message}
                    </label>
                    <textarea
                      id="cb-msg"
                      ref={msgRef}
                      value={d.message}
                      onChange={(e) => set({ message: e.target.value })}
                      rows={7}
                      className="w-full resize-none rounded-xl border border-line-strong bg-surface p-3 text-small leading-[1.8] text-ink outline-none focus:border-ink"
                    />
                    <span className="mb-1.5 mt-2 block text-[0.7rem] text-subtle">{a.cmp.vars}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['{name}', '{offer}', '{code}', '{end}', '{salon}', '{link}'].map((v) => (
                        <button key={v} type="button" onClick={() => insertVar(v)} className="num rounded-md border border-line bg-surface px-2 py-0.5 text-[0.72rem] text-ink hover:border-ink" dir="ltr">
                          {v}
                        </button>
                      ))}
                    </div>
                    <label className={cn(label, 'mt-4')} htmlFor="cb-code">
                      {a.cmp.code}
                    </label>
                    <input id="cb-code" dir="ltr" value={code} onChange={(e) => set({ code: e.target.value.toUpperCase().replace(/\s/g, '') })} className={cn(field, 'num font-medium tracking-wider')} />
                  </div>
                  <div>
                    <span className={label}>{a.cmp.preview}</span>
                    <div className="wa overflow-hidden rounded-[22px] border-[6px] border-[#111]">
                      <div className="flex items-center gap-2 bg-[var(--wa-head)] px-3 py-2 text-[var(--wa-head-ink)]">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f6f3ee] font-display text-sm text-[#141312]">{nm(CONFIG.brandMark)}</span>
                        <b className="text-[0.78rem]">{nm(CONFIG.salonName)}</b>
                      </div>
                      <div className="wa-chat flex min-h-[220px] flex-col justify-end p-3">
                        <div className="wa-bubble in">
                          <span className="block">{preview}</span>
                          <span className="wa-meta">{new Date().toTimeString().slice(0, 5)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                    {[
                      [a.cmp.name, d.name],
                      [a.cmp.value, d.type === 'percent' ? `${d.value}%` : fmtPrice(d.value)],
                      [a.cmp.services, svcNames],
                      [`${a.cmp.from} – ${a.cmp.to}`, `${fromISO(d.start).toLocaleDateString(locale, { day: 'numeric', month: 'short' })} – ${fromISO(d.end).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}`],
                      [a.cmp.audience[d.audience], `${size.toLocaleString(locale)} ${a.cmp.clientsWord}`],
                      [a.cmp.code, code],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-b border-line px-4 py-2.5 text-small last:border-b-0">
                        <span className="text-muted">{k}</span>
                        <b className="num text-end font-medium text-ink">{v}</b>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {d.whatsapp && (
                      <span className="flex items-center gap-2 rounded-full bg-raised px-3 py-1.5 text-caption text-ink">
                        <ChannelIcon channel="whatsapp" size={20} /> {a.cmp.whatsapp}
                      </span>
                    )}
                    {d.site && (
                      <span className="flex items-center gap-2 rounded-full bg-raised px-3 py-1.5 text-caption text-ink">
                        <ChannelIcon channel="website" size={20} /> {a.cmp.onSite}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
            <button type="button" onClick={() => (step ? setStep(step - 1) : onClose())} className="btn-line h-11 px-5 text-small">
              {a.cmp.back}
            </button>
            {step < 3 ? (
              <button type="button" disabled={!canNext} onClick={() => setStep(step + 1)} className="btn-primary h-11 rounded-full px-6 text-small font-medium">
                {a.cmp.next}
              </button>
            ) : (
              <button type="button" onClick={launch} className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-6 text-small font-medium">
                <Megaphone size={16} /> {a.cmp.launch}
              </button>
            )}
          </div>
          {step === 0 && !d.serviceIds.length && <p className="mt-2 text-end text-[0.7rem] text-subtle">{a.cmp.noServices}</p>}
        </div>
      )}
    </Modal>
  );
}

/* ---------------- Page ---------------- */
export default function CampaignsPage() {
  const { a, fmtPrice, locale } = useAdmin();
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  // Re-render every 2s so freshly launched campaigns visibly "deliver".
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 2000);
    return () => clearInterval(t);
  }, []);

  const list = useMemo(() => {
    const order: Record<CampaignStatus, number> = { active: 0, paused: 1, scheduled: 2, ended: 3 };
    return [...store.campaigns].sort((x, y) => order[campaignStatus(x)] - order[campaignStatus(y)] || (y.launchedAt ?? 0) - (x.launchedAt ?? 0));
  }, [store.campaigns]);
  const stats = list.map((c) => campaignStats(c, store.appts, priceOf(store.services), now));
  const kpis = [
    { label: a.cmp.kpiActive, value: list.filter((c) => campaignStatus(c) === 'active').length.toLocaleString(locale), Icon: Megaphone },
    { label: a.cmp.kpiSent, value: stats.reduce((s, x) => s + x.sent, 0).toLocaleString(locale), Icon: Send },
    { label: a.cmp.kpiBooked, value: stats.reduce((s, x) => s + x.booked, 0).toLocaleString(locale), Icon: Ticket },
    { label: a.cmp.kpiRevenue, value: fmtPrice(stats.reduce((s, x) => s + x.revenue, 0)), Icon: Wallet },
  ];

  return (
    <>
      <PageHead
        title={a.nav.campaigns}
        sub={a.cmp.sub}
        actions={
          <button type="button" onClick={() => setOpen(true)} className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-small font-medium">
            <Plus size={16} /> {a.cmp.new}
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
            className="rounded-3xl border border-line bg-surface p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-caption text-muted sm:text-small">{k.label}</span>
              <k.Icon size={15} className="text-accent" />
            </div>
            <div className="num mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none text-ink">{k.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-surface px-4 py-3.5 text-small text-muted">
        <Sparkles size={16} className="mt-0.5 shrink-0 text-accent" /> {a.cmp.liveNote}
      </div>

      {!store.ready ? (
        <Skeleton className="h-96" />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {list.map((c, i) => (
            <CampaignCard key={c.id} c={c} now={now} i={i} />
          ))}
        </div>
      )}

      <Builder open={open} onClose={() => setOpen(false)} />
    </>
  );
}

'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CalendarCheck, Globe, Percent, Plus, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { STAFF, staffById } from '@/data/staff';
import { useStore, type Appt } from '@/store/salon-store';
import { addDays, hhmm, nowMinutes, toISO, todayISO } from '@/lib/dates';
import { dailySeries, isLive, pctChange, priceOf, durOf } from '@/lib/metrics';
import { Card, PageHead, Skeleton, Sparkline, StaffAvatar, StatusPill, useAdmin } from '@/components/admin/ui';
import { ApptSheet, NewApptModal, fmtDay } from '@/components/admin/appointments';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

function Kpi({
  label,
  value,
  delta,
  deltaLabel,
  series,
  Icon,
  i,
}: {
  label: string;
  value: string;
  delta?: number;
  deltaLabel?: string;
  series: number[];
  Icon: typeof Wallet;
  i: number;
}) {
  const { locale } = useAdmin();
  const up = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
      className="rounded-3xl border border-line bg-surface p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-small text-muted">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Icon size={15} strokeWidth={1.7} />
        </span>
      </div>
      <div className="num mt-3 font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-none text-ink">{value}</div>
      <div className="mt-3 flex items-end justify-between gap-2">
        {delta != null ? (
          <span className={cn('inline-flex items-center gap-1 text-caption', up ? 'text-emerald-600 dark-emerald' : 'text-rose-600 dark-rose')}>
            {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            <span className="num" dir="ltr">
              {up ? '+' : ''}
              {delta.toLocaleString(locale)}%
            </span>
            <span className="text-subtle">{deltaLabel}</span>
          </span>
        ) : (
          <span />
        )}
        <Sparkline values={series} />
      </div>
    </motion.div>
  );
}

export default function Overview() {
  const { a, nm, fmtPrice, lang, locale } = useAdmin();
  const store = useStore();
  const [sheet, setSheet] = useState<Appt | null>(null);
  const [adding, setAdding] = useState(false);
  const price = useMemo(() => priceOf(store.services), [store.services]);
  const dur = useMemo(() => durOf(store.services), [store.services]);

  const today = todayISO();
  const series14 = useMemo(() => dailySeries(store.appts, 14, price), [store.appts, price]);
  const series7c = series14.slice(7);
  const todayList = store.appts.filter((x) => x.date === today && x.status !== 'cancelled');
  const yesterday = toISO(addDays(new Date(), -1));
  const yCount = store.appts.filter((x) => x.date === yesterday && isLive(x)).length;
  const tCount = todayList.filter(isLive).length;
  const revToday = todayList.filter(isLive).reduce((s, x) => s + price(x.serviceId), 0);
  const revYesterday = store.appts.filter((x) => x.date === yesterday && isLive(x)).reduce((s, x) => s + price(x.serviceId), 0);
  const week = series14.slice(7).reduce((s, d) => s + d.revenue, 0);
  const prevWeek = series14.slice(0, 7).reduce((s, d) => s + d.revenue, 0);
  const capacity = STAFF.reduce((s, st) => s + (st.shift[1] - st.shift[0]) * 60, 0);
  const occ = (iso: string) =>
    Math.round((store.appts.filter((x) => x.date === iso && isLive(x)).reduce((s, x) => s + dur(x.serviceId), 0) / capacity) * 100);
  const occSeries = series14.slice(7).map((d) => occ(d.iso));

  const now = nowMinutes();
  const maxRev = Math.max(...series14.map((d) => d.revenue), 1);

  const online = useMemo(
    () => store.appts.filter((x) => x.source === 'online' && x.status !== 'cancelled').sort((x, y) => y.createdAt - x.createdAt).slice(0, 5),
    [store.appts],
  );

  const monthStart = toISO(addDays(new Date(), -30));
  const top = useMemo(() => {
    const m = new Map<number, number>();
    store.appts.filter((x) => x.date >= monthStart && x.date <= today && isLive(x)).forEach((x) => m.set(x.serviceId, (m.get(x.serviceId) ?? 0) + 1));
    return Array.from(m.entries()).sort((p, q) => q[1] - p[1]).slice(0, 5);
  }, [store.appts, monthStart, today]);
  const topMax = Math.max(...top.map((x) => x[1]), 1);

  const weekDays = Array.from({ length: 7 }, (_, i) => toISO(addDays(new Date(), i - 3)));
  const load = STAFF.map((st) => {
    const mins = store.appts.filter((x) => x.staffId === st.id && weekDays.includes(x.date) && isLive(x)).reduce((s, x) => s + dur(x.serviceId), 0);
    return { st, pct: Math.min(100, Math.round((mins / ((st.shift[1] - st.shift[0]) * 60 * 7)) * 100)) };
  });

  if (!store.ready)
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className={cn('h-36', i > 3 && 'h-64 lg:col-span-2')} />
        ))}
      </div>
    );

  return (
    <>
      <PageHead
        title={a.nav.overview}
        sub={fmtDay(today, lang)}
        actions={
          <button type="button" onClick={() => setAdding(true)} className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-small font-medium">
            <Plus size={16} /> {a.newAppt}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi i={0} Icon={CalendarCheck} label={a.todayBookings} value={tCount.toLocaleString(locale)} delta={pctChange(tCount, yCount)} deltaLabel={a.vsYesterday} series={series7c.map((d) => d.count)} />
        <Kpi i={1} Icon={Wallet} label={a.revenueToday} value={fmtPrice(revToday)} delta={pctChange(revToday, revYesterday)} deltaLabel={a.vsYesterday} series={series7c.map((d) => d.revenue)} />
        <Kpi i={2} Icon={TrendingUp} label={a.weekRevenue} value={fmtPrice(week)} delta={pctChange(week, prevWeek)} deltaLabel={a.vsLastWeek} series={series14.map((d) => d.revenue)} />
        <Kpi i={3} Icon={Percent} label={a.occupancy} value={`${occ(today).toLocaleString(locale)}%`} series={occSeries} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Revenue chart */}
        <Card title={a.revenue14} sub={a.last14} className="xl:col-span-2">
          <div className="flex h-56 items-end gap-1.5 sm:gap-2.5">
            {series14.map((d, i) => {
              const isToday = d.iso === today;
              return (
                <div key={d.iso} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                  <span className="num pointer-events-none absolute -top-1 z-10 -translate-y-full whitespace-nowrap rounded-lg bg-sel px-2 py-1 text-[0.68rem] text-on-sel opacity-0 shadow-float transition-opacity group-hover:opacity-100">
                    {fmtPrice(d.revenue)}
                  </span>
                  <motion.span
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(4, (d.revenue / maxRev) * 100)}%` }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.03 }}
                    className={cn(
                      'w-full rounded-t-lg transition-colors',
                      isToday ? 'bg-ink' : d.iso > today ? 'bg-line' : 'bg-accent/35 group-hover:bg-accent/60',
                    )}
                  />
                  <span className={cn('num mt-2 text-[0.66rem]', isToday ? 'font-semibold text-ink' : 'text-subtle')}>
                    {d.date.getDate().toLocaleString(locale)}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Online feed */}
        <Card
          title={a.onlineFeed}
          action={
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Globe size={15} />
            </span>
          }
        >
          <ul className="space-y-1">
            {online.map((x) => {
              const svc = store.serviceById(x.serviceId);
              const c = store.clientById(x.clientId);
              const fresh = store.newIds.includes(x.id);
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSheet(x);
                      if (fresh) store.markSeen([x.id]);
                    }}
                    className={cn('flex w-full items-center gap-3 rounded-2xl p-2.5 text-start transition-colors hover:bg-raised', fresh && 'bg-rose-500/[0.06]')}
                  >
                    <img src={svc?.img} alt="" className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <b className="truncate text-small font-medium text-ink">{c ? nm(c.name) : '—'}</b>
                        {fresh && <span className="rounded-full bg-rose-500 px-1.5 py-px text-[0.6rem] font-semibold text-white">NEW</span>}
                      </span>
                      <span className="block truncate text-caption text-subtle">
                        {svc ? nm(svc) : ''} · <span className="num">{fmtDay(x.date, lang)} {hhmm(x.start)}</span>
                      </span>
                    </span>
                    <StatusPill status={x.status} />
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 rounded-2xl border border-dashed border-line-strong px-3 py-2.5 text-caption leading-[1.7] text-subtle">{a.tryIt}</p>
        </Card>

        {/* Today */}
        <Card
          title={a.todaySchedule}
          sub={`${tCount.toLocaleString(locale)} · ${fmtPrice(revToday)}`}
          className="xl:col-span-2"
          action={
            <Link href="/admin/calendar" className="inline-flex items-center gap-1.5 text-small text-ink hover:underline">
              {a.openCalendar} <ArrowRight size={14} className="rtl:-scale-x-100" />
            </Link>
          }
        >
          {todayList.length ? (
            <ol className="relative space-y-1.5">
              {todayList.map((x, i) => {
                const svc = store.serviceById(x.serviceId);
                const c = store.clientById(x.clientId);
                const st = staffById(x.staffId);
                const live = x.start <= now && now < x.start + dur(x.serviceId) && isLive(x);
                return (
                  <motion.li key={x.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.03, duration: 0.5, ease: EASE }}>
                    <button
                      type="button"
                      onClick={() => setSheet(x)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-2xl border p-3 text-start transition-colors sm:gap-4',
                        live ? 'border-ink bg-raised' : 'border-transparent hover:border-line hover:bg-raised/60',
                        x.start + dur(x.serviceId) <= now && 'opacity-60',
                      )}
                    >
                      <span className="num w-[52px] shrink-0 text-small font-medium text-ink">{hhmm(x.start)}</span>
                      <span className="h-9 w-[3px] shrink-0 rounded-full" style={{ background: st?.color }} />
                      <span className="min-w-0 flex-1">
                        <b className="block truncate text-small font-medium text-ink">{svc ? nm(svc) : ''}</b>
                        <span className="block truncate text-caption text-subtle">
                          {c ? nm(c.name) : ''} · {st ? nm(st.name) : ''}
                        </span>
                      </span>
                      {live ? (
                        <span className="hidden items-center gap-1.5 rounded-full bg-sel px-2.5 py-0.5 text-[0.7rem] text-on-sel sm:inline-flex">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> {a.inChair}
                        </span>
                      ) : (
                        <StatusPill status={x.status} className="hidden sm:inline-flex" />
                      )}
                      <StaffAvatar staff={st} size={30} />
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          ) : (
            <p className="py-10 text-center text-small text-muted">{a.nothingToday}</p>
          )}
        </Card>

        <div className="space-y-5">
          <Card title={a.topServices} sub={a.last30}>
            <ul className="space-y-3.5">
              {top.map(([id, n], i) => {
                const svc = store.serviceById(id);
                return (
                  <li key={id}>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-small">
                      <span className="truncate text-ink">{svc ? nm(svc) : ''}</span>
                      <span className="num text-subtle">{n.toLocaleString(locale)}</span>
                    </div>
                    <span className="block h-1.5 overflow-hidden rounded-full bg-raised">
                      <motion.span
                        className="block h-full rounded-full bg-ink"
                        initial={{ width: 0 }}
                        animate={{ width: `${(n / topMax) * 100}%` }}
                        transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.08 }}
                      />
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card
            title={a.staffLoad}
            sub={a.thisWeek}
            action={
              <Link href="/admin/staff" aria-label={a.nav.staff} className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
                <ArrowUpRight size={14} className="rtl:-scale-x-100" />
              </Link>
            }
          >
            <ul className="space-y-3.5">
              {load.map(({ st, pct }, i) => (
                <li key={st.id} className="flex items-center gap-3">
                  <StaffAvatar staff={st} size={34} />
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-small">
                      <span className="truncate text-ink">{nm(st.name)}</span>
                      <span className="num text-subtle">{pct.toLocaleString(locale)}%</span>
                    </div>
                    <span className="block h-1.5 overflow-hidden rounded-full bg-raised">
                      <motion.span
                        className="block h-full rounded-full"
                        style={{ background: st.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.08 }}
                      />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <ApptSheet appt={sheet} onClose={() => setSheet(null)} />
      <NewApptModal open={adding} onClose={() => setAdding(false)} />
    </>
  );
}

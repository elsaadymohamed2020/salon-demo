'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Star } from 'lucide-react';
import { CATS } from '@/data/services';
import { STAFF } from '@/data/staff';
import { useStore } from '@/store/salon-store';
import { addDays, hhmm, nowMinutes, toISO, todayISO } from '@/lib/dates';
import { durOf, isLive, priceOf } from '@/lib/metrics';
import { PageHead, Skeleton, useAdmin } from '@/components/admin/ui';
import { fmtDay } from '@/components/admin/appointments';
import { EASE } from '@/lib/motion';

export default function StaffPage() {
  const { a, nm, fmtPrice, lang, locale } = useAdmin();
  const store = useStore();
  const today = todayISO();
  const now = nowMinutes();
  const dur = useMemo(() => durOf(store.services), [store.services]);
  const price = useMemo(() => priceOf(store.services), [store.services]);
  const week = Array.from({ length: 7 }, (_, i) => toISO(addDays(new Date(), i - 6)));

  return (
    <>
      <PageHead title={a.nav.staff} sub={`${STAFF.length.toLocaleString(locale)} · ${a.thisWeek}`} />
      {!store.ready ? (
        <Skeleton className="h-96" />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {STAFF.map((st, i) => {
            const mine = store.appts.filter((x) => x.staffId === st.id);
            const todays = mine.filter((x) => x.date === today && isLive(x));
            const weekly = mine.filter((x) => week.includes(x.date) && isLive(x));
            const pct = Math.min(100, Math.round((weekly.reduce((s, x) => s + dur(x.serviceId), 0) / ((st.shift[1] - st.shift[0]) * 60 * 7)) * 100));
            const rev = weekly.reduce((s, x) => s + price(x.serviceId), 0);
            const next = mine.find((x) => (x.date > today || (x.date === today && x.start >= now)) && isLive(x) && x.status !== 'completed');
            const nextSvc = next ? store.serviceById(next.serviceId) : undefined;
            return (
              <motion.article
                key={st.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
                className="overflow-hidden rounded-3xl border border-line bg-surface"
              >
                <div className="flex gap-5 p-5">
                  <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-t-full">
                    <img src={st.img} alt={nm(st.name)} className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: st.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-[1.5rem] leading-tight text-ink">{nm(st.name)}</h2>
                    <p className="text-small text-accent">{nm(st.role)}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-small text-ink">
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                      <span className="num font-medium">{st.rating.toLocaleString(locale)}</span>
                      <span className="num text-caption text-subtle">
                        ({st.reviews.toLocaleString(locale)} {a.reviews})
                      </span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {st.cats.map((c) => (
                        <span key={c} className="rounded-full bg-raised px-2.5 py-0.5 text-[0.7rem] text-muted">
                          {nm(CATS.find((x) => x.id === c) ?? { ar: c, en: c })}
                        </span>
                      ))}
                    </div>
                    <p className="num mt-3 flex items-center gap-1.5 text-caption text-subtle">
                      <Clock size={12} /> {a.shift}: {hhmm(st.shift[0] * 60)} – {hhmm(st.shift[1] * 60)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-line text-center">
                  {[
                    [a.todayAppts, todays.length.toLocaleString(locale)],
                    [a.utilization, `${pct.toLocaleString(locale)}%`],
                    [a.weekRevenueStaff, fmtPrice(rev)],
                  ].map(([k, v]) => (
                    <div key={k} className="border-e border-line px-2 py-3.5 last:border-e-0">
                      <span className="num block font-display text-[1.25rem] leading-none text-ink">{v}</span>
                      <span className="mt-1.5 block text-[0.68rem] text-subtle">{k}</span>
                    </div>
                  ))}
                </div>
                <div className="h-1 bg-raised">
                  <motion.div
                    className="h-full"
                    style={{ background: st.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.3 + i * 0.07 }}
                  />
                </div>

                <Link
                  href={next ? `/admin/calendar?date=${next.date}&appt=${next.id}` : '/admin/calendar'}
                  className="flex items-center gap-3 px-5 py-3.5 text-small transition-colors hover:bg-raised/60"
                >
                  <CalendarDays size={15} className="shrink-0 text-accent" />
                  <span className="text-subtle">{a.nextAppt}:</span>
                  <span className="min-w-0 flex-1 truncate text-ink">
                    {next && nextSvc ? (
                      <>
                        {nm(nextSvc)} · <span className="num">{fmtDay(next.date, lang)} {hhmm(next.start)}</span>
                      </>
                    ) : (
                      a.none
                    )}
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>
      )}
    </>
  );
}

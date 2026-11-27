'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Crown, Phone, Search } from 'lucide-react';
import { staffById } from '@/data/staff';
import { useStore, type Appt, type Client } from '@/store/salon-store';
import { hhmm, todayISO } from '@/lib/dates';
import { isLive } from '@/lib/metrics';
import { Initials, PageHead, Sheet, Skeleton, StaffAvatar, StatusPill, useAdmin } from '@/components/admin/ui';
import { ApptSheet, NewApptModal, fmtDay } from '@/components/admin/appointments';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

type Row = { c: Client; visits: number; spent: number; last?: string; next?: Appt; history: Appt[] };

export default function ClientsPage() {
  const { a, nm, fmtPrice, lang, locale } = useAdmin();
  const store = useStore();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Row | null>(null);
  const [sheet, setSheet] = useState<Appt | null>(null);
  const [bookFor, setBookFor] = useState<string | null>(null);
  const today = todayISO();

  const rows = useMemo<Row[]>(() => {
    const by = new Map<string, Appt[]>();
    store.appts.forEach((x) => by.set(x.clientId, [...(by.get(x.clientId) ?? []), x]));
    return store.clients
      .map((c) => {
        const all = by.get(c.id) ?? [];
        const done = all.filter((x) => x.status === 'completed');
        return {
          c,
          visits: done.length,
          spent: done.reduce((s, x) => s + (store.serviceById(x.serviceId)?.price ?? 0), 0),
          last: done.length ? done[done.length - 1].date : undefined,
          next: all.find((x) => x.date >= today && isLive(x) && x.status !== 'completed'),
          history: [...all].reverse(),
        };
      })
      .sort((x, y) => y.spent - x.spent);
  }, [store, today]);

  const needle = q.trim().toLowerCase();
  const list = rows.filter((r) => !needle || nm(r.c.name).toLowerCase().includes(needle) || r.c.phone.includes(needle));
  const cur = open ? rows.find((r) => r.c.id === open.c.id) ?? open : null;

  return (
    <>
      <PageHead title={a.nav.clients} sub={`${list.length.toLocaleString(locale)} ${a.results}`} />

      <label className="mb-5 flex h-11 max-w-md items-center gap-2 rounded-full border border-line bg-surface px-4">
        <Search size={15} className="text-subtle" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={a.search} aria-label={a.search} className="w-full bg-transparent text-small text-ink outline-none placeholder:text-subtle" />
      </label>

      {!store.ready ? (
        <Skeleton className="h-96" />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((r, i) => (
            <motion.button
              key={r.c.id}
              type="button"
              onClick={() => setOpen(r)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: Math.min(i * 0.025, 0.4) }}
              className="group flex items-center gap-3.5 rounded-3xl border border-line bg-surface p-4 text-start transition-shadow hover:shadow-float"
            >
              <Initials name={nm(r.c.name)} size={46} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <b className="truncate text-body font-medium text-ink">{nm(r.c.name)}</b>
                  {r.c.vip && <Crown size={14} className="shrink-0 text-amber-500" />}
                  {r.c.id.startsWith('u-') && <span className="rounded-full bg-rose-500 px-1.5 text-[0.6rem] font-semibold text-white">NEW</span>}
                </span>
                <span className="num block text-caption text-subtle" dir="ltr">
                  {r.c.phone}
                </span>
                <span className="mt-1.5 flex flex-wrap gap-x-3 text-caption text-muted">
                  <span className="num">
                    {r.visits.toLocaleString(locale)} {a.visits}
                  </span>
                  <span className="num">{fmtPrice(r.spent)}</span>
                </span>
              </span>
              {r.next && (
                <span className="hidden shrink-0 rounded-xl bg-raised px-2.5 py-1.5 text-center sm:block">
                  <span className="block text-[0.62rem] text-subtle">{a.upcomingVisit}</span>
                  <span className="num block text-caption font-medium text-ink">{fmtDay(r.next.date, lang)}</span>
                </span>
              )}
            </motion.button>
          ))}
        </div>
      )}

      <Sheet open={!!open} onClose={() => setOpen(null)} title={cur ? nm(cur.c.name) : ''}>
        {cur && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Initials name={nm(cur.c.name)} size={64} />
              <div>
                <div className="flex items-center gap-2">
                  <b className="font-display text-[1.5rem] font-normal text-ink">{nm(cur.c.name)}</b>
                  {cur.c.vip && <span className="rounded-full bg-sel px-2 py-0.5 text-[0.66rem] text-on-sel">{a.vip}</span>}
                </div>
                <span className="num flex items-center gap-1.5 text-small text-muted" dir="ltr">
                  <Phone size={13} /> {cur.c.phone}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                [a.visits, cur.visits.toLocaleString(locale)],
                [a.spent, fmtPrice(cur.spent)],
                [a.lastVisit, cur.last ? fmtDay(cur.last, lang) : '—'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-line bg-surface p-3">
                  <span className="block text-[0.68rem] text-subtle">{k}</span>
                  <span className="num mt-1 block text-small font-medium text-ink">{v}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setBookFor(cur.c.id)}
              className="btn-primary flex h-12 w-full items-center justify-center gap-2 rounded-full text-small font-medium"
            >
              <CalendarPlus size={16} /> {a.bookAgain}
            </button>
            <div>
              <h3 className="mb-2.5 text-small font-medium text-ink">{a.history}</h3>
              <ul className="space-y-1.5">
                {cur.history.map((x) => {
                  const s = store.serviceById(x.serviceId);
                  const st = staffById(x.staffId);
                  return (
                    <li key={x.id}>
                      <button
                        type="button"
                        onClick={() => setSheet(x)}
                        className={cn('flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-2.5 text-start hover:border-line-strong', x.date >= today && 'border-ink/40')}
                      >
                        <StaffAvatar staff={st} size={30} />
                        <span className="min-w-0 flex-1">
                          <b className="block truncate text-small font-medium text-ink">{s ? nm(s) : ''}</b>
                          <span className="num text-caption text-subtle">
                            {fmtDay(x.date, lang)} · {hhmm(x.start)}
                          </span>
                        </span>
                        <StatusPill status={x.status} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </Sheet>

      <ApptSheet appt={sheet} onClose={() => setSheet(null)} />
      <NewApptModal open={!!bookFor} preset={bookFor ? { clientId: bookFor } : undefined} onClose={() => setBookFor(null)} />
    </>
  );
}

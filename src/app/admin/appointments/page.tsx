'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { staffById } from '@/data/staff';
import { useStore, type Appt, type ApptStatus } from '@/store/salon-store';
import { hhmm, todayISO } from '@/lib/dates';
import { PageHead, Segmented, Skeleton, SourceBadge, StaffAvatar, StatusPill, useAdmin } from '@/components/admin/ui';
import { ApptSheet, NewApptModal, fmtDay } from '@/components/admin/appointments';
import { cn } from '@/lib/utils';

type Range = 'today' | 'upcoming' | 'past' | 'all';
const STATUSES: ApptStatus[] = ['pending', 'confirmed', 'completed', 'cancelled', 'noshow'];

export default function AppointmentsPage() {
  const { a, nm, fmtPrice, lang, locale } = useAdmin();
  const store = useStore();
  const [range, setRange] = useState<Range>('upcoming');
  const [status, setStatus] = useState<ApptStatus | 'all'>('all');
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(40);
  const [sheet, setSheet] = useState<Appt | null>(null);
  const [adding, setAdding] = useState(false);
  const today = todayISO();

  const inRange = useMemo(
    () =>
      store.appts.filter((x) =>
        range === 'today' ? x.date === today : range === 'upcoming' ? x.date >= today : range === 'past' ? x.date < today : true,
      ),
    [store.appts, range, today],
  );
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = inRange.filter((x) => {
      if (status !== 'all' && x.status !== status) return false;
      if (!needle) return true;
      const c = store.clientById(x.clientId);
      const s = store.serviceById(x.serviceId);
      return (c && (nm(c.name).toLowerCase().includes(needle) || c.phone.includes(needle))) || (s && nm(s).toLowerCase().includes(needle));
    });
    return range === 'past' || range === 'all' ? [...out].reverse() : out;
  }, [inRange, status, q, store, nm, range]);

  return (
    <>
      <PageHead
        title={a.nav.appointments}
        sub={`${list.length.toLocaleString(locale)} ${a.results}`}
        actions={
          <button type="button" onClick={() => setAdding(true)} className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-small font-medium">
            <Plus size={16} /> {a.newAppt}
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Segmented
          id="appt-range"
          value={range}
          onChange={(v) => {
            setRange(v);
            setLimit(40);
          }}
          options={[
            { value: 'today', label: a.todayTab },
            { value: 'upcoming', label: a.upcoming },
            { value: 'past', label: a.past },
            { value: 'all', label: a.all },
          ]}
        />
        <label className="flex h-11 min-w-[220px] flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 sm:max-w-sm">
          <Search size={15} className="text-subtle" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={a.search} aria-label={a.search} className="w-full bg-transparent text-small text-ink outline-none placeholder:text-subtle" />
        </label>
      </div>

      <div className="no-scrollbar mb-5 flex gap-1.5 overflow-x-auto">
        {(['all', ...STATUSES] as const).map((s) => {
          const n = s === 'all' ? inRange.length : inRange.filter((x) => x.status === s).length;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={cn('flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-caption transition-colors', status === s ? 'border-sel bg-sel text-on-sel' : 'border-line bg-surface text-muted hover:text-ink')}
            >
              {s === 'all' ? a.all : a.status[s]}
              <span className="num opacity-70">{n.toLocaleString(locale)}</span>
            </button>
          );
        })}
      </div>

      {!store.ready ? (
        <Skeleton className="h-96" />
      ) : list.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line-strong py-16 text-center text-muted">{a.empty}</p>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-3xl border border-line bg-surface md:block">
            <table className="w-full text-small">
              <thead>
                <tr className="border-b border-line text-start text-caption text-subtle">
                  {[a.when, a.client, a.service, a.stylist, a.price, a.sourceLbl, a.statusLbl].map((h) => (
                    <th key={h} className="px-4 py-3 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {list.slice(0, limit).map((x, i) => {
                  const c = store.clientById(x.clientId);
                  const s = store.serviceById(x.serviceId);
                  const st = staffById(x.staffId);
                  const fresh = store.newIds.includes(x.id);
                  return (
                    <motion.tr
                      key={x.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: Math.min(i * 0.01, 0.3) }}
                      onClick={() => {
                        setSheet(x);
                        if (fresh) store.markSeen([x.id]);
                      }}
                      className={cn('cursor-pointer transition-colors hover:bg-raised/60', fresh && 'bg-rose-500/[0.05]')}
                    >
                      <td className="num whitespace-nowrap px-4 py-3 text-ink">
                        {fmtDay(x.date, lang)} <span className="text-subtle">· {hhmm(x.start)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2">
                          <b className="font-medium text-ink">{c ? nm(c.name) : '—'}</b>
                          {fresh && <span className="rounded-full bg-rose-500 px-1.5 text-[0.6rem] font-semibold text-white">NEW</span>}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted">{s ? nm(s) : ''}</td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2 whitespace-nowrap text-muted">
                          <StaffAvatar staff={st} size={22} ring={false} />
                          {st ? nm(st.name).split(' ')[0] : ''}
                        </span>
                      </td>
                      <td className="num whitespace-nowrap px-4 py-3 text-ink">{s ? fmtPrice(s.price) : ''}</td>
                      <td className="px-4 py-3">
                        <SourceBadge source={x.source} />
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill status={x.status} />
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="space-y-2 md:hidden">
            {list.slice(0, limit).map((x) => {
              const c = store.clientById(x.clientId);
              const s = store.serviceById(x.serviceId);
              const st = staffById(x.staffId);
              return (
                <li key={x.id}>
                  <button type="button" onClick={() => setSheet(x)} className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-start">
                    <StaffAvatar staff={st} size={36} />
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-small font-medium text-ink">{c ? nm(c.name) : '—'}</b>
                      <span className="block truncate text-caption text-subtle">{s ? nm(s) : ''}</span>
                      <span className="num block text-caption text-muted">
                        {fmtDay(x.date, lang)} · {hhmm(x.start)}
                      </span>
                    </span>
                    <StatusPill status={x.status} />
                  </button>
                </li>
              );
            })}
          </ul>

          {list.length > limit && (
            <div className="mt-5 text-center">
              <button type="button" onClick={() => setLimit((l) => l + 40)} className="btn-line h-11 px-6 text-small">
                + {(list.length - limit).toLocaleString(locale)}
              </button>
            </div>
          )}
        </>
      )}

      <ApptSheet appt={sheet} onClose={() => setSheet(null)} />
      <NewApptModal open={adding} onClose={() => setAdding(false)} />
    </>
  );
}

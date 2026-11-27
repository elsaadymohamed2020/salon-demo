'use client';

import { Suspense, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { STAFF, staffById, type Staff } from '@/data/staff';
import { useStore, type Appt } from '@/store/salon-store';
import { addDays, fromISO, hhmm, nowMinutes, toISO, todayISO, weekStart } from '@/lib/dates';
import { durOf } from '@/lib/metrics';
import { PageHead, Segmented, Skeleton, StaffAvatar, useAdmin } from '@/components/admin/ui';
import { ApptSheet, NewApptModal, type Preset } from '@/components/admin/appointments';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const OPEN = CONFIG.openHour * 60;
const CLOSE = CONFIG.closeHour * 60;
const PX = 1.3; // pixels per minute
const HOURS = Array.from({ length: CONFIG.closeHour - CONFIG.openHour + 1 }, (_, i) => CONFIG.openHour + i);

function Block({ x, staff, compact, onOpen, i }: { x: Appt; staff?: Staff; compact?: boolean; onOpen: () => void; i: number }) {
  const { nm } = useAdmin();
  const store = useStore();
  const svc = store.serviceById(x.serviceId);
  const c = store.clientById(x.clientId);
  const dur = svc?.dur ?? 60;
  const fresh = store.newIds.includes(x.id);
  const color = staff?.color ?? '#888';
  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: x.status === 'cancelled' ? 0.45 : 1, scale: 1 }}
      transition={{ duration: 0.4, ease: EASE, delay: Math.min(i * 0.015, 0.4) }}
      whileHover={{ y: -1 }}
      className={cn(
        'absolute inset-x-1 overflow-hidden rounded-xl border-s-[3px] px-2 py-1 text-start shadow-sm transition-shadow hover:z-10 hover:shadow-float',
        x.status === 'pending' && 'outline-dashed outline-1 -outline-offset-1',
        fresh && 'ring-2 ring-rose-500',
      )}
      style={{
        top: (x.start - OPEN) * PX + 1,
        height: Math.max(dur * PX - 3, 22),
        background: `color-mix(in srgb, ${color} 16%, rgb(var(--surface)))`,
        borderInlineStartColor: color,
        outlineColor: color,
      }}
    >
      <span className="num flex items-center gap-1 text-[0.66rem] font-semibold" style={{ color }}>
        <span dir="ltr">
          {hhmm(x.start)}
          {!compact && `–${hhmm(x.start + dur)}`}
        </span>
        {fresh && <span className="ms-auto rounded-full bg-rose-500 px-1 text-[0.55rem] text-white">NEW</span>}
      </span>
      <span className={cn('block truncate text-[0.74rem] font-medium leading-tight text-ink', x.status === 'cancelled' && 'line-through')}>{svc ? nm(svc) : ''}</span>
      {!compact && dur >= 45 && <span className="block truncate text-[0.68rem] text-muted">{c ? nm(c.name) : ''}</span>}
    </motion.button>
  );
}

function CalendarView() {
  const { a, nm, lang, locale } = useAdmin();
  const store = useStore();
  const params = useSearchParams();
  const [date, setDate] = useState(params.get('date') ?? todayISO());
  const [view, setView] = useState<'day' | 'week'>('day');
  const [hidden, setHidden] = useState<string[]>([]);
  const [sheet, setSheet] = useState<Appt | null>(null);
  const [preset, setPreset] = useState<Preset | null>(null);
  const [now, setNow] = useState(nowMinutes());
  const scrollRef = useRef<HTMLDivElement>(null);
  const dur = useMemo(() => durOf(store.services), [store.services]);

  // Deep link from notifications: ?date=…&appt=…
  useEffect(() => {
    const id = params.get('appt');
    if (!id || !store.ready) return;
    const x = store.appts.find((p) => p.id === id);
    if (x) {
      setDate(x.date);
      setSheet(x);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, store.ready]);

  useEffect(() => {
    const t = setInterval(() => setNow(nowMinutes()), 60000);
    return () => clearInterval(t);
  }, []);

  // Scroll the grid near "now" (or opening time) when the day changes.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const target = date === todayISO() ? Math.max(0, (now - OPEN - 60) * PX) : 0;
    el.scrollTo({ top: target, behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, view, store.ready]);

  const d = fromISO(date);
  const days = view === 'week' ? Array.from({ length: 7 }, (_, i) => toISO(addDays(weekStart(d, lang), i))) : [date];
  const staff = STAFF.filter((s) => !hidden.includes(s.id));
  const step = (n: number) => setDate(toISO(addDays(d, view === 'week' ? n * 7 : n)));
  const label =
    view === 'day'
      ? d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })
      : `${fromISO(days[0]).toLocaleDateString(locale, { day: 'numeric', month: 'short' })} – ${fromISO(days[6]).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}`;

  const columns =
    view === 'day'
      ? staff.map((s) => ({ key: s.id, staff: s, date, items: store.appts.filter((x) => x.date === date && x.staffId === s.id) }))
      : days.map((iso) => ({ key: iso, staff: undefined as Staff | undefined, date: iso, items: store.appts.filter((x) => x.date === iso && !hidden.includes(x.staffId)) }));

  function onGridClick(e: MouseEvent<HTMLDivElement>, col: (typeof columns)[number]) {
    const r = e.currentTarget.getBoundingClientRect();
    const m = Math.floor(((e.clientY - r.top) / PX + OPEN) / 30) * 30;
    if (m + 30 > CLOSE) return;
    setPreset({ date: col.date, start: m, staffId: col.staff?.id });
  }

  const showNow = days.includes(todayISO()) && now >= OPEN && now <= CLOSE;

  return (
    <>
      <PageHead
        title={a.nav.calendar}
        sub={label}
        actions={
          <>
            <Segmented
              id="cal-view"
              value={view}
              onChange={setView}
              options={[
                { value: 'day', label: a.day },
                { value: 'week', label: a.week },
              ]}
            />
            <button type="button" onClick={() => setPreset({ date })} className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-small font-medium">
              <Plus size={16} /> {a.newAppt}
            </button>
          </>
        }
      />

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => step(-1)} aria-label={a.prev} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-ink">
            <ChevronLeft size={17} className="rtl:-scale-x-100" />
          </button>
          <button type="button" onClick={() => setDate(todayISO())} className="h-10 rounded-full border border-line bg-surface px-4 text-small text-ink hover:border-ink">
            {a.today}
          </button>
          <button type="button" onClick={() => step(1)} aria-label={a.next} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-ink">
            <ChevronRight size={17} className="rtl:-scale-x-100" />
          </button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="ms-2 hidden font-display text-[1.2rem] text-ink sm:block"
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="no-scrollbar flex max-w-full gap-1.5 overflow-x-auto">
          {STAFF.map((s) => {
            const on = !hidden.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => setHidden((h) => (on ? [...h, s.id] : h.filter((x) => x !== s.id)))}
                className={cn('flex shrink-0 items-center gap-2 rounded-full border py-1 pe-3 ps-1 text-caption transition-all', on ? 'border-line bg-surface text-ink' : 'border-dashed border-line text-subtle opacity-60')}
              >
                <StaffAvatar staff={s} size={22} ring={false} />
                {nm(s.name).split(' ')[0]}
                <span className="h-2 w-2 rounded-full" style={{ background: on ? s.color : 'transparent', border: `1px solid ${s.color}` }} />
              </button>
            );
          })}
        </div>
      </div>

      {!store.ready ? (
        <Skeleton className="h-[640px]" />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          <div ref={scrollRef} className="slim-scroll max-h-[calc(100svh-260px)] min-h-[480px] overflow-auto">
            <div className="flex min-w-max">
              {/* Time gutter */}
              <div className="sticky start-0 z-20 w-14 shrink-0 border-e border-line bg-surface">
                <div className="sticky top-0 z-10 h-16 border-b border-line bg-surface" />
                <div className="relative" style={{ height: (CLOSE - OPEN) * PX }}>
                  {HOURS.map((h) => (
                    <span key={h} className="num absolute end-2 -translate-y-1/2 text-[0.66rem] text-subtle" style={{ top: (h * 60 - OPEN) * PX }}>
                      {h > CONFIG.openHour && h < CONFIG.closeHour ? `${String(h).padStart(2, '0')}:00` : ''}
                    </span>
                  ))}
                </div>
              </div>

              {columns.map((col) => {
                const isToday = col.date === todayISO();
                return (
                  <div key={col.key} className={cn('relative shrink-0 border-e border-line last:border-e-0', view === 'day' ? 'w-[200px] flex-1 lg:min-w-[200px]' : 'w-[150px] flex-1 lg:min-w-[120px]')}>
                    {/* Column header */}
                    <div className="sticky top-0 z-10 flex h-16 items-center gap-2.5 border-b border-line bg-surface/95 px-3 backdrop-blur">
                      {col.staff ? (
                        <>
                          <StaffAvatar staff={col.staff} size={32} />
                          <span className="min-w-0">
                            <b className="block truncate text-small font-medium text-ink">{nm(col.staff.name)}</b>
                            <span className="num text-[0.68rem] text-subtle">
                              {col.items.filter((x) => x.status !== 'cancelled').length.toLocaleString(locale)} · <span dir="ltr">{hhmm(col.staff.shift[0] * 60)}–{hhmm(col.staff.shift[1] * 60)}</span>
                            </span>
                          </span>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setDate(col.date);
                            setView('day');
                          }}
                          className="flex items-center gap-2 text-start"
                        >
                          <span className={cn('num flex h-9 w-9 items-center justify-center rounded-full font-display text-[1.05rem]', isToday ? 'bg-sel text-on-sel' : 'text-ink')}>
                            {fromISO(col.date).getDate().toLocaleString(locale)}
                          </span>
                          <span className="text-caption text-muted">{fromISO(col.date).toLocaleDateString(locale, { weekday: 'short' })}</span>
                        </button>
                      )}
                    </div>

                    {/* Grid */}
                    <div className="relative cursor-copy" style={{ height: (CLOSE - OPEN) * PX }} onClick={(e) => onGridClick(e, col)}>
                      {HOURS.slice(0, -1).map((h) => (
                        <span key={h} aria-hidden className="pointer-events-none absolute inset-x-0 border-t border-line" style={{ top: (h * 60 - OPEN) * PX }}>
                          <span className="absolute inset-x-0 top-[calc(30*1.3px)] border-t border-dashed border-line/60" />
                        </span>
                      ))}
                      {col.staff && (
                        <>
                          {col.staff.shift[0] * 60 > OPEN && (
                            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 bg-[repeating-linear-gradient(45deg,rgb(var(--line)/0.55)_0_1px,transparent_1px_9px)]" style={{ height: (col.staff.shift[0] * 60 - OPEN) * PX }} />
                          )}
                          {col.staff.shift[1] * 60 < CLOSE && (
                            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 bg-[repeating-linear-gradient(45deg,rgb(var(--line)/0.55)_0_1px,transparent_1px_9px)]" style={{ height: (CLOSE - col.staff.shift[1] * 60) * PX }} />
                          )}
                        </>
                      )}
                      {col.items.map((x, i) => (
                        <Block key={x.id} x={x} i={i} staff={col.staff ?? staffById(x.staffId)} compact={view === 'week'} onOpen={() => setSheet(x)} />
                      ))}
                      {showNow && isToday && (
                        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-rose-500" style={{ top: (now - OPEN) * PX }}>
                          <span className="absolute -start-1 -top-[3px] h-2 w-2 rounded-full bg-rose-500" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <ApptSheet appt={sheet} onClose={() => setSheet(null)} />
      <NewApptModal open={!!preset} preset={preset ?? undefined} onClose={() => setPreset(null)} />
    </>
  );
}

export default function CalendarPage() {
  return (
    <Suspense fallback={<Skeleton className="h-[640px]" />}>
      <CalendarView />
    </Suspense>
  );
}

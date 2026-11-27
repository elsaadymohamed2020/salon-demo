'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, Clock, CreditCard, Phone, Plus, RotateCcw, Search, Timer, UserX, X } from 'lucide-react';
import { CATS } from '@/data/services';
import { STAFF, staffById } from '@/data/staff';
import { useStore, type Appt } from '@/store/salon-store';
import { slotsFor, staffFor } from '@/lib/availability';
import { fromISO, hhmm, todayISO } from '@/lib/dates';
import { durOf } from '@/lib/metrics';
import { Modal, Sheet, StaffAvatar, StatusPill, SourceBadge, useAdmin, useToast, Initials } from '@/components/admin/ui';
import { cn } from '@/lib/utils';

export function fmtDay(iso: string, lang: 'ar' | 'en') {
  return fromISO(iso).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

/* ---------------- Appointment details ---------------- */
export function ApptSheet({ appt, onClose }: { appt: Appt | null; onClose: () => void }) {
  const { a, nm, fmtPrice, lang } = useAdmin();
  const store = useStore();
  const toast = useToast();
  const [shown, setShown] = useState<Appt | null>(appt);
  useEffect(() => {
    if (appt) setShown(appt);
  }, [appt]);
  // Follow live edits of the same appointment.
  const cur = shown ? store.appts.find((x) => x.id === shown.id) ?? shown : null;
  const svc = cur ? store.serviceById(cur.serviceId) : undefined;
  const client = cur ? store.clientById(cur.clientId) : undefined;
  const st = cur ? staffById(cur.staffId) : undefined;

  const set = (patch: Partial<Appt>) => {
    if (!cur) return;
    store.updateAppt(cur.id, patch);
    toast(a.updated);
  };

  return (
    <Sheet open={!!appt} onClose={onClose} title={a.details}>
      {cur && svc && (
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={svc.img} alt="" className="aspect-[16/9] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
              <div>
                <div className="font-display text-[1.6rem] leading-tight">{nm(svc)}</div>
                <div className="num mt-0.5 text-small text-white/80">{fmtPrice(svc.price)}</div>
              </div>
              <StatusPill status={cur.status} className="bg-white/90 text-[#141312] ring-0" />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5">
            <Initials name={client ? nm(client.name) : '—'} size={44} />
            <div className="min-w-0 flex-1">
              <b className="block truncate text-body font-medium text-ink">{client ? nm(client.name) : '—'}</b>
              <span className="num flex items-center gap-1.5 text-caption text-subtle" dir="ltr">
                <Phone size={12} /> {client?.phone}
              </span>
            </div>
            {client?.vip && <span className="rounded-full bg-sel px-2 py-0.5 text-[0.66rem] text-on-sel">{a.vip}</span>}
          </div>

          <dl className="divide-y divide-line rounded-2xl border border-line bg-surface px-4 text-small">
            {[
              [<CalendarDays key="i" size={15} />, a.date, fmtDay(cur.date, lang)],
              [<Clock key="i" size={15} />, a.time, <span key="t" dir="ltr">{`${hhmm(cur.start)} – ${hhmm(cur.start + svc.dur)}`}</span>],
              [<Timer key="i" size={15} />, a.duration, `${svc.dur} ${a.min}`],
              [<CreditCard key="i" size={15} />, a.deposit, cur.deposit ? fmtPrice(cur.deposit) : '—'],
            ].map(([icon, k, v]) => (
              <div key={String(k)} className="flex items-center justify-between gap-3 py-3">
                <dt className="flex items-center gap-2 text-muted">
                  <span className="text-accent">{icon}</span>
                  {k}
                </dt>
                <dd className="num text-ink">{v}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted">{a.stylist}</dt>
              <dd className="flex items-center gap-2 text-ink">
                <StaffAvatar staff={st} size={24} />
                {st ? nm(st.name) : '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted">{a.sourceLbl}</dt>
              <dd>
                <SourceBadge source={cur.source} />
              </dd>
            </div>
          </dl>

          <div className="grid grid-cols-2 gap-2">
            {cur.status === 'pending' && (
              <button type="button" onClick={() => set({ status: 'confirmed' })} className="btn-primary col-span-2 flex h-12 items-center justify-center gap-2 rounded-full text-small font-medium">
                <Check size={16} /> {a.confirm}
              </button>
            )}
            {(cur.status === 'pending' || cur.status === 'confirmed') && (
              <>
                <button type="button" onClick={() => set({ status: 'completed' })} className="btn-line h-11 text-small">
                  <Check size={15} /> {a.complete}
                </button>
                <button type="button" onClick={() => set({ status: 'noshow' })} className="btn-line h-11 text-small">
                  <UserX size={15} /> {a.noshow}
                </button>
                <button type="button" onClick={() => set({ status: 'cancelled' })} className="col-span-2 flex h-11 items-center justify-center gap-2 rounded-full text-small text-red transition-colors hover:bg-red/10">
                  <X size={15} /> {a.cancel}
                </button>
              </>
            )}
            {(cur.status === 'cancelled' || cur.status === 'noshow' || cur.status === 'completed') && (
              <button type="button" onClick={() => set({ status: 'confirmed' })} className="btn-line col-span-2 h-11 text-small">
                <RotateCcw size={15} /> {a.restore}
              </button>
            )}
          </div>
        </div>
      )}
    </Sheet>
  );
}

/* ---------------- New appointment ---------------- */
export type Preset = { date?: string; start?: number; staffId?: string; clientId?: string };

export function NewApptModal({ open, preset, onClose }: { open: boolean; preset?: Preset; onClose: () => void }) {
  const { a, nm, fmtPrice } = useAdmin();
  const store = useStore();
  const toast = useToast();
  const [mode, setMode] = useState<'existing' | 'new'>('existing');
  const [clientId, setClientId] = useState('');
  const [q, setQ] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(1);
  const [staffId, setStaffId] = useState('any');
  const [date, setDate] = useState(todayISO());
  const [start, setStart] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setMode(preset?.clientId ? 'existing' : 'existing');
    setClientId(preset?.clientId ?? '');
    setQ('');
    setName('');
    setPhone('');
    const st = preset?.staffId ? staffById(preset.staffId) : undefined;
    const svc = st ? store.services.find((s) => st.cats.includes(s.cat)) : store.services[0];
    setServiceId(svc?.id ?? 1);
    setStaffId(preset?.staffId ?? 'any');
    setDate(preset?.date ?? todayISO());
    setStart(preset?.start ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const svc = store.services.find((s) => s.id === serviceId) ?? store.services[0];
  const qualified = staffFor(svc);
  const staffOk = staffId === 'any' || qualified.some((s) => s.id === staffId);
  const slots = useMemo(
    () => (open ? slotsFor(fromISO(date), svc, staffOk ? staffId : 'any', store.appts, durOf(store.services)) : []),
    [open, date, svc, staffId, staffOk, store.appts, store.services],
  );
  const matches = store.clients.filter((c) => !q || nm(c.name).toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q)).slice(0, 6);
  const chosen = store.clients.find((c) => c.id === clientId);
  const canSave = start != null && !slots.find((s) => s.m === start)?.booked && (mode === 'existing' ? !!chosen : name.trim().length > 1);

  function save() {
    if (!canSave || start == null) return;
    const who =
      staffOk && staffId !== 'any'
        ? staffId
        : qualified.find((s) => !store.appts.some((x) => x.staffId === s.id && x.date === date && x.status !== 'cancelled' && x.start < start + svc.dur && start < x.start + (store.serviceById(x.serviceId)?.dur ?? 60)))?.id ??
          qualified[0]?.id ??
          STAFF[0].id;
    store.addAppt({
      clientId: mode === 'existing' ? chosen?.id : undefined,
      clientName: name,
      phone,
      serviceId: svc.id,
      staffId: who,
      date,
      start,
      status: 'confirmed',
      source: 'admin',
    });
    toast(a.created);
    onClose();
  }

  const label = 'mb-2 block text-caption font-medium text-muted';
  const field = 'h-11 w-full rounded-xl border border-line-strong bg-surface px-3 text-small text-ink outline-none transition-colors focus:border-ink';

  return (
    <Modal open={open} onClose={onClose} title={a.newAppt}>
      <div className="space-y-5">
        {/* Client */}
        <div>
          <div className="mb-2 flex gap-1 rounded-full border border-line bg-surface p-1 text-small">
            {(['existing', 'new'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn('flex-1 rounded-full py-1.5 transition-colors', mode === m ? 'bg-sel text-on-sel' : 'text-muted hover:text-ink')}
              >
                {m === 'existing' ? a.existing : a.newClient}
              </button>
            ))}
          </div>
          {mode === 'existing' ? (
            chosen ? (
              <div className="flex items-center gap-3 rounded-xl border border-ink/70 bg-surface p-2.5">
                <Initials name={nm(chosen.name)} size={34} />
                <span className="min-w-0 flex-1">
                  <b className="block truncate text-small font-medium text-ink">{nm(chosen.name)}</b>
                  <span className="num text-caption text-subtle" dir="ltr">
                    {chosen.phone}
                  </span>
                </span>
                <button type="button" onClick={() => setClientId('')} aria-label={a.close} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:text-ink">
                  <X size={15} />
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-line-strong bg-surface">
                <label className="flex items-center gap-2 px-3">
                  <Search size={15} className="text-subtle" />
                  <input
                    data-autofocus
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={a.search}
                    aria-label={a.pickClient}
                    className="h-11 w-full bg-transparent text-small text-ink outline-none placeholder:text-subtle"
                  />
                </label>
                <ul className="slim-scroll max-h-44 overflow-y-auto border-t border-line">
                  {matches.map((c) => (
                    <li key={c.id}>
                      <button type="button" onClick={() => setClientId(c.id)} className="flex w-full items-center gap-3 px-3 py-2 text-start hover:bg-raised">
                        <Initials name={nm(c.name)} size={28} />
                        <span className="flex-1 text-small text-ink">{nm(c.name)}</span>
                        <span className="num text-caption text-subtle" dir="ltr">
                          {c.phone}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder={a.name} aria-label={a.name} className={field} />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" aria-label={a.phone} dir="ltr" inputMode="tel" className={cn(field, 'rtl:text-right')} />
            </div>
          )}
        </div>

        {/* Service */}
        <div>
          <label className={label} htmlFor="na-svc">
            {a.service}
          </label>
          <select
            id="na-svc"
            value={serviceId}
            onChange={(e) => {
              setServiceId(Number(e.target.value));
              setStart(null);
            }}
            className={field}
          >
            {CATS.map((c) => (
              <optgroup key={c.id} label={nm(c)}>
                {store.services
                  .filter((s) => s.cat === c.id)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {nm(s)} · {s.dur} {a.min} · {fmtPrice(s.price)}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Stylist */}
        <div>
          <span className={label}>{a.stylist}</span>
          <div className="flex flex-wrap gap-2">
            {[{ id: 'any' }, ...qualified].map((s) => {
              const person = s.id === 'any' ? null : staffById(s.id);
              const on = (staffOk ? staffId : 'any') === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStaffId(s.id);
                    setStart(null);
                  }}
                  className={cn(
                    'flex items-center gap-2 rounded-full border py-1 pe-3.5 ps-1 text-small transition-colors',
                    on ? 'border-sel bg-sel text-on-sel' : 'border-line text-ink hover:border-line-strong',
                    s.id === 'any' && 'ps-3.5',
                  )}
                >
                  {person && <img src={person.img} alt="" className="h-7 w-7 rounded-full object-cover" />}
                  {person ? nm(person.name) : a.all}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date + time */}
        <div>
          <label className={label} htmlFor="na-date">
            {a.date}
          </label>
          <input
            id="na-date"
            type="date"
            value={date}
            min={todayISO()}
            onChange={(e) => {
              setDate(e.target.value || todayISO());
              setStart(null);
            }}
            className={field}
          />
        </div>
        <div>
          <span className={label}>{a.time}</span>
          {slots.some((s) => !s.booked) ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(70px,1fr))] gap-1.5">
              {slots.map((s) => (
                <button
                  key={s.m}
                  type="button"
                  disabled={s.booked}
                  onClick={() => setStart(s.m)}
                  className={cn(
                    'num rounded-lg border py-2 text-caption font-medium transition-colors',
                    s.booked ? 'cursor-not-allowed border-dashed border-line text-subtle/50 line-through' : start === s.m ? 'border-sel bg-sel text-on-sel' : 'border-line text-ink hover:border-ink',
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-line-strong py-5 text-center text-small text-muted">{a.noTimes}</p>
          )}
        </div>

        <button
          type="button"
          disabled={!canSave}
          onClick={save}
          className="btn-primary flex h-12 w-full items-center justify-center gap-2 rounded-full text-small font-medium"
        >
          <Plus size={16} /> {a.newAppt}
        </button>
      </div>
    </Modal>
  );
}

import { CONFIG } from '@/config/salon';
import type { Service } from '@/data/services';
import { STAFF, type Staff } from '@/data/staff';
import type { Appt } from '@/store/salon-store';
import { nowMinutes, toISO } from '@/lib/dates';
import { fmtMinutes, type Slot } from '@/lib/slots';

/* Real availability from the shared appointment book: a slot is open when at least one
   qualified stylist (or the chosen one) is on shift and has no overlapping booking. */

export const staffFor = (service: Service) => STAFF.filter((s) => s.cats.includes(service.cat));

export function isFree(appts: Appt[], durOf: (id: number) => number, staffId: string, date: string, start: number, dur: number) {
  const end = start + dur;
  return !appts.some(
    (a) =>
      a.staffId === staffId &&
      a.date === date &&
      a.status !== 'cancelled' &&
      a.start < end &&
      start < a.start + durOf(a.serviceId),
  );
}

const onShift = (st: Staff, start: number, dur: number) => start >= st.shift[0] * 60 && start + dur <= st.shift[1] * 60;

export function slotsFor(
  date: Date,
  service: Service,
  staffId: string,
  appts: Appt[],
  durOf: (id: number) => number,
): Slot[] {
  const iso = toISO(date);
  const isToday = iso === toISO(new Date());
  const now = nowMinutes();
  const pool = staffId === 'any' ? staffFor(service) : STAFF.filter((s) => s.id === staffId);
  const out: Slot[] = [];
  for (let m = CONFIG.openHour * 60; m + service.dur <= CONFIG.closeHour * 60; m += CONFIG.slotMinutes) {
    if (isToday && m <= now) continue;
    const free = pool.some((st) => onShift(st, m, service.dur) && isFree(appts, durOf, st.id, iso, m, service.dur));
    out.push({ m, label: fmtMinutes(m), booked: !free });
  }
  return out;
}

/* First qualified stylist free at that time ("any stylist" bookings). */
export function assignStaff(date: string, service: Service, start: number, appts: Appt[], durOf: (id: number) => number) {
  return (
    staffFor(service).find((st) => onShift(st, start, service.dur) && isFree(appts, durOf, st.id, date, start, service.dur))?.id ??
    staffFor(service)[0]?.id ??
    STAFF[0].id
  );
}

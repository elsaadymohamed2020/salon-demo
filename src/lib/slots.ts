import { CONFIG } from '@/config/salon';
import type { Service } from '@/data/services';
import { SERVICES } from '@/data/services';

export type Slot = { m: number; label: string; booked: boolean };

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Next 7 open days (skips configured closed weekdays). */
export function getDates(): Date[] {
  const out: Date[] = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    if (CONFIG.closedWeekdays.includes(d.getDay())) continue;
    out.push(d);
  }
  return out;
}

/** Bookable start times for a service on a date; deterministic "booked" slots make the demo feel live. */
export function getSlots(date: Date, service: Service): Slot[] {
  const slots: Slot[] = [];
  const durSlots = Math.max(1, Math.ceil(service.dur / CONFIG.slotMinutes));
  const isToday = date.toDateString() === new Date().toDateString();
  const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
  for (let m = CONFIG.openHour * 60; m + durSlots * CONFIG.slotMinutes <= CONFIG.closeHour * 60; m += CONFIG.slotMinutes) {
    if (isToday && m <= nowMin) continue;
    const booked = hashStr(date.toDateString() + m) % 4 === 0;
    slots.push({ m, label: fmtMinutes(m), booked });
  }
  return slots;
}

export function nextOpenSlot(): { d: Date; s: Slot } | null {
  for (const d of getDates()) {
    const s = getSlots(d, SERVICES[0]).find((x) => !x.booked);
    if (s) return { d, s };
  }
  return null;
}

export function fmtMinutes(m: number): string {
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

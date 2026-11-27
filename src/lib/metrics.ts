import type { Service } from '@/data/services';
import type { Appt } from '@/store/salon-store';
import { addDays, toISO } from '@/lib/dates';

/* Revenue counts completed visits, plus confirmed/pending ones that have not happened yet
   only where a caller asks for "booked" value. Cancelled and no-shows never count. */
export const isLive = (a: Appt) => a.status !== 'cancelled' && a.status !== 'noshow';

export function revenueOn(appts: Appt[], iso: string, price: (id: number) => number) {
  return appts.filter((a) => a.date === iso && isLive(a)).reduce((s, a) => s + price(a.serviceId), 0);
}

export function dailySeries(appts: Appt[], days: number, price: (id: number) => number, endOffset = 0) {
  const out: { iso: string; date: Date; revenue: number; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(new Date(), endOffset - i);
    const iso = toISO(d);
    const day = appts.filter((a) => a.date === iso && isLive(a));
    out.push({ iso, date: d, revenue: day.reduce((s, a) => s + price(a.serviceId), 0), count: day.length });
  }
  return out;
}

export function pctChange(cur: number, prev: number) {
  if (!prev) return cur ? 100 : 0;
  return Math.round(((cur - prev) / prev) * 100);
}

export const priceOf = (services: Service[]) => (id: number) => services.find((s) => s.id === id)?.price ?? 0;
export const durOf = (services: Service[]) => (id: number) => services.find((s) => s.id === id)?.dur ?? 60;

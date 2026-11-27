/* Local-calendar date helpers. Appointments store dates as local 'YYYY-MM-DD' strings. */
const pad = (n: number) => String(n).padStart(2, '0');

export const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const fromISO = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};

export const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

export const todayISO = () => toISO(new Date());

export const nowMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

/* Monday-first in English, Saturday-first in Arabic (Egypt). */
export const weekStart = (d: Date, lang: 'ar' | 'en') => {
  const first = lang === 'ar' ? 6 : 1;
  const diff = (d.getDay() - first + 7) % 7;
  return addDays(d, -diff);
};

export const hhmm = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

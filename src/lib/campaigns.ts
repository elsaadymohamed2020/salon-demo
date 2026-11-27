import type { LocalText } from '@/config/salon';
import type { Service } from '@/data/services';
import { addDays, toISO, todayISO } from '@/lib/dates';

/* ==================== Campaigns & offers ====================
   A campaign is an offer (percent or fixed discount on chosen services) plus how it is
   promoted: a WhatsApp broadcast to an audience segment and/or a card on the website.
   Active website campaigns automatically discount the website menu and booking. */

export type Audience = 'all' | 'vip' | 'inactive' | 'new' | 'interest';
export type CampaignStatus = 'active' | 'scheduled' | 'ended' | 'paused';

export type Campaign = {
  id: string;
  name: LocalText;
  blurb: LocalText;
  type: 'percent' | 'fixed';
  value: number;
  serviceIds: number[];
  audience: Audience;
  whatsapp: boolean;
  site: boolean;
  start: string; // YYYY-MM-DD
  end: string;
  code: string;
  img: string;
  message: string;
  paused?: boolean;
  user?: boolean;
  launchedAt?: number;
  base: { sent: number; read: number; clicks: number; booked: number; revenue: number };
};

export function seedCampaigns(): Campaign[] {
  const d = (n: number) => toISO(addDays(new Date(), n));
  return [
    {
      id: 'cmp-bridal',
      name: { ar: 'موسم العرايس', en: 'Bridal season' },
      blurb: { ar: 'خصم ١٥٪ على باقات العرايس والخطوبة ومكياج العروسة.', en: '15% off bridal, engagement and bridal-makeup packages.' },
      type: 'percent',
      value: 15,
      serviceIds: [11, 12, 8],
      audience: 'all',
      whatsapp: true,
      site: true,
      start: d(-10),
      end: d(20),
      code: 'BRIDE15',
      img: '/images/g-bride.jpg',
      message: '',
      base: { sent: 1240, read: 1018, clicks: 342, booked: 38, revenue: 98000 },
    },
    {
      id: 'cmp-hair',
      name: { ar: 'إنقاذ الشعر في الشتا', en: 'Winter hair rescue' },
      blurb: { ar: '٢٠٪ خصم على البروتين وحمام الكريم والصبغة.', en: '20% off keratin, cream bath and full colour.' },
      type: 'percent',
      value: 20,
      serviceIds: [3, 4, 2],
      audience: 'interest',
      whatsapp: true,
      site: true,
      start: d(-3),
      end: d(11),
      code: 'HAIR20',
      img: '/images/svc-keratin.jpg',
      message: '',
      base: { sent: 860, read: 701, clicks: 214, booked: 19, revenue: 23800 },
    },
    {
      id: 'cmp-winback',
      name: { ar: 'وحشتينا', en: 'We miss you' },
      blurb: { ar: '١٠٠ ج.م خصم على أول زيارة بعد غياب.', en: '100 EGP off your first visit back.' },
      type: 'fixed',
      value: 100,
      serviceIds: [1, 5, 9],
      audience: 'inactive',
      whatsapp: true,
      site: false,
      start: d(-40),
      end: d(-12),
      code: 'MISSYOU',
      img: '/images/g-hair.jpg',
      message: '',
      base: { sent: 420, read: 351, clicks: 120, booked: 46, revenue: 13800 },
    },
    {
      id: 'cmp-nails',
      name: { ar: 'أظافر وسط الأسبوع', en: 'Midweek nails' },
      blurb: { ar: '٣٠٪ خصم على المانيكير والباديكير من الأحد للأربع.', en: '30% off manicure and pedicure, Sunday to Wednesday.' },
      type: 'percent',
      value: 30,
      serviceIds: [9, 10],
      audience: 'all',
      whatsapp: true,
      site: true,
      start: d(4),
      end: d(18),
      code: 'NAILS30',
      img: '/images/g-nails2.jpg',
      message: '',
      base: { sent: 0, read: 0, clicks: 0, booked: 0, revenue: 0 },
    },
  ];
}

export function campaignStatus(c: Campaign, today = todayISO()): CampaignStatus {
  if (c.paused) return 'paused';
  if (today < c.start) return 'scheduled';
  if (today > c.end) return 'ended';
  return 'active';
}

export const applyOffer = (price: number, c: Campaign) =>
  Math.max(0, c.type === 'percent' ? Math.round((price * (100 - c.value)) / 100 / 5) * 5 : price - c.value);

/* Best live website offer for a service (largest saving wins). */
export function bestOffer(service: Service, campaigns: Campaign[]) {
  let best: Campaign | undefined;
  let bestPrice = service.price;
  for (const c of campaigns) {
    if (!c.site || campaignStatus(c) !== 'active' || !c.serviceIds.includes(service.id)) continue;
    const p = applyOffer(service.price, c);
    if (p < bestPrice) {
      best = c;
      bestPrice = p;
    }
  }
  return best ? { campaign: best, price: bestPrice } : null;
}

/* Wrapped in a left-to-right isolate so "-15%" never flips to "15%-" inside Arabic text. */
export const offerLabel = (c: Campaign, fmtPrice: (n: number) => string) =>
  `\u2066${c.type === 'percent' ? `-${c.value}%` : `-${fmtPrice(c.value)}`}\u2069`;

export const daysLeft = (c: Campaign) => Math.max(0, Math.round((new Date(`${c.end}T23:59:59`).getTime() - Date.now()) / 86400000));

export const genCode = (seed: string) =>
  (seed.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 5) || 'SALON') + String(Math.floor(10 + Math.random() * 89));

/* Audience sizing. The CRM shows a recent sample of clients; the full contact list the
   salon broadcasts to is modelled as TOTAL_CONTACTS with realistic segment shares. */
export const TOTAL_CONTACTS = 1286;
const SHARE: Record<Exclude<Audience, 'interest'>, number> = { all: 1, vip: 0.12, inactive: 0.31, new: 0.09 };
const CAT_SHARE: Record<string, number> = { hair: 0.46, skin: 0.28, makeup: 0.22, nails: 0.35, bride: 0.08 };

export function audienceSize(aud: Audience, cats: string[]) {
  if (aud !== 'interest') return Math.round(TOTAL_CONTACTS * SHARE[aud]);
  const uniq = Array.from(new Set(cats));
  if (!uniq.length) return 0;
  const share = Math.min(0.72, Math.max(...uniq.map((c) => CAT_SHARE[c] ?? 0.2)) + 0.05 * (uniq.length - 1));
  return Math.round(TOTAL_CONTACTS * share);
}

/* Live results: seeded numbers plus real bookings made with the offer. A campaign launched
   in this browser "delivers" over about 90 seconds so the funnel visibly fills in. */
export function campaignStats(
  c: Campaign,
  appts: { campaignId?: string; status: string; price?: number; serviceId: number }[],
  priceOf: (id: number) => number,
  now: number,
) {
  const mine = appts.filter((a) => a.campaignId === c.id && a.status !== 'cancelled');
  const booked = c.base.booked + mine.length;
  const revenue = c.base.revenue + mine.reduce((s, a) => s + (a.price ?? priceOf(a.serviceId)), 0);
  if (c.user && c.launchedAt) {
    const t = Math.min(1, (now - c.launchedAt) / 90000);
    const ease = 1 - Math.pow(1 - t, 3);
    const read = Math.round(c.base.sent * 0.82 * ease);
    return { sent: c.base.sent, read, clicks: Math.round(read * 0.34 * ease), booked, revenue };
  }
  return { sent: c.base.sent, read: c.base.read, clicks: c.base.clicks, booked, revenue };
}

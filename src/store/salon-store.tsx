'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { LocalText } from '@/config/salon';
import { SERVICES, type Service } from '@/data/services';
import { SEED_CLIENTS, STAFF } from '@/data/staff';
import { addDays, nowMinutes, toISO, todayISO } from '@/lib/dates';
import { seedCampaigns, type Campaign } from '@/lib/campaigns';
import { PRODUCTS, type Product } from '@/data/products';
import { SEED_THREADS, type Channel } from '@/data/inbox';

/* ==================== Shared demo data ====================
   One store feeds both the public website and the Salon Dashboard.
   - Seeded history: three weeks back and ten days ahead, generated deterministically per date.
   - Also: marketing campaigns, retail products and the multi-channel inbox.
   - Everything the visitor does (bookings, status changes, price edits) is saved in localStorage
     on top of the seed, and synced live between open tabs. "Reset demo" clears it. */

export type ApptStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'noshow';
export type ApptSource = 'online' | 'whatsapp' | 'walkin' | 'admin';

export type Client = { id: string; name: LocalText; phone: string; since: string; vip?: boolean };
export type Appt = {
  id: string;
  clientId: string;
  serviceId: number;
  staffId: string;
  date: string; // YYYY-MM-DD
  start: number; // minutes from midnight
  status: ApptStatus;
  source: ApptSource;
  deposit?: number;
  note?: string;
  createdAt: number;
  user?: boolean; // created in this browser (not seed)
  campaignId?: string; // booked with a website offer
  price?: number; // charged price when it differs from the list price
};

export type ThreadMsg = { id: string; from: 'client' | 'salon'; text: LocalText | string; at: number; bot?: boolean };
export type Thread = { id: string; channel: Channel; clientId: string; handle?: string; msgs: ThreadMsg[]; unread: number; last: number };
type UserMsg = { id: string; threadId: string; from: 'client' | 'salon'; text: string; at: number; bot?: boolean };
type UserThread = { id: string; channel: Channel; clientId: string; createdAt: number };

export type NewAppt = {
  clientId?: string;
  clientName?: string;
  phone?: string;
  serviceId: number;
  staffId: string;
  date: string;
  start: number;
  status?: ApptStatus;
  source: ApptSource;
  deposit?: number;
  note?: string;
  campaignId?: string;
  price?: number;
};

type Persist = {
  v: 1;
  userAppts: Appt[];
  userClients: Client[];
  edits: Record<string, Partial<Appt>>;
  prices: Record<number, number>;
  seen: string[];
  userCampaigns: Campaign[];
  campaignEdits: Record<string, Partial<Campaign>>;
  productEdits: Record<string, Partial<Product>>;
  msgs: UserMsg[];
  threads: UserThread[];
  readThreads: Record<string, number>;
};

const KEY = 'salon_demo_store_v1';
const EMPTY: Persist = {
  v: 1,
  userAppts: [],
  userClients: [],
  edits: {},
  prices: {},
  seen: [],
  userCampaigns: [],
  campaignEdits: {},
  productEdits: {},
  msgs: [],
  threads: [],
  readThreads: {},
};

/* ---------- deterministic seed ---------- */
function rng(seedStr: string) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const seedClients: Client[] = SEED_CLIENTS.map((name, i) => ({
  id: `c${i + 1}`,
  name,
  phone: `010${String(10000000 + ((i * 7919) % 89999999)).slice(0, 8)}`,
  since: toISO(addDays(new Date(), -40 - i * 9)),
  vip: i % 6 === 0,
}));

function seedAppts(): Appt[] {
  const out: Appt[] = [];
  const today = todayISO();
  const now = nowMinutes();
  for (let off = -21; off <= 10; off++) {
    const day = addDays(new Date(), off);
    const iso = toISO(day);
    const r = rng(iso);
    const fill = off < 0 ? 0.78 : off === 0 ? 0.72 : Math.max(0.25, 0.62 - off * 0.04);
    STAFF.forEach((st) => {
      const pool = SERVICES.filter((s) => st.cats.includes(s.cat) && s.dur <= 180);
      let m = st.shift[0] * 60 + (r() < 0.4 ? 30 : 0);
      let k = 0;
      while (m < st.shift[1] * 60) {
        const svc = pool[Math.floor(r() * pool.length)];
        if (m + svc.dur > st.shift[1] * 60) break;
        if (r() < fill) {
          const x = r();
          let status: ApptStatus;
          if (iso < today || (iso === today && m + svc.dur <= now))
            status = x < 0.88 ? 'completed' : x < 0.94 ? 'cancelled' : 'noshow';
          else status = x < 0.72 ? 'confirmed' : x < 0.95 ? 'pending' : 'cancelled';
          const y = r();
          const source: ApptSource = y < 0.45 ? 'online' : y < 0.78 ? 'whatsapp' : y < 0.92 ? 'walkin' : 'admin';
          out.push({
            id: `s-${iso}-${st.id}-${k++}`,
            clientId: seedClients[Math.floor(r() * seedClients.length)].id,
            serviceId: svc.id,
            staffId: st.id,
            date: iso,
            start: m,
            status,
            source,
            deposit: (source === 'online' || source === 'whatsapp') && svc.price >= 700 ? 150 : undefined,
            // Booked 1–5 days before the visit, but never "in the future".
            createdAt: Math.min(day.getTime() - 86400000 * (1 + Math.floor(r() * 5)), Date.now() - 3600000 * (2 + Math.floor(r() * 70))),
          });
          m += svc.dur + (r() < 0.5 ? 0 : 30);
        } else {
          m += 30 * (1 + Math.floor(r() * 3));
        }
      }
    });
  }
  return out;
}

/* ---------- context ---------- */
type Store = {
  ready: boolean;
  appts: Appt[];
  clients: Client[];
  services: Service[];
  newIds: string[];
  serviceById: (id: number) => Service | undefined;
  clientById: (id: string) => Client | undefined;
  addAppt: (a: NewAppt) => Appt;
  updateAppt: (id: string, patch: Partial<Appt>) => void;
  setPrice: (serviceId: number, price: number) => void;
  markSeen: (ids?: string[]) => void;
  reset: () => void;
  campaigns: Campaign[];
  addCampaign: (c: Campaign) => void;
  updateCampaign: (id: string, patch: Partial<Campaign>) => void;
  products: Product[];
  updateProduct: (id: string, patch: Partial<Product>) => void;
  threads: Thread[];
  unreadTotal: number;
  sendMessage: (threadId: string, text: string, from?: 'client' | 'salon', bot?: boolean) => void;
  markThreadRead: (threadId: string) => void;
  startThread: (channel: Channel, clientId: string, first: string, reply?: string) => string;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [seed, setSeed] = useState<Appt[]>([]);
  const [cSeed, setCSeed] = useState<Campaign[]>([]);
  const [loadedAt, setLoadedAt] = useState(0);
  const [p, setP] = useState<Persist>(EMPTY);
  const pRef = useRef(p);
  pRef.current = p;

  // Client-only: the seed depends on today's date/time, so it is generated after mount.
  useEffect(() => {
    setSeed(seedAppts());
    setCSeed(seedCampaigns());
    setLoadedAt(Date.now());
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setP({ ...EMPTY, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      try {
        setP(e.newValue ? { ...EMPTY, ...JSON.parse(e.newValue) } : EMPTY);
      } catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const commit = useCallback((next: Persist) => {
    pRef.current = next;
    setP(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const services = useMemo(
    () => SERVICES.map((s) => (p.prices[s.id] != null ? { ...s, price: p.prices[s.id] } : s)),
    [p.prices],
  );
  const clients = useMemo(() => [...seedClients, ...p.userClients], [p.userClients]);
  const appts = useMemo(
    () =>
      [...seed, ...p.userAppts]
        .map((a) => (p.edits[a.id] ? { ...a, ...p.edits[a.id] } : a))
        .sort((a, b) => (a.date === b.date ? a.start - b.start : a.date < b.date ? -1 : 1)),
    [seed, p.userAppts, p.edits],
  );
  const newIds = useMemo(
    () => p.userAppts.filter((a) => a.source === 'online' && !p.seen.includes(a.id)).map((a) => a.id),
    [p.userAppts, p.seen],
  );

  const campaigns = useMemo(
    () => [...cSeed, ...p.userCampaigns].map((c) => (p.campaignEdits[c.id] ? { ...c, ...p.campaignEdits[c.id] } : c)),
    [cSeed, p.userCampaigns, p.campaignEdits],
  );
  const products = useMemo(() => PRODUCTS.map((x) => (p.productEdits[x.id] ? { ...x, ...p.productEdits[x.id] } : x)), [p.productEdits]);

  // Seeded conversations (times relative to page load) + everything sent in this browser.
  const threads = useMemo<Thread[]>(() => {
    if (!loadedAt) return [];
    const seedT = SEED_THREADS.map((t) => ({
      id: t.id,
      channel: t.channel,
      clientId: t.clientId,
      handle: t.handle,
      seedUnread: t.unread,
      msgs: t.msgs.map((m, i): ThreadMsg => ({ id: `${t.id}-${i}`, from: m.from, text: { ar: m.ar, en: m.en }, at: loadedAt - m.ago * 60000, bot: m.bot })),
    }));
    const userT = p.threads.map((t) => ({ id: t.id, channel: t.channel, clientId: t.clientId, handle: undefined as string | undefined, seedUnread: 0, msgs: [] as ThreadMsg[] }));
    return [...seedT, ...userT]
      .map((t) => {
        const own = p.msgs.filter((m) => m.threadId === t.id).map((m): ThreadMsg => ({ id: m.id, from: m.from, text: m.text, at: m.at, bot: m.bot }));
        const msgs = [...t.msgs, ...own].sort((a, b) => a.at - b.at);
        const readAt = p.readThreads[t.id];
        const unread =
          readAt == null
            ? t.seedUnread + own.filter((m) => m.from === 'client').length
            : msgs.filter((m) => m.from === 'client' && m.at > readAt).length;
        return { id: t.id, channel: t.channel, clientId: t.clientId, handle: t.handle, msgs, unread, last: msgs[msgs.length - 1]?.at ?? 0 };
      })
      .sort((a, b) => b.last - a.last);
  }, [loadedAt, p.threads, p.msgs, p.readThreads]);
  const unreadTotal = useMemo(() => threads.reduce((sum, t) => sum + t.unread, 0), [threads]);

  const serviceById = useCallback((id: number) => services.find((s) => s.id === id), [services]);
  const clientById = useCallback((id: string) => clients.find((c) => c.id === id), [clients]);

  const addAppt = useCallback(
    (a: NewAppt): Appt => {
      const cur = pRef.current;
      let clientId = a.clientId;
      let userClients = cur.userClients;
      if (!clientId) {
        const phone = (a.phone ?? '').replace(/\D/g, '');
        const existing = [...seedClients, ...cur.userClients].find((c) => phone && c.phone === phone);
        if (existing) clientId = existing.id;
        else {
          const name = (a.clientName ?? '').trim() || '—';
          const c: Client = { id: `u-c${Date.now()}`, name: { ar: name, en: name }, phone, since: todayISO() };
          userClients = [...userClients, c];
          clientId = c.id;
        }
      }
      const appt: Appt = {
        id: `u-${Date.now().toString(36)}`,
        clientId,
        serviceId: a.serviceId,
        staffId: a.staffId,
        date: a.date,
        start: a.start,
        status: a.status ?? 'pending',
        source: a.source,
        deposit: a.deposit,
        note: a.note,
        createdAt: Date.now(),
        user: true,
        campaignId: a.campaignId,
        price: a.price,
      };
      commit({ ...cur, userClients, userAppts: [...cur.userAppts, appt] });
      return appt;
    },
    [commit],
  );

  const updateAppt = useCallback(
    (id: string, patch: Partial<Appt>) => {
      const cur = pRef.current;
      if (cur.userAppts.some((a) => a.id === id))
        commit({ ...cur, userAppts: cur.userAppts.map((a) => (a.id === id ? { ...a, ...patch } : a)) });
      else commit({ ...cur, edits: { ...cur.edits, [id]: { ...cur.edits[id], ...patch } } });
    },
    [commit],
  );

  const setPrice = useCallback(
    (serviceId: number, price: number) => {
      const cur = pRef.current;
      commit({ ...cur, prices: { ...cur.prices, [serviceId]: price } });
    },
    [commit],
  );

  const markSeen = useCallback(
    (ids?: string[]) => {
      const cur = pRef.current;
      const all = ids ?? cur.userAppts.map((a) => a.id);
      commit({ ...cur, seen: Array.from(new Set([...cur.seen, ...all])) });
    },
    [commit],
  );

  const addCampaign = useCallback(
    (c: Campaign) => {
      const cur = pRef.current;
      commit({ ...cur, userCampaigns: [...cur.userCampaigns, c] });
    },
    [commit],
  );

  const updateCampaign = useCallback(
    (id: string, patch: Partial<Campaign>) => {
      const cur = pRef.current;
      if (cur.userCampaigns.some((c) => c.id === id))
        commit({ ...cur, userCampaigns: cur.userCampaigns.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
      else commit({ ...cur, campaignEdits: { ...cur.campaignEdits, [id]: { ...cur.campaignEdits[id], ...patch } } });
    },
    [commit],
  );

  const updateProduct = useCallback(
    (id: string, patch: Partial<Product>) => {
      const cur = pRef.current;
      commit({ ...cur, productEdits: { ...cur.productEdits, [id]: { ...cur.productEdits[id], ...patch } } });
    },
    [commit],
  );

  const sendMessage = useCallback(
    (threadId: string, text: string, from: 'client' | 'salon' = 'salon', bot?: boolean) => {
      const cur = pRef.current;
      const now = Date.now();
      const m: UserMsg = { id: `m-${now.toString(36)}${Math.random().toString(36).slice(2, 5)}`, threadId, from, text, at: now, bot };
      commit({
        ...cur,
        msgs: [...cur.msgs, m],
        readThreads: from === 'salon' ? { ...cur.readThreads, [threadId]: now } : cur.readThreads,
      });
    },
    [commit],
  );

  const markThreadRead = useCallback(
    (threadId: string) => {
      const cur = pRef.current;
      commit({ ...cur, readThreads: { ...cur.readThreads, [threadId]: Date.now() } });
    },
    [commit],
  );

  const startThread = useCallback(
    (channel: Channel, clientId: string, first: string, reply?: string) => {
      const cur = pRef.current;
      const now = Date.now();
      const existing = cur.threads.find((t) => t.clientId === clientId && t.channel === channel);
      const id = existing?.id ?? `ut-${now.toString(36)}`;
      const msgs: UserMsg[] = [{ id: `m-${now.toString(36)}a`, threadId: id, from: 'client', text: first, at: now }];
      if (reply) msgs.push({ id: `r-${now.toString(36)}b`, threadId: id, from: 'salon', text: reply, at: now + 1000, bot: true });
      commit({ ...cur, threads: existing ? cur.threads : [...cur.threads, { id, channel, clientId, createdAt: now }], msgs: [...cur.msgs, ...msgs] });
      return id;
    },
    [commit],
  );

  const reset = useCallback(() => {
    commit(EMPTY);
    setSeed(seedAppts());
    setCSeed(seedCampaigns());
    setLoadedAt(Date.now());
  }, [commit]);

  const value = useMemo<Store>(
    () => ({
      ready, appts, clients, services, newIds, serviceById, clientById, addAppt, updateAppt, setPrice, markSeen, reset,
      campaigns, addCampaign, updateCampaign, products, updateProduct, threads, unreadTotal, sendMessage, markThreadRead, startThread,
    }),
    [
      ready, appts, clients, services, newIds, serviceById, clientById, addAppt, updateAppt, setPrice, markSeen, reset,
      campaigns, addCampaign, updateCampaign, products, updateProduct, threads, unreadTotal, sendMessage, markThreadRead, startThread,
    ],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

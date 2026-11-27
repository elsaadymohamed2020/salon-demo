'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { LocalText } from '@/config/salon';
import { SERVICES, type Service } from '@/data/services';
import { SEED_CLIENTS, STAFF } from '@/data/staff';
import { addDays, nowMinutes, toISO, todayISO } from '@/lib/dates';

/* ==================== Shared demo data ====================
   One store feeds both the public website and the Salon Dashboard.
   - Seeded history: three weeks back and ten days ahead, generated deterministically per date.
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
};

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
};

type Persist = {
  v: 1;
  userAppts: Appt[];
  userClients: Client[];
  edits: Record<string, Partial<Appt>>;
  prices: Record<number, number>;
  seen: string[];
};

const KEY = 'salon_demo_store_v1';
const EMPTY: Persist = { v: 1, userAppts: [], userClients: [], edits: {}, prices: {}, seen: [] };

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
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [seed, setSeed] = useState<Appt[]>([]);
  const [p, setP] = useState<Persist>(EMPTY);
  const pRef = useRef(p);
  pRef.current = p;

  // Client-only: the seed depends on today's date/time, so it is generated after mount.
  useEffect(() => {
    setSeed(seedAppts());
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

  const reset = useCallback(() => {
    commit(EMPTY);
    setSeed(seedAppts());
  }, [commit]);

  const value = useMemo<Store>(
    () => ({ ready, appts, clients, services, newIds, serviceById, clientById, addAppt, updateAppt, setPrice, markSeen, reset }),
    [ready, appts, clients, services, newIds, serviceById, clientById, addAppt, updateAppt, setPrice, markSeen, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

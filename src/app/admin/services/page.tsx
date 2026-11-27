'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Sparkles } from 'lucide-react';
import { CATS, SERVICES } from '@/data/services';
import { staffFor } from '@/lib/availability';
import { useStore } from '@/store/salon-store';
import { addDays, toISO, todayISO } from '@/lib/dates';
import { isLive } from '@/lib/metrics';
import { PageHead, Skeleton, StaffAvatar, useAdmin, useToast } from '@/components/admin/ui';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

function PriceInput({ id, value, base }: { id: number; value: number; base: number }) {
  const { a, lang } = useAdmin();
  const store = useStore();
  const toast = useToast();
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);
  const shown = focused ? draft : String(value);

  function commit() {
    setFocused(false);
    const n = Math.round(Number(draft.replace(/[^\d.]/g, '')));
    if (!n || n === value) {
      setDraft(String(value));
      return;
    }
    store.setPrice(id, n);
    toast(a.saved);
  }

  return (
    <div className="flex items-center gap-2">
      <label className={cn('flex h-10 w-[128px] items-center gap-1.5 rounded-xl border bg-canvas px-3 transition-colors focus-within:border-ink', value !== base ? 'border-ink/60' : 'border-line-strong')}>
        <input
          value={shown}
          onFocus={() => {
            setDraft(String(value));
            setFocused(true);
          }}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
          inputMode="numeric"
          dir="ltr"
          aria-label={a.price}
          className="num w-full bg-transparent text-small font-medium text-ink outline-none"
        />
        <span className="text-caption text-subtle">{lang === 'ar' ? 'ج.م' : 'EGP'}</span>
      </label>
      {value !== base && <span className="hidden rounded-full bg-amber-500/10 px-2 py-0.5 text-[0.66rem] text-amber-700 dark-amber sm:inline">{a.edited}</span>}
    </div>
  );
}

export default function ServicesPage() {
  const { a, nm, fmtPrice, locale } = useAdmin();
  const store = useStore();
  const from = toISO(addDays(new Date(), -30));
  const today = todayISO();
  const stats = useMemo(() => {
    const m = new Map<number, number>();
    store.appts.filter((x) => x.date >= from && x.date <= today && isLive(x)).forEach((x) => m.set(x.serviceId, (m.get(x.serviceId) ?? 0) + 1));
    return m;
  }, [store.appts, from, today]);

  return (
    <>
      <PageHead
        title={a.nav.services}
        sub={`${store.services.length.toLocaleString(locale)} ${a.results}`}
        actions={
          <Link href="/#services" className="btn-line h-11 px-5 text-small">
            {a.viewSite} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </Link>
        }
      />

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-surface px-4 py-3.5 text-small text-muted">
        <Sparkles size={16} className="mt-0.5 shrink-0 text-accent" /> {a.liveNote}
      </div>

      {!store.ready ? (
        <Skeleton className="h-96" />
      ) : (
        <div className="space-y-6">
          {CATS.map((cat, ci) => {
            const items = store.services.filter((s) => s.cat === cat.id);
            return (
              <motion.section
                key={cat.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: ci * 0.06 }}
                className="overflow-hidden rounded-3xl border border-line bg-surface"
              >
                <h2 className="border-b border-line px-5 py-3.5 font-display text-[1.25rem] text-ink">{nm(cat)}</h2>
                <ul className="divide-y divide-line">
                  {items.map((s) => {
                    const n = stats.get(s.id) ?? 0;
                    const base = SERVICES.find((x) => x.id === s.id)?.price ?? s.price;
                    return (
                      <li key={s.id} className="flex flex-wrap items-center gap-4 px-5 py-3.5">
                        <img src={s.img} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                        <div className="min-w-[160px] flex-1">
                          <b className="block text-small font-medium text-ink">{nm(s)}</b>
                          <span className="num mt-0.5 flex items-center gap-1 text-caption text-subtle">
                            <Clock size={11} /> {s.dur} {a.min}
                          </span>
                        </div>
                        <div className="hidden -space-x-2 sm:flex rtl:space-x-reverse">
                          {staffFor(s).map((st) => (
                            <StaffAvatar key={st.id} staff={st} size={26} ring={false} />
                          ))}
                        </div>
                        <div className="w-24 text-end">
                          <span className="num block text-small text-ink">{n.toLocaleString(locale)}</span>
                          <span className="block text-[0.66rem] text-subtle">{a.bookings30}</span>
                        </div>
                        <div className="hidden w-28 text-end md:block">
                          <span className="num block text-small text-ink">{fmtPrice(n * s.price)}</span>
                          <span className="block text-[0.66rem] text-subtle">{a.revenue30}</span>
                        </div>
                        <PriceInput id={s.id} value={s.price} base={base} />
                      </li>
                    );
                  })}
                </ul>
              </motion.section>
            );
          })}
        </div>
      )}
    </>
  );
}

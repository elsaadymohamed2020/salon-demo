'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, Boxes, Minus, Package, PackagePlus, Plus, ShoppingBag, Sparkles, Wallet } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { CATS } from '@/data/services';
import type { Product } from '@/data/products';
import { useStore } from '@/store/salon-store';
import ProductArt from '@/components/ProductArt';
import { PageHead, Segmented, Skeleton, Switch, useAdmin, useToast } from '@/components/admin/ui';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const level = (p: Product) => (p.stock === 0 ? 'out' : p.stock <= p.minStock ? 'low' : 'ok');

function ProductRow({ p, i }: { p: Product; i: number }) {
  const { a, nm, fmtPrice, locale, lang } = useAdmin();
  const store = useStore();
  const toast = useToast();
  const [price, setPrice] = useState<string | null>(null);
  const lv = level(p);
  const pct = Math.min(100, Math.round((p.stock / Math.max(p.minStock * 3, 1)) * 100));

  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE, delay: i * 0.04 }}
      className="flex flex-wrap items-center gap-4 rounded-3xl border border-line bg-surface p-4 sm:flex-nowrap"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-raised">
        {p.img ? (
          <img src={p.img} alt={nm(p.name)} width={160} height={200} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <ProductArt kind={p.kind} tone={p.tone} label={nm(CONFIG.brandShort)} className="h-full w-full" />
        )}
      </div>
      <div className="min-w-[150px] flex-1">
        <b className="block text-small font-medium text-ink">{nm(p.name)}</b>
        <span className="block text-caption text-subtle">
          {nm(p.line)} · <span dir="ltr">{p.size}</span>
        </span>
        <span className="num mt-1 block text-[0.7rem] text-muted">
          {a.prod.sold}: {p.sold30.toLocaleString(locale)}
        </span>
      </div>

      <div className="w-full sm:w-44">
        <div className="mb-1.5 flex items-center justify-between text-caption">
          <span className={cn('inline-flex items-center gap-1', lv === 'out' ? 'text-rose-600 dark-rose' : lv === 'low' ? 'text-amber-700 dark-amber' : 'text-emerald-700 dark-emerald')}>
            {lv !== 'ok' && <AlertTriangle size={12} />}
            {lv === 'out' ? a.prod.out : lv === 'low' ? a.prod.low : a.prod.ok}
          </span>
          <span className="num text-ink">
            {p.stock.toLocaleString(locale)} {a.prod.units}
          </span>
        </div>
        <span className="block h-1.5 overflow-hidden rounded-full bg-raised">
          <motion.span
            className={cn('block h-full rounded-full', lv === 'out' ? 'bg-rose-500' : lv === 'low' ? 'bg-amber-500' : 'bg-emerald-500')}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: EASE }}
          />
        </span>
        <div className="mt-2 flex items-center gap-1.5">
          <button type="button" aria-label="-1" onClick={() => p.stock > 0 && store.updateProduct(p.id, { stock: p.stock - 1 })} className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
            <Minus size={12} />
          </button>
          <button type="button" aria-label="+1" onClick={() => store.updateProduct(p.id, { stock: p.stock + 1 })} className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
            <Plus size={12} />
          </button>
          <button
            type="button"
            onClick={() => {
              store.updateProduct(p.id, { stock: p.stock + 10 });
              toast(`${nm(p.name)} ${a.prod.restock}`);
            }}
            className="ms-auto inline-flex h-7 items-center gap-1 rounded-full bg-raised px-2.5 text-[0.7rem] text-ink hover:bg-line"
          >
            <PackagePlus size={12} /> {a.prod.restock}
          </button>
        </div>
      </div>

      <label className="flex h-10 w-[118px] items-center gap-1.5 rounded-xl border border-line-strong bg-canvas px-3 focus-within:border-ink">
        <input
          value={price ?? String(p.price)}
          onFocus={() => setPrice(String(p.price))}
          onChange={(e) => setPrice(e.target.value)}
          onBlur={() => {
            const n = Math.round(Number((price ?? '').replace(/[^\d.]/g, '')));
            if (n && n !== p.price) {
              store.updateProduct(p.id, { price: n });
              toast(a.saved);
            }
            setPrice(null);
          }}
          onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
          inputMode="numeric"
          dir="ltr"
          aria-label={a.prod.price}
          className="num w-full bg-transparent text-small font-medium text-ink outline-none"
        />
        <span className="text-caption text-subtle">{lang === 'ar' ? 'ج.م' : 'EGP'}</span>
      </label>

      <div className="flex items-center gap-2">
        <span className="hidden text-caption text-muted md:inline">{a.prod.onSite}</span>
        <Switch on={p.onSite} label={a.prod.onSite} onChange={(v) => store.updateProduct(p.id, { onSite: v })} />
      </div>
      <span className="sr-only">{fmtPrice(p.price)}</span>
    </motion.li>
  );
}

export default function ProductsPage() {
  const { a, nm, fmtPrice, locale } = useAdmin();
  const store = useStore();
  const [cat, setCat] = useState<'all' | Product['cat']>('all');
  const list = store.products.filter((p) => cat === 'all' || p.cat === cat);
  const value = store.products.reduce((s, p) => s + p.stock * p.price, 0);
  const sales = store.products.reduce((s, p) => s + p.sold30 * p.price, 0);
  const low = store.products.filter((p) => level(p) !== 'ok').length;
  const kpis = [
    { label: a.prod.kpiItems, value: store.products.length.toLocaleString(locale), Icon: Package },
    { label: a.prod.kpiValue, value: fmtPrice(value), Icon: Boxes },
    { label: a.prod.kpiSales, value: fmtPrice(sales), Icon: Wallet },
    { label: a.prod.kpiLow, value: low.toLocaleString(locale), Icon: AlertTriangle, warn: low > 0 },
  ];
  const catLabel = (id: string) =>
    id === 'body' ? (locale.startsWith('ar') ? 'الجسم' : 'Body') : nm(CATS.find((c) => c.id === id) ?? { ar: id, en: id });

  return (
    <>
      <PageHead
        title={a.nav.products}
        sub={a.prod.sub}
        actions={
          <Link href="/#shop" className="btn-line h-11 px-5 text-small">
            <ShoppingBag size={15} /> {a.viewSite} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </Link>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
            className={cn('rounded-3xl border bg-surface p-4 sm:p-5', k.warn ? 'border-amber-500/40' : 'border-line')}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-caption text-muted sm:text-small">{k.label}</span>
              <k.Icon size={15} className={k.warn ? 'text-amber-500' : 'text-accent'} />
            </div>
            <div className="num mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none text-ink">{k.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          id="prod-cat"
          value={cat}
          onChange={setCat}
          options={[{ value: 'all' as const, label: a.all }, ...(['hair', 'skin', 'nails'] as const).map((c) => ({ value: c, label: catLabel(c) }))]}
        />
        <p className="flex max-w-xl items-start gap-2 text-caption text-muted">
          <Sparkles size={14} className="mt-0.5 shrink-0 text-accent" /> {a.prod.liveNote}
        </p>
      </div>

      {!store.ready ? (
        <Skeleton className="h-96" />
      ) : (
        <ul className="space-y-3">
          {list.map((p, i) => (
            <ProductRow key={p.id} p={p} i={i} />
          ))}
        </ul>
      )}
    </>
  );
}

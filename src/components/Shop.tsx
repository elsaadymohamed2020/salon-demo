'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Star } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { CATS } from '@/data/services';
import type { Product } from '@/data/products';
import { useLang } from '@/context/LangContext';
import { useStore } from '@/store/salon-store';
import ProductArt from '@/components/ProductArt';
import SectionHead from '@/components/SectionHead';
import Tilt from '@/components/magic/tilt';
import { cn } from '@/lib/utils';
import { EASE, waLink } from '@/lib/motion';

/* Website shop: products the owner marked "In website shop" in the dashboard,
   with live stock and order-by-WhatsApp. */
export default function Shop() {
  const { t, nm, fmtPrice, lang } = useLang();
  const store = useStore();
  const [cat, setCat] = useState<'all' | Product['cat']>('all');
  const visible = store.products.filter((p) => p.onSite);
  const list = visible.filter((p) => cat === 'all' || p.cat === cat);
  const cats = Array.from(new Set(visible.map((p) => p.cat)));
  if (!store.ready || visible.length === 0) return null;
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';

  return (
    <section id="shop" className="relative py-24 md:py-32">
      <div className="wrap">
        <div className="mb-12 flex flex-col items-center gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead align="start" eyebrow={t('shopEyebrow')} title={t('shopTitle')} em={t('shopEm')} sub={t('shopSub')} className="text-center lg:text-start [&_p]:mx-auto lg:[&_p]:mx-0" />
          <div className="no-scrollbar max-w-full overflow-x-auto">
            <div className="flex w-max gap-1 rounded-full border border-line bg-surface/60 p-1">
              {(['all', ...cats] as const).map((c) => (
                <button key={c} type="button" onClick={() => setCat(c)} className="relative rounded-full px-4 py-2 text-small">
                  {cat === c && <motion.span layoutId="shop-tab" className="absolute inset-0 rounded-full bg-sel" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className={cn('relative z-10', cat === c ? 'text-on-sel' : 'text-muted hover:text-ink')}>
                    {c === 'all' ? t('shopAll') : nm(CATS.find((x) => x.id === c) ?? { ar: c, en: c })}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              const out = p.stock === 0;
              const low = !out && p.stock <= p.minStock;
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: Math.min(i * 0.05, 0.3) } }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                  className="group flex flex-col"
                >
                  <Tilt max={5}>
                    <div className={cn('relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[24px] bg-surface', out && 'opacity-60 grayscale')}>
                      {p.img ? (
                        <>
                          <img
                            src={p.img}
                            alt={nm(p.name)}
                            width={900}
                            height={1125}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                          />
                          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        </>
                      ) : (
                        <>
                          <span aria-hidden className="absolute inset-x-6 bottom-6 top-10 rounded-full opacity-40 blur-2xl" style={{ background: p.tone }} />
                          <ProductArt kind={p.kind} tone={p.tone} label={nm(CONFIG.brandShort)} className="relative h-[82%] w-[82%] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04]" />
                        </>
                      )}
                      {p.best && !out && (
                        <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-sel px-2.5 py-0.5 text-[0.66rem] text-on-sel shadow-float">
                          <Star size={10} className="fill-current" /> {t('bestseller')}
                        </span>
                      )}
                      {(out || low) && (
                        <span className={cn('num absolute end-3 top-3 rounded-full px-2.5 py-0.5 text-[0.66rem]', out ? 'bg-ink/80 text-canvas' : 'bg-amber-500 text-white')}>
                          {out ? t('outStock') : t('lowStock').replace('{n}', p.stock.toLocaleString(locale))}
                        </span>
                      )}
                    </div>
                  </Tilt>
                  <div className="mt-4 flex flex-1 flex-col px-1">
                    <span className="text-caption text-subtle">
                      {nm(p.line)} · <span dir="ltr">{p.size}</span>
                    </span>
                    <h3 className="mt-0.5 font-display text-[1.2rem] leading-snug text-ink">{nm(p.name)}</h3>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <span className="num text-body font-medium text-ink">{fmtPrice(p.price)}</span>
                      {out ? (
                        <span className="text-caption text-subtle">—</span>
                      ) : (
                        <a
                          href={waLink(CONFIG.whatsappNumber, `${t('orderMsg')}${nm(p.name)} (${p.size})`)}
                          target="_blank"
                          rel="noopener"
                          aria-label={`${t('orderWa')}: ${nm(p.name)}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3 text-caption text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                        >
                          <MessageCircle size={13} /> <span className="hidden sm:inline">{t('orderWa')}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera as CameraIcon, Check, Globe as GlobeIcon, MessageCircle as WaIcon, MessagesSquare as MsgrIcon, X } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import { A } from '@/lib/admin-i18n';
import type { Staff } from '@/data/staff';
import type { Channel } from '@/data/inbox';
import type { ApptSource, ApptStatus } from '@/store/salon-store';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

export function useAdmin() {
  const l = useLang();
  return { ...l, a: A[l.lang], locale: l.lang === 'ar' ? 'ar-EG' : 'en-US' };
}

/* ---------- status & source ---------- */
const STATUS_STYLE: Record<ApptStatus, string> = {
  pending: 'bg-amber-500/10 text-amber-700 dark-amber ring-amber-500/25',
  confirmed: 'bg-sky-500/10 text-sky-700 dark-sky ring-sky-500/25',
  completed: 'bg-emerald-500/10 text-emerald-700 dark-emerald ring-emerald-500/25',
  cancelled: 'bg-ink/[0.06] text-subtle ring-line-strong/60',
  noshow: 'bg-rose-500/10 text-rose-700 dark-rose ring-rose-500/25',
};
export const STATUS_DOT: Record<ApptStatus, string> = {
  pending: 'bg-amber-500',
  confirmed: 'bg-sky-500',
  completed: 'bg-emerald-500',
  cancelled: 'bg-subtle',
  noshow: 'bg-rose-500',
};

export function StatusPill({ status, className }: { status: ApptStatus; className?: string }) {
  const { a } = useAdmin();
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium ring-1 ring-inset', STATUS_STYLE[status], className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[status])} />
      {a.status[status]}
    </span>
  );
}

export function SourceBadge({ source }: { source: ApptSource }) {
  const { a } = useAdmin();
  return <span className="whitespace-nowrap rounded-md bg-raised px-2 py-0.5 text-[0.7rem] text-muted">{a.source[source]}</span>;
}

export function StaffAvatar({ staff, size = 28, ring = true }: { staff?: Staff; size?: number; ring?: boolean }) {
  if (!staff) return null;
  return (
    <img
      src={staff.img}
      alt=""
      width={size}
      height={size}
      className={cn('shrink-0 rounded-full object-cover', ring && 'ring-2 ring-surface')}
      style={{ width: size, height: size, boxShadow: ring ? `0 0 0 3.5px ${staff.color}` : undefined }}
    />
  );
}

export function Initials({ name, size = 36 }: { name: string; size?: number }) {
  const parts = name.trim().split(/\s+/);
  const txt = (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-accent"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {txt}
    </span>
  );
}

/* ---------- layout pieces ---------- */
export function Card({
  title,
  sub,
  action,
  children,
  className,
  bodyClass,
}: {
  title?: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <section className={cn('rounded-3xl border border-line bg-surface', className)}>
      {(title || action) && (
        <header className="flex items-start justify-between gap-3 px-5 pb-1 pt-5 sm:px-6">
          <div>
            {title && <h2 className="font-display text-[1.3rem] leading-tight text-ink">{title}</h2>}
            {sub && <p className="mt-0.5 text-caption text-subtle">{sub}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={cn('p-5 sm:p-6', title && 'pt-3 sm:pt-4', bodyClass)}>{children}</div>
    </section>
  );
}

export function PageHead({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
      <div>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight text-ink">{title}</h1>
        {sub && <p className="mt-1 text-small text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  id,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  id: string;
}) {
  return (
    <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className="relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-small"
        >
          {value === o.value && (
            <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-full bg-sel" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
          )}
          <span className={cn('relative z-10', value === o.value ? 'text-on-sel' : 'text-muted hover:text-ink')}>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- overlays ---------- */
function useOverlay(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    setTimeout(() => ref.current?.querySelector<HTMLElement>('[data-autofocus], button')?.focus(), 50);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);
  return ref;
}

export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const { dir, a } = useAdmin();
  const ref = useOverlay(open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div aria-hidden className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="slim-scroll relative flex h-full w-full max-w-[460px] flex-col overflow-y-auto bg-canvas shadow-float"
            initial={{ x: dir === 'rtl' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: dir === 'rtl' ? '-100%' : '100%' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-canvas/90 px-5 py-3.5 backdrop-blur-md">
              <h2 className="font-display text-[1.35rem] text-ink">{title}</h2>
              <button type="button" onClick={onClose} aria-label={a.close} className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink">
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 p-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const { a } = useAdmin();
  const ref = useOverlay(open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div aria-hidden className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="slim-scroll relative max-h-[92svh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl bg-canvas shadow-float sm:rounded-3xl"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-canvas/90 px-5 py-3.5 backdrop-blur-md sm:px-6">
              <h2 className="font-display text-[1.35rem] text-ink">{title}</h2>
              <button type="button" onClick={onClose} aria-label={a.close} className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink">
                <X size={16} />
              </button>
            </div>
            <div className="p-5 sm:p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- toasts ---------- */
type ToastCtx = (msg: string) => void;
const Toasts = createContext<ToastCtx>(() => {});
export const useToast = () => useContext(Toasts);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; msg: string }[]>([]);
  const push = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setItems((x) => [...x, { id, msg }]);
    setTimeout(() => setItems((x) => x.filter((i) => i.id !== id)), 2800);
  }, []);
  return (
    <Toasts.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex flex-col items-center gap-2 px-4">
        <AnimatePresence>
          {items.map((i) => (
            <motion.div
              key={i.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex items-center gap-2.5 rounded-full bg-sel py-2.5 pe-5 ps-3 text-small text-on-sel shadow-float"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-on-sel/15">
                <Check size={13} strokeWidth={2.5} />
              </span>
              {i.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Toasts.Provider>
  );
}

/* ---------- tiny charts ---------- */
export function Sparkline({ values, className }: { values: number[]; className?: string }) {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const w = 100;
  const h = 32;
  const pts = values.map((v, i) => [(i / Math.max(values.length - 1, 1)) * w, h - ((v - min) / (max - min || 1)) * (h - 4) - 2]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn('h-8 w-24 overflow-visible text-ink', className)} aria-hidden>
      <path d={`${d} L${w},${h} L0,${h} Z`} className="fill-current opacity-[0.06]" />
      <motion.path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
    </svg>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-2xl bg-raised', className)} />;
}

/* ---------- channel badge (brand-coloured, no third-party logos) ---------- */
const CHANNEL_STYLE: Record<Channel, { bg: string; Icon: typeof WaIcon }> = {
  whatsapp: { bg: '#25D366', Icon: WaIcon },
  instagram: { bg: 'linear-gradient(45deg,#f9ce34,#ee2a7b 55%,#6228d7)', Icon: CameraIcon },
  messenger: { bg: 'linear-gradient(45deg,#0695ff,#a334fa 60%,#ff6968)', Icon: MsgrIcon },
  website: { bg: '#141312', Icon: GlobeIcon },
};

export function ChannelIcon({ channel, size = 18, className }: { channel: Channel; size?: number; className?: string }) {
  const s = CHANNEL_STYLE[channel];
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full text-white ring-2 ring-surface', className)}
      style={{ width: size, height: size, background: s.bg }}
    >
      <s.Icon size={Math.round(size * 0.55)} strokeWidth={2.2} />
    </span>
  );
}

export function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn('relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300', on ? 'bg-sel' : 'bg-line-strong')}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className={cn('absolute h-5 w-5 rounded-full bg-surface shadow', on ? 'end-0.5' : 'start-0.5')}
      />
    </button>
  );
}

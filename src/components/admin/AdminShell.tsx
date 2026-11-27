'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  ClipboardList,
  Globe,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Menu,
  Moon,
  MoreHorizontal,
  Package,
  RotateCcw,
  Scissors,
  Sun,
  Users,
  UsersRound,
  X,
} from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useTheme } from '@/context/ThemeContext';
import { useStore } from '@/store/salon-store';
import { hhmm } from '@/lib/dates';
import { ToastProvider, useAdmin, useToast } from '@/components/admin/ui';
import { fmtDay } from '@/components/admin/appointments';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const NAV = [
  { href: '/admin', key: 'overview', group: 'ops', tab: true, Icon: LayoutDashboard, short: { ar: 'الرئيسية', en: 'Home' } },
  { href: '/admin/calendar', key: 'calendar', group: 'ops', tab: true, Icon: CalendarDays, short: { ar: 'الكالندر', en: 'Calendar' } },
  { href: '/admin/appointments', key: 'appointments', group: 'ops', tab: true, Icon: ClipboardList, short: { ar: 'الحجوزات', en: 'Bookings' } },
  { href: '/admin/inbox', key: 'inbox', group: 'ops', tab: true, Icon: Inbox, short: { ar: 'الرسائل', en: 'Inbox' } },
  { href: '/admin/clients', key: 'clients', group: 'growth', tab: false, Icon: Users, short: { ar: 'العميلات', en: 'Clients' } },
  { href: '/admin/campaigns', key: 'campaigns', group: 'growth', tab: false, Icon: Megaphone, short: { ar: 'الحملات', en: 'Campaigns' } },
  { href: '/admin/products', key: 'products', group: 'shop', tab: false, Icon: Package, short: { ar: 'المنتجات', en: 'Products' } },
  { href: '/admin/staff', key: 'staff', group: 'shop', tab: false, Icon: UsersRound, short: { ar: 'الفريق', en: 'Team' } },
  { href: '/admin/services', key: 'services', group: 'shop', tab: false, Icon: Scissors, short: { ar: 'الخدمات', en: 'Services' } },
] as const;
const GROUPS = ['ops', 'growth', 'shop'] as const;

/* Website ↔ Dashboard switch, shared with the public header. */
export function SideSwitch({ active, className }: { active: 'site' | 'dash'; className?: string }) {
  const { lang } = useAdmin();
  const items = [
    { k: 'site' as const, href: '/', label: lang === 'ar' ? 'الموقع' : 'Website', Icon: Globe },
    { k: 'dash' as const, href: '/admin', label: lang === 'ar' ? 'لوحة التحكم' : 'Dashboard', Icon: LayoutDashboard },
  ];
  return (
    <div className={cn('flex gap-1 rounded-full border border-line bg-canvas p-1', className)}>
      {items.map((i) => (
        <Link
          key={i.k}
          href={i.href}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-caption transition-colors',
            active === i.k ? 'bg-sel text-on-sel' : 'text-muted hover:text-ink',
          )}
        >
          <i.Icon size={13} strokeWidth={1.75} /> {i.label}
        </Link>
      ))}
    </div>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { a, nm } = useAdmin();
  const pathname = usePathname();
  const store = useStore();
  const toast = useToast();
  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-5 pt-6">
        <div className="wordmark font-display text-[1.7rem] leading-none text-ink">{nm(CONFIG.brandShort)}</div>
        <div className="caps mt-1.5 text-[0.62rem] text-subtle">{a.salonMgmt}</div>
      </div>
      <div className="px-4">
        <SideSwitch active="dash" />
      </div>
      <nav className="slim-scroll mt-5 flex-1 space-y-5 overflow-y-auto px-3">
        {GROUPS.map((g) => (
        <div key={g} className="space-y-0.5">
          <div className="caps px-3 pb-1 text-[0.66rem] text-subtle">{a.groups[g]}</div>
        {NAV.filter((n) => n.group === g).map((n) => {
          const on = n.href === '/admin' ? pathname === '/admin' : pathname?.startsWith(n.href);
          const badge =
            n.key === 'inbox' ? store.unreadTotal : (n.key === 'calendar' || n.key === 'appointments') && store.newIds.length > 0 ? store.newIds.length : 0;
          return (
            <Link
              key={n.href}
              href={n.href}
              onClick={onNavigate}
              className={cn('relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-small transition-colors', on ? 'text-on-sel' : 'text-muted hover:bg-raised hover:text-ink')}
            >
              {on && <motion.span layoutId="admin-nav" className="absolute inset-0 rounded-xl bg-sel" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              <n.Icon size={17} strokeWidth={1.6} className="relative" />
              <span className="relative flex-1">{a.nav[n.key]}</span>
              {badge > 0 && (
                <span className={cn('num relative rounded-full px-1.5 text-[0.66rem] font-semibold', on ? 'bg-on-sel text-sel' : 'bg-rose-500 text-white')}>{badge}</span>
              )}
            </Link>
          );
        })}
        </div>
        ))}
      </nav>
      <div className="m-4 rounded-2xl border border-dashed border-line-strong p-4">
        <div className="flex items-center gap-2 text-caption font-medium text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> {a.demoData}
        </div>
        <p className="mt-1.5 text-[0.72rem] leading-[1.7] text-subtle">{a.demoHint}</p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(a.resetConfirm)) {
              store.reset();
              toast(a.resetDone);
            }
          }}
          className="mt-3 inline-flex items-center gap-1.5 text-caption text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
        >
          <RotateCcw size={12} /> {a.reset}
        </button>
      </div>
    </div>
  );
}

function Notifications() {
  const { a, nm, lang } = useAdmin();
  const store = useStore();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const online = store.appts.filter((x) => x.user && x.source === 'online').sort((x, y) => y.createdAt - x.createdAt).slice(0, 6);
  const count = store.newIds.length;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    window.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={a.notifications}
        aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink"
      >
        <Bell size={17} strokeWidth={1.6} />
        <AnimatePresence>
          {count > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="num absolute -end-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[0.62rem] font-bold text-white ring-2 ring-canvas"
            >
              {count}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute end-0 top-12 z-50 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-line bg-surface shadow-float"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <b className="text-small font-medium text-ink">{a.notifications}</b>
              {count > 0 && (
                <button type="button" onClick={() => store.markSeen()} className="text-caption text-muted hover:text-ink">
                  {a.markAll}
                </button>
              )}
            </div>
            {online.length ? (
              <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                {online.map((x) => {
                  const svc = store.serviceById(x.serviceId);
                  const c = store.clientById(x.clientId);
                  const fresh = store.newIds.includes(x.id);
                  return (
                    <li key={x.id}>
                      <button
                        type="button"
                        onClick={() => {
                          store.markSeen([x.id]);
                          setOpen(false);
                          router.push(`/admin/calendar?date=${x.date}&appt=${x.id}`);
                        }}
                        className="flex w-full gap-3 px-4 py-3 text-start hover:bg-raised"
                      >
                        <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', fresh ? 'bg-rose-500' : 'bg-transparent')} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-caption text-subtle">{a.newFromSite}</span>
                          <b className="block truncate text-small font-medium text-ink">
                            {c ? nm(c.name) : '—'} · {svc ? nm(svc) : ''}
                          </b>
                          <span className="num block text-caption text-muted">
                            {fmtDay(x.date, lang)} · {hhmm(x.start)}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="px-4 py-8 text-center text-small text-muted">
                {a.noNotif}
                <span className="mt-2 block text-caption text-subtle">{a.tryIt}</span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { a, lang, toggleLang, nm } = useAdmin();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const store = useStore();
  const toast = useToast();
  const [drawer, setDrawer] = useState(false);
  const [greet, setGreet] = useState('');
  const prevNew = useRef<number | null>(null);

  useEffect(() => {
    const d = new Date();
    setGreet(`${d.getHours() < 12 ? a.morning : a.evening} · ${d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}`);
  }, [a, lang]);

  // A booking made on the website (e.g. in another tab) announces itself here.
  useEffect(() => {
    if (!store.ready) return;
    if (prevNew.current != null && store.newIds.length > prevNew.current) toast(a.newFromSite);
    prevNew.current = store.newIds.length;
  }, [store.ready, store.newIds.length, toast, a.newFromSite]);

  useEffect(() => setDrawer(false), [pathname]);

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen border-e border-line bg-surface lg:block">
        <SidebarBody />
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-10">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label={a.menu}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="wordmark font-display text-[1.3rem] leading-none text-ink lg:hidden">{nm(CONFIG.brandShort)}</div>
              <div className="hidden truncate text-small text-muted lg:block">{greet}</div>
            </div>
            <Notifications />
            <button
              type="button"
              onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
              aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink sm:flex"
            >
              {theme === 'dark' ? <Sun size={16} strokeWidth={1.6} /> : <Moon size={16} strokeWidth={1.6} />}
            </button>
            <button
              type="button"
              onClick={toggleLang}
              className="hidden h-10 rounded-full border border-line bg-surface px-4 text-caption text-ink transition-colors hover:border-ink sm:block"
            >
              {lang === 'ar' ? 'English' : 'عربي'}
            </button>
            <Link href="/" className="btn-primary hidden h-10 items-center gap-1.5 rounded-full px-4 text-caption font-medium md:inline-flex">
              {a.viewSite} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px] px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-10">{children}</main>
      </div>

      {/* Mobile bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-5">
          {NAV.filter((n) => n.tab).map((n) => {
            const on = n.href === '/admin' ? pathname === '/admin' : pathname?.startsWith(n.href);
            const badge = n.key === 'inbox' ? store.unreadTotal : 0;
            return (
              <Link key={n.href} href={n.href} className={cn('relative flex flex-col items-center gap-1 py-2.5 text-[0.62rem]', on ? 'text-ink' : 'text-subtle')}>
                <span className={cn('relative flex h-7 w-11 items-center justify-center rounded-full transition-colors', on && 'bg-sel text-on-sel')}>
                  <n.Icon size={16} strokeWidth={1.7} />
                  {badge > 0 && <span className="num absolute -end-0.5 -top-1 rounded-full bg-rose-500 px-1 text-[0.55rem] font-bold text-white">{badge}</span>}
                </span>
                {n.short[lang]}
              </Link>
            );
          })}
          {(() => {
            const on = NAV.some((n) => !n.tab && pathname?.startsWith(n.href));
            return (
              <button type="button" onClick={() => setDrawer(true)} className={cn('flex flex-col items-center gap-1 py-2.5 text-[0.62rem]', on ? 'text-ink' : 'text-subtle')}>
                <span className={cn('flex h-7 w-11 items-center justify-center rounded-full transition-colors', on && 'bg-sel text-on-sel')}>
                  <MoreHorizontal size={16} strokeWidth={1.7} />
                </span>
                {a.more}
              </button>
            );
          })()}
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[80] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
            <motion.aside
              className="absolute inset-y-0 start-0 w-[290px] max-w-[85vw] bg-surface shadow-float"
              initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label={a.close}
                className="absolute end-4 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink"
              >
                <X size={16} />
              </button>
              <div className="h-full pb-16 sm:pb-0">
                <SidebarBody onNavigate={() => setDrawer(false)} />
              </div>
              <div className="absolute inset-x-4 bottom-4 flex gap-2 sm:hidden">
                <button type="button" onClick={toggleLang} className="h-10 flex-1 rounded-full border border-line-strong text-caption text-ink">
                  {lang === 'ar' ? 'English' : 'عربي'}
                </button>
                <button
                  type="button"
                  onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
                  aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <Shell>{children}</Shell>
    </ToastProvider>
  );
}

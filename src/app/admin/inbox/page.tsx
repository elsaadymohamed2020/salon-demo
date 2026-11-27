'use client';

import { Suspense, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, CalendarPlus, ChevronLeft, Phone, Search, SendHorizontal } from 'lucide-react';
import { AUTO_REPLIES, type Channel } from '@/data/inbox';
import { staffById } from '@/data/staff';
import { useStore, type ThreadMsg } from '@/store/salon-store';
import { hhmm, todayISO } from '@/lib/dates';
import { ChannelIcon, Initials, PageHead, Skeleton, StatusPill, useAdmin } from '@/components/admin/ui';
import { NewApptModal, fmtDay } from '@/components/admin/appointments';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

function useRel() {
  const { lang, locale } = useAdmin();
  return (at: number) => {
    const m = Math.round((Date.now() - at) / 60000);
    if (m < 1) return lang === 'ar' ? 'دلوقتي' : 'now';
    if (m < 60) return lang === 'ar' ? `${m.toLocaleString(locale)} د` : `${m}m`;
    const h = Math.round(m / 60);
    if (h < 24) return lang === 'ar' ? `${h.toLocaleString(locale)} س` : `${h}h`;
    return new Date(at).toLocaleDateString(locale, { day: 'numeric', month: 'short' });
  };
}

function InboxView() {
  const { a, nm, lang, locale, fmtPrice } = useAdmin();
  const store = useStore();
  const rel = useRel();
  const params = useSearchParams();
  const [channel, setChannel] = useState<Channel | 'all'>('all');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string | null>(params.get('t'));
  const [draft, setDraft] = useState('');
  const [typingFor, setTypingFor] = useState<string | null>(null);
  const [booking, setBooking] = useState<string | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const text = (m: ThreadMsg) => (typeof m.text === 'string' ? m.text : nm(m.text));

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return store.threads.filter((t) => {
      if (channel !== 'all' && t.channel !== channel) return false;
      if (!needle) return true;
      const c = store.clientById(t.clientId);
      return (c && nm(c.name).toLowerCase().includes(needle)) || t.msgs.some((m) => text(m).toLowerCase().includes(needle));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.threads, channel, q, store, nm]);

  // Desktop opens the newest conversation; phones start on the list.
  useEffect(() => {
    if (!sel && store.threads.length && window.matchMedia('(min-width: 1024px)').matches) setSel(store.threads[0].id);
  }, [sel, store.threads]);

  const thread = store.threads.find((t) => t.id === sel) ?? null;

  // Opening (or receiving in) a conversation marks it read.
  useEffect(() => {
    if (thread && thread.unread > 0) store.markThreadRead(thread.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thread?.id, thread?.msgs.length]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [thread?.id, thread?.msgs.length, typingFor]);

  function send(e?: FormEvent, txt?: string) {
    e?.preventDefault();
    const body = (txt ?? draft).trim();
    if (!thread || !body) return;
    store.sendMessage(thread.id, body, 'salon');
    setDraft('');
    const id = thread.id;
    const pool = AUTO_REPLIES[lang];
    setTimeout(() => setTypingFor(id), 900);
    setTimeout(() => {
      setTypingFor((cur) => (cur === id ? null : cur));
      store.sendMessage(id, pool[Math.floor(Math.random() * pool.length)], 'client');
    }, 2800);
  }

  const chans: (Channel | 'all')[] = ['all', 'whatsapp', 'instagram', 'messenger', 'website'];
  const client = thread ? store.clientById(thread.clientId) : undefined;
  const history = thread ? store.appts.filter((x) => x.clientId === thread.clientId) : [];
  const done = history.filter((x) => x.status === 'completed');
  const next = history.find((x) => x.date >= todayISO() && (x.status === 'confirmed' || x.status === 'pending'));

  return (
    <>
      <PageHead title={a.nav.inbox} sub={a.inbox.sub} />

      {!store.ready ? (
        <Skeleton className="h-[600px]" />
      ) : (
        <div className="grid h-[calc(100svh-230px)] min-h-[560px] grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)_280px]">
          {/* ---------- List ---------- */}
          <aside className={cn('flex min-h-0 flex-col border-e border-line', thread && 'hidden lg:flex')}>
            <div className="space-y-3 border-b border-line p-3">
              <label className="flex h-10 items-center gap-2 rounded-full border border-line bg-canvas px-3.5">
                <Search size={14} className="text-subtle" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={a.search} aria-label={a.search} className="w-full bg-transparent text-small text-ink outline-none placeholder:text-subtle" />
              </label>
              <div className="no-scrollbar flex gap-1 overflow-x-auto">
                {chans.map((c) => {
                  const unread = store.threads.filter((t) => (c === 'all' || t.channel === c) && t.unread > 0).length;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setChannel(c)}
                      className={cn('flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] transition-colors', channel === c ? 'border-sel bg-sel text-on-sel' : 'border-line text-muted hover:text-ink')}
                    >
                      {c !== 'all' && <ChannelIcon channel={c} size={16} className="ring-0" />}
                      {a.inbox.channels[c]}
                      {unread > 0 && <span className="num rounded-full bg-rose-500 px-1.5 text-[0.6rem] font-semibold text-white">{unread.toLocaleString(locale)}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
            <ul className="slim-scroll min-h-0 flex-1 overflow-y-auto">
              <AnimatePresence initial={false}>
                {list.map((t) => {
                  const c = store.clientById(t.clientId);
                  const last = t.msgs[t.msgs.length - 1];
                  return (
                    <motion.li key={t.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <button
                        type="button"
                        onClick={() => setSel(t.id)}
                        className={cn('flex w-full items-center gap-3 border-b border-line px-3.5 py-3 text-start transition-colors', sel === t.id ? 'bg-raised' : 'hover:bg-raised/50')}
                      >
                        <span className="relative">
                          <Initials name={c ? nm(c.name) : '?'} size={44} />
                          <span className="absolute -bottom-0.5 -end-0.5">
                            <ChannelIcon channel={t.channel} size={18} />
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <b className={cn('truncate text-small text-ink', t.unread ? 'font-semibold' : 'font-medium')}>{c ? nm(c.name) : '—'}</b>
                            <span className={cn('num shrink-0 text-[0.68rem]', t.unread ? 'font-semibold text-rose-500' : 'text-subtle')}>{rel(t.last)}</span>
                          </span>
                          <span className="mt-0.5 flex items-center justify-between gap-2">
                            <span className={cn('truncate text-caption', t.unread ? 'text-ink' : 'text-subtle')}>
                              {last?.from === 'salon' && (last.bot ? '🤖 ' : lang === 'ar' ? 'إنتِ: ' : 'You: ')}
                              {last ? text(last) : ''}
                            </span>
                            {t.unread > 0 && (
                              <span className="num flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[0.62rem] font-semibold text-white">
                                {t.unread.toLocaleString(locale)}
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </aside>

          {/* ---------- Conversation ---------- */}
          <section className={cn('min-h-0 flex-col', thread ? 'flex' : 'hidden lg:flex')}>
            {thread && client ? (
              <>
                <header className="flex items-center gap-3 border-b border-line px-4 py-3">
                  <button type="button" onClick={() => setSel(null)} aria-label={a.inbox.back} className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink lg:hidden">
                    <ChevronLeft size={16} className="rtl:-scale-x-100" />
                  </button>
                  <span className="relative">
                    <Initials name={nm(client.name)} size={40} />
                    <span className="absolute -bottom-0.5 -end-0.5">
                      <ChannelIcon channel={thread.channel} size={16} />
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="block truncate text-small font-medium text-ink">{nm(client.name)}</b>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span key={typingFor === thread.id ? 'typing' : 'ch'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="block text-caption text-subtle">
                        {typingFor === thread.id ? <span className="text-emerald-600 dark-emerald">{a.inbox.typing}</span> : <>{a.inbox.channels[thread.channel]}{thread.handle && <span dir="ltr"> · {thread.handle}</span>}</>}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <button type="button" onClick={() => setBooking(client.id)} className="btn-primary inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-caption font-medium xl:hidden">
                    <CalendarPlus size={14} /> <span className="hidden sm:inline">{a.inbox.book}</span>
                  </button>
                </header>

                <div ref={bodyRef} className="slim-scroll min-h-0 flex-1 space-y-2 overflow-y-auto bg-canvas/60 px-4 py-5">
                  {thread.msgs.map((m) => {
                    const mine = m.from === 'salon';
                    return (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className={cn('flex flex-col', mine ? 'items-end' : 'items-start')}
                      >
                        <div
                          className={cn(
                            'max-w-[78%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-small leading-[1.7]',
                            mine ? 'rounded-ee-md bg-sel text-on-sel' : 'rounded-es-md border border-line bg-surface text-ink',
                          )}
                        >
                          {text(m)}
                        </div>
                        <span className="num mt-1 flex items-center gap-1 px-1 text-[0.64rem] text-subtle">
                          {m.bot && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-1.5 text-accent">
                              <Bot size={10} /> {a.inbox.bot}
                            </span>
                          )}
                          {rel(m.at)}
                        </span>
                      </motion.div>
                    );
                  })}
                  <AnimatePresence>
                    {typingFor === thread.id && (
                      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-1 self-start rounded-2xl border border-line bg-surface px-3.5 py-3">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-subtle" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="border-t border-line p-3">
                  <div className="no-scrollbar mb-2.5 flex gap-1.5 overflow-x-auto">
                    {a.inbox.quickReplies.map((r) => (
                      <button key={r} type="button" onClick={() => send(undefined, r)} className="shrink-0 rounded-full border border-line bg-canvas px-3 py-1 text-[0.72rem] text-muted transition-colors hover:border-ink hover:text-ink">
                        {r}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={send} className="flex items-center gap-2">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={a.inbox.typeMsg}
                      aria-label={a.inbox.typeMsg}
                      className="h-11 min-w-0 flex-1 rounded-full border border-line-strong bg-canvas px-4 text-small text-ink outline-none focus:border-ink"
                    />
                    <button type="submit" disabled={!draft.trim()} aria-label={a.inbox.send} className="btn-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                      <SendHorizontal size={17} className="rtl:-scale-x-100" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-10 text-center text-small text-muted">{a.inbox.pick}</div>
            )}
          </section>

          {/* ---------- Client panel ---------- */}
          <aside className="hidden min-h-0 overflow-y-auto border-s border-line p-5 xl:block">
            {client && thread && (
              <div className="space-y-5">
                <div className="text-center">
                  <span className="inline-block">
                    <Initials name={nm(client.name)} size={64} />
                  </span>
                  <b className="mt-3 block font-display text-[1.35rem] font-normal text-ink">{nm(client.name)}</b>
                  <span className="num mt-1 inline-flex items-center gap-1.5 text-caption text-subtle" dir="ltr">
                    <Phone size={12} /> {client.phone}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-2xl bg-raised p-3">
                    <span className="num block font-display text-[1.3rem] text-ink">{done.length.toLocaleString(locale)}</span>
                    <span className="text-[0.66rem] text-subtle">{a.visits}</span>
                  </div>
                  <div className="rounded-2xl bg-raised p-3">
                    <span className="num block text-small font-medium text-ink">{fmtPrice(done.reduce((s, x) => s + (store.serviceById(x.serviceId)?.price ?? 0), 0))}</span>
                    <span className="text-[0.66rem] text-subtle">{a.spent}</span>
                  </div>
                </div>
                {next ? (
                  <div className="rounded-2xl border border-line p-3">
                    <span className="text-[0.68rem] text-subtle">{a.inbox.upcoming}</span>
                    <b className="mt-1 block text-small font-medium text-ink">{nm(store.serviceById(next.serviceId) ?? { ar: '', en: '' })}</b>
                    <span className="num mt-0.5 flex items-center justify-between gap-2 text-caption text-muted">
                      {fmtDay(next.date, lang)} · {hhmm(next.start)}
                      <StatusPill status={next.status} />
                    </span>
                    <span className="mt-1 block text-caption text-subtle">{nm(staffById(next.staffId)?.name ?? { ar: '', en: '' })}</span>
                  </div>
                ) : (
                  <p className="rounded-2xl border border-dashed border-line-strong p-3 text-center text-caption text-subtle">{done.length ? a.lastVisit + ': ' + fmtDay(done[done.length - 1].date, lang) : a.inbox.noVisits}</p>
                )}
                <button type="button" onClick={() => setBooking(client.id)} className="btn-primary flex h-11 w-full items-center justify-center gap-2 rounded-full text-small font-medium">
                  <CalendarPlus size={15} /> {a.inbox.book}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      <NewApptModal open={!!booking} preset={booking ? { clientId: booking } : undefined} onClose={() => setBooking(null)} />
    </>
  );
}

export default function InboxPage() {
  return (
    <Suspense fallback={<Skeleton className="h-[600px]" />}>
      <InboxView />
    </Suspense>
  );
}

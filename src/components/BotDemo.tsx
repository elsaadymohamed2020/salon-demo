'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  BatteryFull,
  BellRing,
  Camera,
  Check,
  CheckCheck,
  ChevronLeft,
  CreditCard,
  EllipsisVertical,
  Languages,
  Mic,
  Paperclip,
  Phone,
  SendHorizontal,
  Signal,
  Smile,
  Video,
  Wifi,
  Zap,
} from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { getDates, getSlots } from '@/lib/slots';
import { T, type Lang } from '@/lib/i18n';
import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import Tilt from '@/components/magic/tilt';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

/* ---------------- Script model ----------------
   Each feature on the left owns a short scripted conversation. The phone plays it:
   the client types into the input bar, the bot "types" and answers with WhatsApp-style cards. */
type Card =
  | { kind: 'text'; text: string }
  | { kind: 'menu'; title: string; rows: [string, string][]; more: string }
  | { kind: 'slots'; title: string; options: string[]; picked?: number }
  | { kind: 'reminder'; title: string; lines: string[]; actions: string[]; picked?: number }
  | { kind: 'pay'; title: string; amount: string; cta: string; done: string; paid?: boolean }
  | { kind: 'receipt'; title: string; rows: [string, string][] };
type Msg = Card & { id: number; me: boolean; time: string; read?: boolean };
type Step =
  | { t: 'type'; text: string }
  | { t: 'bot'; card: Card; think?: number }
  | { t: 'pick'; kind: 'slots' | 'reminder'; index: number }
  | { t: 'pay' }
  | { t: 'wait'; ms: number };
type Scenario = { steps: Step[]; toast: string };

const TYPE_MS = 42;
const THINK = 1150;
const GAP = 450;
const HOLD = 3400;
const FEAT_ICONS = [Zap, BellRing, CreditCard, Languages];

const COPY = {
  ar: {
    typing: 'بيكتب…',
    placeholder: 'اكتبي رسالة',
    live: 'عرض حي · اضغطي على أي ميزة',
    s0: { ask: 'السلام عليكم، الأسعار كام؟', menu: 'قائمة الأسعار 💰', more: 'كل الخدمات', follow: 'تحبي أحجزلك ميعاد؟ قوليلي الخدمة وأنا أبعتلك المواعيد الفاضية ✨', toast: 'اتردّ عليها في ثانيتين' },
    s1: { title: 'تذكير بميعادك 🔔', confirm: 'تأكيد ✓', change: 'تغيير الميعاد', reply: 'تمام يا قمر، ميعادك متأكد 🌸 مستنيينك.', toast: 'العميلة أكدت ميعادها' },
    s2: { ask: 'عايزة أحجز صبغة', slots: (s: string) => `أقرب مواعيد فاضية لـ «${s}»:`, pay: 'عربون تثبيت الحجز', cta: 'ادفعي العربون', done: 'تم الدفع', booked: 'تم الحجز ✅', toast: 'وصل عربون' },
    s3: { other: 'Hi! Any openings tomorrow?', back: 'وممكن نكمل بالعربي؟', reply: 'أكيد! 😊 بفهم وبرد باللغتين.', toast: 'اتعرّف على اللغة تلقائيًا' },
  },
  en: {
    typing: 'typing…',
    placeholder: 'Message',
    live: 'Live demo · tap any feature',
    s0: { ask: 'Hi! What are your prices?', menu: 'Our price list 💰', more: 'All services', follow: 'Shall I book you in? Tell me the service and I’ll send the open slots ✨', toast: 'Answered in 2 seconds' },
    s1: { title: 'Appointment reminder 🔔', confirm: 'Confirm ✓', change: 'Reschedule', reply: 'Lovely, you’re confirmed 🌸 See you then.', toast: 'Client confirmed her slot' },
    s2: { ask: 'I’d like to book a colour', slots: (s: string) => `Next open slots for “${s}”:`, pay: 'Booking deposit', cta: 'Pay deposit', done: 'Paid', booked: 'You’re booked ✅', toast: 'Deposit received' },
    s3: { other: 'أهلاً! عندكم مواعيد بكرة؟', back: 'Can we continue in English?', reply: 'Of course! 😊 I understand and reply in both.', toast: 'Language detected automatically' },
  },
} as const;

function dayName(d: Date, l: Lang) {
  const today = new Date();
  const tom = new Date();
  tom.setDate(today.getDate() + 1);
  if (d.toDateString() === today.toDateString()) return T[l].today;
  if (d.toDateString() === tom.toDateString()) return T[l].tomorrow;
  return T[l].days[d.getDay()];
}

/* First n free slots from `fromDay` onwards, as "Day · HH:MM". */
function freeSlots(n: number, l: Lang, fromDay = 0) {
  const out: string[] = [];
  for (const d of getDates().slice(fromDay)) {
    for (const s of getSlots(d, SERVICES[1])) {
      if (!s.booked) out.push(`${dayName(d, l)} · ${s.label}`);
      if (out.length >= n) return out;
    }
  }
  return out;
}

function buildScenarios(lang: Lang, fmtPrice: (p: number) => string): Scenario[] {
  const c = COPY[lang];
  const o: Lang = lang === 'ar' ? 'en' : 'ar';
  const cut = SERVICES[0];
  const color = SERVICES[1];
  const tomorrow = freeSlots(1, lang, 1)[0] ?? '';
  const colorSlots = freeSlots(3, lang);
  return [
    {
      toast: c.s0.toast,
      steps: [
        { t: 'type', text: c.s0.ask },
        { t: 'bot', card: { kind: 'menu', title: c.s0.menu, more: c.s0.more, rows: SERVICES.slice(0, 5).map((s) => [s[lang], fmtPrice(s.price)]) } },
        { t: 'bot', think: 900, card: { kind: 'text', text: c.s0.follow } },
      ],
    },
    {
      toast: c.s1.toast,
      steps: [
        { t: 'bot', think: 700, card: { kind: 'reminder', title: c.s1.title, lines: [cut[lang], tomorrow], actions: [c.s1.confirm, c.s1.change] } },
        { t: 'wait', ms: 900 },
        { t: 'pick', kind: 'reminder', index: 0 },
        { t: 'type', text: c.s1.confirm },
        { t: 'bot', card: { kind: 'text', text: c.s1.reply } },
      ],
    },
    {
      toast: `${c.s2.toast} ${fmtPrice(150)}`,
      steps: [
        { t: 'type', text: c.s2.ask },
        { t: 'bot', card: { kind: 'slots', title: c.s2.slots(color[lang]), options: colorSlots } },
        { t: 'wait', ms: 700 },
        { t: 'pick', kind: 'slots', index: 1 },
        { t: 'type', text: colorSlots[1] ?? '' },
        { t: 'bot', card: { kind: 'pay', title: c.s2.pay, amount: fmtPrice(150), cta: c.s2.cta, done: c.s2.done } },
        { t: 'wait', ms: 1300 },
        { t: 'pay' },
        {
          t: 'bot',
          card: {
            kind: 'receipt',
            title: c.s2.booked,
            rows: [
              [T[lang].svc, color[lang]],
              [T[lang].dt, colorSlots[1] ?? ''],
              [T[lang].price, fmtPrice(color.price)],
            ],
          },
        },
      ],
    },
    {
      toast: c.s3.toast,
      steps: [
        { t: 'type', text: c.s3.other },
        { t: 'bot', card: { kind: 'text', text: T[o].botMsgs.q2 + freeSlots(3, o, 1).map((s) => `• ${s}`).join('\n') } },
        { t: 'type', text: c.s3.back },
        { t: 'bot', think: 900, card: { kind: 'text', text: c.s3.reply } },
      ],
    },
  ];
}

const estimate = (s: Scenario) =>
  700 +
  HOLD +
  s.steps.reduce(
    (a, st) =>
      a +
      GAP +
      (st.t === 'type' ? st.text.length * TYPE_MS + 300 : st.t === 'bot' ? st.think ?? THINK : st.t === 'wait' ? st.ms : 0),
    0,
  );

const clock = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

/* ---------------- Bubbles ---------------- */
function Meta({ m }: { m: Msg }) {
  return (
    <span className="wa-meta" dir="ltr">
      {m.time}
      {m.me && (
        <CheckCheck size={14} className={cn('transition-colors duration-500', m.read ? 'text-[var(--wa-read)]' : 'text-[var(--wa-meta)]')} />
      )}
    </span>
  );
}

function Bubble({ m }: { m: Msg }) {
  let body: React.ReactNode;
  switch (m.kind) {
    case 'text':
      body = (
        <>
          <span>{m.text}</span>
          <Meta m={m} />
        </>
      );
      break;
    case 'menu':
      body = (
        <div className="w-[214px]">
          <b className="block font-semibold">{m.title}</b>
          <ul className="mt-1">
            {m.rows.map(([n, p]) => (
              <li key={n} className="flex justify-between gap-3 border-t border-[var(--wa-line)] py-1 first:border-t-0">
                <span className="truncate">{n}</span>
                <span className="num shrink-0 font-semibold">{p}</span>
              </li>
            ))}
          </ul>
          <Meta m={m} />
          <div className="wa-action">{m.more}</div>
        </div>
      );
      break;
    case 'slots':
    case 'reminder': {
      const opts = m.kind === 'slots' ? m.options : m.actions;
      body = (
        <div className="w-[214px]">
          <b className="block font-semibold">{m.title}</b>
          {m.kind === 'reminder' &&
            m.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          <Meta m={m} />
          {opts.map((o, i) => (
            <div key={o} className={cn('wa-action', m.picked === i && 'picked')}>
              {m.picked === i && <Check size={14} />}
              {o}
            </div>
          ))}
        </div>
      );
      break;
    }
    case 'pay':
      body = (
        <div className="w-[214px]">
          <div className="flex items-center gap-2.5 rounded-lg bg-[var(--wa-line)] p-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--wa-send)] text-white">
              <CreditCard size={16} />
            </span>
            <span>
              <span className="block text-[0.7rem] text-[var(--wa-meta)]">{m.title}</span>
              <span className="num block text-[1rem] font-bold">{m.amount}</span>
            </span>
          </div>
          <Meta m={m} />
          <div className="wa-action">
            <AnimatePresence mode="wait" initial={false}>
              {m.paid ? (
                <motion.span
                  key="paid"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  className="flex items-center gap-1.5 font-semibold text-[var(--wa-send)]"
                >
                  <Check size={15} strokeWidth={3} /> {m.done}
                </motion.span>
              ) : (
                <motion.span key="cta" exit={{ opacity: 0 }}>
                  {m.cta}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      );
      break;
    case 'receipt':
      body = (
        <div className="w-[214px]">
          <b className="block font-semibold">{m.title}</b>
          <ul className="mt-1">
            {m.rows.map(([k, v]) => (
              <li key={k} className="flex justify-between gap-3 border-t border-[var(--wa-line)] py-1 first:border-t-0">
                <span className="text-[var(--wa-meta)]">{k}</span>
                <span className="num text-end font-medium">{v}</span>
              </li>
            ))}
          </ul>
          <Meta m={m} />
        </div>
      );
      break;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      className={cn('wa-bubble', m.me ? 'out' : 'in')}
    >
      {body}
    </motion.div>
  );
}

/* ---------------- Section ---------------- */
export default function BotDemo() {
  const { lang, t, nm, fmtPrice } = useLang();
  const reduced = useReducedMotion();
  const c = COPY[lang];
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [now, setNow] = useState('');

  const scenarios = useMemo(() => buildScenarios(lang, fmtPrice), [lang, fmtPrice]);
  const runId = useRef(0);
  const msgId = useRef(0);
  const activeRef = useRef(0);
  const hovering = useRef(false);
  const inViewRef = useRef(false);
  const playRef = useRef<(i: number) => void>(() => {});

  const greeting = (): Msg => ({ id: ++msgId.current, me: false, time: clock(), kind: 'text', text: t('waHello') });

  // Rebuilt every render so a fresh run always uses the current language and scripts.
  // Each run takes a token; starting another run (or leaving the section) invalidates it.
  playRef.current = async (idx: number) => {
    const token = ++runId.current;
    const alive = () => token === runId.current;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const add = (card: Card, me: boolean) => {
      const id = ++msgId.current;
      setMsgs((m) => [...m, { ...card, id, me, time: clock() } as Msg]);
      return id;
    };
    const sc = scenarios[idx];
    activeRef.current = idx;
    setActive(idx);
    setRunKey((k) => k + 1);
    setToast(null);
    setTyping(false);
    setDraft('');
    setMsgs([greeting()]);
    await sleep(700);

    for (const st of sc.steps) {
      if (!alive()) return;
      if (st.t === 'type') {
        if (reduced) setDraft(st.text);
        else
          for (let i = 1; i <= st.text.length; i++) {
            if (!alive()) return;
            setDraft(st.text.slice(0, i));
            await sleep(TYPE_MS);
          }
        await sleep(300);
        if (!alive()) return;
        setDraft('');
        const id = add({ kind: 'text', text: st.text }, true);
        setTimeout(() => alive() && setMsgs((m) => m.map((x) => (x.id === id ? { ...x, read: true } : x))), 900);
      } else if (st.t === 'bot') {
        setTyping(true);
        await sleep(st.think ?? THINK);
        if (!alive()) return;
        setTyping(false);
        add(st.card, false);
      } else if (st.t === 'pick') {
        setMsgs((m) => {
          for (let i = m.length - 1; i >= 0; i--)
            if (m[i].kind === st.kind) {
              const copy = [...m];
              copy[i] = { ...copy[i], picked: st.index } as Msg;
              return copy;
            }
          return m;
        });
      } else if (st.t === 'pay') {
        setMsgs((m) => m.map((x) => (x.kind === 'pay' ? { ...x, paid: true } : x)));
      } else {
        await sleep(st.ms);
      }
      await sleep(GAP);
    }
    if (!alive()) return;
    setToast(sc.toast);
    await sleep(HOLD);
    while (alive() && (hovering.current || !inViewRef.current)) await sleep(400);
    if (!alive()) return;
    playRef.current((idx + 1) % scenarios.length);
  };

  // Greeting before the section is reached; a live clock in the status bar.
  useEffect(() => {
    setNow(clock());
    setMsgs([greeting()]);
    const iv = setInterval(() => setNow(clock()), 30000);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Start the show when visible, stop it when scrolled away, restart on language change.
  useEffect(() => {
    inViewRef.current = inView;
    if (inView) playRef.current(activeRef.current);
    else runId.current++;
  }, [inView, lang]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [msgs, typing, reduced]);

  const feats = t('feats');
  const ToastIcon = FEAT_ICONS[active];

  return (
    <section id="bot" ref={sectionRef} className="relative overflow-hidden bg-inset py-24 md:py-36">
      <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1">
          <SectionHead align="start" eyebrow={t('botEyebrow')} title={t('botTitle')} em={t('botEm')} sub={t('botSub')} />
        </div>

        {/* Phone */}
        <BlurFade delay={0.1} className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[110px]"
          />

          {/* Event toast */}
          <div className="pointer-events-none absolute inset-x-0 -top-7 z-20 flex justify-center lg:inset-x-auto lg:-start-28 lg:top-[18%]">
            <AnimatePresence>
              {toast && (
                <motion.div
                  key={`${runKey}-${toast}`}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="glass flex items-center gap-3 rounded-2xl py-2.5 pe-4 ps-2.5 shadow-float"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sel text-on-sel">
                    <ToastIcon size={16} strokeWidth={1.75} />
                  </span>
                  <span className="text-small font-medium text-ink">{toast}</span>
                  <Check size={15} className="text-live" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Tilt max={4} className="relative mx-auto w-[318px] max-w-full">
            <div
              onMouseEnter={() => (hovering.current = true)}
              onMouseLeave={() => (hovering.current = false)}
              className="relative rounded-[54px] bg-[#0f0f0f] p-[10px] shadow-[0_50px_100px_-45px_rgb(0_0_0/0.7)] ring-1 ring-black/20"
            >
              <span aria-hidden className="absolute -start-[3px] top-[120px] h-14 w-[3px] rounded-s bg-[#1d1d1d]" />
              <span aria-hidden className="absolute -start-[3px] top-[188px] h-14 w-[3px] rounded-s bg-[#1d1d1d]" />
              <span aria-hidden className="absolute -end-[3px] top-[150px] h-20 w-[3px] rounded-e bg-[#1d1d1d]" />

              <div className="wa relative flex h-[600px] flex-col overflow-hidden rounded-[44px] bg-[var(--wa-chat)]">
                <span aria-hidden className="absolute left-1/2 top-2.5 z-20 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />

                {/* Status bar */}
                <div dir="ltr" className="flex h-11 items-center justify-between bg-[var(--wa-head)] px-7 pt-1 text-[0.7rem] font-semibold text-[var(--wa-head-ink)]">
                  <span className="num">{now}</span>
                  <span className="flex items-center gap-1">
                    <Signal size={12} strokeWidth={2.5} />
                    <Wifi size={12} strokeWidth={2.5} />
                    <BatteryFull size={15} strokeWidth={2} />
                  </span>
                </div>

                {/* Chat header */}
                <div className="flex items-center gap-2 bg-[var(--wa-head)] px-2.5 pb-2.5 text-[var(--wa-head-ink)]">
                  <ChevronLeft size={20} className="shrink-0 opacity-90 rtl:-scale-x-100" />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f6f3ee] to-[#d9d2c6] font-display text-lg text-[#141312]">
                    {nm(CONFIG.brandMark)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="block truncate text-[0.86rem] font-semibold">{nm(CONFIG.salonName)}</b>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.small
                        key={typing ? 'typing' : 'online'}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 0.85, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="block text-[0.68rem]"
                      >
                        {typing ? c.typing : t('waStatus')}
                      </motion.small>
                    </AnimatePresence>
                  </span>
                  <Video size={18} className="shrink-0 opacity-90" />
                  <Phone size={15} className="ms-2 shrink-0 opacity-90" />
                  <EllipsisVertical size={17} className="ms-1 shrink-0 opacity-90" />
                </div>

                {/* Messages */}
                <div ref={bodyRef} className="wa-chat no-scrollbar flex flex-1 flex-col gap-1.5 overflow-y-auto px-3.5 py-3">
                  <span className="mx-auto mb-1.5 rounded-md bg-[var(--wa-chip)] px-2.5 py-0.5 text-[0.66rem] text-[var(--wa-meta)] shadow-sm">
                    {t('today')}
                  </span>
                  {msgs.map((m) => (
                    <Bubble key={m.id} m={m} />
                  ))}
                  <AnimatePresence>
                    {typing && (
                      <motion.div
                        key="typing"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="typing-dots"
                      >
                        <i />
                        <i />
                        <i />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Input bar */}
                <div className="flex items-center gap-1.5 bg-[var(--wa-bar)] px-2 pb-6 pt-2">
                  <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-[var(--wa-field)] px-3 text-[var(--wa-meta)]">
                    <Smile size={18} className="shrink-0" />
                    <span className={cn('min-w-0 flex-1 truncate text-[0.8rem]', draft && 'text-[var(--wa-ink)]')}>
                      {draft || c.placeholder}
                      {draft && <span className="wa-caret" />}
                    </span>
                    <Paperclip size={16} className="shrink-0" />
                    {!draft && <Camera size={16} className="shrink-0" />}
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--wa-send)] text-white">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={draft ? 'send' : 'mic'}
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                      >
                        {draft ? <SendHorizontal size={17} className="rtl:-scale-x-100" /> : <Mic size={17} />}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>
                <span aria-hidden className="absolute bottom-2 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-[var(--wa-ink)] opacity-40" />
              </div>
            </div>
          </Tilt>
        </BlurFade>

        {/* Features = scenario picker */}
        <div className="lg:col-start-1 lg:row-start-2">
          <div className="mb-4 flex items-center gap-2 text-caption text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            {c.live}
          </div>
          <ul className="space-y-2">
            {feats.map((f, i) => {
              const Icon = FEAT_ICONS[i];
              const on = active === i;
              return (
                <li key={f[1]}>
                  <button
                    type="button"
                    onClick={() => playRef.current(i)}
                    aria-pressed={on}
                    className={cn(
                      'group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl p-4 text-start transition-[background-color,box-shadow] duration-500 sm:p-5',
                      on ? 'bg-surface shadow-float' : 'hover:bg-surface/60',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-500',
                        on ? 'bg-sel text-on-sel' : 'bg-accent-soft text-accent',
                      )}
                    >
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block font-display text-[1.25rem] font-normal leading-snug text-ink">{f[1]}</b>
                      <span className="mt-1 block text-small leading-[1.75] text-muted">{f[2]}</span>
                    </span>
                    <span className="num pt-1 text-caption text-subtle">{String(i + 1).padStart(2, '0')}</span>
                    {on && (
                      <span className="absolute inset-x-5 bottom-0 h-[2px] overflow-hidden rounded-full bg-line">
                        <span
                          key={runKey}
                          className="feat-fill absolute inset-y-0 start-0 bg-ink"
                          style={{ animationDuration: `${estimate(scenarios[i])}ms` }}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

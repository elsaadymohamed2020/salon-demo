'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BellRing, CreditCard, Languages, Zap } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { getDates, getSlots } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import Tilt from '@/components/magic/tilt';
import { EASE } from '@/lib/motion';

type Msg = { me: boolean; text: string; time: string };
type QKey = 'q1' | 'q2' | 'q3' | 'q4';
const FEAT_ICONS = [Zap, BellRing, CreditCard, Languages];

function now(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/* Spotlight card: tracks the pointer so the gold glow sits under it. */
function spot(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function BotDemo() {
  const { lang, t, nm, fmtPrice, fmtDate } = useLang();
  const [chat, setChat] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Reset conversation in the active language.
  useEffect(() => {
    setChat([{ me: false, text: t('waHello'), time: now() }]);
    setTyping(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [chat, typing]);

  function botAnswer(q: QKey) {
    if (typing) return;
    setAsked(true);
    setChat((c) => [...c, { me: true, text: t(q), time: now() }]);
    setTyping(true);
    setTimeout(() => {
      let msg = '';
      if (q === 'q1') {
        msg = t('botMsgs').q1 + SERVICES.slice(0, 6).map((s) => `• ${nm(s)}: ${fmtPrice(s.price)}`).join('\n');
      } else if (q === 'q2') {
        msg =
          t('botMsgs').q2 +
          getDates()
            .slice(0, 3)
            .map((d) => {
              const s = getSlots(d, SERVICES[0]).find((x) => !x.booked);
              return s ? `• ${fmtDate(d)} — ${s.label}` : null;
            })
            .filter(Boolean)
            .join('\n');
      } else if (q === 'q3') {
        msg = t('botMsgs').q3;
      } else {
        msg = t('botMsgs').q4;
      }
      setChat((c) => [...c, { me: false, text: msg, time: now() }]);
      setTyping(false);
    }, 1000);
  }

  return (
    <section id="bot" className="relative overflow-hidden bg-inset py-24 md:py-36">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHead align="start" eyebrow={t('botEyebrow')} title={t('botTitle')} em={t('botEm')} sub={t('botSub')} />
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {t('feats').map((f, i) => {
              const Icon = FEAT_ICONS[i];
              return (
                <BlurFade key={f[1]} delay={0.1 + i * 0.08} className="h-full">
                  <div
                    onPointerMove={spot}
                    className="spot hairline-frame h-full rounded-2xl bg-surface/50 p-5 transition-transform duration-500 hover:-translate-y-1"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Icon size={18} strokeWidth={1.5} />
                    </span>
                    <b className="mt-4 block font-display text-[1.25rem] font-normal text-ink">{f[1]}</b>
                    <p className="mt-1.5 text-[0.88rem] leading-[1.8] text-muted">{f[2]}</p>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </div>

        <BlurFade delay={0.15} className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]"
          />
          <Tilt max={5} className="relative mx-auto w-[330px] max-w-full">
            <div className="rounded-[44px] bg-gradient-to-b from-[#3b3936] via-[#121211] to-[#2b2a28] p-[3px] shadow-float">
              <div className="rounded-[41px] bg-[#0B141A] p-2.5">
                <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[32px]">
                  <span aria-hidden className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
                  <div className="flex items-center gap-2.5 bg-[#075E54] px-4 pb-3 pt-9 text-white">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f6f3ee] to-[#d9d2c6] font-display text-lg text-[#141312]">
                      {nm(CONFIG.brandMark)}
                    </div>
                    <div>
                      <b className="block text-[0.92rem]">{nm(CONFIG.salonName)}</b>
                      <small className="flex items-center gap-1.5 text-[0.7rem] opacity-85">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                        {typing ? '…' : t('waStatus')}
                      </small>
                    </div>
                  </div>
                  <div ref={bodyRef} className="wa-body-bg slim-scroll flex flex-1 flex-col gap-2 overflow-y-auto px-2.5 py-3.5">
                    <AnimatePresence initial={false}>
                      {chat.map((m, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 12, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className={`bubble ${m.me ? 'me' : 'bot'}`}
                        >
                          {m.text}
                          <time>
                            {m.time}
                            {m.me ? ' ✓✓' : ''}
                          </time>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    {typing && (
                      <div className="typing-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                    )}
                  </div>
                  <div className="relative bg-[#f0ebe4] p-2.5">
                    <AnimatePresence>
                      {!asked && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mb-2 text-center text-[0.7rem] font-medium text-[#075E54]"
                        >
                          {t('tryHint')} ↓
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {(['q1', 'q2', 'q3', 'q4'] as QKey[]).map((q, i) => (
                        <motion.button
                          key={q}
                          type="button"
                          onClick={() => botAnswer(q)}
                          disabled={typing}
                          whileTap={{ scale: 0.94 }}
                          animate={!asked ? { y: [0, -3, 0] } : { y: 0 }}
                          transition={!asked ? { duration: 1.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' } : undefined}
                          className="rounded-full border border-[#d5ccc2] bg-white px-3 py-1.5 text-caption font-bold text-[#075E54] transition-colors hover:border-[#075E54] disabled:opacity-60"
                        >
                          {t(q)}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </BlurFade>
      </div>
    </section>
  );
}

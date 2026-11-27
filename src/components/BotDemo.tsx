'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { getDates, getSlots } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import BlurFade from '@/components/magic/blur-fade';

type Msg = { me: boolean; text: string; time: string };
type QKey = 'q1' | 'q2' | 'q3' | 'q4';

function now(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function BotDemo() {
  const { lang, t, nm, fmtPrice, fmtDate } = useLang();
  const [chat, setChat] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Reset conversation in the active language.
  useEffect(() => {
    setChat([{ me: false, text: t('waHello'), time: now() }]);
    setTyping(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chat, typing]);

  function botAnswer(q: QKey) {
    if (typing) return;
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
    }, 900);
  }

  return (
    <section id="bot" className="py-16 md:py-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-24">
        <BlurFade>
          <div className="eyebrow">{t('botEyebrow')}</div>
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.35] text-ink">{t('botTitle')}</h2>
          <span aria-hidden className="mt-6 block h-px w-14 bg-accent" />
          <p className="mt-6 text-[1.02rem] leading-[1.9] text-muted">{t('botSub')}</p>
        </BlurFade>

        <BlurFade delay={0.15}>
          <div className="mx-auto w-[330px] max-w-full rounded-[30px] bg-[#0B141A] p-2.5 shadow-float">
            <div className="flex h-[520px] flex-col overflow-hidden rounded-[22px]">
              <div className="flex items-center gap-2.5 bg-[#075E54] px-3.5 py-3 text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-wa font-semibold">
                  {CONFIG.brandMark}
                </div>
                <div>
                  <b className="block text-body">{nm(CONFIG.salonName)}</b>
                  <small className="block text-[0.7rem] opacity-85">{t('waStatus')}</small>
                </div>
              </div>
              <div ref={bodyRef} className="wa-body-bg slim-scroll flex flex-1 flex-col gap-2 overflow-y-auto px-2.5 py-3.5">
                <AnimatePresence initial={false}>
                  {chat.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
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
              <div className="flex flex-wrap gap-1.5 bg-[#f0ebe4] p-2.5">
                {(['q1', 'q2', 'q3', 'q4'] as QKey[]).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => botAnswer(q)}
                    className="rounded-full border border-[#d5ccc2] bg-white px-3 py-1.5 text-caption font-bold text-[#075E54] transition hover:border-[#075E54]"
                  >
                    {t(q)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { getDates, getSlots } from '@/lib/slots';
import { useLang } from '@/context/LangContext';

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
    <section id="bot" className="pb-14">
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="mb-1.5 text-sm font-semibold text-green">{t('botEyebrow')}</div>
          <h2 className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-bold text-ink">{t('botTitle')}</h2>
          <p className="mt-2 text-muted">{t('botSub')}</p>
          <div className="mt-6 flex flex-col gap-4">
            {t('feats').slice(0, 3).map((f) => (
              <div key={f[1]} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-btn bg-green-soft text-[1.1rem]">
                  {f[0]}
                </div>
                <div>
                  <b className="text-[0.95rem] text-ink">{f[1]}</b>
                  <p className="text-[0.85rem] text-muted">{f[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-[330px] max-w-full rounded-[30px] bg-[#0B141A] p-2.5 shadow-pop">
          <div className="flex h-[520px] flex-col overflow-hidden rounded-[22px]">
            <div className="flex items-center gap-2.5 bg-[#075E54] px-3.5 py-3 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-em font-semibold">
                {CONFIG.brandMark}
              </div>
              <div>
                <b className="block text-[0.9rem]">{nm(CONFIG.salonName)}</b>
                <small className="block text-[0.7rem] opacity-85">{t('waStatus')}</small>
              </div>
            </div>
            <div ref={bodyRef} className="wa-body-bg slim-scroll flex flex-1 flex-col gap-2 overflow-y-auto px-2.5 py-3.5">
              {chat.map((m, i) => (
                <div key={i} className={`bubble ${m.me ? 'me' : 'bot'}`}>
                  {m.text}
                  <time>
                    {m.time}
                    {m.me ? ' ✓✓' : ''}
                  </time>
                </div>
              ))}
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
                  className="rounded-full border border-[#d5ccc2] bg-white px-3 py-1.5 text-[0.75rem] font-bold text-[#075E54] transition hover:border-[#075E54]"
                >
                  {t(q)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

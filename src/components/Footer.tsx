'use client';

import { ArrowUp, MapPin, MessageCircle } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { waLink } from '@/lib/motion';

const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;

/* Ink-black footer in both themes, like an editorial back page. */
export default function Footer() {
  const { t, nm } = useLang();
  const n = CONFIG.whatsappNumber;
  const phone = `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;
  const links = [
    { id: 'services', label: t('navServices') },
    { id: 'about', label: t('navAbout') },
    { id: 'gallery', label: t('navGallery') },
    { id: 'team', label: t('navTeam') },
    { id: 'reviews', label: t('navReviews') },
    { id: 'journal', label: t('navJournal') },
    { id: 'booking', label: t('navBooking') },
  ];
  const head = 'caps mb-5 text-[0.78rem] text-white/45';

  return (
    <footer className="relative overflow-hidden bg-[#121211] pb-28 pt-20 text-white/65 md:pb-24">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex flex-col items-start leading-none text-white">
              <span className="wordmark font-display text-[2rem]">{nm(CONFIG.brandShort)}</span>
              <span className="caps mt-2 text-[0.62rem] text-white/45">{nm(CONFIG.brandTag)}</span>
            </div>
            <p className="mt-6 max-w-[34ch] text-small leading-[1.9]">{t('footTag')}</p>
            <a
              href="#booking"
              className="mt-7 inline-flex h-11 items-center rounded-full bg-white px-6 text-small font-medium text-[#121211] transition-opacity hover:opacity-85"
            >
              {t('ctaBook')}
            </a>
          </div>

          <nav>
            <div className={head}>{t('explore')}</div>
            <ul className="space-y-2.5 text-small">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className={head}>{t('hoursTitle')}</div>
            <p className="text-small">{t('hoursLine')}</p>
            <p className="num mt-1 text-small text-white" dir="ltr">
              <span className="inline-block">
                {hh(CONFIG.openHour)} — {hh(CONFIG.closeHour)}
              </span>
            </p>
          </div>

          <div>
            <div className={head}>{t('contact')}</div>
            <a
              href={waLink(CONFIG.whatsappNumber, t('waGreet'))}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 text-small transition-colors hover:text-white"
            >
              <MessageCircle size={15} strokeWidth={1.5} className="text-white/50" />
              <span className="num" dir="ltr">
                {phone}
              </span>
            </a>
            <p className="mt-3 flex items-center gap-2 text-small">
              <MapPin size={15} strokeWidth={1.5} className="text-white/50" /> {nm(CONFIG.city)}
            </p>
          </div>
        </div>

        <div
          aria-hidden
          className="wordmark mt-20 select-none text-center font-display text-[clamp(3.4rem,13vw,10.5rem)] leading-[1.1] text-white/[0.92]"
        >
          {nm(CONFIG.brandShort)}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-caption text-white/45 md:flex-row md:text-start">
          <p>
            © {nm(CONFIG.salonName)} · {t('rights')}
          </p>
          <p>
            {t('creditPre')}{' '}
            <a
              href={CONFIG.creditUrl}
              target="_blank"
              rel="noopener"
              className="text-white/80 underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              {CONFIG.creditName}
            </a>{' '}
            · {t('demoNote')}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            <ArrowUp size={14} /> {t('backTop')}
          </a>
        </div>
      </div>
    </footer>
  );
}

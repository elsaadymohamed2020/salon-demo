'use client';

import { ArrowUp, MapPin, MessageCircle } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { waLink } from '@/lib/motion';

const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;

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
    { id: 'booking', label: t('navBooking') },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-inset pb-28 pt-20 md:pb-10">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/50 font-display text-2xl text-accent">
                {nm(CONFIG.brandMark)}
              </span>
              <span className="font-display text-[1.6rem] text-ink">{nm(CONFIG.brandShort)}</span>
            </div>
            <p className="mt-5 max-w-[34ch] text-small leading-[1.9] text-muted">{t('footTag')}</p>
            <a href="#booking" className="btn-primary mt-7 inline-flex h-11 items-center rounded-full px-6 text-small font-medium">
              {t('ctaBook')}
            </a>
          </div>

          <nav>
            <div className="eyebrow mb-5">{t('explore')}</div>
            <ul className="space-y-2.5 text-small">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-muted transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className="eyebrow mb-5">{t('hoursTitle')}</div>
            <p className="text-small text-muted">{t('hoursLine')}</p>
            <p className="num mt-1 text-small text-ink" dir="ltr">
              <span className="inline-block">{hh(CONFIG.openHour)} — {hh(CONFIG.closeHour)}</span>
            </p>
          </div>

          <div>
            <div className="eyebrow mb-5">{t('contact')}</div>
            <a
              href={waLink(CONFIG.whatsappNumber, t('waGreet'))}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 text-small text-muted transition-colors hover:text-accent"
            >
              <MessageCircle size={15} strokeWidth={1.5} className="text-accent" />
              <span className="num" dir="ltr">{phone}</span>
            </a>
            <p className="mt-3 flex items-center gap-2 text-small text-muted">
              <MapPin size={15} strokeWidth={1.5} className="text-accent" /> {nm(CONFIG.city)}
            </p>
          </div>
        </div>

        <div aria-hidden className="mt-20 select-none text-center font-display text-[clamp(3.6rem,15vw,12rem)] leading-[1.1] text-em opacity-90">
          {nm(CONFIG.brandShort)}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-center text-caption text-subtle md:flex-row md:text-start">
          <p>
            © {nm(CONFIG.salonName)} · {t('rights')}
          </p>
          <p>
            {t('creditPre')}{' '}
            <a
              href={CONFIG.creditUrl}
              target="_blank"
              rel="noopener"
              className="text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
            >
              {CONFIG.creditName}
            </a>{' '}
            · {t('demoNote')}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp size={14} /> {t('backTop')}
          </a>
        </div>
      </div>
    </footer>
  );
}

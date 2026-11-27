'use client';

import { useLang } from '@/context/LangContext';
import Marquee from '@/components/magic/marquee';

/* Slow-moving band of service names between the hero and the menu. */
export default function Ribbon() {
  const { t } = useLang();
  return (
    <div aria-hidden="true" className="relative border-y border-line bg-inset py-7 md:py-9">
      <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-24 bg-gradient-to-r from-inset to-transparent rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-24 bg-gradient-to-l from-inset to-transparent rtl:bg-gradient-to-r" />
      <Marquee duration={55} gapClass="gap-12 pe-12 md:gap-16 md:pe-16">
        {t('marquee').map((w) => (
          <span key={w} className="flex items-center gap-12 whitespace-nowrap md:gap-16">
            <span className="em-italic font-display text-[clamp(1.6rem,3.4vw,2.8rem)] leading-none text-ink/85">{w}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0 text-accent" aria-hidden>
              <path fill="currentColor" d="M12 0c.8 6.4 4.8 10.4 12 12-7.2 1.6-11.2 5.6-12 12-.8-6.4-4.8-10.4-12-12C7.2 10.4 11.2 6.4 12 0z" />
            </svg>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';

export default function Footer() {
  const { t, nm } = useLang();
  return (
    <footer className="bg-inset pb-28 text-center text-[0.83rem] text-subtle md:pb-12">
      <div className="wrap">
        <div className="border-t border-line pt-10">
          <div className="font-display text-[1.6rem] leading-[1.4] text-ink">{nm(CONFIG.brandShort)}</div>
          <p className="mt-1">{nm(CONFIG.city)}</p>
          <p className="mt-8 text-[0.76rem] leading-[1.9]">
            {t('creditPre')}{' '}
            <a href={CONFIG.creditUrl} target="_blank" rel="noopener" className="text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
              {CONFIG.creditName}
            </a>{' '}
            · {t('demoNote')}
          </p>
        </div>
      </div>
    </footer>
  );
}

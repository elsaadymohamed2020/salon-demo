'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';

export default function Footer() {
  const { t, nm } = useLang();
  return (
    <footer className="border-t border-line bg-inset pb-24 pt-8 text-center md:pb-8 text-[0.83rem] text-subtle">
      <div className="wrap">
        <div className="mb-1 font-semibold text-ink">{nm(CONFIG.brandShort)}</div>
        <p>{nm(CONFIG.city)}</p>
        <p className="mt-3.5 border-t border-line pt-3.5 text-[0.76rem]">
          {t('creditPre')}{' '}
          <a href={CONFIG.creditUrl} target="_blank" rel="noopener" className="font-semibold text-blue hover:underline">
            {CONFIG.creditName}
          </a>{' '}
          · {t('demoNote')}
        </p>
      </div>
    </footer>
  );
}

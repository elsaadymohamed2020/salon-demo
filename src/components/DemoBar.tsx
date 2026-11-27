'use client';

import { useLang } from '@/context/LangContext';

/** Slim top strip marking this as a demo build. */
export default function DemoBar() {
  const { t } = useLang();
  return (
    <div className="bg-accent-em text-on-em">
      <div className="wrap flex min-h-9 items-center justify-center gap-2 py-1 text-[0.72rem]">
        <span className="whitespace-nowrap font-medium">{t('demoBadge')}</span>
        <span className="hidden opacity-70 sm:inline">— {t('demoNote')}</span>
      </div>
    </div>
  );
}

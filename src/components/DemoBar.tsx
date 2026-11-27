'use client';

import { useLang } from '@/context/LangContext';

/* Slim top strip marking this as a demo build. */
export default function DemoBar() {
  const { t } = useLang();
  return (
    <div className="relative z-[51] border-b border-line bg-inset text-muted">
      <div className="wrap flex min-h-8 items-center justify-center gap-2 py-1 text-[0.7rem]">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="whitespace-nowrap font-medium text-ink">{t('demoBadge')}</span>
        <span className="hidden opacity-80 sm:inline">— {t('demoNote')}</span>
      </div>
    </div>
  );
}

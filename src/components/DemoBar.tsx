'use client';

import { useLang } from '@/context/LangContext';

/** Slim top strip marking this as a demo build, same signature as the biologist platform. */
export default function DemoBar() {
  const { t } = useLang();
  return (
    <div className="border-b border-line bg-inset">
      <div className="wrap flex h-9 items-center gap-2 text-xs">
        <span className="whitespace-nowrap font-semibold text-amber">{t('demoBadge')}</span>
        <span className="hidden text-subtle sm:inline">— {t('demoNote')}</span>
      </div>
    </div>
  );
}

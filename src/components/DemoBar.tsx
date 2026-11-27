'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, LayoutDashboard } from 'lucide-react';
import { useLang } from '@/context/LangContext';

/* Slim top strip marking this as a demo build, with the door to the Salon Dashboard. */
export default function DemoBar() {
  const { t, lang } = useLang();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  return (
    <div className="relative z-[51] border-b border-line bg-inset text-muted">
      <div className="wrap flex min-h-9 items-center justify-center gap-2 py-1 text-[0.72rem]">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sel" />
        <span className="whitespace-nowrap font-medium text-ink">{t('demoBadge')}</span>
        <span className="hidden opacity-80 md:inline">— {t('demoNote')}</span>
        <span aria-hidden className="mx-1 h-3 w-px bg-line-strong" />
        <Link href="/admin" className="group inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-ink underline-offset-4 hover:underline">
          <LayoutDashboard size={13} strokeWidth={1.75} />
          {t('dashTab')}
          <Arrow size={12} className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

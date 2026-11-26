'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { T, type Dict, type Lang } from '@/lib/i18n';
import type { LocalText } from '@/config/salon';

type LangCtx = {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  toggleLang: () => void;
  t: <K extends keyof Dict>(k: K) => Dict[K];
  nm: (o: LocalText) => string;
  fmtPrice: (p: number) => string;
  fmtDate: (d: Date) => string;
};

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ar');
  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const t = useCallback(<K extends keyof Dict>(k: K): Dict[K] => T[lang][k], [lang]);
  const nm = useCallback((o: LocalText) => o[lang], [lang]);
  const fmtPrice = useCallback(
    (p: number) => `${p.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} ${T[lang].currency}`,
    [lang]
  );
  const fmtDate = useCallback(
    (d: Date) => {
      const today = new Date();
      const tom = new Date();
      tom.setDate(today.getDate() + 1);
      let label: string;
      if (d.toDateString() === today.toDateString()) label = T[lang].today;
      else if (d.toDateString() === tom.toDateString()) label = T[lang].tomorrow;
      else label = T[lang].days[d.getDay()];
      return `${label} ${d.getDate()} ${T[lang].months[d.getMonth()]}`;
    },
    [lang]
  );
  const toggleLang = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), []);

  const value = useMemo(
    () => ({ lang, dir, toggleLang, t, nm, fmtPrice, fmtDate }),
    [lang, dir, toggleLang, t, nm, fmtPrice, fmtDate]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { LangProvider } from '@/context/LangContext';
import { StoreProvider } from '@/store/salon-store';
import Providers from '@/components/providers';

/* Shared by the public website and the Salon Dashboard, so language, theme and the
   demo appointment book survive navigation between the two sides. */
export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LangProvider>
        <StoreProvider>
          <Providers>{children}</Providers>
        </StoreProvider>
      </LangProvider>
    </ThemeProvider>
  );
}

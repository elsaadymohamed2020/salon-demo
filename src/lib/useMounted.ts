'use client';

import { useEffect, useState } from 'react';

/** True after first client render — guards time-dependent UI (slots, dates) against hydration mismatch. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

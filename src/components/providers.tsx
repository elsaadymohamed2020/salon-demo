'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

/* Respects the OS/browser reduced-motion setting for every Framer Motion
   animation in the app (transform/layout animations are skipped). */
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

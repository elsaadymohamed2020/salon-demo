'use client';

import { MotionConfig } from 'framer-motion';
import { createContext, useContext, useState, type ReactNode } from 'react';

/* `ready` flips once the intro curtain lifts (or immediately when it is skipped),
   so hero choreography starts in sync with the reveal instead of underneath it. */
type IntroCtx = { ready: boolean; setReady: (v: boolean) => void };
const Intro = createContext<IntroCtx>({ ready: true, setReady: () => {} });
export const useIntro = () => useContext(Intro);

/* MotionConfig respects the OS reduced-motion setting for every Framer Motion animation. */
export default function Providers({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <Intro.Provider value={{ ready, setReady }}>{children}</Intro.Provider>
    </MotionConfig>
  );
}

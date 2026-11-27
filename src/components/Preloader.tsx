'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { useIntro } from '@/components/providers';
import { EASE } from '@/lib/motion';

/* Intro curtain: a gold ring draws around the monogram, then the curtain lifts.
   Plays once per browser session; skipped (via CSS + this effect) under reduced motion. */
let played = false;

export default function Preloader() {
  const { nm } = useLang();
  const { setReady } = useIntro();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (root.dataset.intro === 'seen' || played || reduced) {
      setShow(false);
      setReady(true);
      return;
    }
    try {
      sessionStorage.setItem('salon_intro', '1');
    } catch {}
    root.style.overflow = 'hidden';
    const t = window.setTimeout(() => {
      played = true;
      setShow(false);
      setReady(true);
      root.style.overflow = '';
    }, 1900);
    return () => {
      window.clearTimeout(t);
      root.style.overflow = '';
    };
  }, [setReady]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-canvas"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="flex flex-col items-center">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full -rotate-90 text-accent">
                <motion.circle
                  cx="56"
                  cy="56"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, ease: EASE }}
                />
              </svg>
              <motion.span
                className="font-display text-5xl leading-none text-em"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              >
                {nm(CONFIG.brandMark)}
              </motion.span>
            </div>
            <motion.div
              className="caps mt-7 font-display text-xl text-ink"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            >
              {nm(CONFIG.brandShort)}
            </motion.div>
            <motion.span
              className="mt-5 block h-px w-24 origin-center bg-accent/60"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

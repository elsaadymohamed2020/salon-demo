'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useLang } from '@/context/LangContext';

/* Hairline gold reading-progress bar along the top edge, growing from the reading start side. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const { dir } = useLang();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: dir === 'rtl' ? 'right' : 'left' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-accent/40 via-accent to-accent/40"
    />
  );
}

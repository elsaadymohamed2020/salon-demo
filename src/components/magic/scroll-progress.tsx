'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useLang } from '@/context/LangContext';

/* Magic UI ScrollProgress: thin bar at the top of the page, RTL-aware origin. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const { dir } = useLang();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: dir === 'rtl' ? 'right' : 'left' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-green-em"
    />
  );
}

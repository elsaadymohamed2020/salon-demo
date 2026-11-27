'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/* Aceternity Spotlight: a soft radial accent light that sweeps in over the hero. */
export default function Spotlight({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -top-[30%] start-[-15%] h-[150%] w-[70%]',
        className,
      )}
      style={{
        background: 'radial-gradient(ellipse at center, rgb(var(--green-em) / 0.16), transparent 62%)',
      }}
      initial={{ opacity: 0, x: -80, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

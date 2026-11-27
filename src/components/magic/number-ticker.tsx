'use client';

import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

/* Counts up when scrolled into view. Locale-aware, so Arabic renders Arabic-Indic digits. */
export default function NumberTicker({
  value,
  decimals = 0,
  locale = 'en-US',
  suffix = '',
  className,
}: {
  value: number;
  decimals?: number;
  locale?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -24px 0px' });
  const reduced = useReducedMotion();
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { damping: 40, stiffness: 90 });

  const fmt = (n: number) =>
    n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      if (ref.current) ref.current.textContent = fmt(value);
      return;
    }
    mv.set(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value, mv]);

  // Re-render the current value when the locale changes (language toggle).
  useEffect(() => {
    if (ref.current) ref.current.textContent = fmt(inView ? spring.get() : 0);
    return spring.on('change', (v) => {
      if (ref.current) ref.current.textContent = fmt(v);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spring, locale, decimals, suffix]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {fmt(0)}
    </span>
  );
}

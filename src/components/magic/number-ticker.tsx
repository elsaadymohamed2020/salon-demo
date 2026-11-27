'use client';

import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

/* Magic UI NumberTicker: counts up when scrolled into view. */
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
  const spring = useSpring(mv, { damping: 42, stiffness: 110 });

  const fmt = (n: number) =>
    n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      if (ref.current) ref.current.textContent = fmt(value);
      return;
    }
    mv.set(value);
  }, [inView, reduced, value, mv]);

  useEffect(
    () =>
      spring.on('change', (v) => {
        if (ref.current) ref.current.textContent = fmt(v);
      }),
    [spring, locale, decimals, suffix],
  );

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {fmt(0)}
    </span>
  );
}

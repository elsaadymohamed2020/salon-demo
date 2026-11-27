'use client';

import { Fragment, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

/* Masked word-by-word rise. Splits on spaces only, so Arabic letters inside a word stay joined.
   `trigger` = 'view' animates on scroll into view; pass a boolean to control it (e.g. intro ready). */
export default function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.07,
  trigger = 'view',
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'view' | boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const go = trigger === 'view' ? inView : trigger;
  const words = text.split(' ').filter(Boolean);

  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="-mb-[0.22em] -mt-[0.12em] inline-block overflow-hidden pb-[0.22em] pt-[0.12em] align-bottom">
            <motion.span
              className={cn('inline-block', wordClassName)}
              initial={{ y: '115%' }}
              animate={go ? { y: '0%' } : { y: '115%' }}
              transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  );
}

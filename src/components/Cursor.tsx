'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/* Soft gold ring that trails a mouse pointer and swells over interactive elements.
   Elements with data-cursor="Label" show that label inside the ring. The native cursor stays.
   Off entirely on touch devices and under reduced motion. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.('[data-cursor], a, button, [role="tab"], label');
      if (!el || el.closest('input, textarea, select')) {
        setHover(false);
        setLabel('');
        return;
      }
      setHover(true);
      setLabel(el.getAttribute('data-cursor') ?? '');
    };
    const hide = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = label ? 84 : hover ? 54 : 30;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[96]"
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ width: size, height: size, opacity: visible ? 1 : 0, scale: down ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          className={
            label
              ? 'flex items-center justify-center rounded-full bg-accent text-[0.7rem] font-medium text-on-sel'
              : 'rounded-full border border-accent/70 bg-accent/[0.06]'
          }
        >
          {label && <span className="px-2 text-center leading-tight">{label}</span>}
        </motion.div>
      </div>
    </motion.div>
  );
}

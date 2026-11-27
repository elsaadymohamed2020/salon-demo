'use client';

import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/* Seamless loop: the content renders twice and the track slides by exactly 50%.
   Each copy carries trailing padding equal to the gap so the seam is invisible. RTL-aware via CSS. */
export default function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  duration = 48,
  gapClass = 'gap-10 pe-10',
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  duration?: number;
  gapClass?: string;
}) {
  return (
    <div className={cn('marquee overflow-hidden', className)}>
      <div
        className={cn('marquee-track', reverse && 'marquee-reverse', pauseOnHover && 'pause-on-hover')}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        <div className={cn('flex shrink-0 items-center', gapClass)}>{children}</div>
        <div className={cn('flex shrink-0 items-center', gapClass)} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

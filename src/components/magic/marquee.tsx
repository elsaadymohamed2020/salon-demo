'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/* Magic UI Marquee: children render twice for a seamless loop. */
export default function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn('marquee group overflow-hidden', className)}>
      <div
        className={cn(
          'marquee-track',
          reverse && 'marquee-reverse',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
      >
        <div className="flex gap-3.5">{children}</div>
        <div className="flex gap-3.5" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

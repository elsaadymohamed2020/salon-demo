'use client';

import BlurFade from '@/components/magic/blur-fade';
import SplitWords from '@/components/magic/split-words';
import { cn } from '@/lib/utils';

/* Section opener: gold-ruled eyebrow, display heading whose `em` words shimmer in gold,
   and an optional lead paragraph. */
export default function SectionHead({
  eyebrow,
  title,
  em,
  sub,
  align = 'center',
  className,
}: {
  eyebrow?: string;
  title: string;
  em?: string;
  sub?: string;
  align?: 'center' | 'start';
  className?: string;
}) {
  const center = align === 'center';
  return (
    <div className={cn(center ? 'text-center' : 'text-start', className)}>
      {eyebrow && (
        <BlurFade>
          <div className="eyebrow mb-5">
            <span aria-hidden className="h-px w-8 bg-accent/70" />
            {eyebrow}
            {center && <span aria-hidden className="h-px w-8 bg-accent/70" />}
          </div>
        </BlurFade>
      )}
      <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] leading-[1.22] text-ink">
        <SplitWords text={title} />
        {em && (
          <>
            {' '}
            <SplitWords text={em} delay={title.split(' ').length * 0.07} wordClassName="text-gold em-italic" />
          </>
        )}
      </h2>
      {sub && (
        <BlurFade delay={0.15}>
          <p className={cn('mt-6 max-w-[52ch] text-[1.02rem] leading-[1.9] text-muted', center && 'mx-auto')}>{sub}</p>
        </BlurFade>
      )}
    </div>
  );
}

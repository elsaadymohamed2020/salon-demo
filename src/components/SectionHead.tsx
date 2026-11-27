'use client';

import BlurFade from '@/components/magic/blur-fade';
import { cn } from '@/lib/utils';

/* Shared section opener: small letterspaced label, large display heading, one hairline. */
export default function SectionHead({
  eyebrow,
  title,
  sub,
  align = 'center',
  className,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: 'center' | 'start';
  className?: string;
}) {
  return (
    <BlurFade className={cn(align === 'center' ? 'text-center' : 'text-start', className)}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2 className="font-display text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.35] text-ink">{title}</h2>
      <span aria-hidden className={cn('mt-6 block h-px w-14 bg-accent', align === 'center' && 'mx-auto')} />
      {sub && (
        <p className={cn('mt-6 max-w-[54ch] text-[1.02rem] leading-[1.9] text-muted', align === 'center' && 'mx-auto')}>{sub}</p>
      )}
    </BlurFade>
  );
}

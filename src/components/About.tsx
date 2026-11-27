'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLang } from '@/context/LangContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import NumberTicker from '@/components/magic/number-ticker';

export default function About() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bigY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const smallY = useTransform(scrollYProgress, [0, 1], ['30px', '-50px']);
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';

  return (
    <section id="about" className="relative overflow-hidden bg-inset py-24 md:py-36">
      <div className="wrap grid items-center gap-20 lg:grid-cols-2 lg:gap-24">
        <div ref={ref} className="relative mx-auto w-full max-w-[480px] pb-10">
          <BlurFade>
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-raised">
              <motion.img
                src="/images/about-lux.jpg"
                alt={t('aboutTitle')}
                width={1200}
                height={1500}
                loading="lazy"
                style={{ y: bigY, scale: 1.14 }}
                className="h-full w-full object-cover"
              />
            </div>
          </BlurFade>

          <motion.div
            style={{ y: smallY }}
            className="absolute -bottom-4 end-[-0.5rem] w-[46%] overflow-hidden rounded-2xl border-[6px] border-inset shadow-float sm:end-[-2.5rem]"
          >
            <img src="/images/g-spa.jpg" alt="" width={1000} height={667} loading="lazy" className="aspect-square w-full object-cover" />
          </motion.div>

          <BlurFade delay={0.2} className="absolute start-[-0.5rem] top-[18%] sm:start-[-2rem]">
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border border-accent/50 bg-canvas/85 text-center shadow-float backdrop-blur-md">
              <span className="font-display text-[2.4rem] leading-none text-gold">
                <NumberTicker value={8} suffix="+" locale={locale} />
              </span>
              <span className="mt-1.5 max-w-[10ch] text-[0.7rem] leading-tight text-muted">{t('yearsCraft')}</span>
            </div>
          </BlurFade>
        </div>

        <div>
          <SectionHead align="start" eyebrow={t('aboutEyebrow')} title={t('aboutTitle')} em={t('aboutEm')} sub={t('aboutText')} />
          <ul className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {t('aboutPoints').map((p, i) => (
              <li key={p} className="group">
                <BlurFade delay={0.1 + i * 0.08} className="border-t border-line pt-5">
                  <span className="num font-display text-[1.6rem] leading-none text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-3 text-body text-ink">{p}</p>
                  <span aria-hidden className="mt-5 block h-px w-0 bg-accent transition-all duration-700 group-hover:w-full" />
                </BlurFade>
              </li>
            ))}
          </ul>
          <BlurFade delay={0.4}>
            <div className="mt-12 flex items-center gap-5">
              <span className="em-italic font-display text-[2.6rem] leading-none text-accent">{t('founderName')}</span>
              <span aria-hidden className="h-10 w-px bg-line-strong" />
              <span className="text-small text-subtle">{t('founderRole')}</span>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

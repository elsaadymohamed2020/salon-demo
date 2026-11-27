'use client';

import { useRef, type PointerEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { nextOpenSlot } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useMounted } from '@/lib/useMounted';
import { useIntro } from '@/components/providers';
import SplitWords from '@/components/magic/split-words';
import Magnetic from '@/components/magic/magnetic';
import NumberTicker from '@/components/magic/number-ticker';
import { EASE, waLink } from '@/lib/motion';
import { cn } from '@/lib/utils';

export default function Hero() {
  const { t, nm, fmtDate, lang } = useLang();
  const { ready } = useIntro();
  const mounted = useMounted();
  const ns = mounted ? nextOpenSlot() : null;
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';

  // Scroll-linked parallax: image drifts and zooms, copy lifts and fades.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.22]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const copyFade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Soft champagne light that follows the pointer.
  const mx = useSpring(useMotionValue(30), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(35), { stiffness: 60, damping: 20 });
  const light = useMotionTemplate`radial-gradient(640px circle at ${mx}% ${my}%, rgb(var(--accent) / 0.10), transparent 62%)`;
  function onMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  }

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <header
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden lg:min-h-[calc(100svh-136px)]"
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: light }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_10%,rgb(var(--accent)/0.08),transparent_70%)] rtl:bg-[radial-gradient(70%_60%_at_15%_10%,rgb(var(--accent)/0.08),transparent_70%)]"
      />

      <div className="wrap relative grid items-center gap-16 pb-24 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-6">
        {/* Copy */}
        <motion.div style={{ y: copyY, opacity: copyFade }} className="text-center lg:col-span-7 lg:text-start">
          <motion.div {...show(0.1)} className="eyebrow mb-7">
            <span aria-hidden className="h-px w-10 bg-accent/70" />
            {t('eyebrow')}
          </motion.div>

          <h1
            className={cn(
              'font-display leading-[1.12] text-ink',
              lang === 'ar' ? 'text-[clamp(2.7rem,7.2vw,5.9rem)]' : 'text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.08]',
            )}
          >
            <span className="block">
              <SplitWords text={t('heroTitle1')} trigger={ready} delay={0.15} />
            </span>
            <span className="block">
              <SplitWords text={t('heroTitleEm')} trigger={ready} delay={0.35} wordClassName="text-em em-italic" />
            </span>
            <span className="block text-ink/80">
              <SplitWords text={t('heroTitle2')} trigger={ready} delay={0.55} />
            </span>
          </h1>

          <motion.p
            {...show(0.75)}
            className="mx-auto mt-8 max-w-[46ch] text-[1.06rem] leading-[1.95] text-muted lg:mx-0"
          >
            {t('lead')}
          </motion.p>

          <motion.div
            {...show(0.9)}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start"
          >
            <Magnetic>
              <a
                href="#booking"
                className="btn-primary group inline-flex h-14 items-center gap-3 rounded-full px-8 text-[0.95rem] font-medium"
              >
                {t('ctaBook')}
                <ArrowRight
                  size={17}
                  className="transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                />
              </a>
            </Magnetic>
            <a
              href={waLink(CONFIG.whatsappNumber, t('waGreet'))}
              target="_blank"
              rel="noopener"
              className="btn-line h-14 px-7 text-[0.95rem]"
            >
              <MessageCircle size={17} strokeWidth={1.5} /> {t('ctaWa')}
            </a>
          </motion.div>

          <motion.dl
            {...show(1.05)}
            className="mx-auto mt-14 grid max-w-[520px] grid-cols-3 divide-x divide-line border-t border-line pt-7 rtl:divide-x-reverse lg:mx-0"
          >
            {[
              { v: 8, s: '+', d: 0, l: t('stat1') },
              { v: 2400, s: '+', d: 0, l: t('stat2') },
              { v: 4.9, s: '', d: 1, l: t('stat3') },
            ].map((st) => (
              <div key={st.l} className="px-2 text-center first:ps-0 lg:px-6 lg:text-start lg:first:ps-0">
                <dt className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] leading-none text-ink">
                  <NumberTicker value={st.v} decimals={st.d} suffix={st.s} locale={locale} />
                </dt>
                <dd className="mt-2 text-[0.76rem] text-subtle">{st.l}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Arch portrait */}
        <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:col-span-5 lg:max-w-[460px]">
          <motion.div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-accent/40 rtl:-translate-x-4"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.9 }}
          />
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-raised shadow-float"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(100% 0% 0% 0%)' }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
          >
            <motion.img
              src="/images/hero-lux.jpg"
              alt={nm(CONFIG.salonName)}
              width={1200}
              height={1500}
              style={{ y: imgY, scale: imgScale }}
              className="h-full w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </motion.div>

          {/* Rotating seal */}
          <motion.div
            className="absolute -top-8 start-[-1.5rem] sm:-top-10 sm:start-[-3rem]"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 1, ease: EASE, delay: 1.1 }}
          >
            <div className="relative h-28 w-28 rounded-full bg-canvas/80 backdrop-blur-md sm:h-32 sm:w-32">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow text-accent">
                <defs>
                  <path id="seal-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                {/* direction=ltr anchors the run at the path start; Arabic still shapes and reads RTL
                    within it. Sizes are tuned so each language's phrase fills ~95% of the ring. */}
                <text
                  direction="ltr"
                  className="fill-current"
                  style={{ fontSize: lang === 'ar' ? 11.8 : 8.6, letterSpacing: lang === 'ar' ? 0 : 1.6, direction: 'ltr' }}
                >
                  <textPath href="#seal-path">{t('heroBadge')}</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-display text-3xl text-em">
                {nm(CONFIG.brandMark)}
              </span>
            </div>
          </motion.div>

          {/* Rating chip */}
          <motion.div
            className="glass absolute end-[-0.75rem] top-[28%] flex items-center gap-2 rounded-full px-3.5 py-2 shadow-float sm:end-[-2rem]"
            initial={{ opacity: 0, x: 20 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 1, ease: EASE, delay: 1.3 }}
          >
            <Star size={14} className="fill-accent text-accent" />
            <span className="num text-small font-medium text-ink">{(4.9).toLocaleString(locale)}</span>
            <span className="text-caption text-subtle">· {t('stat3')}</span>
          </motion.div>

          {/* Next open slot */}
          <motion.a
            href="#booking"
            className="glass group absolute -bottom-10 start-[-0.75rem] block w-[250px] rounded-2xl p-5 shadow-float sm:start-[-3rem] sm:w-[270px]"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          >
            <div className="flex items-center gap-2 text-caption text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
              </span>
              {t('cardTitle')} · {t('cardSub')}
            </div>
            <div className="num mt-2 font-display text-[1.3rem] leading-snug text-ink">
              {ns ? `${fmtDate(ns.d)} — ${ns.s.label}` : '…'}
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-small text-accent">
              {t('ctaBook')}
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </div>
          </motion.a>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#services"
        aria-label={t('scroll')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-subtle md:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span className="caps text-[0.7rem]">{t('scroll')}</span>
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-accent" />
        </span>
      </motion.a>
    </header>
  );
}

'use client';

import { motion, type Variants } from 'framer-motion';
import { MessageCircle, Sparkles } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { SERVICES } from '@/data/services';
import { nextOpenSlot } from '@/lib/slots';
import { useLang } from '@/context/LangContext';
import { useMounted } from '@/lib/useMounted';
import Spotlight from '@/components/magic/spotlight';
import NumberTicker from '@/components/magic/number-ticker';

const EASE = [0.16, 1, 0.3, 1] as const;
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero() {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const mounted = useMounted();
  const ns = mounted ? nextOpenSlot() : null;
  const pops = SERVICES.filter((s) => s.pop);
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(t('waGreet'))}`;

  return (
    <header className="relative overflow-hidden">
      <div className="hero-media" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <Spotlight />
      <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <motion.div variants={stagger} initial="hidden" animate="show" className="text-center md:text-start">
          <motion.span
            variants={rise}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-inset/70 px-3.5 py-1 text-caption font-semibold text-green backdrop-blur-sm"
          >
            {t('eyebrow')}
          </motion.span>
          <motion.h1 variants={rise} className="mb-3.5 text-[clamp(2rem,5.2vw,3.1rem)] font-bold leading-[1.25] text-ink">
            {t('heroTitle1')} <em className="not-italic text-green">{t('heroTitleEm')}</em>
            <br />
            {t('heroTitle2')}
          </motion.h1>
          <motion.p variants={rise} className="mx-auto mb-7 max-w-[46ch] text-h4 font-normal text-muted md:mx-0">
            {t('lead')}
          </motion.p>
          <motion.div variants={rise} className="flex flex-wrap justify-center gap-3 md:justify-start">
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-green-em px-6 text-body font-semibold text-white hover:bg-green hover:shadow-glow"
            >
              {t('ctaBook')}
            </motion.a>
            <motion.a
              href={waUrl}
              target="_blank"
              rel="noopener"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-11 items-center gap-2 rounded-sm border border-line-strong bg-inset/70 px-6 text-body font-semibold text-ink backdrop-blur-sm hover:bg-raised"
            >
              <MessageCircle size={16} /> {t('ctaWa')}
            </motion.a>
          </motion.div>
          <motion.div variants={rise} className="mt-9 flex justify-center gap-8 md:justify-start">
            <div>
              <b className="num block text-h3 font-semibold text-ink">
                +<NumberTicker value={8} locale="en-US" />
              </b>
              <span className="text-caption text-subtle">{t('stat1')}</span>
            </div>
            <div>
              <b className="num block text-h3 font-semibold text-ink">
                +<NumberTicker value={2400} locale="en-US" />
              </b>
              <span className="text-caption text-subtle">{t('stat2')}</span>
            </div>
            <div>
              <b className="num block text-h3 font-semibold text-ink">
                <NumberTicker value={4.9} decimals={1} locale="en-US" />★
              </b>
              <span className="text-caption text-subtle">{t('stat3')}</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: EASE }}
          className="box mx-auto w-full max-w-[360px] bg-inset/85 p-5 shadow-float backdrop-blur-md"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-soft text-green">
              <Sparkles size={19} />
            </div>
            <div>
              <b className="block text-body text-ink">{t('cardTitle')}</b>
              <small className="text-subtle">{t('cardSub')}</small>
            </div>
          </div>
          <div className="mb-3 rounded-sm bg-green-soft px-3.5 py-2.5 text-small text-green">
            {ns ? (
              <>
                {t('cardTitle')}: <b className="num">{fmtDate(ns.d)} — {ns.s.label}</b>
              </>
            ) : (
              '…'
            )}
          </div>
          <div className="flex justify-between py-1.5 text-small">
            <b className="text-ink">{t('popular')}</b>
          </div>
          {pops.map((s) => (
            <div key={s.id} className="flex justify-between border-b border-dashed border-line px-0.5 py-2 text-small last:border-none">
              <span className="text-muted">{s.icon} {nm(s)}</span>
              <b className="num text-ink">{fmtPrice(s.price)}</b>
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
}

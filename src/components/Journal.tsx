'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Camera, Clock, Pause, Play, X } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { POSTS, type Post, type PostKind } from '@/data/posts';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const FRAME_SECONDS = 2.6;
const KIND_ICON = { article: BookOpen, video: Play, work: Camera } as const;

const reelLength = (p: Post) => {
  const s = Math.round((p.images?.length ?? 1) * FRAME_SECONDS);
  return `0:${String(s).padStart(2, '0')}`;
};

/* ---------------- Reel: a story-style player for video posts ----------------
   Plays a real clip when `post.video` is set; otherwise animates `post.images` as a reel.
   Frame advance is driven by the progress bar's CSS animation, so pausing it pauses the reel. */
function Reel({ post }: { post: Post }) {
  const { t, nm } = useLang();
  const frames = post.images?.length ? post.images : [post.cover];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  if (post.video) {
    return (
      <video
        src={post.video}
        poster={post.cover}
        controls
        playsInline
        autoPlay
        muted
        loop
        className="mx-auto aspect-[9/16] max-h-[72vh] w-full rounded-[22px] bg-black object-cover"
      />
    );
  }

  const step = (d: number) => setI((k) => (k + d + frames.length) % frames.length);

  return (
    <div className="relative mx-auto aspect-[9/16] max-h-[72vh] w-full max-w-[400px] select-none overflow-hidden rounded-[22px] bg-black">
      <AnimatePresence initial={false}>
        <motion.img
          key={i}
          src={frames[i]}
          alt=""
          draggable={false}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: paused ? 1.06 : 1.16 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.6 }, scale: { duration: FRAME_SECONDS + 0.6, ease: 'linear' } }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      {/* Story progress */}
      <div className="absolute inset-x-3 top-3 flex gap-1.5">
        {frames.map((_, k) => (
          <span key={k} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
            {k < i && <span className="absolute inset-0 bg-white" />}
            {k === i && (
              <span
                key={`f-${i}`}
                className="reel-fill absolute inset-y-0 start-0 bg-white"
                style={{ animationPlayState: paused ? 'paused' : 'running', animationDuration: `${FRAME_SECONDS}s` }}
                onAnimationEnd={() => step(1)}
              />
            )}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-3 top-6 flex items-center gap-2 text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-display text-base text-[#141312]">
          {nm(CONFIG.brandMark)}
        </span>
        <span className="text-small font-medium">{nm(CONFIG.brandShort)}</span>
        <span className="text-caption text-white/70">· {reelLength(post)}</span>
      </div>

      {/* Tap zones: start side = back, end side = forward */}
      <button type="button" aria-label={t('prev')} onClick={() => step(-1)} className="absolute inset-y-16 start-0 w-1/3" />
      <button type="button" aria-label={t('next')} onClick={() => step(1)} className="absolute inset-y-16 end-0 w-1/3" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
        <p className="font-display text-[1.25rem] leading-snug">{nm(post.title)}</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t('play') : t('pause')}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-colors hover:bg-white/30"
        >
          {paused ? <Play size={17} className="fill-white" /> : <Pause size={17} className="fill-white" />}
        </button>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */
export default function Journal() {
  const { t, nm, lang, dir } = useLang();
  const { chooseService } = useBooking();
  const [kind, setKind] = useState<'all' | PostKind>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const list = POSTS.filter((p) => kind === 'all' || p.kind === kind);
  const open = POSTS.find((p) => p.id === openId) ?? null;
  const fmtDay = (iso: string) => {
    const d = new Date(`${iso}T12:00:00`);
    return `${d.getDate().toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} ${t('months')[d.getMonth()]} ${d
      .getFullYear()
      .toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', { useGrouping: false })}`;
  };

  const close = useCallback(() => {
    setOpenId(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  function openPost(id: string) {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpenId(id);
  }

  const cta = (p: Post) => (p.kind === 'video' ? t('watch') : p.kind === 'work' ? t('viewWork') : t('readMore'));
  const kinds: ('all' | PostKind)[] = ['all', 'article', 'video', 'work'];

  return (
    <section id="journal" className="relative bg-inset py-24 md:py-36">
      <div className="wrap">
        <div className="mb-12 flex flex-col items-center gap-10 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            align="start"
            eyebrow={t('jrEyebrow')}
            title={t('jrTitle')}
            em={t('jrEm')}
            sub={t('jrSub')}
            className="text-center lg:text-start [&_p]:mx-auto lg:[&_p]:mx-0"
          />
          <BlurFade delay={0.1} className="w-full max-w-full overflow-x-auto no-scrollbar lg:w-auto">
            <div role="tablist" aria-label={t('jrEyebrow')} className="mx-auto flex w-max gap-1 rounded-full border border-line bg-surface/70 p-1">
              {kinds.map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={kind === k}
                  onClick={() => setKind(k)}
                  className="relative whitespace-nowrap rounded-full px-4 py-2 text-small"
                >
                  {kind === k && (
                    <motion.span layoutId="jr-tab" className="absolute inset-0 rounded-full bg-sel" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span className={cn('relative z-10', kind === k ? 'text-on-sel' : 'text-muted hover:text-ink')}>{t('kinds')[k]}</span>
                </button>
              ))}
            </div>
          </BlurFade>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              const Icon = KIND_ICON[p.kind];
              const featured = i === 0 && list.length > 2;
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: Math.min(i * 0.05, 0.3) } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className={cn(featured && 'md:col-span-2')}
                >
                  <button
                    type="button"
                    onClick={() => openPost(p.id)}
                    data-cursor={cta(p)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-[24px] bg-surface text-start shadow-[0_1px_0_rgb(var(--line))] transition-shadow duration-500 hover:shadow-float"
                  >
                    <span className="relative block h-[230px] overflow-hidden bg-raised sm:h-[270px] lg:h-[300px]">
                      <img
                        src={p.cover}
                        alt=""
                        width={1000}
                        height={667}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.07]"
                      />
                      <span className="glass absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-caption text-ink">
                        <Icon size={12} strokeWidth={1.75} className={p.kind === 'video' ? 'fill-ink' : ''} /> {t('kind1')[p.kind]}
                      </span>
                      {p.kind === 'video' && (
                        <>
                          <span aria-hidden className="absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-black/25" />
                          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#141312] shadow-float transition-transform duration-500 group-hover:scale-110">
                            <Play size={22} className="fill-current ms-0.5" />
                          </span>
                          <span className="num absolute bottom-4 end-4 rounded-full bg-black/60 px-2.5 py-0.5 text-caption text-white">{reelLength(p)}</span>
                        </>
                      )}
                      {p.kind === 'work' && p.images && (
                        <span className="num absolute bottom-4 end-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-0.5 text-caption text-white">
                          <Camera size={12} /> {p.images.length}
                        </span>
                      )}
                    </span>
                    <span className="flex flex-1 flex-col p-6">
                      <span className="flex items-center gap-2 text-caption text-subtle">
                        {fmtDay(p.date)}
                        {p.mins && (
                          <>
                            <span aria-hidden>·</span>
                            <Clock size={11} strokeWidth={1.5} /> {p.mins.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} {t('minRead')}
                          </>
                        )}
                      </span>
                      <span className={cn('mt-3 block font-display leading-snug text-ink', featured ? 'text-[1.7rem]' : 'text-[1.35rem]')}>
                        {nm(p.title)}
                      </span>
                      <span className="mt-2 line-clamp-2 text-small leading-[1.8] text-muted">{nm(p.excerpt)}</span>
                      <span className="mt-auto flex items-center gap-2 pt-5 text-small font-medium text-ink">
                        {cta(p)}
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                        />
                      </span>
                    </span>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Reader sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="reader"
            className="fixed inset-0 z-[85] flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div aria-hidden className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={close} />
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={nm(open.title)}
              className="slim-scroll relative h-full w-full max-w-[640px] overflow-y-auto bg-canvas shadow-float"
              initial={{ x: dir === 'rtl' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: dir === 'rtl' ? '-100%' : '100%' }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-canvas/90 px-5 py-3 backdrop-blur-md sm:px-8">
                <span className="inline-flex items-center gap-2 text-caption text-subtle">
                  {t('kind1')[open.kind]} · {fmtDay(open.date)}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={t('close')}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="px-5 pb-14 pt-6 sm:px-8">
                {open.kind === 'video' ? (
                  <>
                    <Reel key={open.id} post={open} />
                    {!open.video && <p className="mt-3 text-center text-caption text-subtle">{t('videoNote')}</p>}
                  </>
                ) : (
                  <div className="overflow-hidden rounded-[22px] bg-raised">
                    <img src={open.cover} alt={nm(open.title)} className="aspect-[4/3] w-full object-cover" />
                  </div>
                )}

                <h3 className="mt-8 font-display text-[clamp(1.8rem,4vw,2.4rem)] leading-[1.25] text-ink">{nm(open.title)}</h3>
                <p className="mt-3 text-[1.02rem] leading-[1.9] text-muted">{nm(open.excerpt)}</p>
                <div className="mt-6 space-y-4 border-t border-line pt-6 text-[0.98rem] leading-[1.95] text-ink">
                  {open.body[lang].map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {open.kind === 'work' && open.images && (
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    {open.images.map((src, k) => (
                      <motion.img
                        key={src}
                        src={src}
                        alt=""
                        loading="lazy"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.25 + k * 0.07 }}
                        className={cn('w-full rounded-2xl object-cover', k === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square')}
                      />
                    ))}
                  </div>
                )}

                {open.serviceId && (
                  <button
                    type="button"
                    onClick={() => {
                      const id = open.serviceId!;
                      setOpenId(null);
                      document.documentElement.style.overflow = '';
                      requestAnimationFrame(() => chooseService(id, true));
                    }}
                    className="btn-primary mt-10 flex h-14 w-full items-center justify-center gap-2 rounded-full text-[0.95rem] font-medium"
                  >
                    {t('bookLook')} <ArrowRight size={16} className="rtl:-scale-x-100" />
                  </button>
                )}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

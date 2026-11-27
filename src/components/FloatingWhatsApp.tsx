'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, MessageCircle } from 'lucide-react';
import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';
import { EASE, waLink } from '@/lib/motion';

/* Desktop: a WhatsApp button that expands to a label on hover.
   Mobile: a glass dock with "Book" + WhatsApp, shown after the hero and hidden while booking. */
export default function FloatingWhatsApp() {
  const { t } = useLang();
  const waUrl = waLink(CONFIG.whatsappNumber, t('waGreet'));
  const [dock, setDock] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const bk = document.getElementById('booking')?.getBoundingClientRect();
      const inBooking = bk ? bk.top < window.innerHeight * 0.7 && bk.bottom > window.innerHeight * 0.3 : false;
      setDock(window.scrollY > window.innerHeight * 0.75 && !inBooking);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener"
        aria-label={t('ctaWa')}
        className="group fixed bottom-6 end-6 z-[60] hidden h-14 items-center gap-0 rounded-full bg-wa ps-4 pe-4 text-white shadow-float transition-[gap,padding] duration-500 hover:gap-2.5 hover:pe-5 md:flex"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-wa opacity-20 [animation-duration:2.8s]" />
        <MessageCircle size={22} className="relative" />
        <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-small font-medium transition-[max-width] duration-500 group-hover:max-w-[160px]">
          {t('ctaWa')}
        </span>
      </a>

      <AnimatePresence>
        {dock && (
          <motion.div
            className="fixed inset-x-3 bottom-3 z-[60] md:hidden"
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 110, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="glass flex items-center gap-2 rounded-full p-1.5 shadow-float">
              <a href="#booking" className="btn-primary flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[0.92rem] font-medium">
                <CalendarDays size={17} /> {t('navBooking')}
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener"
                aria-label={t('ctaWa')}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-wa text-white"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

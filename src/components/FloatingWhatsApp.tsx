'use client';

import { CONFIG } from '@/config/salon';
import { useLang } from '@/context/LangContext';

export default function FloatingWhatsApp() {
  const { t } = useLang();
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(t('waGreet'))}`;
  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener"
      title="WhatsApp"
      className="fixed bottom-5 end-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-green-em text-[1.3rem] text-white shadow-pop transition hover:bg-green"
    >
      💬
    </a>
  );
}

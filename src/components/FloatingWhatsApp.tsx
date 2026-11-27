'use client';

import { MessageCircle } from 'lucide-react';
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
      className="fixed bottom-5 end-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-wa text-white shadow-float transition hover:opacity-90"
    >
      <MessageCircle size={22} aria-hidden />
    </a>
  );
}

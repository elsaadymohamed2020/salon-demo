/* ==================== Salon config (edit per salon) ==================== */
export const CONFIG = {
  salonName: { ar: 'كوافير أمل الغالية', en: 'Amal El-Ghalia Salon' },
  brandShort: { ar: 'أمل الغالية', en: 'Amal El-Ghalia' },
  brandMark: 'أ',
  // WhatsApp number that receives bookings (international format, no +).
  whatsappNumber: '201020263297',
  openHour: 11,
  closeHour: 21,
  slotMinutes: 30,
  closedWeekdays: [] as number[], // 0=Sun ... 6=Sat
  city: { ar: 'الشرقية، مصر', en: 'Sharqia, Egypt' },
  depositNote: {
    ar: 'في النسخة الحقيقية تقدري تدفعي عربون أونلاين (Paymob) عشان ميعادك يتثبت، ومحدش يقدر يلغيه.',
    en: 'In the live version, clients pay an online deposit (Paymob) to lock the slot, so no-shows disappear.',
  },
  creditUrl: 'https://elsa-services.vercel.app',
  creditName: 'Elsa',
} as const;

export type LocalText = { ar: string; en: string };

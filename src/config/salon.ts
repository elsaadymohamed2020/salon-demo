/* ==================== Salon config (edit per salon) ====================
   This is a neutral demo brand and a placeholder WhatsApp number, so the same link
   can be shared with any salon. Swap these values to brand it for a real client. */
export const CONFIG = {
  salonName: { ar: 'صالون لوميير', en: 'Lumière Salon' },
  brandShort: { ar: 'لوميير', en: 'Lumière' },
  brandTag: { ar: 'صالون تجميل', en: 'Beauty Salon' },
  brandMark: { ar: 'ل', en: 'L' },
  // Demo WhatsApp number (international format, no +). Replace with the salon's real number.
  whatsappNumber: '201000000000',
  openHour: 11,
  closeHour: 21,
  slotMinutes: 30,
  closedWeekdays: [] as number[], // 0=Sun ... 6=Sat
  city: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' },
  depositNote: {
    ar: 'في النسخة الحقيقية تقدري تدفعي عربون أونلاين (Paymob) عشان ميعادك يتثبت، ومحدش يقدر يلغيه.',
    en: 'In the live version, clients pay an online deposit (Paymob) to lock the slot, so no-shows disappear.',
  },
  creditUrl: 'https://elsa-services.vercel.app',
  creditName: 'Elsa',
} as const;

export type LocalText = { ar: string; en: string };

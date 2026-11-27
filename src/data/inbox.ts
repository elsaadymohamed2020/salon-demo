/* ==================== Inbox seed ====================
   Conversations from every channel the salon uses. `clientId` links a thread to the CRM
   (store clients c1…c24); `ago` is minutes before page load. `bot: true` marks an
   automatic reply sent by the WhatsApp/Instagram assistant. */
export type Channel = 'whatsapp' | 'instagram' | 'messenger' | 'website';

export type SeedMsg = { from: 'client' | 'salon'; ar: string; en: string; ago: number; bot?: boolean };
export type SeedThread = { id: string; channel: Channel; clientId: string; handle?: string; unread: number; msgs: SeedMsg[] };

export const SEED_THREADS: SeedThread[] = [
  {
    id: 't1',
    channel: 'whatsapp',
    clientId: 'c1',
    unread: 1,
    msgs: [
      { from: 'client', ar: 'السلام عليكم، البروتين بكام؟', en: 'Hi, how much is the keratin treatment?', ago: 64 },
      { from: 'salon', ar: 'أهلاً بيكي 🌸 البروتين ١٥٠٠ ج.م وعليه خصم ٢٠٪ الأسبوع ده بالكود HAIR20.', en: 'Hi 🌸 Keratin is 1,500 EGP, and it’s 20% off this week with code HAIR20.', ago: 63, bot: true },
      { from: 'client', ar: 'تمام، عايزة أحجز يوم الخميس بعد الضهر لو ينفع', en: 'Great, I’d like to book Thursday afternoon if possible', ago: 6 },
    ],
  },
  {
    id: 't2',
    channel: 'instagram',
    clientId: 'c3',
    handle: '@nour.samy',
    unread: 2,
    msgs: [
      { from: 'client', ar: 'شفت ريل البروتين 😍 النتيجة تجنن', en: 'Saw your keratin reel 😍 the result is amazing', ago: 22 },
      { from: 'client', ar: 'بيقعد قد إيه؟ وينفع لشعر مصبوغ؟', en: 'How long does it last? Is it OK for coloured hair?', ago: 21 },
    ],
  },
  {
    id: 't3',
    channel: 'messenger',
    clientId: 'c4',
    unread: 1,
    msgs: [
      { from: 'client', ar: 'مساء الخير، ينفع أغير ميعادي من النهاردة لبكرة نفس الساعة؟', en: 'Good evening, can I move my appointment from today to tomorrow, same time?', ago: 15 },
    ],
  },
  {
    id: 't4',
    channel: 'website',
    clientId: 'c6',
    unread: 0,
    msgs: [
      { from: 'client', ar: 'عندكم باقة عروسة فيها شعر ومكياج؟', en: 'Do you have a bridal package with hair and makeup?', ago: 180 },
      { from: 'salon', ar: 'أكيد! باقة العروسة الكاملة فيها شعر ومكياج وتنظيف بشرة قبلها بأسبوع، وعليها ١٥٪ خصم موسم العرايس 👰', en: 'Of course! The full bridal package includes hair, makeup and a facial the week before, now 15% off for bridal season 👰', ago: 176 },
      { from: 'client', ar: 'حلو جدًا، هكلمكم بعد ما أحدد ميعاد الفرح', en: 'Lovely, I’ll get back to you once the wedding date is set', ago: 170 },
    ],
  },
  {
    id: 't5',
    channel: 'instagram',
    clientId: 'c7',
    handle: '@yasmine.h',
    unread: 0,
    msgs: [
      { from: 'client', ar: 'رد على ستوري: اللوك ده عايزاه للخطوبة 💍', en: 'Replied to story: I want this look for my engagement 💍', ago: 300 },
      { from: 'salon', ar: 'مبروك مقدمًا 🤍 مريم هي اللي عاملاه، تحبي أحجزلك معاها؟', en: 'Congratulations in advance 🤍 Mariam did this look, shall I book you with her?', ago: 290 },
    ],
  },
  {
    id: 't6',
    channel: 'whatsapp',
    clientId: 'c5',
    unread: 0,
    msgs: [
      { from: 'client', ar: 'شكرًا على المكياج امبارح كان تحفة ❤️ كل الناس سألتني', en: 'Thank you for yesterday’s makeup, it was stunning ❤️ everyone asked about it', ago: 900 },
      { from: 'salon', ar: 'ده من ذوقك يا قمر 🌸 مستنيينك تاني', en: 'You made it shine 🌸 see you again soon', ago: 880 },
    ],
  },
  {
    id: 't7',
    channel: 'whatsapp',
    clientId: 'c8',
    unread: 0,
    msgs: [
      { from: 'client', ar: 'العربون بيتدفع إزاي؟', en: 'How do I pay the deposit?', ago: 1500 },
      { from: 'salon', ar: 'بيوصلك لينك دفع آمن على واتساب بعد ما تختاري الميعاد، وتقدري تدفعي بالكارت أو المحفظة 💳', en: 'You get a secure payment link on WhatsApp once you pick a slot, card or wallet 💳', ago: 1499, bot: true },
    ],
  },
];

/* Canned client follow-ups so the inbox feels alive after the owner replies. */
export const AUTO_REPLIES = {
  ar: ['تمام، شكرًا جدًا 🌸', 'حلو أوي، اتفقنا 👌', 'تمام هستنى التأكيد', 'ميرسي ❤️'],
  en: ['Perfect, thank you 🌸', 'Lovely, deal 👌', 'Great, I’ll wait for the confirmation', 'Thanks ❤️'],
};

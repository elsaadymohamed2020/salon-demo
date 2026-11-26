export type Lang = 'ar' | 'en';

export type Dict = {
  demoBadge: string;
  navServices: string;
  navBooking: string;
  navBot: string;
  eyebrow: string;
  heroTitle1: string;
  heroTitleEm: string;
  heroTitle2: string;
  lead: string;
  ctaBook: string;
  ctaWa: string;
  stat1: string;
  stat2: string;
  stat3: string;
  cardTitle: string;
  cardSub: string;
  popular: string;
  svcEyebrow: string;
  svcTitle: string;
  svcSub: string;
  all: string;
  min: string;
  bookTitle: string;
  bookSub: string;
  step1: string;
  step2: string;
  step3: string;
  pickService: string;
  pickServiceHint: string;
  pickDate: string;
  pickTime: string;
  yourData: string;
  nameLabel: string;
  namePh: string;
  phoneLabel: string;
  phonePh: string;
  errName: string;
  errPhone: string;
  next: string;
  back: string;
  confirmBtn: string;
  summary: string;
  svc: string;
  dt: string;
  price: string;
  doneTitle: string;
  doneText: string;
  sendWa: string;
  newBooking: string;
  botEyebrow: string;
  botTitle: string;
  botSub: string;
  waStatus: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  feats: [string, string, string][];
  botMsgs: { q1: string; q2: string; q3: string; q4: string };
  waHello: string;
  waGreet: string;
  days: string[];
  months: string[];
  today: string;
  tomorrow: string;
  currency: string;
  bookedMsg: string;
  demoNote: string;
  creditPre: string;
};

export const T: Record<Lang, Dict> = {
  ar: {
    demoBadge: 'نموذج تجريبي',
    navServices: 'الخدمات والأسعار',
    navBooking: 'احجزي موعدك',
    navBot: 'بوت الواتساب',
    eyebrow: '✨ حجز أونلاين بدون تليفونات',
    heroTitle1: 'جمالك يستاهل',
    heroTitleEm: 'موعد مظبوط',
    heroTitle2: 'من غير ما تستني رد',
    lead: 'اختاري الخدمة، شوفي المواعيد الفاضية، واحجزي في دقيقة. يجيلك تأكيد فوري على واتساب وتذكير قبل ميعادك.',
    ctaBook: 'احجزي موعدك',
    ctaWa: 'كلمينا واتساب',
    stat1: 'سنين خبرة',
    stat2: 'عميلة سعيدة',
    stat3: 'تقييم العميلات',
    cardTitle: 'أقرب ميعاد فاضي',
    cardSub: 'بيتجدد لحظيًا',
    popular: 'الأكثر طلبًا',
    svcEyebrow: 'قائمة الخدمات',
    svcTitle: 'كل اللي محتاجاه في مكان واحد',
    svcSub: 'أسعار واضحة من غير مفاجآت. اضغطي على أي خدمة عشان تبدأي الحجز.',
    all: 'الكل',
    min: 'دقيقة',
    bookTitle: 'احجزي في ٣ خطوات',
    bookSub: 'ديمو شغال: جربي الحجز بنفسك زي ما عميلاتك هيجربوا بالظبط.',
    step1: 'الخدمة',
    step2: 'الموعد',
    step3: 'التأكيد',
    pickService: 'اختاري الخدمة',
    pickServiceHint: 'كل خدمة بسعرها ومدتها',
    pickDate: 'اختاري اليوم',
    pickTime: 'اختاري الساعة',
    yourData: 'بياناتك',
    nameLabel: 'الاسم',
    namePh: 'مثال: مريم أحمد',
    phoneLabel: 'رقم الموبايل',
    phonePh: '01xxxxxxxxx',
    errName: 'اكتبي اسمك',
    errPhone: 'اكتبي رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)',
    next: 'التالي',
    back: 'رجوع',
    confirmBtn: 'أكدي الحجز',
    summary: 'ملخص الحجز',
    svc: 'الخدمة',
    dt: 'الموعد',
    price: 'السعر',
    doneTitle: 'تم الحجز بنجاح 🎉',
    doneText: 'في النسخة الحقيقية يوصلك تأكيد فوري على واتساب، وتذكير قبل الميعاد بيوم.',
    sendWa: 'ابعتي التأكيد على واتساب',
    newBooking: 'حجز جديد',
    botEyebrow: 'الرد الآلي',
    botTitle: 'بوت واتساب يرد على عميلاتك ٢٤ ساعة',
    botSub: 'جربي بنفسك: اضغطي على أي سؤال تحت وشوفي البوت بيرد إزاي — من قائمة أسعارك الحقيقية.',
    waStatus: 'متصل الآن',
    q1: 'الأسعار 💰',
    q2: 'فاضي امتى؟ 📅',
    q3: 'عايزة أحجز 💇‍♀️',
    q4: 'المكان فين؟ 📍',
    feats: [
      ['⚡', 'رد فوري ٢٤/٧', 'البوت يرد في ثواني حتى وإنتي نايمة أو مشغولة مع عميلة'],
      ['🔔', 'تذكير تلقائي', 'تذكير قبل الميعاد بيوم، فالغياب بيقل جدًا'],
      ['💳', 'عربون أونلاين', 'العميلة تدفع عربون بالموبايل، فالحجز بيتثبت'],
      ['🌍', 'عربي وإنجليزي', 'البوت بيفهم ويرد باللغتين زي صفحتك بالظبط'],
    ],
    botMsgs: {
      q1: 'قائمة الأسعار 💰\n',
      q2: 'أقرب المواعيد الفاضية:\n',
      q3: 'تمام! احجزي من صفحتنا في دقيقة واحدة:\n👉 [لينك الحجز]\nأو ابعتيلي: الخدمة + اليوم + الساعة وأنا أظبطهالك ✨',
      q4: 'إحنا في الشرقية 📍\nاللوكيشن بيتبعتلك على واتساب أول ما تأكدي الحجز.',
    },
    waHello:
      'أهلاً بيكي في كوافير أمل الغالية 🌸\nأنا المساعدة الآلية، اسأليني عن الأسعار أو المواعيد أو احجزي من هنا.',
    waGreet: 'السلام عليكم، عايزة أحجز ميعاد',
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    today: 'النهاردة',
    tomorrow: 'بكرة',
    currency: 'ج.م',
    bookedMsg: 'حجز جديد من الصفحة:\n',
    demoNote: 'ديمو — المواعيد والأسعار أمثلة قابلة للتعديل حسب المحل',
    creditPre: 'صفحة تجريبية من تطوير',
  },
  en: {
    demoBadge: 'Demo build',
    navServices: 'Services & Prices',
    navBooking: 'Book now',
    navBot: 'WhatsApp Bot',
    eyebrow: '✨ Online booking, no phone calls',
    heroTitle1: 'Your beauty deserves a',
    heroTitleEm: 'perfect slot',
    heroTitle2: 'without waiting for a reply',
    lead: 'Pick a service, see open slots, and book in one minute. Instant WhatsApp confirmation and a reminder before your appointment.',
    ctaBook: 'Book your appointment',
    ctaWa: 'WhatsApp us',
    stat1: 'Years of experience',
    stat2: 'Happy clients',
    stat3: 'Client rating',
    cardTitle: 'Next open slot',
    cardSub: 'Updates live',
    popular: 'Most popular',
    svcEyebrow: 'Service Menu',
    svcTitle: 'Everything you need in one place',
    svcSub: 'Clear prices, no surprises. Tap any service to start booking.',
    all: 'All',
    min: 'min',
    bookTitle: 'Book in 3 steps',
    bookSub: 'A working demo: try the booking flow exactly like your clients would.',
    step1: 'Service',
    step2: 'Time',
    step3: 'Confirm',
    pickService: 'Choose a service',
    pickServiceHint: 'Every service with its price and duration',
    pickDate: 'Choose a day',
    pickTime: 'Choose a time',
    yourData: 'Your details',
    nameLabel: 'Name',
    namePh: 'e.g. Mariam Ahmed',
    phoneLabel: 'Mobile number',
    phonePh: '01xxxxxxxxx',
    errName: 'Please enter your name',
    errPhone: 'Enter a valid Egyptian mobile (11 digits starting 01)',
    next: 'Next',
    back: 'Back',
    confirmBtn: 'Confirm booking',
    summary: 'Booking summary',
    svc: 'Service',
    dt: 'Appointment',
    price: 'Price',
    doneTitle: 'Booked successfully 🎉',
    doneText: 'In the live version, an instant WhatsApp confirmation arrives, plus a reminder one day before.',
    sendWa: 'Send confirmation on WhatsApp',
    newBooking: 'New booking',
    botEyebrow: 'Auto-replies',
    botTitle: 'A WhatsApp bot that answers 24/7',
    botSub: 'Try it: tap any question below and watch the bot answer — from your real price list.',
    waStatus: 'online',
    q1: 'Prices 💰',
    q2: 'Any openings? 📅',
    q3: 'I want to book 💇‍♀️',
    q4: 'Location? 📍',
    feats: [
      ['⚡', 'Instant 24/7 replies', 'The bot answers in seconds, even while you sleep or serve a client'],
      ['🔔', 'Auto reminders', 'A reminder one day before means far fewer no-shows'],
      ['💳', 'Online deposit', 'Clients pay a deposit from their phone, locking the slot'],
      ['🌍', 'Arabic & English', 'The bot understands and replies in both, just like your page'],
    ],
    botMsgs: {
      q1: 'Our price list 💰\n',
      q2: 'Next open slots:\n',
      q3: "Great! Book from our page in one minute:\n👉 [booking link]\nOr send me: service + day + time and I'll set it up ✨",
      q4: "We're in Sharqia 📍\nThe exact location is sent on WhatsApp once you confirm.",
    },
    waHello:
      "Welcome to Amal El-Ghalia Salon 🌸\nI'm the automated assistant. Ask me about prices or openings, or book right here.",
    waGreet: "Hello, I'd like to book an appointment",
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    today: 'Today',
    tomorrow: 'Tomorrow',
    currency: 'EGP',
    bookedMsg: 'New booking from the page:\n',
    demoNote: 'Demo — slots and prices are examples, editable per salon',
    creditPre: 'Demo page built by',
  },
};

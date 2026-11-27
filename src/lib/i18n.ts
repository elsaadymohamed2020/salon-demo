export type Lang = 'ar' | 'en';

export type Review = { name: string; text: string };

export type Dict = {
  demoBadge: string;
  navServices: string;
  navGallery: string;
  navReviews: string;
  navBooking: string;
  navBot: string;
  navTeam: string;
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
  galEyebrow: string;
  galTitle: string;
  galSub: string;
  gal: { ar: string; en: string }[];
  aboutEyebrow: string;
  aboutTitle: string;
  aboutText: string;
  aboutPoints: string[];
  teamEyebrow: string;
  teamTitle: string;
  teamSub: string;
  team: { name: string; role: string; exp: string }[];
  revEyebrow: string;
  revTitle: string;
  revSub: string;
  reviews: Review[];
  visitEyebrow: string;
  visitTitle: string;
  visitSub: string;
  hoursTitle: string;
  hoursLine: string;
  locTitle: string;
  locText: string;
  visitWaTitle: string;
  visitWaText: string;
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
    navGallery: 'شغلنا',
    navReviews: 'آراء العميلات',
    navBooking: 'احجزي موعدك',
    navBot: 'بوت الواتساب',
    navTeam: 'فريقنا',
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
    galEyebrow: 'أجواء الصالون',
    galTitle: 'شوفي شغلنا عن قرب',
    galSub: 'لمسة من كل قسم: شعر، بشرة، مكياج، أظافر، وباقات العرايس.',
    gal: [
      { ar: 'سيشوار وتصفيف', en: 'Blowout & styling' },
      { ar: 'تسريحات ولف', en: 'Updos & curls' },
      { ar: 'مانيكير', en: 'Manicure' },
      { ar: 'أظافر بتصاميم مميزة', en: 'Signature nail art' },
      { ar: 'مكياج سواريه', en: 'Evening makeup' },
      { ar: 'تنظيف بشرة عميق', en: 'Deep facial' },
      { ar: 'عناية واسترخاء', en: 'Care & relaxation' },
      { ar: 'باقات العرايس', en: 'Bridal packages' },
    ],
    aboutEyebrow: 'حكايتنا',
    aboutTitle: 'مكان تحسي فيه إنك الأولوية',
    aboutText:
      'من أول ما تدخلي، هدفنا إنك تخرجي أحلى وأهدى. فريق متخصص، خامات أصلية، واهتمام بأدق التفاصيل — عشان كده عميلاتنا بيرجعوا تاني.',
    aboutPoints: [
      'خامات أصلية ومضمونة ١٠٠٪',
      'تعقيم كامل للأدوات قبل كل عميلة',
      'كوافيرات متخصصات لكل خدمة',
      'ميعادك مظبوط — من غير انتظار',
    ],
    teamEyebrow: 'فريقنا',
    teamTitle: 'الأيدي اللي بتصنع الجمال',
    teamSub: 'كل وحدة في الفريق متخصصة في مجالها — عشان كل خدمة تطلع بأعلى مستوى.',
    team: [
      { name: 'سارة محمود', role: 'مصففة شعر', exp: 'خبرة ١٢ سنة' },
      { name: 'مريم عبدالله', role: 'خبيرة مكياج', exp: 'خبرة ٩ سنين' },
      { name: 'هبة السيد', role: 'أخصائية بشرة', exp: 'خبرة ٧ سنين' },
      { name: 'نورهان علي', role: 'فنية أظافر', exp: 'خبرة ٦ سنين' },
    ],
    revEyebrow: 'كلام عميلاتنا',
    revTitle: 'تقييم 4.9 من أكتر من ٢٬٤٠٠ عميلة',
    revSub: 'آراء من عميلات جربوا الحجز أونلاين والخدمة في الصالون.',
    reviews: [
      { name: 'سارة م.', text: 'أول مرة أحجز ميعاد من غير ولا مكالمة! اخترت الميعاد واتأكد على طول.' },
      { name: 'مريم أ.', text: 'المكان نضيف والستاف محترم جدًا، وميعادي بدأ في وقته بالظبط.' },
      { name: 'نورهان', text: 'عملت عندهم بروتين والنتيجة فوق الوصف. أسعارهم واضحة من الأول.' },
      { name: 'دينا س.', text: 'بوت الواتساب بيرد في ثواني حتى بالليل، حجزت قص وسيشوار في دقيقة.' },
      { name: 'هاجر', text: 'مكياج خطوبتي كان من عندهم، كل الناس سألتني مين الكوافير!' },
      { name: 'أمنية خ.', text: 'التذكير قبل الميعاد بيوم أحسن حاجة، عمري ما نسيت ميعاد تاني.' },
    ],
    visitEyebrow: 'مواعيدنا ومكاننا',
    visitTitle: 'تشرفينا في أي وقت',
    visitSub: 'الصالون مفتوح كل يوم. احجزي أونلاين أو كلمينا واتساب.',
    hoursTitle: 'مواعيد العمل',
    hoursLine: 'يوميًا من ١١ صباحًا لـ ٩ مساءً',
    locTitle: 'المكان',
    locText: 'الشرقية، مصر. اللوكيشن بالتفصيل بيوصلك على واتساب أول ما تأكدي حجزك.',
    visitWaTitle: 'عندك سؤال؟',
    visitWaText: 'البوت بيرد عليكي في ثواني على واتساب، في أي وقت.',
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
    navGallery: 'Our work',
    navReviews: 'Reviews',
    navBooking: 'Book now',
    navBot: 'WhatsApp Bot',
    navTeam: 'Our team',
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
    galEyebrow: 'Inside the salon',
    galTitle: 'See our work up close',
    galSub: 'A taste of every corner: hair, skin, makeup, nails, and bridal packages.',
    gal: [
      { ar: 'سيشوار وتصفيف', en: 'Blowout & styling' },
      { ar: 'تسريحات ولف', en: 'Updos & curls' },
      { ar: 'مانيكير', en: 'Manicure' },
      { ar: 'أظافر بتصاميم مميزة', en: 'Signature nail art' },
      { ar: 'مكياج سواريه', en: 'Evening makeup' },
      { ar: 'تنظيف بشرة عميق', en: 'Deep facial' },
      { ar: 'عناية واسترخاء', en: 'Care & relaxation' },
      { ar: 'باقات العرايس', en: 'Bridal packages' },
    ],
    aboutEyebrow: 'Our story',
    aboutTitle: 'A place where you come first',
    aboutText:
      'From the moment you walk in, our goal is that you leave more beautiful and more relaxed. A specialized team, genuine products, and care for the smallest details — that is why our clients keep coming back.',
    aboutPoints: [
      '100% genuine, guaranteed products',
      'Tools fully sanitized before every client',
      'A specialist for every service',
      'Your slot is exact — no waiting around',
    ],
    teamEyebrow: 'Our team',
    teamTitle: 'The hands behind the beauty',
    teamSub: 'Every member of the team is a specialist in her field, so every service comes out at its best.',
    team: [
      { name: 'Sara Mahmoud', role: 'Hair stylist', exp: '12 years experience' },
      { name: 'Mariam Abdallah', role: 'Makeup artist', exp: '9 years experience' },
      { name: 'Heba El-Sayed', role: 'Skin-care specialist', exp: '7 years experience' },
      { name: 'Nourhan Ali', role: 'Nail technician', exp: '6 years experience' },
    ],
    revEyebrow: 'Client love',
    revTitle: '4.9 rated by 2,400+ clients',
    revSub: 'From clients who booked online and visited the salon.',
    reviews: [
      { name: 'Sara M.', text: 'First time I book without a single phone call! Picked my slot and got confirmed instantly.' },
      { name: 'Mariam A.', text: 'Spotless place, respectful staff, and my appointment started exactly on time.' },
      { name: 'Nourhan', text: 'Did my protein treatment here and the result is beyond words. Clear prices from the start.' },
      { name: 'Dina S.', text: 'The WhatsApp bot replies in seconds even at night. Booked a cut and blowout in a minute.' },
      { name: 'Hagar', text: 'My engagement makeup was done here, and everyone asked who my stylist was!' },
      { name: 'Amnia K.', text: 'The day-before reminder is the best part. I never miss an appointment anymore.' },
    ],
    visitEyebrow: 'Hours & location',
    visitTitle: 'Walk in anytime',
    visitSub: 'The salon is open every day. Book online or message us on WhatsApp.',
    hoursTitle: 'Opening hours',
    hoursLine: 'Daily, 11 AM to 9 PM',
    locTitle: 'Location',
    locText: 'Sharqia, Egypt. The exact pin is sent on WhatsApp once you confirm your booking.',
    visitWaTitle: 'Have a question?',
    visitWaText: 'The bot answers on WhatsApp in seconds, anytime.',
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

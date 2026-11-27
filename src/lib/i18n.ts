export type Lang = 'ar' | 'en';

export type Review = { name: string; text: string };

export type Dict = {
  demoBadge: string;
  navHome: string;
  navServices: string;
  navGallery: string;
  navReviews: string;
  navBooking: string;
  navBot: string;
  navTeam: string;
  navAbout: string;
  navVisit: string;
  navJournal: string;
  jrEyebrow: string;
  jrTitle: string;
  jrEm: string;
  jrSub: string;
  kinds: { all: string; article: string; video: string; work: string };
  kind1: { article: string; video: string; work: string };
  readMore: string;
  watch: string;
  viewWork: string;
  minRead: string;
  bookLook: string;
  pause: string;
  play: string;
  videoNote: string;
  menu: string;
  close: string;
  eyebrow: string;
  heroTitle1: string;
  heroTitleEm: string;
  heroTitle2: string;
  lead: string;
  heroBadge: string;
  scroll: string;
  ctaBook: string;
  ctaWa: string;
  stat1: string;
  stat2: string;
  stat3: string;
  cardTitle: string;
  cardSub: string;
  marquee: string[];
  svcEyebrow: string;
  svcTitle: string;
  svcEm: string;
  svcSub: string;
  bookThis: string;
  all: string;
  min: string;
  galEyebrow: string;
  galTitle: string;
  galEm: string;
  galSub: string;
  gal: { ar: string; en: string }[];
  view: string;
  prev: string;
  aboutEyebrow: string;
  aboutTitle: string;
  aboutEm: string;
  aboutText: string;
  aboutPoints: string[];
  founderName: string;
  founderRole: string;
  yearsCraft: string;
  teamEyebrow: string;
  teamTitle: string;
  teamEm: string;
  teamSub: string;
  teamBook: string;
  team: { name: string; role: string; exp: string }[];
  revEyebrow: string;
  revTitle: string;
  revEm: string;
  revSub: string;
  basedOn: string;
  reviews: Review[];
  visitEyebrow: string;
  visitTitle: string;
  visitEm: string;
  visitSub: string;
  hoursTitle: string;
  hoursLine: string;
  locTitle: string;
  locText: string;
  visitWaTitle: string;
  visitWaText: string;
  openNow: string;
  closedNow: string;
  closesAt: string;
  opensAt: string;
  closed: string;
  getPin: string;
  bookEyebrow: string;
  pickStylist: string;
  navOffers: string;
  navShop: string;
  offEyebrow: string;
  offTitle: string;
  offEm: string;
  offSub: string;
  daysLeft: string;
  useCode: string;
  copied: string;
  bookOffer: string;
  offerLbl: string;
  shopEyebrow: string;
  shopTitle: string;
  shopEm: string;
  shopSub: string;
  orderWa: string;
  orderMsg: string;
  outStock: string;
  lowStock: string;
  bestseller: string;
  shopAll: string;
  threadBooked: string;
  threadReply: string;
  anyStylist: string;
  anyHint: string;
  stylistLbl: string;
  inDashboard: string;
  openDashboard: string;
  siteTab: string;
  dashTab: string;
  bookTitle: string;
  bookEm: string;
  bookSub: string;
  step1: string;
  step2: string;
  step3: string;
  pickService: string;
  pickServiceHint: string;
  pickDate: string;
  pickTime: string;
  morning: string;
  afternoon: string;
  evening: string;
  noSlots: string;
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
  yourBooking: string;
  notChosen: string;
  svc: string;
  dt: string;
  dateLbl: string;
  timeLbl: string;
  duration: string;
  price: string;
  total: string;
  secure: string;
  doneTitle: string;
  doneText: string;
  sendWa: string;
  addCal: string;
  newBooking: string;
  botEyebrow: string;
  botTitle: string;
  botEm: string;
  botSub: string;
  tryHint: string;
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
  footTag: string;
  explore: string;
  contact: string;
  backTop: string;
  rights: string;
};

export const T: Record<Lang, Dict> = {
  ar: {
    demoBadge: 'نموذج تجريبي',
    navHome: 'الرئيسية',
    navServices: 'الخدمات',
    navGallery: 'شغلنا',
    navReviews: 'الآراء',
    navBooking: 'احجزي موعدك',
    navBot: 'بوت الواتساب',
    navTeam: 'فريقنا',
    navAbout: 'حكايتنا',
    navVisit: 'زورينا',
    navJournal: 'المدوّنة',
    jrEyebrow: 'المدوّنة',
    jrTitle: 'حكايات ونصايح',
    jrEm: 'ومن شغلنا',
    jrSub: 'مساحة الصالون ينزّل فيها شغله الجديد، مقالات ونصايح، وفيديوهات قصيرة من جوه الصالون.',
    kinds: { all: 'الكل', article: 'مقالات', video: 'فيديوهات', work: 'من شغلنا' },
    kind1: { article: 'مقال', video: 'فيديو', work: 'من شغلنا' },
    readMore: 'اقرئي المزيد',
    watch: 'شوفي الفيديو',
    viewWork: 'شوفي الشغل',
    minRead: 'دقايق قراءة',
    bookLook: 'احجزي اللوك ده',
    pause: 'إيقاف',
    play: 'تشغيل',
    videoNote: 'اضغطي يمين أو شمال الفيديو عشان تقدّمي أو ترجعي',
    menu: 'القائمة',
    close: 'إغلاق',
    eyebrow: 'صالون تجميل · تجربة فاخرة',
    heroTitle1: 'جمالك يستاهل',
    heroTitleEm: 'تجربة استثنائية',
    heroTitle2: 'تحجزيها في دقيقة',
    lead: 'اختاري الخدمة، شوفي المواعيد الفاضية، واحجزي في دقيقة. يجيلك تأكيد فوري على واتساب وتذكير قبل ميعادك.',
    heroBadge: 'احجزي أونلاين ✦ رد فوري على واتساب ✦ صالون لوميير ✦ ',
    scroll: 'اكتشفي',
    ctaBook: 'احجزي موعدك',
    ctaWa: 'كلمينا واتساب',
    stat1: 'سنين خبرة',
    stat2: 'عميلة سعيدة',
    stat3: 'تقييم العميلات',
    cardTitle: 'أقرب ميعاد فاضي',
    cardSub: 'بيتجدد لحظيًا',
    marquee: ['قص وتصفيف', 'صبغات', 'بروتين وكيراتين', 'عناية بالبشرة', 'مكياج سواريه', 'مكياج عرايس', 'مانيكير وباديكير', 'باقات العرايس'],
    svcEyebrow: 'قائمة الخدمات',
    svcTitle: 'كل اللي محتاجاه',
    svcEm: 'في مكان واحد',
    svcSub: 'أسعار واضحة من غير مفاجآت. اضغطي على أي خدمة وابدأي الحجز على طول.',
    bookThis: 'احجزي الخدمة',
    all: 'الكل',
    min: 'دقيقة',
    galEyebrow: 'أجواء الصالون',
    galTitle: 'شوفي شغلنا',
    galEm: 'عن قرب',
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
    view: 'عرض',
    prev: 'السابق',
    aboutEyebrow: 'حكايتنا',
    aboutTitle: 'مكان تحسي فيه',
    aboutEm: 'إنك الأولوية',
    aboutText:
      'من أول ما تدخلي، هدفنا إنك تخرجي أحلى وأهدى. فريق متخصص، خامات أصلية، واهتمام بأدق التفاصيل — عشان كده عميلاتنا بيرجعوا تاني.',
    aboutPoints: [
      'خامات أصلية ومضمونة ١٠٠٪',
      'تعقيم كامل للأدوات قبل كل عميلة',
      'كوافيرات متخصصات لكل خدمة',
      'ميعادك مظبوط — من غير انتظار',
    ],
    founderName: 'لوميير',
    founderRole: 'بكل حب — فريق الصالون',
    yearsCraft: 'سنين من الخبرة',
    teamEyebrow: 'فريقنا',
    teamTitle: 'الأيدي اللي',
    teamEm: 'بتصنع الجمال',
    teamSub: 'كل وحدة في الفريق متخصصة في مجالها — عشان كل خدمة تطلع بأعلى مستوى.',
    teamBook: 'احجزي معاها',
    team: [
      { name: 'سارة محمود', role: 'مصففة شعر', exp: 'خبرة ١٢ سنة' },
      { name: 'مريم عبدالله', role: 'خبيرة مكياج', exp: 'خبرة ٩ سنين' },
      { name: 'هبة السيد', role: 'أخصائية بشرة', exp: 'خبرة ٧ سنين' },
      { name: 'نورهان علي', role: 'فنية أظافر', exp: 'خبرة ٦ سنين' },
    ],
    revEyebrow: 'كلام عميلاتنا',
    revTitle: 'تجارب',
    revEm: 'بنفتخر بيها',
    revSub: 'آراء من عميلات جربوا الحجز أونلاين والخدمة في الصالون.',
    basedOn: 'متوسط تقييم أكتر من ٢٬٤٠٠ عميلة',
    reviews: [
      { name: 'سارة م.', text: 'أول مرة أحجز ميعاد من غير ولا مكالمة! اخترت الميعاد واتأكد على طول.' },
      { name: 'مريم أ.', text: 'المكان نضيف والستاف محترم جدًا، وميعادي بدأ في وقته بالظبط.' },
      { name: 'نورهان', text: 'عملت عندهم بروتين والنتيجة فوق الوصف. أسعارهم واضحة من الأول.' },
      { name: 'دينا س.', text: 'بوت الواتساب بيرد في ثواني حتى بالليل، حجزت قص وسيشوار في دقيقة.' },
      { name: 'هاجر', text: 'مكياج خطوبتي كان من عندهم، كل الناس سألتني مين الكوافير!' },
      { name: 'أمنية خ.', text: 'التذكير قبل الميعاد بيوم أحسن حاجة، عمري ما نسيت ميعاد تاني.' },
    ],
    visitEyebrow: 'مواعيدنا ومكاننا',
    visitTitle: 'تشرفينا',
    visitEm: 'في أي وقت',
    visitSub: 'الصالون مفتوح كل يوم. احجزي أونلاين أو كلمينا واتساب.',
    hoursTitle: 'مواعيد العمل',
    hoursLine: 'يوميًا من ١١ صباحًا لـ ٩ مساءً',
    locTitle: 'المكان',
    locText: 'العنوان واللوكيشن بالتفصيل بيوصلوكي على واتساب أول ما تأكدي حجزك.',
    visitWaTitle: 'عندك سؤال؟',
    visitWaText: 'البوت بيرد عليكي في ثواني على واتساب، في أي وقت.',
    openNow: 'مفتوح دلوقتي',
    closedNow: 'مقفول دلوقتي',
    closesAt: 'بيقفل الساعة',
    opensAt: 'بيفتح الساعة',
    closed: 'مقفول',
    getPin: 'ابعتيلنا ونبعتلك اللوكيشن',
    bookEyebrow: 'الحجز أونلاين',
    pickStylist: 'اختاري الكوافيرة',
    navOffers: 'العروض',
    navShop: 'المنتجات',
    offEyebrow: 'العروض والباقات',
    offTitle: 'عروض',
    offEm: 'لفترة محدودة',
    offSub: 'الخصم بيتطبق تلقائيًا لما تحجزي — ومن غير ما تكتبي كود.',
    daysLeft: 'باقي {n} يوم',
    useCode: 'كود',
    copied: 'اتنسخ ✓',
    bookOffer: 'احجزي بالعرض',
    offerLbl: 'عرض',
    shopEyebrow: 'متجر الصالون',
    shopTitle: 'منتجات',
    shopEm: 'بنستخدمها ونثق فيها',
    shopSub: 'نفس المنتجات اللي بنستخدمها جوه الصالون — اطلبيها على واتساب واستلميها مع ميعادك.',
    orderWa: 'اطلبي على واتساب',
    orderMsg: 'أهلاً، عايزة أطلب: ',
    outStock: 'خلص — راجع قريب',
    lowStock: 'آخر {n} قطع',
    bestseller: 'الأكثر مبيعًا',
    shopAll: 'الكل',
    threadBooked: 'حجز جديد من الموقع: ',
    threadReply: 'استلمنا حجزك ✅ هنأكدلك الميعاد على واتساب قريب.',
    anyStylist: 'أي حد متاح',
    anyHint: 'أقرب ميعاد فاضي',
    stylistLbl: 'الكوافيرة',
    inDashboard: 'حجزك وصل لوحة تحكم الصالون دلوقتي',
    openDashboard: 'شوفيه في الكالندر من ناحية صاحبة الصالون',
    siteTab: 'الموقع',
    dashTab: 'لوحة التحكم',
    bookTitle: 'احجزي في',
    bookEm: '٣ خطوات',
    bookSub: 'ديمو شغال: جربي الحجز بنفسك زي ما عميلاتك هيجربوا بالظبط.',
    step1: 'الخدمة',
    step2: 'الموعد',
    step3: 'التأكيد',
    pickService: 'اختاري الخدمة',
    pickServiceHint: 'كل خدمة بسعرها ومدتها',
    pickDate: 'اختاري اليوم',
    pickTime: 'اختاري الساعة',
    morning: 'الصبح',
    afternoon: 'بعد الضهر',
    evening: 'بالليل',
    noSlots: 'اليوم ده كله محجوز — جربي يوم تاني',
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
    summary: 'راجعي حجزك واكتبي بياناتك',
    yourBooking: 'حجزك',
    notChosen: 'اختاري خدمة',
    svc: 'الخدمة',
    dt: 'الموعد',
    dateLbl: 'اليوم',
    timeLbl: 'الساعة',
    duration: 'المدة',
    price: 'السعر',
    total: 'الإجمالي',
    secure: 'تأكيد فوري على واتساب',
    doneTitle: 'تم الحجز بنجاح',
    doneText: 'في النسخة الحقيقية يوصلك تأكيد فوري على واتساب، وتذكير قبل الميعاد بيوم.',
    sendWa: 'ابعتي التأكيد على واتساب',
    addCal: 'أضيفي للتقويم',
    newBooking: 'حجز جديد',
    botEyebrow: 'الرد الآلي',
    botTitle: 'بوت واتساب يرد على عميلاتك',
    botEm: '٢٤ ساعة',
    botSub: 'اضغطي على أي ميزة وشوفي البوت بيشتغل قدامك بأسعارك ومواعيدك الحقيقية — أو سيبيه يعرض لوحده.',
    tryHint: 'جربي: اضغطي على سؤال',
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
      q4: 'العنوان واللوكيشن 📍\nبيتبعتولك على واتساب أول ما تأكدي الحجز.',
    },
    waHello:
      'أهلاً بيكي في صالون لوميير 🌸\nأنا المساعدة الآلية، اسأليني عن الأسعار أو المواعيد أو احجزي من هنا.',
    waGreet: 'السلام عليكم، عايزة أحجز ميعاد',
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    today: 'النهاردة',
    tomorrow: 'بكرة',
    currency: 'ج.م',
    bookedMsg: 'حجز جديد من الصفحة:\n',
    demoNote: 'ديمو — المواعيد والأسعار أمثلة قابلة للتعديل حسب المحل',
    creditPre: 'صفحة تجريبية من تطوير',
    footTag: 'دار تجميل بتهتم بأدق التفاصيل — من أول ضغطة حجز لحد آخر لمسة.',
    explore: 'استكشفي',
    contact: 'تواصلي معانا',
    backTop: 'لفوق',
    rights: 'كل الحقوق محفوظة',
  },
  en: {
    demoBadge: 'Demo build',
    navHome: 'Home',
    navServices: 'Services',
    navGallery: 'Lookbook',
    navReviews: 'Reviews',
    navBooking: 'Book now',
    navBot: 'WhatsApp Bot',
    navTeam: 'Team',
    navAbout: 'Story',
    navVisit: 'Visit',
    navJournal: 'Journal',
    jrEyebrow: 'The journal',
    jrTitle: 'Stories, tips',
    jrEm: '& recent work',
    jrSub: 'A space for the salon to share new work, beauty tips and short videos from inside the salon.',
    kinds: { all: 'All', article: 'Articles', video: 'Videos', work: 'Our work' },
    kind1: { article: 'Article', video: 'Video', work: 'Our work' },
    readMore: 'Read more',
    watch: 'Watch',
    viewWork: 'View the work',
    minRead: 'min read',
    bookLook: 'Book this look',
    pause: 'Pause',
    play: 'Play',
    videoNote: 'Tap the sides of the video to skip back or forward',
    menu: 'Menu',
    close: 'Close',
    eyebrow: 'Beauty salon · A refined experience',
    heroTitle1: 'Your beauty deserves',
    heroTitleEm: 'an exceptional ritual',
    heroTitle2: 'booked in a minute',
    lead: 'Pick a service, see open slots, and book in one minute. Instant WhatsApp confirmation and a reminder before your appointment.',
    heroBadge: 'BOOK ONLINE ✦ INSTANT REPLY ✦ LUMIÈRE SALON ✦ ',
    scroll: 'Scroll',
    ctaBook: 'Book your appointment',
    ctaWa: 'WhatsApp us',
    stat1: 'Years of craft',
    stat2: 'Happy clients',
    stat3: 'Client rating',
    cardTitle: 'Next open slot',
    cardSub: 'Updates live',
    marquee: ['Cut & styling', 'Colour', 'Keratin rituals', 'Skin care', 'Evening makeup', 'Bridal makeup', 'Manicure & pedicure', 'Bridal packages'],
    svcEyebrow: 'The menu',
    svcTitle: 'Everything you need,',
    svcEm: 'under one roof',
    svcSub: 'Clear prices, no surprises. Tap any service to start booking it instantly.',
    bookThis: 'Book this',
    all: 'All',
    min: 'min',
    galEyebrow: 'The lookbook',
    galTitle: 'See our work',
    galEm: 'up close',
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
    view: 'View',
    prev: 'Previous',
    aboutEyebrow: 'Our story',
    aboutTitle: 'A place where',
    aboutEm: 'you come first',
    aboutText:
      'From the moment you walk in, our goal is that you leave more beautiful and more relaxed. A specialized team, genuine products, and care for the smallest details — that is why our clients keep coming back.',
    aboutPoints: [
      '100% genuine, guaranteed products',
      'Tools fully sanitized before every client',
      'A specialist for every service',
      'Your slot is exact — no waiting around',
    ],
    founderName: 'Lumière',
    founderRole: 'With love — the salon team',
    yearsCraft: 'years of craft',
    teamEyebrow: 'Our team',
    teamTitle: 'The hands',
    teamEm: 'behind the beauty',
    teamSub: 'Every member of the team is a specialist in her field, so every service comes out at its best.',
    teamBook: 'Book with her',
    team: [
      { name: 'Sara Mahmoud', role: 'Hair stylist', exp: '12 years experience' },
      { name: 'Mariam Abdallah', role: 'Makeup artist', exp: '9 years experience' },
      { name: 'Heba El-Sayed', role: 'Skin-care specialist', exp: '7 years experience' },
      { name: 'Nourhan Ali', role: 'Nail technician', exp: '6 years experience' },
    ],
    revEyebrow: 'Client love',
    revTitle: 'Kind words from',
    revEm: 'our clients',
    revSub: 'From clients who booked online and visited the salon.',
    basedOn: 'Average from 2,400+ client reviews',
    reviews: [
      { name: 'Sara M.', text: 'First time I book without a single phone call! Picked my slot and got confirmed instantly.' },
      { name: 'Mariam A.', text: 'Spotless place, respectful staff, and my appointment started exactly on time.' },
      { name: 'Nourhan', text: 'Did my protein treatment here and the result is beyond words. Clear prices from the start.' },
      { name: 'Dina S.', text: 'The WhatsApp bot replies in seconds even at night. Booked a cut and blowout in a minute.' },
      { name: 'Hagar', text: 'My engagement makeup was done here, and everyone asked who my stylist was!' },
      { name: 'Amnia K.', text: 'The day-before reminder is the best part. I never miss an appointment anymore.' },
    ],
    visitEyebrow: 'Hours & location',
    visitTitle: 'Walk in',
    visitEm: 'anytime',
    visitSub: 'The salon is open every day. Book online or message us on WhatsApp.',
    hoursTitle: 'Opening hours',
    hoursLine: 'Daily, 11 AM to 9 PM',
    locTitle: 'Location',
    locText: 'The full address and exact pin is sent on WhatsApp once you confirm your booking.',
    visitWaTitle: 'Have a question?',
    visitWaText: 'The bot answers on WhatsApp in seconds, anytime.',
    openNow: 'Open now',
    closedNow: 'Closed now',
    closesAt: 'Closes at',
    opensAt: 'Opens at',
    closed: 'Closed',
    getPin: 'Get the exact pin on WhatsApp',
    bookEyebrow: 'Reserve online',
    pickStylist: 'Choose your stylist',
    navOffers: 'Offers',
    navShop: 'Shop',
    offEyebrow: 'Offers & packages',
    offTitle: 'Limited-time',
    offEm: 'offers',
    offSub: 'The discount is applied automatically when you book — no code needed.',
    daysLeft: '{n} days left',
    useCode: 'Code',
    copied: 'Copied ✓',
    bookOffer: 'Book with offer',
    offerLbl: 'Offer',
    shopEyebrow: 'The salon shop',
    shopTitle: 'Products',
    shopEm: 'we use and trust',
    shopSub: 'The same products we use in the salon — order on WhatsApp and collect them at your appointment.',
    orderWa: 'Order on WhatsApp',
    orderMsg: 'Hi, I’d like to order: ',
    outStock: 'Sold out — back soon',
    lowStock: 'Only {n} left',
    bestseller: 'Bestseller',
    shopAll: 'All',
    threadBooked: 'New website booking: ',
    threadReply: 'Got your booking ✅ We’ll confirm your slot on WhatsApp shortly.',
    anyStylist: 'Any available',
    anyHint: 'Earliest open slot',
    stylistLbl: 'Stylist',
    inDashboard: 'Your booking just landed in the salon dashboard',
    openDashboard: 'See it on the owner’s calendar',
    siteTab: 'Website',
    dashTab: 'Dashboard',
    bookTitle: 'Book in',
    bookEm: 'three steps',
    bookSub: 'A working demo: try the booking flow exactly like your clients would.',
    step1: 'Service',
    step2: 'Time',
    step3: 'Confirm',
    pickService: 'Choose a service',
    pickServiceHint: 'Every service with its price and duration',
    pickDate: 'Choose a day',
    pickTime: 'Choose a time',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    noSlots: 'Fully booked that day — try another one',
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
    summary: 'Review your booking and add your details',
    yourBooking: 'Your reservation',
    notChosen: 'Choose a service',
    svc: 'Service',
    dt: 'Appointment',
    dateLbl: 'Date',
    timeLbl: 'Time',
    duration: 'Duration',
    price: 'Price',
    total: 'Total',
    secure: 'Instant WhatsApp confirmation',
    doneTitle: 'You’re booked',
    doneText: 'In the live version, an instant WhatsApp confirmation arrives, plus a reminder one day before.',
    sendWa: 'Send confirmation on WhatsApp',
    addCal: 'Add to calendar',
    newBooking: 'New booking',
    botEyebrow: 'Auto-replies',
    botTitle: 'A WhatsApp bot that answers',
    botEm: '24/7',
    botSub: 'Tap any feature to watch the bot do it live with your real prices and slots, or let it play on its own.',
    tryHint: 'Try it: tap a question',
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
      q4: "Our address 📍\nThe exact location is sent on WhatsApp once you confirm.",
    },
    waHello:
      "Welcome to Lumière Salon 🌸\nI'm the automated assistant. Ask me about prices or openings, or book right here.",
    waGreet: "Hello, I'd like to book an appointment",
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    today: 'Today',
    tomorrow: 'Tomorrow',
    currency: 'EGP',
    bookedMsg: 'New booking from the page:\n',
    demoNote: 'Demo — slots and prices are examples, editable per salon',
    creditPre: 'Demo page built by',
    footTag: 'A beauty house devoted to the details — from the first tap to the final touch.',
    explore: 'Explore',
    contact: 'Contact',
    backTop: 'Back to top',
    rights: 'All rights reserved',
  },
};

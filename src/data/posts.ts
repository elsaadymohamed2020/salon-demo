import type { LocalText } from '@/config/salon';

/* ==================== Journal posts (edit per salon) ====================
   kind:  'article' = tips / blog post, 'video' = short clip, 'work' = past work showcase.
   video: optional path to a real clip in /public/videos (e.g. '/videos/bridal.mp4').
          Without it, a video post plays `images` as an animated reel.
   serviceId: links the post's "Book this look" button to a service in data/services.ts. */
export type PostKind = 'article' | 'video' | 'work';

export type Post = {
  id: string;
  kind: PostKind;
  date: string; // YYYY-MM-DD
  mins?: number; // reading time for articles
  cover: string;
  images?: string[];
  video?: string;
  serviceId?: number;
  title: LocalText;
  excerpt: LocalText;
  body: { ar: string[]; en: string[] };
};

export const POSTS: Post[] = [
  {
    id: 'bridal-look',
    kind: 'work',
    date: '2026-11-18',
    cover: '/images/g-bride.jpg',
    images: ['/images/g-bride.jpg', '/images/svc-bridalmakeup.jpg', '/images/g-makeup.jpg', '/images/svc-engage.jpg'],
    serviceId: 11,
    title: { ar: 'لوك عروسة كامل: من التحضير لليلة الفرح', en: 'A full bridal look, from prep to the big night' },
    excerpt: {
      ar: 'عروستنا الأسبوع ده اختارت لوك ناعم وطبيعي. دي خطوات اليوم كله من أول جلسة البشرة لحد آخر لمسة.',
      en: 'This week’s bride chose a soft, natural look. Here is the whole day, from the skin prep to the final touch.',
    },
    body: {
      ar: [
        'بدأنا قبل الفرح بأسبوع بجلسة تنظيف بشرة عميق وترطيب، عشان المكياج يثبت ويبان طبيعي في الصور.',
        'يوم الفرح: تسريحة ناعمة بتموجات خفيفة، ومكياج بدرجات النيود والوردي الهادي يناسب فستانها.',
        'آخر حاجة: تثبيت المكياج بطبقة خفيفة عشان يفضل زي ما هو لحد آخر الليلة.',
      ],
      en: [
        'We started a week ahead with a deep cleanse and hydration session, so the makeup would sit naturally and photograph well.',
        'On the day: soft waves for the hair, and nude and dusty-rose tones for the makeup to match her dress.',
        'Finally, a light setting layer so everything stayed exactly in place until the end of the night.',
      ],
    },
  },
  {
    id: 'day-at-salon',
    kind: 'video',
    date: '2026-11-12',
    cover: '/images/g-hair.jpg',
    images: ['/images/g-hair.jpg', '/images/g-blowdry.jpg', '/images/svc-color.jpg', '/images/svc-keratin.jpg', '/images/g-makeup.jpg'],
    serviceId: 1,
    title: { ar: 'كواليس يوم في الصالون', en: 'Behind the scenes: a day at the salon' },
    excerpt: {
      ar: 'فيديو قصير من يوم عادي عندنا: سيشوار، صبغة، بروتين، ومكياج سواريه.',
      en: 'A short clip from an ordinary day here: blowouts, colour, keratin and evening makeup.',
    },
    body: {
      ar: ['من أول الصبح لآخر ميعاد — كل عميلة ليها وقتها وخدمتها من غير انتظار.'],
      en: ['From the first appointment to the last, every client gets her own time and service, with no waiting.'],
    },
  },
  {
    id: 'color-care',
    kind: 'article',
    date: '2026-11-05',
    mins: 4,
    cover: '/images/svc-color.jpg',
    serviceId: 2,
    title: { ar: '٥ نصايح تحافظي بيها على لون صبغتك', en: 'Five ways to keep your colour vibrant' },
    excerpt: {
      ar: 'الصبغة الحلوة محتاجة عناية بسيطة في البيت. دي أهم ٥ حاجات بننصح بيها عميلاتنا.',
      en: 'Great colour needs a little care at home. These are the five things we tell every client.',
    },
    body: {
      ar: [
        '١. استني ٤٨ ساعة قبل أول غسلة، عشان اللون يثبت كويس.',
        '٢. استخدمي شامبو خالي من السلفات ومخصص للشعر المصبوغ.',
        '٣. قللي المية السخنة، والفاترة كفاية جدًا.',
        '٤. استخدمي سبراي حماية قبل السيشوار أو المكواة.',
        '٥. حمام كريم مرة في الأسبوع بيحافظ على اللمعة ويمنع التقصف.',
      ],
      en: [
        '1. Wait 48 hours before the first wash so the colour can settle.',
        '2. Use a sulphate-free shampoo made for coloured hair.',
        '3. Skip very hot water; lukewarm is plenty.',
        '4. Use a heat-protection spray before blow-drying or straightening.',
        '5. A weekly cream bath keeps the shine and prevents split ends.',
      ],
    },
  },
  {
    id: 'nail-art',
    kind: 'work',
    date: '2026-10-28',
    cover: '/images/g-nails2.jpg',
    images: ['/images/g-nails2.jpg', '/images/g-nails.jpg', '/images/svc-manicure.jpg', '/images/svc-pedicure.jpg'],
    serviceId: 9,
    title: { ar: 'تصاميم أظافر الموسم', en: 'This season’s nail art' },
    excerpt: {
      ar: 'ألوان الخريف الدافية وتصاميم هادية — من شغل فريق الأظافر الشهر ده.',
      en: 'Warm autumn tones and quiet designs, from our nail team’s work this month.',
    },
    body: {
      ar: [
        'الموسم ده الطلب الأكبر كان على درجات البني والنبيتي، مع لمسات دهبي خفيفة.',
        'كل تصميم بيتعمل بعد تنضيف وتجهيز كامل للأظافر، عشان يعيش معاكي أطول.',
      ],
      en: [
        'This season the favourites were browns and deep burgundy, with small touches of gold.',
        'Every design starts with full nail prep, so it lasts longer.',
      ],
    },
  },
  {
    id: 'pre-event-skin',
    kind: 'article',
    date: '2026-10-20',
    mins: 3,
    cover: '/images/g-facial.jpg',
    serviceId: 5,
    title: { ar: 'روتين بشرتك قبل أي مناسبة بأسبوع', en: 'Your skin routine the week before an event' },
    excerpt: {
      ar: 'عندك فرح أو خطوبة؟ الأسبوع اللي قبلها هو أهم وقت لبشرتك. ده الروتين اللي بننصح بيه.',
      en: 'A wedding or engagement coming up? The week before matters most for your skin. Here is our routine.',
    },
    body: {
      ar: [
        'قبلها بـ ٧ أيام: جلسة تنظيف عميق في الصالون، عشان البشرة تلحق تهدى قبل اليوم.',
        'طول الأسبوع: ترطيب صبح وليل، وواقي شمس كل يوم، وبلاش أي منتج جديد.',
        'ليلة المناسبة: ماسك ترطيب خفيف ونوم كويس — ده نص الشغل.',
      ],
      en: [
        'Seven days before: a deep facial at the salon, so the skin has time to settle.',
        'All week: moisturise morning and night, wear sunscreen daily, and avoid trying new products.',
        'The night before: a light hydrating mask and a good night’s sleep. That is half the work.',
      ],
    },
  },
  {
    id: 'keratin-reel',
    kind: 'video',
    date: '2026-10-14',
    cover: '/images/svc-keratin.jpg',
    images: ['/images/svc-keratin.jpg', '/images/svc-massage.jpg', '/images/g-spa.jpg', '/images/g-blowdry.jpg'],
    serviceId: 3,
    title: { ar: 'بروتين في دقيقة', en: 'Keratin in a minute' },
    excerpt: {
      ar: 'خطوات جلسة البروتين عندنا باختصار: من الغسيل لحد النتيجة النهائية.',
      en: 'Our keratin session in short: from the wash to the final result.',
    },
    body: {
      ar: ['الجلسة بتاخد حوالي ٣ ساعات، والنتيجة بتعيش من ٣ لـ ٥ شهور مع العناية الصح.'],
      en: ['The session takes about three hours, and the result lasts three to five months with the right care.'],
    },
  },
];

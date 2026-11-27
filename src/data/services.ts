import type { LocalText } from '@/config/salon';

export type Category = { id: string } & LocalText;

export type Service = {
  id: number;
  cat: string;
  icon: string;
  img: string;
  price: number;
  dur: number; // minutes
  pop?: boolean;
  badge?: LocalText;
} & LocalText;

export const CATS: Category[] = [
  { id: 'hair', ar: 'شعر', en: 'Hair' },
  { id: 'skin', ar: 'بشرة', en: 'Skin' },
  { id: 'makeup', ar: 'مكياج', en: 'Makeup' },
  { id: 'nails', ar: 'أظافر', en: 'Nails' },
  { id: 'bride', ar: 'باقات العرايس', en: 'Bridal' },
];

export const SERVICES: Service[] = [
  { id: 1, img: '/images/g-hair.jpg', cat: 'hair', icon: '✂️', ar: 'قص وسيشوار', en: 'Cut & blow-dry', price: 200, dur: 60, pop: true },
  { id: 2, img: '/images/svc-color.jpg', cat: 'hair', icon: '🎨', ar: 'صبغة كاملة', en: 'Full hair color', price: 800, dur: 120, pop: true },
  { id: 3, img: '/images/svc-keratin.jpg', cat: 'hair', icon: '✨', ar: 'بروتين / كيراتين', en: 'Protein / keratin', price: 1500, dur: 180 },
  { id: 4, img: '/images/svc-massage.jpg', cat: 'hair', icon: '💆‍♀️', ar: 'حمام كريم + مساج', en: 'Cream bath & massage', price: 300, dur: 60 },
  { id: 5, img: '/images/g-facial.jpg', cat: 'skin', icon: '🧖‍♀️', ar: 'تنظيف بشرة عميق', en: 'Deep facial cleanse', price: 450, dur: 60, pop: true },
  { id: 6, img: '/images/svc-hydra.jpg', cat: 'skin', icon: '🌟', ar: 'هيدرافيشل', en: 'HydraFacial', price: 900, dur: 75 },
  { id: 7, img: '/images/svc-evening.jpg', cat: 'makeup', icon: '💄', ar: 'مكياج سواريه', en: 'Evening makeup', price: 700, dur: 60 },
  { id: 8, img: '/images/svc-bridalmakeup.jpg', cat: 'makeup', icon: '👰', ar: 'مكياج عروسة', en: 'Bridal makeup', price: 3000, dur: 150, badge: { ar: 'الأكثر حجزًا', en: 'Top booked' } },
  { id: 9, img: '/images/svc-manicure.jpg', cat: 'nails', icon: '💅', ar: 'مانيكير', en: 'Manicure', price: 180, dur: 45 },
  { id: 10, img: '/images/svc-pedicure.jpg', cat: 'nails', icon: '🦶', ar: 'باديكير سبا', en: 'Spa pedicure', price: 250, dur: 60 },
  { id: 11, img: '/images/g-bride.jpg', cat: 'bride', icon: '👑', ar: 'باقة العروسة الكاملة', en: 'Full bridal package', price: 5000, dur: 240, badge: { ar: 'خصم 15%', en: '15% off' } },
  { id: 12, img: '/images/svc-engage.jpg', cat: 'bride', icon: '💐', ar: 'باقة خطوبة', en: 'Engagement package', price: 2500, dur: 180 },
];

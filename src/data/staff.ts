import type { LocalText } from '@/config/salon';

/* ==================== Staff (edit per salon) ====================
   cats: service categories (data/services.ts) this specialist performs.
   shift: working hours [from, to] in 24h clock. color: calendar colour. */
export type Staff = {
  id: string;
  name: LocalText;
  role: LocalText;
  exp: LocalText;
  img: string;
  cats: string[];
  color: string;
  rating: number;
  reviews: number;
  shift: [number, number];
};

export const STAFF: Staff[] = [
  {
    id: 'sara',
    name: { ar: 'سارة محمود', en: 'Sara Mahmoud' },
    role: { ar: 'مصففة شعر', en: 'Hair stylist' },
    exp: { ar: 'خبرة ١٢ سنة', en: '12 years experience' },
    img: '/images/team-1.jpg',
    cats: ['hair', 'bride'],
    color: '#9a6b47',
    rating: 4.9,
    reviews: 412,
    shift: [11, 21],
  },
  {
    id: 'mariam',
    name: { ar: 'مريم عبدالله', en: 'Mariam Abdallah' },
    role: { ar: 'خبيرة مكياج', en: 'Makeup artist' },
    exp: { ar: 'خبرة ٩ سنين', en: '9 years experience' },
    img: '/images/team-2.jpg',
    cats: ['makeup', 'bride'],
    color: '#a24f68',
    rating: 4.9,
    reviews: 356,
    shift: [12, 21],
  },
  {
    id: 'heba',
    name: { ar: 'هبة السيد', en: 'Heba El-Sayed' },
    role: { ar: 'أخصائية بشرة', en: 'Skin-care specialist' },
    exp: { ar: 'خبرة ٧ سنين', en: '7 years experience' },
    img: '/images/team-3.jpg',
    cats: ['skin', 'hair'],
    color: '#3f7a68',
    rating: 4.8,
    reviews: 228,
    shift: [11, 19],
  },
  {
    id: 'nourhan',
    name: { ar: 'نورهان علي', en: 'Nourhan Ali' },
    role: { ar: 'فنية أظافر', en: 'Nail technician' },
    exp: { ar: 'خبرة ٦ سنين', en: '6 years experience' },
    img: '/images/team-4.jpg',
    cats: ['nails'],
    color: '#56659a',
    rating: 4.8,
    reviews: 301,
    shift: [11, 20],
  },
];

export const staffById = (id: string) => STAFF.find((s) => s.id === id);

/* Demo client names for the seeded CRM. */
export const SEED_CLIENTS: LocalText[] = [
  { ar: 'سارة مصطفى', en: 'Sara Mostafa' },
  { ar: 'مريم أحمد', en: 'Mariam Ahmed' },
  { ar: 'نورهان سامي', en: 'Nourhan Samy' },
  { ar: 'دينا سعيد', en: 'Dina Saeed' },
  { ar: 'هاجر علي', en: 'Hagar Ali' },
  { ar: 'أمنية خالد', en: 'Omnia Khaled' },
  { ar: 'ياسمين حسن', en: 'Yasmine Hassan' },
  { ar: 'رنا محمد', en: 'Rana Mohamed' },
  { ar: 'فرح عادل', en: 'Farah Adel' },
  { ar: 'سلمى إبراهيم', en: 'Salma Ibrahim' },
  { ar: 'ندى طارق', en: 'Nada Tarek' },
  { ar: 'آية جمال', en: 'Aya Gamal' },
  { ar: 'منة الله وليد', en: 'Menna Walid' },
  { ar: 'شيماء فتحي', en: 'Shaimaa Fathy' },
  { ar: 'إسراء نبيل', en: 'Esraa Nabil' },
  { ar: 'لمياء رضا', en: 'Lamia Reda' },
  { ar: 'ريهام السيد', en: 'Reham El-Sayed' },
  { ar: 'مي عبدالرحمن', en: 'Mai Abdelrahman' },
  { ar: 'نهى كمال', en: 'Noha Kamal' },
  { ar: 'جنى أشرف', en: 'Jana Ashraf' },
  { ar: 'ملك حسام', en: 'Malak Hossam' },
  { ar: 'هالة منصور', en: 'Hala Mansour' },
  { ar: 'بسمة يوسف', en: 'Basma Youssef' },
  { ar: 'روان شريف', en: 'Rawan Sherif' },
];

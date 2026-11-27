import type { LocalText } from '@/config/salon';

/* ==================== Retail products (edit per salon) ====================
   img: product photo (public/images/products, credits in CREDITS.md there). Without it,
   kind + tone draw an illustrated packshot (components/ProductArt.tsx).
   onSite: shown in the website shop. */
export type ProductKind = 'bottle' | 'dropper' | 'jar' | 'tube' | 'polish' | 'spray';

export type Product = {
  id: string;
  name: LocalText;
  line: LocalText;
  cat: 'hair' | 'skin' | 'nails' | 'body';
  size: string;
  price: number;
  stock: number;
  minStock: number;
  sold30: number;
  kind: ProductKind;
  tone: string;
  img?: string;
  onSite: boolean;
  best?: boolean;
};

export const PRODUCTS: Product[] = [
  { id: 'p1', img: '/images/products/p1-shampoo.jpg', name: { ar: 'شامبو الكيراتين', en: 'Keratin shampoo' }, line: { ar: 'للشعر المعالج', en: 'For treated hair' }, cat: 'hair', size: '250 ml', price: 420, stock: 18, minStock: 6, sold30: 34, kind: 'bottle', tone: '#c9b79c', onSite: true, best: true },
  { id: 'p2', img: '/images/products/p2-argan.jpg', name: { ar: 'سيروم الأرجان', en: 'Argan hair serum' }, line: { ar: 'لمعة ونعومة', en: 'Shine & smoothness' }, cat: 'hair', size: '50 ml', price: 560, stock: 4, minStock: 5, sold30: 27, kind: 'dropper', tone: '#b8894f', onSite: true },
  { id: 'p3', img: '/images/products/p3-mask.jpg', name: { ar: 'ماسك الترطيب العميق', en: 'Deep hydration mask' }, line: { ar: 'مرة في الأسبوع', en: 'Once a week' }, cat: 'hair', size: '200 ml', price: 480, stock: 11, minStock: 5, sold30: 19, kind: 'jar', tone: '#e3d6c4', onSite: true },
  { id: 'p4', img: '/images/products/p4-vitc.jpg', name: { ar: 'سيروم فيتامين سي', en: 'Vitamin C serum' }, line: { ar: 'نضارة البشرة', en: 'Radiance boost' }, cat: 'skin', size: '30 ml', price: 690, stock: 9, minStock: 4, sold30: 31, kind: 'dropper', tone: '#e7a95a', onSite: true, best: true },
  { id: 'p5', img: '/images/products/p5-cream.jpg', name: { ar: 'كريم الترطيب اليومي', en: 'Daily moisturiser' }, line: { ar: 'لكل أنواع البشرة', en: 'All skin types' }, cat: 'skin', size: '50 ml', price: 520, stock: 14, minStock: 5, sold30: 22, kind: 'jar', tone: '#f1e7da', onSite: true },
  { id: 'p6', img: '/images/products/p6-sunscreen.jpg', name: { ar: 'واقي شمس SPF 50', en: 'Sunscreen SPF 50' }, line: { ar: 'خفيف ومن غير لمعة', en: 'Light, no shine' }, cat: 'skin', size: '50 ml', price: 450, stock: 0, minStock: 6, sold30: 40, kind: 'tube', tone: '#f4efe6', onSite: true },
  { id: 'p7', img: '/images/products/p7-oil.jpg', name: { ar: 'زيت الأظافر والجلد', en: 'Cuticle oil' }, line: { ar: 'تغذية يومية', en: 'Daily nourishment' }, cat: 'nails', size: '15 ml', price: 220, stock: 23, minStock: 8, sold30: 16, kind: 'polish', tone: '#a85b62', onSite: true },
  { id: 'p8', img: '/images/products/p8-spray.jpg', name: { ar: 'سبراي حماية من الحرارة', en: 'Heat-protect spray' }, line: { ar: 'قبل السيشوار والمكواة', en: 'Before blow-dry & styling' }, cat: 'hair', size: '150 ml', price: 380, stock: 7, minStock: 5, sold30: 25, kind: 'spray', tone: '#8a9a8c', onSite: false },
];

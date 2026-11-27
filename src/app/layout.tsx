import type { Metadata, Viewport } from 'next';
import { Amiri, Cormorant_Garamond, Tajawal } from 'next/font/google';
import './globals.css';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});
const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'كوافير أمل الغالية | احجزي موعدك أونلاين',
  description:
    'صفحة حجز تجريبية لكوافير أمل الغالية: خدمات وأسعار واضحة، حجز موعد في دقيقة، ورد فوري على واتساب.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#faf6ef',
};

/* Saved theme before first paint. Ivory (light) is the default. */
const themeInit = `try{if(localStorage.getItem('salon_theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="light" className={`${tajawal.variable} ${amiri.variable} ${cormorant.variable}`}>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
      </body>
    </html>
  );
}

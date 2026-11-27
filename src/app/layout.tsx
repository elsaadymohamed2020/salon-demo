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
  weight: ['300', '400', '500', '600'],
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
  themeColor: '#0d0b09',
};

/* Before first paint: apply the saved theme (espresso is the default) and skip the intro
   curtain if it already played this session. */
const bootScript = `try{var d=document.documentElement;d.dataset.theme=localStorage.getItem('salon_theme_v2')==='light'?'light':'dark';if(sessionStorage.getItem('salon_intro'))d.dataset.intro='seen'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-theme="dark"
      suppressHydrationWarning
      className={`${tajawal.variable} ${amiri.variable} ${cormorant.variable}`}
    >
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {children}
      </body>
    </html>
  );
}

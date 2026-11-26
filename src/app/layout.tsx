import type { Metadata, Viewport } from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css';

const vazir = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-vazir',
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
  themeColor: '#010409',
};

/* Saved theme before first paint, so light mode never flashes dark */
const themeInit = `try{if(localStorage.getItem('salon_theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="dark" className={vazir.variable}>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import AdminShell from '@/components/admin/AdminShell';

export const metadata: Metadata = {
  title: 'لوحة تحكم الصالون — ديمو',
  description: 'لوحة تحكم تجريبية لإدارة الصالون: الحجوزات والكالندر والعميلات والفريق والأسعار.',
  robots: { index: false },
};

/* Salon Dashboard: the business side of the same demo, sharing data with the public site. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}

import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuroraBackground from '@/components/AuroraBackground';
import ToastProvider from '@/components/ToastProvider';
import SecurityGuard from '@/components/SecurityGuard';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'dusiTool — Kho Tài Nguyên & Công Cụ Tuyển Chọn',
  description:
    'Kho tổng hợp phần mềm đồ họa, script tự động hóa, tài nguyên thiết kế UI/UX và tiện ích máy tính — tất cả link sạch, tải tốc độ cao.',
  keywords: [
    'dusiTool',
    'tool đồ họa',
    'script tự động hóa',
    'tài nguyên thiết kế',
    'tiện ích',
    'liquid glass',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`dark ${plusJakarta.variable}`}>
      <body className="bg-[#07090e] text-slate-100 min-h-screen relative font-sans selection:bg-cyan-500/30 selection:text-cyan-200 antialiased">
        {/* Dynamic Aurora Background */}
        <AuroraBackground />

        {/* Security Guard (Blocks F12, DevTools shortcuts, and right-click inspection) */}
        <SecurityGuard />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>

        <ToastProvider />
      </body>
    </html>
  );
}

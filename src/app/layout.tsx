import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuroraBackground from '@/components/AuroraBackground';
import ToastProvider from '@/components/ToastProvider';
import SecurityGuard from '@/components/SecurityGuard';
import AnnouncementBar from '@/components/AnnouncementBar';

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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080c14',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`dark ${plusJakarta.variable}`}>
      <body className="text-slate-100 min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-200 antialiased">
        <a href="#main-content" className="skip-link">Bỏ qua điều hướng, đến nội dung</a>
        {/* Lightweight gradient background */}
        <AuroraBackground />

        {/* Security Guard (Blocks F12, DevTools shortcuts, and right-click inspection) */}
        <SecurityGuard />

        <div className="relative z-10 flex flex-col min-h-screen">
          <AnnouncementBar />
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
          <Footer />
        </div>

        <ToastProvider />
      </body>
    </html>
  );
}

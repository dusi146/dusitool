import Link from 'next/link';
import { ArrowUpRight, Layers, ShieldCheck } from 'lucide-react';
import MusicPlayer from './MusicPlayer';

export default function Header() {
  return (
    <header className="site-header liquid-glass-nav">
      <div className="site-container header-inner">
        <Link href="/" className="brand" aria-label="dusiTool — Trang chủ">
          <span className="brand-symbol"><Layers size={21} aria-hidden="true" /></span>
          <span className="brand-word">dusi<span>Tool</span><small>RESOURCE HUB</small></span>
        </Link>
        <nav className="header-nav" aria-label="Điều hướng chính">
          <Link href="/#resources">Khám phá <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </nav>
        <div className="header-player"><MusicPlayer /></div>
        <Link href="/admin" prefetch={false} className="admin-link" aria-label="Quản trị">
          <ShieldCheck size={17} aria-hidden="true" /><span>Quản trị</span>
        </Link>
      </div>
    </header>
  );
}

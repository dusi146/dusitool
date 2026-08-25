'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Layers } from 'lucide-react';
import MusicPlayer from './MusicPlayer';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full liquid-glass-nav">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo with Glow Badge */}
        <Link href="/" className="flex items-center gap-1.5 sm:gap-3 group shrink-0">
          <div className="relative flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 p-[1.5px] shadow-[0_0_20px_rgba(6,182,212,0.4)] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] transition-all duration-300">
            <div className="w-full h-full bg-slate-950/90 rounded-xl sm:rounded-2xl flex items-center justify-center backdrop-blur-md">
              <Layers className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-cyan-400 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-2 w-2 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-cyan-500"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <span className="text-base sm:text-2xl font-black tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                dusi<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400">Tool</span>
              </span>
              <span className="hidden min-[400px]:flex px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 items-center gap-0.5 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                Hub
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wide hidden md:block">
              Kho Tài Nguyên & Công Cụ Chọn Lọc
            </span>
          </div>
        </Link>

        {/* Liquid Music Player Capsule in Center */}
        <div className="flex-1 flex justify-center min-w-0 max-w-[280px] sm:max-w-md mx-1 sm:mx-2">
          <MusicPlayer />
        </div>

        {/* Admin Link Button */}
        <div className="flex items-center shrink-0">
          <Link
            href="/admin"
            className="relative inline-flex items-center justify-center gap-1.5 sm:gap-2 w-8 h-8 sm:w-auto sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold text-slate-200 bg-white/[0.03] border border-white/[0.14] border-t-white/[0.3] backdrop-blur-xl hover:bg-white/[0.08] hover:border-cyan-400/60 hover:text-cyan-300 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] active:scale-95 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Quản trị</span>
          </Link>
        </div>

      </div>
    </header>
  );
}

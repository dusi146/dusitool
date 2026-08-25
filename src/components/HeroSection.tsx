'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, Layers, MousePointerClick, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  totalLinks: number;
  totalClicks: number;
}

export default function HeroSection({ totalLinks, totalClicks }: HeroSectionProps) {
  return (
    <section className="relative pt-6 pb-4 sm:pt-12 sm:pb-8 overflow-hidden">
      {/* Centered Ambient Spotlight */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] h-[220px] sm:h-[300px] bg-gradient-to-r from-cyan-500/15 via-purple-500/15 to-indigo-500/15 blur-[90px] sm:blur-[120px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto text-center px-4 space-y-5 sm:space-y-6">

        {/* 1. Cohesive Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/60 border border-cyan-400/30 text-cyan-200 text-[11px] sm:text-xs font-semibold backdrop-blur-2xl shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:border-cyan-400/50 transition-all cursor-default"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="tracking-wide">Cam kết vượt link duy nhất 1 lần</span>
          <span className="text-slate-500 font-light">•</span>
          <span className="text-emerald-300 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Tốc độ cao
          </span>
        </motion.div>

        {/* 2. Unified Master Headline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-1 sm:space-y-2"
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.2] sm:leading-tight">
            Kho Tài Nguyên & Công Cụ
          </h1>
          <div className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">
            <span className="shimmer-text-glow">
              Tuyển Chọn Đỉnh Cao
            </span>
          </div>
        </motion.div>

        {/* 3. Artistic Curated Tags & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3 max-w-2xl mx-auto"
        >
          {/* Curated Micro-Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-300 font-medium">
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              🎨 Tool Đồ Họa
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              ⚡ Script Tự Động
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              ✨ UI/UX Kit
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              🛠️ Tiện Ích Máy Tính
            </span>
          </div>

          {/* Subtitle text */}
          <p className="text-xs sm:text-sm md:text-base text-slate-400 font-normal leading-relaxed">
            Tổng hợp liên kết sạch 100%, an toàn, kiểm duyệt kỹ càng và tối ưu tải trực tiếp.
          </p>
        </motion.div>

        {/* 4. Elegant Glass Stats Dock */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-1 sm:pt-2 flex justify-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center p-1.5 sm:p-2 rounded-2xl liquid-glass border border-white/[0.1] shadow-[0_12px_32px_rgba(0,0,0,0.4)] gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-xl bg-white/[0.025]">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0" />
              <span className="text-slate-400 text-xs font-medium">Tài nguyên:</span>
              <span className="font-extrabold text-white text-xs sm:text-sm tabular-nums">
                {totalLinks || 6}+
              </span>
            </div>

            <div className="w-px h-4 bg-white/[0.1] hidden min-[480px]:block" />

            <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-xl bg-white/[0.025]">
              <MousePointerClick className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400 shrink-0" />
              <span className="text-slate-400 text-xs font-medium">Lượt tải:</span>
              <span className="font-extrabold text-white text-xs sm:text-sm tabular-nums">
                {totalClicks.toLocaleString()}
              </span>
            </div>

            <div className="w-px h-4 bg-white/[0.1] hidden min-[480px]:block" />

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Sạch</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

'use client';

import React, { useState, memo } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  MousePointerClick,
  Tag,
  Zap,
} from 'lucide-react';
import { Resource } from '@/lib/types';
import { prefetchLink4M } from '@/lib/link4m';
import { getSiteSetting } from '@/lib/db';

interface ResourceCardProps {
  resource: Resource;
  onLinkClick?: (id: string, newCount: number) => void;
}

function ResourceCardComponent({ resource }: ResourceCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleOpenTransitPage = async (e: React.MouseEvent) => {
    e.stopPropagation();

    // 1. Get affiliate link from settings
    const affLink = await getSiteSetting('affiliate_link');
    const finalAff = affLink || 'https://s.shopee.vn/2VrBy0TTiM';

    // 2. Open Shopee in a new tab / trigger Shopee App on mobile
    window.open(finalAff, '_blank', 'noopener,noreferrer');

    // 3. Navigate current browser tab to /resource/[id]
    window.location.href = `/resource/${resource.id}`;
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Tool Đồ Họa':
        return 'from-cyan-500/25 to-blue-500/15 text-cyan-200 border-cyan-400/40';
      case 'Code/Script':
        return 'from-emerald-500/25 to-teal-500/15 text-emerald-200 border-emerald-400/40';
      case 'Tài Nguyên Design':
        return 'from-purple-500/25 to-pink-500/15 text-purple-200 border-purple-400/40';
      case 'Tiện Ích':
        return 'from-amber-500/25 to-orange-500/15 text-amber-200 border-amber-400/40';
      default:
        return 'from-slate-500/25 to-slate-600/15 text-slate-200 border-slate-400/40';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
      onMouseEnter={() => prefetchLink4M(resource.target_link)}
      style={{
        transform: 'translate3d(0,0,0)',
        backfaceVisibility: 'hidden',
        willChange: 'transform',
      }}
      className="group relative flex flex-col rounded-2xl sm:rounded-3xl bg-white/[0.02] border border-white/[0.07] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] hover:border-cyan-400/40 hover:bg-white/[0.05] transition-colors duration-200 overflow-hidden"
    >
      {/* 16:9 Thumbnail Preview */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-950">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 animate-pulse" />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageError || !resource.thumbnail_url ? '/placeholder.svg' : resource.thumbnail_url}
          alt={resource.title}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => { setImageError(true); setImageLoaded(true); }}
          className={`w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

        {/* Category Chip */}
        <div className="absolute top-2.5 left-2.5 z-10">
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold backdrop-blur-2xl border bg-gradient-to-r ${getCategoryColor(resource.category)}`}>
            <Tag className="w-2.5 h-2.5" />
            {resource.category}
          </span>
        </div>

        {/* Click count */}
        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-300 bg-slate-950/80 border border-white/10 backdrop-blur-xl">
            <MousePointerClick className="w-3 h-3 text-cyan-400" />
            <span className="tabular-nums font-mono">{resource.clicks_count || 0}</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 space-y-1.5 flex-1">
        <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
          {resource.title}
        </h3>
        <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {resource.description || 'Tài nguyên chất lượng cao được tuyển chọn.'}
        </p>
      </div>

      {/* CTA Button */}
      <div className="p-4 sm:p-5 pt-0">
        <button
          onClick={handleOpenTransitPage}
          className="relative w-full group/btn overflow-hidden rounded-xl p-[1px] font-bold text-xs sm:text-sm shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 rounded-xl opacity-80 group-hover/btn:opacity-100 transition-opacity" />
          <div className="relative px-4 py-2.5 rounded-xl bg-slate-950/90 group-hover/btn:bg-slate-900/85 backdrop-blur-2xl flex items-center justify-center gap-2 transition-all">
            <Zap className="w-3.5 h-3.5 text-cyan-400 group-hover/btn:scale-110 transition-transform" />
            <span className="text-white font-extrabold text-xs">
              Lấy Link
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400 group-hover/btn:translate-x-0.5 transition-transform" />
          </div>
        </button>
      </div>
    </motion.div>
  );
}

export default memo(ResourceCardComponent);

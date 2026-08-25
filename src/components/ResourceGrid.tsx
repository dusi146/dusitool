'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Resource } from '@/lib/types';
import ResourceCard from './ResourceCard';
import { SearchX, Sparkles, FolderSearch } from 'lucide-react';

interface ResourceGridProps {
  resources: Resource[];
  isLoading: boolean;
  onLinkClick?: (id: string, newCount: number) => void;
  onResetSearch?: () => void;
}

export default function ResourceGrid({
  resources,
  isLoading,
  onLinkClick,
  onResetSearch,
}: ResourceGridProps) {
  // Skeleton Loader State
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="rounded-3xl liquid-glass p-1 overflow-hidden animate-pulse flex flex-col justify-between h-[360px]"
            >
              <div className="aspect-video bg-white/[0.05] rounded-2xl w-full" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-white/[0.08] rounded-md w-3/4" />
                <div className="h-4 bg-white/[0.04] rounded-md w-full" />
                <div className="h-4 bg-white/[0.04] rounded-md w-1/2" />
              </div>
              <div className="p-5 pt-0">
                <div className="h-11 bg-white/[0.06] rounded-2xl w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty Search State
  if (resources.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto px-4 py-16 text-center"
      >
        <div className="relative mx-auto w-24 h-24 mb-6 flex items-center justify-center rounded-3xl bg-cyan-950/40 border border-cyan-500/20 backdrop-blur-xl shadow-[0_0_30px_rgba(6,182,212,0.15)]">
          <FolderSearch className="w-12 h-12 text-cyan-400/80 animate-pulse" />
        </div>

        <h3 className="text-xl font-bold text-white mb-2">Không tìm thấy tài nguyên</h3>
        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
          Không có công cụ hoặc tài nguyên nào phù hợp với từ khóa hoặc danh mục đã chọn. Thử tìm kiếm với từ khóa khác nhé!
        </p>

        {onResetSearch && (
          <button
            onClick={onResetSearch}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all cursor-pointer shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            Xem tất cả tài nguyên
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {resources.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onLinkClick={onLinkClick}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

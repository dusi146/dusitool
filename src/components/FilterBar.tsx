'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, X, Sparkles, Filter, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '@/lib/types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  categoryCounts: Record<string, number>;
}

export default function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  categoryCounts,
}: FilterBarProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-4 mb-6 sm:mb-8 space-y-3 sm:space-y-4">
      {/* Search Input with Dynamic Neon Glow */}
      <div className="relative group max-w-2xl mx-auto">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/40 via-teal-400/30 to-purple-500/40 rounded-2xl blur-md opacity-30 group-hover:opacity-80 transition duration-300 pointer-events-none" />
        
        <div className="relative flex items-center bg-slate-950/70 border border-white/[0.12] focus-within:border-cyan-400/70 rounded-2xl backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] transition-all">
          <div className="pl-3.5 sm:pl-4 pr-2 text-slate-400">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 group-focus-within:text-cyan-400 transition-colors" />
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm tool đồ họa, script tự động, tài nguyên..."
            className="w-full py-3 sm:py-3.5 pr-9 bg-transparent text-xs sm:text-base text-white placeholder-slate-400 focus:outline-none font-medium"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="p-1.5 mr-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title="Xóa tìm kiếm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs (Horizontal swipeable on mobile) */}
      <div className="relative">
        <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar px-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = categoryCounts[cat] ?? 0;

            return (
              <button
                key={cat}
                onClick={() => onCategorySelect(cat)}
                className={`relative px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'text-cyan-200 bg-cyan-950/80 border border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-100'
                    : 'text-slate-300 bg-white/[0.025] border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15] hover:text-white backdrop-blur-xl'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeCategoryIndicator"
                    className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-cyan-500/25 to-purple-500/25 -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}

                <span>{cat}</span>

                {count > 0 && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                      isSelected
                        ? 'bg-cyan-400/30 text-cyan-200'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

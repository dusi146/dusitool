'use client';

import { useRef } from 'react';
import { Code2, Grid2X2, Layers, Palette, Search, Shapes, Wrench, X, Heart } from 'lucide-react';
import { CATEGORIES } from '@/lib/types';

export type ResourceSort = 'default' | 'newest' | 'popular' | 'title';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  categoryCounts: Record<string, number>;
  favoritesCount?: number;
  sort: ResourceSort;
  onSortChange: (sort: ResourceSort) => void;
}

const categoryIcons = [Grid2X2, Palette, Code2, Layers, Wrench, Shapes];

export default function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  categoryCounts,
  favoritesCount = 0,
  sort,
  onSortChange,
}: FilterBarProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  return (
    <div className="filter-bar">
      <div className="search-row">
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <label htmlFor="resource-search" className="sr-only">Tìm kiếm tài nguyên</label>
          <input
            ref={searchRef}
            id="resource-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Bạn đang tìm công cụ gì?"
            autoComplete="off"
            spellCheck={false}
            aria-controls="resource-results"
          />
          {searchQuery ? (
            <button
              className="icon-button search-clear"
              aria-label="Xóa tìm kiếm"
              onClick={() => {
                onSearchChange('');
                searchRef.current?.focus();
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          ) : (
            <span className="search-hint">Tìm cả khi không dấu</span>
          )}
        </div>
        <div className="sort-field">
          <label htmlFor="resource-sort">Sắp xếp</label>
          <select
            id="resource-sort"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as ResourceSort)}
          >
            <option value="default">Đề xuất</option>
            <option value="newest">Mới nhất</option>
            <option value="popular">Phổ biến nhất</option>
            <option value="title">Tên A → Z</option>
          </select>
        </div>
      </div>

      <div className="category-scroll" role="group" aria-label="Lọc theo danh mục">
        {CATEGORIES.map((category, index) => {
          const Icon = categoryIcons[index];
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              aria-pressed={isSelected}
              onClick={(e) => {
                onCategorySelect(category);
                e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
              }}
              className={`category-button ${isSelected ? 'is-active' : ''}`}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{category}</span>
              <span className="category-count">{categoryCounts[category] ?? 0}</span>
            </button>
          );
        })}

        {/* Favorite Bookmarks Tab */}
        <button
          type="button"
          aria-pressed={selectedCategory === 'Đã lưu'}
          onClick={(e) => {
            onCategorySelect('Đã lưu');
            e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          }}
          className={`category-button category-favorite ${selectedCategory === 'Đã lưu' ? 'is-active is-fav-active' : ''}`}
        >
          <Heart
            size={14}
            fill={selectedCategory === 'Đã lưu' ? '#f43f5e' : 'none'}
            className={selectedCategory === 'Đã lưu' ? 'text-rose-500' : 'text-slate-400'}
            aria-hidden="true"
          />
          <span>Đã lưu</span>
          <span className="category-count">{favoritesCount}</span>
        </button>
      </div>
    </div>
  );
}

'use client';

import { FolderSearch, RotateCcw, Heart } from 'lucide-react';
import { Resource } from '@/lib/types';
import ResourceCard from './ResourceCard';

interface ResourceGridProps {
  resources: Resource[];
  isLoading: boolean;
  affiliateLink: string;
  isFavoritesTab?: boolean;
  onResetSearch?: () => void;
}

export default function ResourceGrid({
  resources,
  isLoading,
  affiliateLink,
  isFavoritesTab = false,
  onResetSearch,
}: ResourceGridProps) {
  return (
    <div id="resource-results" aria-busy={isLoading}>
      {isLoading ? (
        <div className="resource-grid" role="status" aria-label="Đang tải tài nguyên">
          <span className="sr-only">Đang tải tài nguyên…</span>
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="resource-card skeleton-card" aria-hidden="true">
              <div className="resource-image skeleton" />
              <div className="resource-body">
                <div className="skeleton skeleton-title" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line short" />
                <div className="resource-actions">
                  <div className="skeleton skeleton-line short" />
                  <div className="skeleton skeleton-button" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : resources.length ? (
        <div className="resource-grid">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} affiliateLink={affiliateLink} />
          ))}
        </div>
      ) : (
        <div className="empty-state enter-view">
          <span className={`empty-icon ${isFavoritesTab ? 'text-rose-400 bg-rose-500/10' : ''}`}>
            {isFavoritesTab ? (
              <Heart size={30} aria-hidden="true" fill="#f43f5e" className="text-rose-500" />
            ) : (
              <FolderSearch size={30} aria-hidden="true" />
            )}
          </span>
          <h3>{isFavoritesTab ? 'Chưa có tài nguyên yêu thích' : 'Chưa tìm thấy điều bạn cần'}</h3>
          <p>
            {isFavoritesTab
              ? 'Hãy bấm vào biểu tượng trái tim ❤️ ở góc trên mỗi thẻ tài nguyên để lưu lại và truy cập nhanh khi cần nhé.'
              : 'Thử một từ khóa ngắn hơn hoặc chọn danh mục khác nhé.'}
          </p>
          {onResetSearch && (
            <button onClick={onResetSearch} className="secondary-button">
              <RotateCcw size={16} aria-hidden="true" />
              Xem tất cả tài nguyên
            </button>
          )}
        </div>
      )}
    </div>
  );
}

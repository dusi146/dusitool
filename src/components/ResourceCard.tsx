'use client';

import { memo, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MousePointerClick, Flame, Sparkles, Heart } from 'lucide-react';
import { Resource } from '@/lib/types';
import { prefetchLink4M } from '@/lib/link4m';
import { isResourceFavorited, toggleFavoriteId, FAVORITES_EVENT } from '@/lib/favorites';
import ResourceThumbnail from './ResourceThumbnail';

interface ResourceCardProps {
  resource: Resource;
  affiliateLink: string;
}

const categoryStyles: Record<string, string> = {
  'Tool Đồ Họa': 'category-cyan',
  'Code/Script': 'category-green',
  'Tài Nguyên Design': 'category-violet',
  'Tiện Ích': 'category-amber',
};

function ResourceCard({ resource, affiliateLink }: ResourceCardProps) {
  const [isFav, setIsFav] = useState<boolean>(false);

  // Sync with favorites local storage and cross-component updates
  useEffect(() => {
    setIsFav(isResourceFavorited(resource.id));

    const handleFavChange = (e: Event) => {
      const custom = e as CustomEvent<{ id?: string; isFavorite?: boolean }>;
      if (custom.detail && custom.detail.id === resource.id) {
        setIsFav(Boolean(custom.detail.isFavorite));
      } else {
        setIsFav(isResourceFavorited(resource.id));
      }
    };

    window.addEventListener(FAVORITES_EVENT, handleFavChange);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, handleFavChange);
    };
  }, [resource.id]);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextStatus = toggleFavoriteId(resource.id);
    setIsFav(nextStatus);
  };

  // Badges: HOT if clicks >= 350, NEW if created within 7 days
  const isHot = (resource.clicks_count || 0) >= 350;
  const isNew = Boolean(
    resource.created_at &&
    Date.now() - new Date(resource.created_at).getTime() < 7 * 24 * 60 * 60 * 1000
  );

  return (
    <article className="resource-card group">
      <div className="resource-image">
        <ResourceThumbnail src={resource.thumbnail_url} alt={resource.title} />
        <div className="image-shade" aria-hidden="true" />

        {/* Badges and Category Row */}
        <div className="resource-badges-container">
          <span className={`resource-category ${categoryStyles[resource.category] || ''}`}>
            <span aria-hidden="true" />
            {resource.category}
          </span>

          {isHot && (
            <span className="resource-badge badge-hot" title="Lượt tải khủng">
              <Flame size={12} aria-hidden="true" />
              <span>HOT</span>
            </span>
          )}

          {isNew && !isHot && (
            <span className="resource-badge badge-new" title="Mới cập nhật trong 7 ngày">
              <Sparkles size={11} aria-hidden="true" />
              <span>MỚI</span>
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          type="button"
          onClick={handleToggleFavorite}
          className={`favorite-btn ${isFav ? 'is-favorited' : ''}`}
          aria-label={isFav ? `Bỏ lưu ${resource.title}` : `Lưu ${resource.title} vào mục yêu thích`}
          title={isFav ? 'Đã lưu yêu thích' : 'Lưu vào mục yêu thích'}
        >
          <Heart
            size={16}
            className={`transition-transform duration-200 ${isFav ? 'scale-110' : 'group-hover:scale-105'}`}
            fill={isFav ? '#f43f5e' : 'none'}
            stroke={isFav ? '#f43f5e' : 'currentColor'}
          />
        </button>

        <span className="image-corner" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="resource-body">
        <h3>{resource.title}</h3>
        <p>{resource.description || 'Tài nguyên chất lượng cao được tuyển chọn dành cho dự án của bạn.'}</p>
        <div className="resource-actions">
          <span className="resource-clicks">
            <MousePointerClick size={14} aria-hidden="true" />
            <span>{(resource.clicks_count || 0).toLocaleString('vi-VN')} lượt truy cập</span>
          </span>
          <Link
            href={`/resource/${resource.id}`}
            prefetch={false}
            className="resource-link"
            aria-label={`Lấy link: ${resource.title}`}
            onMouseEnter={() => prefetchLink4M(resource.target_link)}
            onFocus={() => prefetchLink4M(resource.target_link)}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              // Keep the sponsor flow inside the click gesture so mobile browsers allow it.
              window.open(affiliateLink, '_blank', 'noopener,noreferrer');
            }}
          >
            Lấy link <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default memo(ResourceCard);

'use client';

import React, { useState, useEffect, useMemo, useRef, useDeferredValue } from 'react';
import HeroSection from '@/components/HeroSection';
import FilterBar, { ResourceSort } from '@/components/FilterBar';
import ResourceGrid from '@/components/ResourceGrid';
import { Resource } from '@/lib/types';
import { DEFAULT_SITE_SETTINGS, fetchResources, getSiteSetting, processOrganicClicks } from '@/lib/db';
import { getFavoriteIds, FAVORITES_EVENT } from '@/lib/favorites';

function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLocaleLowerCase('vi-VN').trim();
}

export default function HomePage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [sort, setSort] = useState<ResourceSort>('default');
  const [affiliateLink, setAffiliateLink] = useState(DEFAULT_SITE_SETTINGS.affiliate_link);
  const [loadError, setLoadError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const deferredQuery = useDeferredValue(searchQuery);
  const resourcesRef = useRef<Resource[]>([]);

  // Keep ref updated for the 5-minute interval timer
  useEffect(() => {
    resourcesRef.current = resources;
  }, [resources]);

  // Load favorites from local storage on mount & listen to changes
  useEffect(() => {
    setSavedIds(getFavoriteIds());
    const handleFavChange = () => {
      setSavedIds(getFavoriteIds());
    };
    window.addEventListener(FAVORITES_EVENT, handleFavChange);
    return () => window.removeEventListener(FAVORITES_EVENT, handleFavChange);
  }, []);

  // Initial data load + immediate catch-up of organic click growth
  useEffect(() => {
    let cancelled = false;
    async function loadData() {
      try {
        setIsLoading(true);
        setLoadError(false);
        const [data, configuredAffiliate] = await Promise.all([
          fetchResources(false),
          getSiteSetting('affiliate_link').catch(() => DEFAULT_SITE_SETTINGS.affiliate_link),
        ]);
        if (cancelled) return;
        setAffiliateLink(configuredAffiliate || DEFAULT_SITE_SETTINGS.affiliate_link);

        // Process any organic clicks that occurred while away (up to 24h)
        const { updatedResources } = await processOrganicClicks(data);
        if (!cancelled) setResources(updatedResources);
      } catch (err) {
        console.error('Failed to load resources:', err);
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    loadData();
    return () => { cancelled = true; };
  }, [retryCount]);

  // Real-time 5-minute interval poller (100 - 200 random clicks/day distribution)
  useEffect(() => {
    const FIVE_MINUTES_MS = 5 * 60 * 1000;

    const intervalId = setInterval(async () => {
      if (document.hidden) return;
      if (resourcesRef.current && resourcesRef.current.length > 0) {
        try {
          const { updatedResources, addedClicks } = await processOrganicClicks(
            resourcesRef.current
          );
          if (addedClicks > 0) {
            setResources(updatedResources);
          }
        } catch (e) {
          console.warn('Real-time organic click update error:', e);
        }
      }
    }, FIVE_MINUTES_MS);

    return () => clearInterval(intervalId);
  }, []);

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'Tất cả': resources.length,
    };
    resources.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, [resources]);

  const searchIndex = useMemo(() => resources.map((resource) => ({ resource, text: normalizeSearch(`${resource.title} ${resource.description || ''} ${resource.category}`) })), [resources]);

  // Normalize once per resource, rather than on every keystroke.
  const filteredResources = useMemo(() => {
    const query = normalizeSearch(deferredQuery).replace(/\s+/g, ' ');
    const filtered = searchIndex.filter(({ resource: res, text }) => {
      const matchCategory =
        selectedCategory === 'Tất cả'
          ? true
          : selectedCategory === 'Đã lưu'
          ? savedIds.includes(res.id)
          : res.category === selectedCategory;

      const matchSearch = !query || text.includes(query);

      return matchCategory && matchSearch;
    }).map(({ resource }) => resource);

    if (sort === 'newest') filtered.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
    if (sort === 'popular') filtered.sort((a, b) => (b.clicks_count || 0) - (a.clicks_count || 0));
    if (sort === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    return filtered;
  }, [searchIndex, selectedCategory, savedIds, deferredQuery, sort]);

  const totalClicks = useMemo(() => {
    return resources.reduce((acc, curr) => acc + (curr.clicks_count || 0), 0);
  }, [resources]);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Live Stats */}
      <HeroSection
        totalLinks={resources.length}
        totalClicks={totalClicks}
        isLoading={isLoading}
        onCategorySelect={setSelectedCategory}
      />

      <section id="resources" className="library site-container" aria-labelledby="library-title">
        <div className="library-heading">
          <div>
            <span className="eyebrow">BỘ SƯU TẬP DUSITOOL</span>
            <h2 id="library-title">Khám phá tài nguyên<span>.</span></h2>
          </div>
          <p>Tìm cảm hứng. Chọn công cụ. Bắt đầu sáng tạo.</p>
        </div>

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          categoryCounts={categoryCounts}
          favoritesCount={savedIds.length}
          sort={sort}
          onSortChange={setSort}
        />

        <div className="results-meta">
          <p role="status" aria-live="polite">
            {isLoading ? (
              'Đang tải bộ sưu tập…'
            ) : loadError ? (
              'Chưa tải được tài nguyên'
            ) : (
              <>
                <strong>{filteredResources.length}</strong> tài nguyên
                {selectedCategory === 'Đã lưu'
                  ? ' trong mục yêu thích của bạn'
                  : selectedCategory !== 'Tất cả'
                  ? ` · ${selectedCategory}`
                  : ' dành cho bạn'}
                {deferredQuery.trim() ? ` · “${deferredQuery.trim()}”` : ''}
              </>
            )}
          </p>
          <span><span className="status-dot" /> Tuyển chọn bởi dusiTool</span>
        </div>

        {loadError ? (
          <div className="empty-state">
            <h3>Chưa thể tải bộ sưu tập</h3>
            <p>Kết nối có thể đang gián đoạn. Bạn thử tải lại nhé.</p>
            <button className="secondary-button" onClick={() => setRetryCount((count) => count + 1)}>
              Thử lại
            </button>
          </div>
        ) : (
          <ResourceGrid
            resources={filteredResources}
            isLoading={isLoading}
            affiliateLink={affiliateLink}
            isFavoritesTab={selectedCategory === 'Đã lưu'}
            onResetSearch={() => {
              setSearchQuery('');
              setSelectedCategory('Tất cả');
            }}
          />
        )}
      </section>
    </div>
  );
}

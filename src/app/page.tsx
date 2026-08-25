'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import HeroSection from '@/components/HeroSection';
import FilterBar from '@/components/FilterBar';
import ResourceGrid from '@/components/ResourceGrid';
import { Resource } from '@/lib/types';
import { fetchResources, processOrganicClicks } from '@/lib/db';

export default function HomePage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const resourcesRef = useRef<Resource[]>([]);

  // Keep ref updated for the 5-minute interval timer
  useEffect(() => {
    resourcesRef.current = resources;
  }, [resources]);

  // Initial data load + immediate catch-up of organic click growth
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const data = await fetchResources(false);

        // Process any organic clicks that occurred while away (up to 24h)
        const { updatedResources } = await processOrganicClicks(data);
        setResources(updatedResources);
      } catch (err) {
        console.error('Failed to load resources:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Real-time 5-minute interval poller (100 - 200 random clicks/day distribution)
  useEffect(() => {
    // 5 minutes in milliseconds
    const FIVE_MINUTES_MS = 5 * 60 * 1000;

    const intervalId = setInterval(async () => {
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

  // Filtered resources based on search and category
  const filteredResources = useMemo(() => {
    return resources.filter((res) => {
      const matchCategory =
        selectedCategory === 'Tất cả' || res.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        res.title.toLowerCase().includes(q) ||
        (res.description && res.description.toLowerCase().includes(q)) ||
        res.category.toLowerCase().includes(q);

      return matchCategory && matchSearch;
    });
  }, [resources, selectedCategory, searchQuery]);

  // Live update click count on UI
  const handleLinkClick = (id: string, newCount: number) => {
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, clicks_count: newCount } : r))
    );
  };

  const totalClicks = useMemo(() => {
    return resources.reduce((acc, curr) => acc + (curr.clicks_count || 0), 0);
  }, [resources]);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Live Stats */}
      <HeroSection
        totalLinks={resources.length}
        totalClicks={totalClicks}
      />

      {/* Filter and Search Controls */}
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        categoryCounts={categoryCounts}
      />

      {/* Resources Grid */}
      <ResourceGrid
        resources={filteredResources}
        isLoading={isLoading}
        onLinkClick={handleLinkClick}
        onResetSearch={() => {
          setSearchQuery('');
          setSelectedCategory('Tất cả');
        }}
      />
    </div>
  );
}

'use client';

const FAVORITES_KEY = 'dusitool_favorites_v1';
export const FAVORITES_EVENT = 'dusitool_favorites_updated';

export function getFavoriteIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Failed to parse favorites:', err);
    return [];
  }
}

export function isResourceFavorited(id: string): boolean {
  const ids = getFavoriteIds();
  return ids.includes(id);
}

export function toggleFavoriteId(id: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const ids = getFavoriteIds();
    const index = ids.indexOf(id);
    let isFav = false;
    if (index >= 0) {
      ids.splice(index, 1);
      isFav = false;
    } else {
      ids.unshift(id);
      isFav = true;
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent(FAVORITES_EVENT, { detail: { id, isFavorite: isFav, count: ids.length } }));
    return isFav;
  } catch (err) {
    console.warn('Failed to toggle favorite:', err);
    return false;
  }
}

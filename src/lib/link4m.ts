// Link4M API Service for URL Shortening and Link Bypassing

const LINK4M_API_KEY = process.env.LINK4M_API_KEY || process.env.NEXT_PUBLIC_LINK4M_API_KEY || '6a6842d3213c22654b09ede1';
const LINK4M_ENDPOINT = 'https://link4m.co/api-shorten/v2';

// In-memory cache for ultra-fast instant 0ms access
const memoryCache = new Map<string, string>();
const pendingRequests = new Map<string, Promise<string>>();
const scheduledPrefetches = new Set<string>();

const LOCAL_STORAGE_CACHE_KEY = 'dusitool_link4m_cache_v1';

// Read from localStorage cache (Client-side)
function getClientCache(url: string): string | null {
  if (typeof window === 'undefined') return memoryCache.get(url) || null;
  if (memoryCache.has(url)) return memoryCache.get(url)!;

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed[url]) {
        memoryCache.set(url, parsed[url]);
        return parsed[url];
      }
    }
  } catch (e) {
    console.warn('Error reading link4m localStorage cache:', e);
  }
  return null;
}

// Save to localStorage cache (Client-side)
function setClientCache(url: string, shortenedUrl: string) {
  memoryCache.set(url, shortenedUrl);
  if (typeof window === 'undefined') return;

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[url] = shortenedUrl;
    localStorage.setItem(LOCAL_STORAGE_CACHE_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.warn('Error saving link4m localStorage cache:', e);
  }
}

/**
 * Shorten target URL using Link4M API with caching and timeout
 */
export async function getShortenedLink(targetUrl: string): Promise<string> {
  const pending = pendingRequests.get(targetUrl);
  if (pending) return pending;
  const request = resolveShortenedLink(targetUrl);
  pendingRequests.set(targetUrl, request);
  try {
    return await request;
  } finally {
    pendingRequests.delete(targetUrl);
  }
}

async function resolveShortenedLink(targetUrl: string): Promise<string> {
  if (!targetUrl) return '';

  // 1. Check client & memory cache
  const cached = getClientCache(targetUrl);
  if (cached) {
    return cached;
  }

  // 2. Fetch from our Next.js backend route to avoid browser CORS and protect logic
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const res = await fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: targetUrl }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data.shortened_url) {
        setClientCache(targetUrl, data.shortened_url);
        return data.shortened_url;
      }
    }
  } catch (err) {
    console.warn('Backend shorten route failed or timed out, trying direct fetch:', err);
  }

  // 3. Direct fetch fallback if API route fails
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const apiUrl = `${LINK4M_ENDPOINT}?api=${LINK4M_API_KEY}&url=${encodeURIComponent(targetUrl)}`;
    const res = await fetch(apiUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data.status === 'success' && data.shortenedUrl) {
        setClientCache(targetUrl, data.shortenedUrl);
        return data.shortenedUrl;
      }
    }
  } catch (err) {
    console.warn('Direct Link4M API call failed or timed out:', err);
  }

  // 4. Fallback to original target link so user is never stuck
  return targetUrl;
}

/**
 * Pre-fetch and cache Link4M link in background (e.g. on card hover)
 */
export function prefetchLink4M(targetUrl: string) {
  if (!targetUrl || getClientCache(targetUrl) || pendingRequests.has(targetUrl) || scheduledPrefetches.has(targetUrl)) return;
  if (typeof navigator !== 'undefined' && (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  scheduledPrefetches.add(targetUrl);
  // Non-blocking background call
  setTimeout(() => {
    scheduledPrefetches.delete(targetUrl);
    getShortenedLink(targetUrl).catch(() => {});
  }, 100);
}

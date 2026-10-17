import { Resource, ResourceInput } from './types';
import { supabase, isSupabaseConfigured } from './supabase';

const DEFAULT_SEED_RESOURCES: Resource[] = [
  {
    id: '1a9e34c1-2b04-4c8d-93d1-583d73b00001',
    title: 'Adobe Photoshop 2024 Full Crack & AI Generative Fill',
    thumbnail_url: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=1200&auto=format&fit=crop',
    category: 'Tool Đồ Họa',
    target_link: 'https://google.com/search?q=photoshop+2024',
    description: 'Phiên bản Photoshop mới nhất tích hợp đầy đủ tính năng AI Generative Fill mượt mà, cài đặt 1 click.',
    is_active: true,
    clicks_count: 342,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: '2b9e34c1-2b04-4c8d-93d1-583d73b00002',
    title: 'Bộ Script Tự Động Hóa Auto Click & Macro Pro',
    thumbnail_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    category: 'Code/Script',
    target_link: 'https://google.com/search?q=autoclick+macro',
    description: 'Tổng hợp các đoạn mã Python và AutoHotkey hỗ trợ tự động hóa thao tác lặp lại cực nhanh.',
    is_active: true,
    clicks_count: 189,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
  },
  {
    id: '3c9e34c1-2b04-4c8d-93d1-583d73b00003',
    title: 'Kho 500+ UI Kit & Icon 3D Premium Cho Figma',
    thumbnail_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    category: 'Tài Nguyên Design',
    target_link: 'https://google.com/search?q=figma+ui+kit+3d',
    description: 'Gói tài nguyên thiết kế UI/UX đồ sộ với phong cách Glassmorphism và 3D Clay render tuyệt đẹp.',
    is_active: true,
    clicks_count: 512,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: '4d9e34c1-2b04-4c8d-93d1-583d73b00004',
    title: 'IDM - Internet Download Manager 6.42 Silent Install',
    thumbnail_url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    category: 'Tiện Ích',
    target_link: 'https://google.com/search?q=internet+download+manager',
    description: 'Phần mềm tăng tốc độ tải file số 1 thế giới, kích hoạt bản quyền vĩnh viễn không lo báo lỗi fake serial.',
    is_active: true,
    clicks_count: 780,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: '5e9e34c1-2b04-4c8d-93d1-583d73b00005',
    title: 'Source Code Web Portfolio Liquid Glass React & Next.js',
    thumbnail_url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    category: 'Code/Script',
    target_link: 'https://google.com/search?q=nextjs+portfolio+template',
    description: 'Mẫu giao diện web cá nhân phong cách kính lỏng siêu mượt, chuẩn SEO và Responsive 100%.',
    is_active: true,
    clicks_count: 264,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
  },
  {
    id: '6f9e34c1-2b04-4c8d-93d1-583d73b00006',
    title: 'CapCut Pro PC Full Preset & Hiệu Ứng Hot TikTok 2026',
    thumbnail_url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    category: 'Tool Đồ Họa',
    target_link: 'https://google.com/search?q=capcut+pro+pc',
    description: 'Bộ cài CapCut PC mở khóa toàn bộ tính năng VIP, kho hiệu ứng và chuyển cảnh bắt trend.',
    is_active: true,
    clicks_count: 945,
    created_at: new Date().toISOString(),
  },
];

const LOCAL_STORAGE_KEY = 'dusitool_resources_v1';

const getLocalStorageResources = (): Resource[] => {
  if (typeof window === 'undefined') return DEFAULT_SEED_RESOURCES;
  try {
    const item = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!item) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_SEED_RESOURCES));
      return DEFAULT_SEED_RESOURCES;
    }
    return JSON.parse(item);
  } catch (err) {
    console.error('Error reading localStorage resources:', err);
    return DEFAULT_SEED_RESOURCES;
  }
};

const saveLocalStorageResources = (resources: Resource[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(resources));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
};

// Fetch all resources
export async function fetchResources(includeInactive = false): Promise<Resource[]> {
  if (isSupabaseConfigured() && supabase) {
    let query = supabase.from('resources').select('*').order('created_at', { ascending: false });
    if (!includeInactive) {
      query = query.eq('is_active', true);
    }
    const { data, error } = await query;
    if (error) {
      console.warn('Supabase query error, using local fallback:', error.message);
      const localData = getLocalStorageResources();
      return includeInactive ? localData : localData.filter((r) => r.is_active);
    }
    return (data as Resource[]) || [];
  }

  const localData = getLocalStorageResources();
  return includeInactive ? localData : localData.filter((r) => r.is_active);
}

// Fetch single resource by ID
export async function fetchResourceById(id: string): Promise<Resource | null> {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .eq('id', id)
      .single();
    if (!error && data) {
      return data as Resource;
    }
    console.warn('Supabase fetchById failed, using local store:', error?.message);
  }

  const localData = getLocalStorageResources();
  return localData.find((r) => r.id === id) || null;
}

// Create new resource
export async function createResource(input: ResourceInput): Promise<Resource> {
  const newResource: Resource = {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: input.title,
    thumbnail_url: input.thumbnail_url || '/placeholder.svg',
    category: input.category,
    target_link: input.target_link,
    description: input.description || null,
    is_active: input.is_active ?? true,
    clicks_count: 0,
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.from('resources').insert([newResource]).select().single();
    if (!error && data) {
      return data as Resource;
    }
    console.warn('Supabase insert failed, saving to local store:', error?.message);
  }

  const current = getLocalStorageResources();
  const updated = [newResource, ...current];
  saveLocalStorageResources(updated);
  return newResource;
}

// Update existing resource
export async function updateResource(id: string, input: Partial<ResourceInput>): Promise<Resource> {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.from('resources').update(input).eq('id', id).select().single();
    if (!error && data) {
      return data as Resource;
    }
    console.warn('Supabase update failed, updating local store:', error?.message);
  }

  const current = getLocalStorageResources();
  let updatedResource: Resource | null = null;
  const updated = current.map((r) => {
    if (r.id === id) {
      updatedResource = { ...r, ...input };
      return updatedResource;
    }
    return r;
  });

  saveLocalStorageResources(updated);
  if (!updatedResource) throw new Error('Resource not found');
  return updatedResource;
}

// Delete resource
export async function deleteResource(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    const { error } = await supabase.from('resources').delete().eq('id', id);
    if (!error) return true;
    console.warn('Supabase delete failed, deleting from local store:', error.message);
  }

  const current = getLocalStorageResources();
  const updated = current.filter((r) => r.id !== id);
  saveLocalStorageResources(updated);
  return true;
}

// Increment clicks
export async function incrementClicks(id: string): Promise<number> {
  if (isSupabaseConfigured() && supabase) {
    const { error } = await supabase.rpc('increment_resource_clicks', { target_id: id });
    if (!error) {
      const { data } = await supabase.from('resources').select('clicks_count').eq('id', id).single();
      return data?.clicks_count || 1;
    }
    console.warn('Supabase RPC increment failed, updating locally:', error.message);
  }

  const current = getLocalStorageResources();
  let newCount = 1;
  const updated = current.map((r) => {
    if (r.id === id) {
      newCount = (r.clicks_count || 0) + 1;
      return { ...r, clicks_count: newCount };
    }
    return r;
  });
  saveLocalStorageResources(updated);
  return newCount;
}

// Upload file to Supabase storage bucket
export async function uploadThumbnailFile(file: File): Promise<string | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    const filePath = `thumbnails/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('resource-thumbnails')
      .upload(filePath, file, { cacheControl: '3600', upsert: true });

    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      return null;
    }

    const { data } = supabase.storage.from('resource-thumbnails').getPublicUrl(filePath);
    return data.publicUrl;
  } catch (err) {
    console.error('Thumbnail upload exception:', err);
    return null;
  }
}

// ============================================
// Site Settings (affiliate_link, facebook_url, tiktok_url, email_contact, etc.)
// ============================================
const SETTINGS_STORAGE_KEY = 'dusitool_settings_v1';

export const DEFAULT_SITE_SETTINGS: Record<string, string> = {
  affiliate_link: 'https://s.shopee.vn/2VrBy0TTiM',
  facebook_url: 'https://www.facebook.com/dusi146',
  tiktok_url: 'https://www.tiktok.com/@dusitool',
  email_contact: 'pdt.146@gmail.com',
  announcement_enabled: 'true',
  announcement_text: '🔥 Chào mừng bạn đến với dusiTool Hub — Tổng hợp phần mềm & tài nguyên tuyển chọn 2026!',
  announcement_link: '',
};

function getLocalSetting(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed[key] || null;
    }
  } catch (e) {
    console.warn('Error reading settings from localStorage:', e);
  }
  return null;
}

function saveLocalSetting(key: string, value: string) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[key] = value;
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.warn('Error saving settings to localStorage:', e);
  }
}

export async function getSiteSetting(key: string): Promise<string> {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', key)
      .single();
    if (!error && data) {
      return data.value;
    }
    console.warn('Supabase setting fetch failed:', error?.message);
  }

  const local = getLocalSetting(key);
  if (local) return local;

  return DEFAULT_SITE_SETTINGS[key] || '';
}

export async function getAllSiteSettings(): Promise<Record<string, string>> {
  const result: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };

  // Load from local storage
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        Object.assign(result, JSON.parse(raw));
      }
    } catch {}
  }

  // Load from Supabase if configured
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.from('site_settings').select('*');
    if (!error && data) {
      data.forEach((row: { key: string; value: string }) => {
        result[row.key] = row.value;
      });
    }
  }

  return result;
}

export async function updateSiteSetting(key: string, value: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    const { error } = await supabase
      .from('site_settings')
      .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (!error) {
      saveLocalSetting(key, value);
      return true;
    }
    console.warn('Supabase setting update failed:', error.message);
  }

  saveLocalSetting(key, value);
  return true;
}

export async function updateMultipleSiteSettings(settings: Record<string, string>): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    const rows = Object.entries(settings).map(([key, value]) => ({
      key,
      value,
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabase
      .from('site_settings')
      .upsert(rows, { onConflict: 'key' });

    if (error) {
      console.warn('Supabase batch settings update failed:', error.message);
    }
  }

  // Update local storage
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      Object.assign(parsed, settings);
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(parsed));
    } catch (e) {
      console.warn('Error saving settings to localStorage:', e);
    }
  }

  return true;
}

// ============================================
// Real-Time Organic Click Simulator Engine
// Target: 100 - 200 random clicks per 24 hours
// Frequency: Updates every 5 minutes (288 ticks/day)
// ============================================
const LAST_SIMULATION_KEY = 'dusitool_last_simulation_time';


export async function processOrganicClicks(resources: Resource[]): Promise<{
  updatedResources: Resource[];
  addedClicks: number;
}> {
  if (!resources || resources.length === 0) {
    return { updatedResources: resources, addedClicks: 0 };
  }

  const activeResources = resources.filter((r) => r.is_active);
  if (activeResources.length === 0) {
    return { updatedResources: resources, addedClicks: 0 };
  }

  const now = Date.now();
  const fiveMinMs = 5 * 60 * 1000;
  let lastTime = now - fiveMinMs;

  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LAST_SIMULATION_KEY);
      if (stored) {
        lastTime = parseInt(stored, 10);
      } else {
        localStorage.setItem(LAST_SIMULATION_KEY, now.toString());
      }
    } catch {}
  }

  const diffMs = now - lastTime;

  // If less than 5 minutes elapsed since last tick, do not increment
  if (diffMs < fiveMinMs) {
    return { updatedResources: resources, addedClicks: 0 };
  }

  // Calculate elapsed 5-minute ticks (capped at max 288 ticks = 24 hours)
  const intervalsElapsed = Math.min(288, Math.floor(diffMs / fiveMinMs));

  let totalNewClicks = 0;
  const resourceIncrements: Record<string, number> = {};

  for (let i = 0; i < intervalsElapsed; i++) {
    const slotTime = new Date(lastTime + (i + 1) * fiveMinMs);
    const hour = slotTime.getHours();

    // Peak traffic (08:00 - 23:00): ~70% chance of +1 click
    // Off-peak night (23:00 - 08:00): ~25% chance of +1 click
    // Total 24h: ~126 + 27 = ~153 clicks/day (range 100 - 200)
    const isPeakHour = hour >= 8 && hour < 23;
    const probability = isPeakHour ? 0.70 : 0.25;

    if (Math.random() < probability) {
      const randomIndex = Math.floor(Math.random() * activeResources.length);
      const targetRes = activeResources[randomIndex];
      resourceIncrements[targetRes.id] = (resourceIncrements[targetRes.id] || 0) + 1;
      totalNewClicks += 1;
    }
  }

  // Update last simulation timestamp
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(LAST_SIMULATION_KEY, now.toString());
    } catch {}
  }

  if (totalNewClicks === 0) {
    return { updatedResources: resources, addedClicks: 0 };
  }

  // Apply increments
  const updatedResources = resources.map((r) => {
    if (resourceIncrements[r.id]) {
      const newCount = (r.clicks_count || 0) + resourceIncrements[r.id];
      return { ...r, clicks_count: newCount };
    }
    return r;
  });

  saveLocalStorageResources(updatedResources);

  // Background sync with Supabase if configured
  if (isSupabaseConfigured() && supabase) {
    const client = supabase;
    Object.entries(resourceIncrements).forEach(async ([id, count]) => {
      for (let k = 0; k < count; k++) {
        try {
          await client.rpc('increment_resource_clicks', { target_id: id });
        } catch {}
      }
    });
  }

  return { updatedResources, addedClicks: totalNewClicks };
}


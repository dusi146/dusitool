export interface Resource {
  id: string;
  title: string;
  thumbnail_url: string;
  category: string;
  target_link: string;
  shortened_link?: string | null;
  description?: string | null;
  is_active: boolean;
  clicks_count: number;
  created_at: string;
}

export type ResourceInput = Omit<Resource, 'id' | 'created_at' | 'clicks_count'> & {
  clicks_count?: number;
};

export const CATEGORIES = [
  'Tất cả',
  'Tool Đồ Họa',
  'Code/Script',
  'Tài Nguyên Design',
  'Tiện Ích',
  'Khác',
] as const;

export type CategoryType = (typeof CATEGORIES)[number];

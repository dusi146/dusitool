'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Layers,
  CheckCircle,
  MousePointerClick,
  ArrowLeft,
  LogOut,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Link2,
  Save,
  Loader2,
  Settings2,
  Mail,
  Database,
  Flame,
  Megaphone,
} from 'lucide-react';
import { Resource, ResourceInput } from '@/lib/types';
import { isSupabaseConfigured } from '@/lib/supabase';
import {
  fetchResources,
  createResource,
  updateResource,
  deleteResource,
  getAllSiteSettings,
  updateMultipleSiteSettings,
  DEFAULT_SITE_SETTINGS,
} from '@/lib/db';
import AdminPasscodeModal from '@/components/AdminPasscodeModal';
import AdminResourceTable from '@/components/AdminResourceTable';
import ResourceModal from '@/components/ResourceModal';
import { toast } from 'sonner';

const AUTH_STORAGE_KEY = 'dusitool_admin_authed';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(true);

  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

  // Dynamic Site Settings (Affiliate, Social Links & Announcement Bar)
  const [settings, setSettings] = useState({
    affiliate_link: DEFAULT_SITE_SETTINGS.affiliate_link,
    facebook_url: DEFAULT_SITE_SETTINGS.facebook_url,
    tiktok_url: DEFAULT_SITE_SETTINGS.tiktok_url,
    email_contact: DEFAULT_SITE_SETTINGS.email_contact,
    announcement_enabled: DEFAULT_SITE_SETTINGS.announcement_enabled,
    announcement_text: DEFAULT_SITE_SETTINGS.announcement_text,
    announcement_link: DEFAULT_SITE_SETTINGS.announcement_link,
  });
  const [isSavingSettings, setIsSavingSettings] = useState<boolean>(false);

  useEffect(() => {
    try {
      const isAuthed = sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true';
      setIsAuthenticated(isAuthed);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAuthChecking(false);
    }
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    try {
      sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
    toast.info('Đã đăng xuất khỏi trang Quản trị.');
  };

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [data, siteSettings] = await Promise.all([
        fetchResources(true),
        getAllSiteSettings(),
      ]);
      setResources(data);
      setSettings({
        affiliate_link: siteSettings.affiliate_link || DEFAULT_SITE_SETTINGS.affiliate_link,
        facebook_url: siteSettings.facebook_url || DEFAULT_SITE_SETTINGS.facebook_url,
        tiktok_url: siteSettings.tiktok_url || DEFAULT_SITE_SETTINGS.tiktok_url,
        email_contact: siteSettings.email_contact || DEFAULT_SITE_SETTINGS.email_contact,
        announcement_enabled: siteSettings.announcement_enabled ?? DEFAULT_SITE_SETTINGS.announcement_enabled,
        announcement_text: siteSettings.announcement_text ?? DEFAULT_SITE_SETTINGS.announcement_text,
        announcement_link: siteSettings.announcement_link ?? DEFAULT_SITE_SETTINGS.announcement_link,
      });
    } catch (err) {
      console.error('Failed to load admin data:', err);
      toast.error('Lỗi khi tải dữ liệu.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    try {
      await updateMultipleSiteSettings({
        affiliate_link: settings.affiliate_link.trim(),
        facebook_url: settings.facebook_url.trim(),
        tiktok_url: settings.tiktok_url.trim(),
        email_contact: settings.email_contact.trim(),
        announcement_enabled: settings.announcement_enabled,
        announcement_text: settings.announcement_text.trim(),
        announcement_link: settings.announcement_link.trim(),
      });
      toast.success('Đã lưu toàn bộ cấu hình hệ thống & thông báo thành công!');
    } catch (err) {
      console.error(err);
      toast.error('Lỗi khi lưu cấu hình.');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const stats = useMemo(() => {
    const total = resources.length;
    const active = resources.filter((r) => r.is_active).length;
    const totalClicks = resources.reduce((acc, curr) => acc + (curr.clicks_count || 0), 0);
    return { total, active, totalClicks };
  }, [resources]);

  const handleAddNew = () => {
    setEditingResource(null);
    setIsModalOpen(true);
  };

  const handleEdit = (resource: Resource) => {
    setEditingResource(resource);
    setIsModalOpen(true);
  };

  const handleSave = async (data: ResourceInput, id?: string) => {
    if (id) {
      const updated = await updateResource(id, data);
      setResources((prev) => prev.map((r) => (r.id === id ? updated : r)));
    } else {
      const created = await createResource(data);
      setResources((prev) => [created, ...prev]);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteResource(id);
      setResources((prev) => prev.filter((r) => r.id !== id));
      toast.success('Đã xóa tài nguyên thành công.');
    } catch (err) {
      console.error(err);
      toast.error('Lỗi khi xóa tài nguyên.');
    }
  };

  const handleToggleStatus = async (resource: Resource) => {
    try {
      const updated = await updateResource(resource.id, {
        is_active: !resource.is_active,
      });
      setResources((prev) =>
        prev.map((r) => (r.id === resource.id ? updated : r))
      );
      toast.success(
        updated.is_active
          ? `Đã kích hoạt: ${resource.title}`
          : `Đã ẩn: ${resource.title}`
      );
    } catch (err) {
      console.error(err);
      toast.error('Lỗi khi thay đổi trạng thái.');
    }
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminPasscodeModal onSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-400/30">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  Bảng Điều Khiển Quản Trị
                </h1>
                {isSupabaseConfigured() ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Cloud Database: Đã kết nối
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Lưu trữ Local (Chưa nạp Supabase trên Vercel)
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Quản lý kho link, cấu hình mạng xã hội (FB, TikTok) và link Affiliate.
              </p>
            </div>

          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <Link
            href="/"
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-300 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white transition-all flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Trang Chủ</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              title="Làm mới dữ liệu"
              className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-cyan-300 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-red-300 bg-red-950/50 border border-red-500/30 hover:bg-red-900/60 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng Xuất</span>
            </button>
          </div>
        </div>
      </div>

      {/* SYSTEM CONFIGURATION: Affiliate & Social Links (Facebook, TikTok, Email) */}
      <form onSubmit={handleSaveSettings} className="p-5 sm:p-7 rounded-3xl liquid-glass border border-cyan-500/20 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400">
              <Settings2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">Cấu Hình Hệ Thống & Kênh Liên Hệ</h2>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Tự động đồng bộ ra Footer, trang trung gian tải link và luồng Affiliate.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSavingSettings}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer disabled:opacity-50 shrink-0"
          >
            {isSavingSettings ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>Lưu Tất Cả Cấu Hình</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* 1. Affiliate Shopee Link */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-amber-400" />
              Link Affiliate Shopee (Bào đơn tự động)
            </label>
            <input
              type="url"
              value={settings.affiliate_link}
              onChange={(e) => setSettings({ ...settings, affiliate_link: e.target.value })}
              placeholder="https://s.shopee.vn/..."
              className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-amber-400/60 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
            />
          </div>

          {/* 2. Facebook URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-blue-300 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Link Facebook Cá Nhân / Fanpage
            </label>
            <input
              type="url"
              value={settings.facebook_url}
              onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
              placeholder="https://www.facebook.com/dusi146"
              className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-blue-400/60 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
            />
          </div>

          {/* 3. TikTok URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-pink-300 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-pink-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
              Tài Khoản / Kênh TikTok
            </label>
            <input
              type="text"
              value={settings.tiktok_url}
              onChange={(e) => setSettings({ ...settings, tiktok_url: e.target.value })}
              placeholder="@dusitool hoặc https://www.tiktok.com/@dusitool"
              className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-pink-400/60 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
            />
          </div>

          {/* 4. Email Support */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              Email Liên Hệ & Hỗ Trợ
            </label>
            <input
              type="email"
              value={settings.email_contact}
              onChange={(e) => setSettings({ ...settings, email_contact: e.target.value })}
              placeholder="pdt.146@gmail.com"
              className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-cyan-400/60 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
            />
          </div>

          {/* 5. Announcement Bar Section */}
          <div className="md:col-span-2 pt-4 border-t border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-orange-300 flex items-center gap-1.5 cursor-pointer">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                Thanh Thông Báo Ghim Đầu Trang (Announcement Bar)
              </label>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.announcement_enabled === 'true'}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      announcement_enabled: e.target.checked ? 'true' : 'false',
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
                <span className="ml-2 text-[11px] font-bold text-slate-300">
                  {settings.announcement_enabled === 'true' ? 'Đang Bật' : 'Đang Tắt'}
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <span className="text-[11px] text-slate-400">Nội dung thông báo hiển thị:</span>
                <input
                  type="text"
                  value={settings.announcement_text}
                  onChange={(e) => setSettings({ ...settings, announcement_text: e.target.value })}
                  placeholder="🔥 Mới cập nhật bộ Tool Đồ Họa & Code VIP 2026..."
                  className="w-full px-3.5 py-2 bg-white/[0.04] border border-white/[0.1] focus:border-orange-400/60 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <span className="text-[11px] text-slate-400">Link liên kết khi bấm vào (tùy chọn):</span>
                <input
                  type="text"
                  value={settings.announcement_link}
                  onChange={(e) => setSettings({ ...settings, announcement_link: e.target.value })}
                  placeholder="/#resources hoặc https://..."
                  className="w-full px-3.5 py-2 bg-white/[0.04] border border-white/[0.1] focus:border-orange-400/60 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
        <div className="p-5 sm:p-6 rounded-2xl liquid-glass border border-white/[0.08]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Tổng Link</span>
            <div className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">{stats.total}</span>
            <span className="text-[10px] sm:text-xs text-slate-400">tài nguyên</span>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl liquid-glass border border-white/[0.08]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Đang Hoạt Động</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">{stats.active}</span>
            <span className="text-[10px] sm:text-xs text-emerald-400 font-bold">
              ({stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 100}%)
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl liquid-glass border border-white/[0.08]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Lượt Click</span>
            <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-400">
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">{stats.totalClicks.toLocaleString()}</span>
            <span className="text-[10px] sm:text-xs text-purple-400">click</span>
          </div>
        </div>
      </div>

      {/* Resource Table */}
      <AdminResourceTable
        resources={resources}
        onAddNew={handleAddNew}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />

      {/* Resource Modal */}
      <ResourceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingResource={editingResource}
      />
    </div>
  );
}

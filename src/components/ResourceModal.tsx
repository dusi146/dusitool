'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useDialogFocus } from '@/lib/useDialogFocus';
import {
  X,
  Upload,
  Link2,
  Image as ImageIcon,
  Save,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { Resource, ResourceInput, CATEGORIES } from '@/lib/types';
import { uploadThumbnailFile } from '@/lib/db';
import { toast } from 'sonner';

interface ResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (resourceData: ResourceInput, id?: string) => Promise<void>;
  editingResource?: Resource | null;
}

export default function ResourceModal({
  isOpen,
  onClose,
  onSave,
  editingResource,
}: ResourceModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>('Tool Đồ Họa');
  const [targetLink, setTargetLink] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [thumbnailMode, setThumbnailMode] = useState<'url' | 'upload'>('url');
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useDialogFocus(isOpen, onClose);

  useEffect(() => {
    if (editingResource) {
      setTitle(editingResource.title);
      setCategory(editingResource.category);
      setTargetLink(editingResource.target_link);
      setDescription(editingResource.description || '');
      setThumbnailUrl(editingResource.thumbnail_url);
      setIsActive(editingResource.is_active);
    } else {
      setTitle('');
      setCategory('Tool Đồ Họa');
      setTargetLink('');
      setDescription('');
      setThumbnailUrl('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop');
      setIsActive(true);
    }
  }, [editingResource, isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chọn file hình ảnh hợp lệ (PNG, JPG, WebP).');
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading('Đang tải ảnh lên Supabase Storage...');

    try {
      const publicUrl = await uploadThumbnailFile(file);
      if (publicUrl) {
        setThumbnailUrl(publicUrl);
        toast.success('Tải ảnh thumbnail thành công!', { id: toastId });
      } else {
        const localUrl = URL.createObjectURL(file);
        setThumbnailUrl(localUrl);
        toast.info('Đã lưu ảnh xem trước cục bộ.', { id: toastId });
      }
    } catch (err) {
      console.error(err);
      toast.error('Lỗi khi tải ảnh lên.', { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error('Vui lòng nhập tên công cụ / tài nguyên.');
      return;
    }
    if (!targetLink.trim()) {
      toast.error('Vui lòng nhập link đích.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: ResourceInput = {
        title: title.trim(),
        category,
        target_link: targetLink.trim(),
        description: description.trim() || null,
        thumbnail_url: thumbnailUrl.trim() || '/placeholder.svg',
        is_active: isActive,
      };

      await onSave(payload, editingResource?.id);
      toast.success(
        editingResource ? 'Cập nhật tài nguyên thành công!' : 'Đã thêm tài nguyên mới thành công!'
      );
      onClose();
    } catch (err) {
      console.error('Submit error:', err);
      toast.error('Có lỗi xảy ra khi lưu tài nguyên.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-2xl overflow-y-auto">
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="resource-dialog-title" tabIndex={-1}
        className="enter-view w-full max-w-2xl my-auto rounded-3xl liquid-glass border border-white/15 shadow-2xl relative overflow-hidden bg-slate-950/95"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-400/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 id="resource-dialog-title" className="text-base sm:text-xl font-bold text-white">
                {editingResource ? 'Chỉnh Sửa Tài Nguyên' : 'Thêm Link / Tài Nguyên Mới'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Hiển thị tài nguyên lên dusiTool Hub.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Đóng biểu mẫu tài nguyên"
            className="icon-button text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Title */}
          <div>
            <label htmlFor="resource-title" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Tên Công Cụ / Tài Nguyên <span className="text-cyan-400">*</span>
            </label>
            <input
              id="resource-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Adobe Photoshop 2024 Full Crack, Auto Click Pro..."
              className="w-full px-3.5 sm:px-4 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-cyan-400/70 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-medium"
            />
          </div>

          {/* Category & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="resource-category" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Danh Mục <span className="text-cyan-400">*</span>
              </label>
              <select
                id="resource-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 sm:px-4 py-2.5 bg-slate-900 border border-white/[0.1] focus:border-cyan-400/70 rounded-xl text-white text-xs sm:text-sm focus:outline-none transition-all font-medium cursor-pointer"
              >
                {CATEGORIES.filter((c) => c !== 'Tất cả').map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900 text-white">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Trạng Thái Hiển Thị
              </label>
              <div className="flex items-center gap-3 pt-1.5">
                <button
                  type="button"
                  onClick={() => setIsActive(!isActive)}
                  role="switch"
                  aria-checked={isActive}
                  aria-label="Hiển thị tài nguyên"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    isActive ? 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      isActive ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-xs sm:text-sm font-semibold text-slate-300">
                  {isActive ? 'Đang kích hoạt (Hiện)' : 'Tạm ẩn'}
                </span>
              </div>
            </div>
          </div>

          {/* Target Link */}
          <div>
            <label htmlFor="resource-target" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Link Đích / Link Vượt Rút Gọn <span className="text-cyan-400">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Link2 className="w-4 h-4 text-cyan-400" />
              </div>
              <input
                id="resource-target"
                type="url"
                required
                value={targetLink}
                onChange={(e) => setTargetLink(e.target.value)}
                placeholder="https://..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-cyan-400/70 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="resource-description" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Mô Tả Ngắn
            </label>
            <textarea
              id="resource-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tóm tắt công dụng, tính năng nổi bật hoặc lưu ý..."
              className="w-full px-3.5 sm:px-4 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-cyan-400/70 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all resize-none font-medium"
            />
          </div>

          {/* Thumbnail Section */}
          <div>
            <div className="flex flex-wrap gap-2 items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Ảnh Thumbnail (16:9)
              </label>
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setThumbnailMode('url')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                    thumbnailMode === 'url'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Link URL
                </button>
                <button
                  type="button"
                  onClick={() => setThumbnailMode('upload')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                    thumbnailMode === 'upload'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Tải file lên
                </button>
              </div>
            </div>

            {thumbnailMode === 'url' ? (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <ImageIcon className="w-4 h-4 text-purple-400" />
                </div>
                <input
                  type="url"
                  aria-label="Đường dẫn ảnh tài nguyên"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/... hoặc link ảnh bất kỳ"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/[0.1] focus:border-cyan-400/70 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-all font-mono"
                />
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 py-3 px-4 border border-dashed border-cyan-400/40 hover:border-cyan-400 bg-cyan-950/20 hover:bg-cyan-950/40 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm text-cyan-300 transition-all cursor-pointer font-semibold"
                >
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                  ) : (
                    <Upload className="w-4 h-4 text-cyan-400" />
                  )}
                  <span>{isUploading ? 'Đang tải lên...' : 'Chọn ảnh từ thiết bị (PNG, JPG)'}</span>
                </button>
              </div>
            )}

            {/* Thumbnail Live Preview */}
            {thumbnailUrl && (
              <div className="mt-3 relative aspect-video w-36 sm:w-48 rounded-xl overflow-hidden border border-white/10 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbnailUrl}
                  alt="Preview"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder.svg';
                  }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/75 rounded text-[9px] text-cyan-300 font-bold backdrop-blur">
                  Preview
                </span>
              </div>
            )}
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              Hủy Bỏ
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white bg-gradient-to-r from-cyan-500 via-teal-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center gap-2 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{editingResource ? 'Lưu Thay Đổi' : 'Tạo Tài Nguyên'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

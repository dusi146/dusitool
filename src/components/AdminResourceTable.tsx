'use client';

import React, { useState } from 'react';
import {
  Edit3,
  Trash2,
  ExternalLink,
  Eye,
  EyeOff,
  MousePointerClick,
  Plus,
  Search,
  CheckCircle,
  AlertTriangle,
  Tag,
  Calendar,
} from 'lucide-react';
import { Resource } from '@/lib/types';
import { useDialogFocus } from '@/lib/useDialogFocus';

interface AdminResourceTableProps {
  resources: Resource[];
  onAddNew: () => void;
  onEdit: (resource: Resource) => void;
  onDelete: (id: string) => Promise<void>;
  onToggleStatus: (resource: Resource) => Promise<void>;
}

export default function AdminResourceTable({
  resources,
  onAddNew,
  onEdit,
  onDelete,
  onToggleStatus,
}: AdminResourceTableProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const deleteDialogRef = useDialogFocus(Boolean(deleteTargetId), () => setDeleteTargetId(null));

  const filtered = resources.filter((r) => {
    const matchSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase()) ||
      r.target_link.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'All' || r.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const categories = ['All', ...Array.from(new Set(resources.map((r) => r.category)))];

  return (
    <div className="space-y-4">
      {/* Table Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl liquid-glass">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm link..."
            aria-label="Tìm kiếm link quản trị"
            className="w-full pl-10 pr-4 py-2 bg-white/[0.04] border border-white/[0.08] rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/60 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* Category Filter */}
          <select
            aria-label="Lọc danh mục quản trị"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-slate-900 border border-white/[0.1] rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400/60 font-medium cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c} className="bg-slate-900">
                {c === 'All' ? 'Tất cả danh mục' : c}
              </option>
            ))}
          </select>

          {/* Add New Button */}
          <button
            onClick={onAddNew}
            className="px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-cyan-500 via-teal-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Link Mới</span>
          </button>
        </div>
      </div>

      {/* MOBILE CARDS VIEW (Visible on mobile screens < md) */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-400 liquid-glass rounded-2xl">
            Không tìm thấy link nào phù hợp.
          </div>
        ) : (
          filtered.map((res) => (
            <div
              key={res.id}
              className="p-4 rounded-2xl liquid-glass border border-white/[0.08] space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="relative aspect-video w-20 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={res.thumbnail_url || '/placeholder.svg'}
                    alt={res.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder.svg';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate">{res.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/5 border border-white/10 text-cyan-300">
                      {res.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <MousePointerClick className="w-3 h-3 text-cyan-400" />
                      {res.clicks_count} clicks
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                <button
                  onClick={() => onToggleStatus(res)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold ${
                    res.is_active
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-700/40 text-slate-400 border border-slate-600/30'
                  }`}
                >
                  {res.is_active ? <Eye className="w-3 h-3 text-emerald-400" /> : <EyeOff className="w-3 h-3" />}
                  <span>{res.is_active ? 'Hiển thị' : 'Tạm ẩn'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <a
                    href={res.target_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 text-cyan-300 hover:bg-cyan-500/20"
                    title="Mở link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => onEdit(res)}
                    className="p-2 rounded-lg bg-white/5 text-slate-200 hover:text-cyan-300 hover:bg-cyan-500/20"
                    title="Sửa"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteTargetId(res.id)}
                    className="p-2 rounded-lg bg-white/5 text-red-400 hover:bg-red-500/20"
                    title="Xóa"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* DESKTOP TABLE VIEW (Visible on >= md) */}
      <div className="hidden md:block rounded-2xl liquid-glass overflow-hidden border border-white/[0.08]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.02] text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Tài Nguyên</th>
                <th className="py-3.5 px-4">Danh Mục</th>
                <th className="py-3.5 px-4">Link Đích</th>
                <th className="py-3.5 px-4 text-center">Lượt Click</th>
                <th className="py-3.5 px-4 text-center">Trạng Thái</th>
                <th className="py-3.5 px-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    Không tìm thấy link nào phù hợp.
                  </td>
                </tr>
              ) : (
                filtered.map((res) => (
                  <tr
                    key={res.id}
                    className="hover:bg-white/[0.03] transition-colors group"
                  >
                    {/* Thumbnail + Title */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative aspect-video w-16 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-900">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={res.thumbnail_url || '/placeholder.svg'}
                            alt={res.title}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/placeholder.svg';
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="max-w-[200px] sm:max-w-xs truncate">
                          <p className="font-bold text-white truncate group-hover:text-cyan-300 transition-colors">
                            {res.title}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            {res.description || 'Không có mô tả'}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/[0.08] text-slate-300">
                        {res.category}
                      </span>
                    </td>

                    {/* Target Link */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <a
                        href={res.target_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono text-xs max-w-[180px] truncate"
                      >
                        <span className="truncate">{res.target_link}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </td>

                    {/* Clicks */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/[0.04] text-slate-300 font-bold">
                        <MousePointerClick className="w-3 h-3 text-cyan-400" />
                        {res.clicks_count}
                      </span>
                    </td>

                    {/* Status Toggle */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => onToggleStatus(res)}
                        title={res.is_active ? 'Bấm để ẩn' : 'Bấm để hiện'}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          res.is_active
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-slate-700/40 text-slate-400 border border-slate-600/30'
                        }`}
                      >
                        {res.is_active ? (
                          <>
                            <Eye className="w-3 h-3 text-emerald-400" />
                            <span>Hiển thị</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3 text-slate-400" />
                            <span>Ẩn</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => onEdit(res)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors cursor-pointer"
                          title="Chỉnh sửa link"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTargetId(res.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                          title="Xóa link"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-2xl">
          <div ref={deleteDialogRef} role="alertdialog" aria-modal="true" aria-labelledby="delete-dialog-title" tabIndex={-1} className="w-full max-w-sm p-6 rounded-3xl liquid-glass border border-red-500/40 bg-slate-950/95 text-center space-y-4 shadow-2xl">
            <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-2xl bg-red-500/15 border border-red-500/30 text-red-400">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div>
              <h3 id="delete-dialog-title" className="text-base font-bold text-white">Xác nhận xóa tài nguyên?</h3>
              <p className="text-xs text-slate-400 mt-1">
                Thao tác này sẽ xóa link vĩnh viễn khỏi danh sách và không thể khôi phục.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                onClick={async () => {
                  await onDelete(deleteTargetId);
                  setDeleteTargetId(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 transition-colors shadow-lg cursor-pointer"
              >
                Xóa ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

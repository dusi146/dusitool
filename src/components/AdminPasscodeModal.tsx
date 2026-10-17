'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDialogFocus } from '@/lib/useDialogFocus';
import { Lock, ShieldCheck, KeyRound, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { isSupabaseConfigured } from '@/lib/supabase';

interface AdminPasscodeModalProps {
  onSuccess: () => void;
}

export default function AdminPasscodeModal({ onSuccess }: AdminPasscodeModalProps) {
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isError, setIsError] = useState(false);
  const dialogRef = useDialogFocus(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim() || isVerifying) return;

    setIsVerifying(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success('Xác thực quản trị viên thành công!');
        onSuccess();
      } else {
        setIsError(true);
        toast.error(data.message || 'Mã bảo mật không chính xác.');
        setTimeout(() => setIsError(false), 600);
      }
    } catch (err) {
      // Fallback in offline / local storage mode if API fails
      const fallbackCode = process.env.NEXT_PUBLIC_ADMIN_PASSCODE || 'dusiTool2026';
      if (passcode.trim() === fallbackCode) {
        toast.success('Xác thực thành công!');
        onSuccess();
      } else {
        setIsError(true);
        toast.error('Mã bảo mật không chính xác.');
        setTimeout(() => setIsError(false), 600);
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title" tabIndex={-1}
        className="enter-view w-full max-w-md p-6 sm:p-8 rounded-3xl liquid-glass border border-white/10 shadow-2xl relative overflow-hidden max-h-[calc(100dvh-32px)] overflow-y-auto"
      >
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center relative z-10">
          <div className="mx-auto w-14 h-14 mb-4 flex items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.3)]">
            <Lock className="w-7 h-7" />
          </div>

          <h2 id="admin-dialog-title" className="text-xl sm:text-2xl font-extrabold text-white mb-1.5 tracking-tight">
            Khu Vực Quản Trị
          </h2>
          <p className="text-xs text-slate-400 mb-6">
            Nhập mã bảo vệ bí mật để đăng nhập bảng điều khiển dusiTool.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                aria-label="Mã bảo mật quản trị"
                aria-invalid={isError}
                autoComplete="current-password"
                type={showPassword ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••••••"
                autoFocus
                disabled={isVerifying}
                className="w-full pl-10 pr-11 py-3 bg-white/[0.04] border border-white/[0.1] focus:border-cyan-500/60 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none transition-all shadow-inner tracking-wider"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                title={showPassword ? 'Ẩn mã' : 'Hiện mã'}
                aria-label={showPassword ? 'Ẩn mã' : 'Hiện mã'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isVerifying || !passcode.trim()}
              className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-teal-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang kiểm tra...</span>
                </>
              ) : (
                <>
                  <span>Mở Khóa Quản Trị</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          <Link href="/" className="mt-3 inline-flex min-h-[44px] items-center text-xs text-slate-400 hover:text-cyan-200">Quay về trang chủ</Link>

          <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-col items-center gap-2 text-center">
            {isSupabaseConfigured() ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Cloud Database: Đã kết nối Supabase
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Lưu trữ Local (Chưa nạp Supabase trên Vercel)
              </span>
            )}
            <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Bảo mật hệ thống dusiTool Admin Engine</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


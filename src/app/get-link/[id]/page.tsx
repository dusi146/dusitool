'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  ShieldCheck,
  Zap,
  ArrowLeft,
  Loader2,
  Tag,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { Resource } from '@/lib/types';
import { fetchResourceById, getSiteSetting, incrementClicks } from '@/lib/db';
import { getShortenedLink, prefetchLink4M } from '@/lib/link4m';
import { toast } from 'sonner';

export default function GetLinkPage({ params }: { params: { id: string } }) {
  const [resource, setResource] = useState<Resource | null>(null);
  const [affiliateLink, setAffiliateLink] = useState<string>('https://s.shopee.vn/2VrBy0TTiM');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);
  const [affTriggered, setAffTriggered] = useState<boolean>(false);
  const hasTriggeredAff = useRef(false);

  // 1. Load resource data & affiliate link
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const [resData, affUrl] = await Promise.all([
          fetchResourceById(params.id),
          getSiteSetting('affiliate_link'),
        ]);

        if (resData) {
          setResource(resData);
          // Pre-fetch Link4M in background for instant 0ms response
          prefetchLink4M(resData.target_link);
        }
        if (affUrl) {
          setAffiliateLink(affUrl);
        }
      } catch (err) {
        console.error('Error loading get-link page data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [params.id]);

  // 2. Automatically trigger Shopee affiliate link on entry (to bounce to Shopee app on mobile)
  useEffect(() => {
    if (!isLoading && affiliateLink && !hasTriggeredAff.current) {
      hasTriggeredAff.current = true;
      setAffTriggered(true);

      // Trigger app deeplink / affiliate in background via hidden intent anchor
      try {
        const linkElem = document.createElement('a');
        linkElem.href = affiliateLink;
        linkElem.target = '_blank';
        linkElem.rel = 'noopener noreferrer';
        document.body.appendChild(linkElem);
        linkElem.click();
        document.body.removeChild(linkElem);
      } catch (e) {
        console.warn('Auto aff trigger exception:', e);
      }
    }
  }, [isLoading, affiliateLink]);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Tool Đồ Họa':
        return 'from-cyan-500/25 to-blue-500/15 text-cyan-200 border-cyan-400/40';
      case 'Code/Script':
        return 'from-emerald-500/25 to-teal-500/15 text-emerald-200 border-emerald-400/40';
      case 'Tài Nguyên Design':
        return 'from-purple-500/25 to-pink-500/15 text-purple-200 border-purple-400/40';
      case 'Tiện Ích':
        return 'from-amber-500/25 to-orange-500/15 text-amber-200 border-amber-400/40';
      default:
        return 'from-slate-500/25 to-slate-600/15 text-slate-200 border-slate-400/40';
    }
  };

  // 3. User clicks "Tiến Hành Tiếp Tục Vượt Link" -> redirect to Link4M
  const handleContinueToLink4M = async () => {
    if (!resource || isRedirecting) return;
    setIsRedirecting(true);

    const toastId = `redirect-${resource.id}`;
    toast.loading('Đang khởi tạo cổng vượt link Link4M...', { id: toastId });

    // Increment click count
    incrementClicks(resource.id).catch(() => {});

    try {
      // Shorten target URL using Link4M API key
      const finalLink = await getShortenedLink(resource.target_link);
      toast.success('Đang chuyển hướng sang Link4M...', {
        id: toastId,
        icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
        duration: 2000,
      });

      // Redirect directly to the shortened Link4M link
      setTimeout(() => {
        window.location.href = finalLink;
      }, 400);
    } catch (err) {
      console.error('Failed to get shortened link:', err);
      window.location.href = resource.target_link;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 px-4">
        <div className="w-10 h-10 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-slate-400 animate-pulse">
          Đang tải thông tin tài nguyên...
        </p>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 inline-block">
          <Lock className="w-8 h-8 mx-auto" />
        </div>
        <h2 className="text-lg font-bold text-white">Không tìm thấy tài nguyên</h2>
        <p className="text-xs text-slate-400">
          Liên kết có thể đã hết hạn hoặc không còn tồn tại.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về trang chủ</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-12 space-y-6 sm:space-y-8">
      {/* Hidden iframe to ensure app deeplink & affiliate cookies trigger seamlessly */}
      <iframe
        src={affiliateLink}
        className="hidden w-0 h-0 border-0 pointer-events-none"
        tabIndex={-1}
        aria-hidden="true"
      />

      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại dusiTool</span>
        </Link>

        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Kiểm duyệt 100% Sạch</span>
        </span>
      </div>

      {/* Main Glass Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl liquid-glass border border-white/[0.1] shadow-[0_16px_50px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        {/* Resource 16:9 Thumbnail */}
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-950 border-b border-white/[0.08]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resource.thumbnail_url || '/placeholder.svg'}
            alt={resource.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none" />

          {/* Category Chip */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-2xl border bg-gradient-to-r ${getCategoryColor(
                resource.category
              )}`}
            >
              <Tag className="w-3 h-3" />
              {resource.category}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Title & Description */}
          <div className="space-y-2 text-left">
            <h1 className="text-lg sm:text-2xl font-black text-white leading-snug">
              {resource.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {resource.description || 'Tài nguyên chất lượng cao đã được tuyển chọn và kiểm duyệt an toàn.'}
            </p>
          </div>

          {/* Flow Stepper Card */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-white/[0.06] pb-2">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                Tiến Trình Mở Khóa Tải Về
              </span>
              <span className="text-[10px] text-slate-500">2 Bước Tự Động</span>
            </div>

            {/* Step 1 */}
            <div className="flex items-start gap-2.5 text-xs">
              <div className="p-1 rounded-full bg-orange-500/20 text-orange-400 shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 text-slate-300">
                <div className="font-semibold text-white flex items-center justify-between">
                  <span>Bước 1: Kích hoạt liên kết Shopee</span>
                  <a
                    href={affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-orange-400 hover:underline flex items-center gap-0.5"
                  >
                    <span>Mở app Shopee</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Đã kích hoạt ưu đãi Shopee. Cảm ơn bạn đã ủng hộ duy trì hệ thống dusiTool!
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-2.5 text-xs">
              <div className="p-1 rounded-full bg-cyan-500/20 text-cyan-400 shrink-0 mt-0.5">
                <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              </div>
              <div className="flex-1 text-slate-300">
                <div className="font-semibold text-cyan-300">
                  Bước 2: Bấm nút bên dưới để vượt Link4M
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Cam kết vượt link duy nhất 1 lần là vào thẳng link gốc tốc độ cao.
                </p>
              </div>
            </div>
          </div>

          {/* MAIN PROMINENT CTA BUTTON */}
          <div className="pt-2">
            <button
              onClick={handleContinueToLink4M}
              disabled={isRedirecting}
              className="relative w-full group/btn overflow-hidden rounded-2xl p-[1.5px] font-bold text-sm sm:text-base shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] active:scale-[0.98] transition-all duration-300 cursor-pointer disabled:opacity-70"
            >
              {/* Pulsing Neon Gradient Glow */}
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 rounded-2xl animate-pulse group-hover/btn:opacity-100 opacity-90 transition-opacity" />

              <div className="relative px-6 py-4 rounded-2xl bg-slate-950/90 group-hover/btn:bg-slate-900/80 backdrop-blur-2xl flex items-center justify-center gap-2.5 transition-all">
                {isRedirecting ? (
                  <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
                ) : (
                  <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/30 group-hover/btn:scale-110 group-hover/btn:rotate-12 transition-transform" />
                )}
                <span className="text-white group-hover/btn:text-cyan-100 font-extrabold tracking-wide text-sm sm:text-base">
                  {isRedirecting ? 'Đang Chuyển Hướng...' : 'Tiến Hành Tiếp Tục Vượt Link'}
                </span>
                <ExternalLink className="w-4 h-4 text-cyan-400 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

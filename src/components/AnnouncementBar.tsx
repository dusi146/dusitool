'use client';

import React, { useState, useEffect } from 'react';
import { Flame, X, ArrowRight } from 'lucide-react';
import { getSiteSetting, DEFAULT_SITE_SETTINGS } from '@/lib/db';

const DISMISSED_KEY = 'dusitool_announcement_dismissed';

export default function AnnouncementBar() {
  const [enabled, setEnabled] = useState<boolean>(false);
  const [text, setText] = useState<string>('');
  const [link, setLink] = useState<string>('');
  const [isDismissed, setIsDismissed] = useState<boolean>(true); // start hidden to avoid layout shift

  useEffect(() => {
    let cancelled = false;

    async function loadAnnouncement() {
      try {
        // Check if user previously dismissed in this browser session
        if (typeof window !== 'undefined') {
          const dismissed = sessionStorage.getItem(DISMISSED_KEY);
          if (dismissed === 'true') {
            return;
          }
        }

        const [isEnabled, annText, annLink] = await Promise.all([
          getSiteSetting('announcement_enabled').catch(() => DEFAULT_SITE_SETTINGS.announcement_enabled),
          getSiteSetting('announcement_text').catch(() => DEFAULT_SITE_SETTINGS.announcement_text),
          getSiteSetting('announcement_link').catch(() => DEFAULT_SITE_SETTINGS.announcement_link),
        ]);

        if (cancelled) return;

        const isAct = (isEnabled ?? DEFAULT_SITE_SETTINGS.announcement_enabled) === 'true';
        const contentText = annText ?? DEFAULT_SITE_SETTINGS.announcement_text;
        const linkUrl = annLink ?? DEFAULT_SITE_SETTINGS.announcement_link;

        setEnabled(isAct);
        setText(contentText);
        setLink(linkUrl);
        setIsDismissed(false);
      } catch (err) {
        console.warn('Failed to load announcement:', err);
      }
    }

    loadAnnouncement();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDismissed(true);
    try {
      sessionStorage.setItem(DISMISSED_KEY, 'true');
    } catch {}
  };

  if (!enabled || !text || isDismissed) {
    return null;
  }

  const content = (
    <div className="site-container flex items-center justify-between gap-3 py-2 sm:py-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
      <div className="flex items-center gap-2.5 min-w-0 mx-auto">
        <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 animate-pulse">
          <Flame className="w-3.5 h-3.5" />
        </span>
        <span className="truncate">
          {text}
        </span>
        {link && (
          <span className="hidden sm:inline-flex items-center gap-1 text-cyan-300 font-bold hover:underline flex-shrink-0">
            Xem ngay <ArrowRight className="w-3.5 h-3.5" />
          </span>
        )}
      </div>

      <button
        onClick={handleDismiss}
        className="flex-shrink-0 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        aria-label="Đóng thông báo"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  return (
    <aside
      className="relative z-50 bg-gradient-to-r from-cyan-950/80 via-slate-900/90 to-purple-950/80 border-b border-cyan-500/20 backdrop-blur-xl shadow-[0_2px_15px_rgba(6,182,212,0.15)] transition-all"
      aria-label="Thông báo từ ban quản trị"
    >
      {link ? (
        <a
          href={link}
          target={link.startsWith('http') ? '_blank' : '_self'}
          rel={link.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="block hover:opacity-95 transition-opacity"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </aside>
  );
}

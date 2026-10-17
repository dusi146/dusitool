'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Mail, ExternalLink } from 'lucide-react';
import { getAllSiteSettings, DEFAULT_SITE_SETTINGS } from '@/lib/db';

export default function Footer() {
  const [facebookUrl, setFacebookUrl] = useState(DEFAULT_SITE_SETTINGS.facebook_url);
  const [tiktokUrl, setTiktokUrl] = useState(DEFAULT_SITE_SETTINGS.tiktok_url);
  const [emailContact, setEmailContact] = useState(DEFAULT_SITE_SETTINGS.email_contact);

  useEffect(() => {
    async function loadFooterSettings() {
      try {
        const { facebook_url: fb, tiktok_url: tt, email_contact: em } = await getAllSiteSettings();
        if (fb) setFacebookUrl(fb);
        if (tt) setTiktokUrl(tt);
        if (em) setEmailContact(em);
      } catch (e) {
        // Silently use defaults
      }
    }
    loadFooterSettings();
  }, []);

  return (
    <footer className="site-footer w-full border-t border-white/[0.08] mt-16 sm:mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Top section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-white tracking-tight">
              dusi<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Tool</span>
            </span>
            <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
              Hub
            </span>
          </div>

          {/* Dynamic Social Links */}
          <div className="flex items-center gap-3">
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook của dusiTool"
                className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-blue-400/50 hover:bg-blue-500/10 transition-all duration-300"
              >
                <svg className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="text-xs font-semibold text-slate-300 group-hover:text-blue-300 transition-colors hidden min-[420px]:inline">
                  Facebook
                </span>
              </a>
            )}

            {tiktokUrl && (
              <a
                href={tiktokUrl.startsWith('http') ? tiktokUrl : `https://www.tiktok.com/${tiktokUrl.startsWith('@') ? tiktokUrl : `@${tiktokUrl}`}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok của dusiTool"
                className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-pink-400/50 hover:bg-pink-500/10 transition-all duration-300"
              >
                <svg className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
                <span className="text-xs font-semibold text-slate-300 group-hover:text-pink-300 transition-colors hidden min-[420px]:inline">
                  TikTok
                </span>
              </a>
            )}

            {emailContact && (
              <a
                href={`mailto:${emailContact}`}
                aria-label="Liên hệ dusiTool qua email"
                className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold text-slate-300 group-hover:text-cyan-300 transition-colors hidden min-[420px]:inline">
                  Email
                </span>
              </a>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent mb-6" />

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-500">
          <span>© 2026 dusiTool. All rights reserved.</span>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500/60" />
            <span>Một nơi cho mọi ý tưởng.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

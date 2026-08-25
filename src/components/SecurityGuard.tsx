'use client';

import React, { useEffect } from 'react';

export default function SecurityGuard() {
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return;

    // 1. Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U, Mac Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl + Shift + I (Inspect), Ctrl + Shift + J (Console), Ctrl + Shift + C (Element)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === 'I' ||
          e.key === 'i' ||
          e.key === 'J' ||
          e.key === 'j' ||
          e.key === 'C' ||
          e.key === 'c')
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl + U / Command + Option + U (View Source)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'U' || e.key === 'u')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl + S / Command + S (Save Page)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'S' || e.key === 's')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // 2. Disable Right-Click Context Menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // 3. Clear Console & Neutralize console methods in production
    if (process.env.NODE_ENV === 'production') {
      try {
        console.clear();
        const noop = () => {};
        console.log = noop;
        console.info = noop;
        console.warn = noop;
        console.debug = noop;
      } catch {}
    }

    // 4. Anti-debugger trap (disrupts DevTools inspection if opened via browser menu)
    let debuggerInterval: NodeJS.Timeout | null = null;
    if (process.env.NODE_ENV === 'production') {
      debuggerInterval = setInterval(() => {
        const startTime = performance.now();
        // eslint-disable-next-line no-debugger
        debugger;
        const endTime = performance.now();
        // If DevTools is active, execution takes longer than 100ms
        if (endTime - startTime > 100) {
          try {
            console.clear();
          } catch {}
        }
      }, 1500);
    }

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('contextmenu', handleContextMenu, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('contextmenu', handleContextMenu, true);
      if (debuggerInterval) clearInterval(debuggerInterval);
    };
  }, []);

  return null;
}

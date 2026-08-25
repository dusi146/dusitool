'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AuroraBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden bg-[#07090e] pointer-events-none select-none"
      style={{ contain: 'strict', transform: 'translate3d(0,0,0)' }}
      aria-hidden="true"
    >
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07090e] via-[#0a0f1e] to-[#07090e]" />

      {/* Aurora Orb 1 - Cyan */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(6,182,212,0.08) 50%, transparent 70%)',
          filter: 'blur(120px)',
          top: '-15%',
          left: '10%',
          willChange: 'transform',
          transform: 'translate3d(0,0,0)',
          backfaceVisibility: 'hidden',
        }}
        animate={{
          x: [0, 120, -60, 0],
          y: [0, 80, 140, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Aurora Orb 2 - Indigo */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(99,102,241,0.08) 50%, transparent 70%)',
          filter: 'blur(130px)',
          top: '25%',
          right: '-10%',
          willChange: 'transform',
          transform: 'translate3d(0,0,0)',
          backfaceVisibility: 'hidden',
        }}
        animate={{
          x: [0, -100, 50, 0],
          y: [0, -60, 100, 0],
          scale: [1, 1.15, 1.05, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Aurora Orb 3 - Violet */}
      <motion.div
        className="absolute w-[650px] h-[650px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, rgba(139,92,246,0.08) 50%, transparent 70%)',
          filter: 'blur(120px)',
          bottom: '-10%',
          left: '25%',
          willChange: 'transform',
          transform: 'translate3d(0,0,0)',
          backfaceVisibility: 'hidden',
        }}
        animate={{
          x: [0, -80, 100, 0],
          y: [0, -100, -30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />

      {/* Aurora Orb 4 - Emerald accent */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(20,184,166,0.06) 50%, transparent 70%)',
          filter: 'blur(110px)',
          top: '50%',
          left: '50%',
          willChange: 'transform, opacity',
          transform: 'translate3d(-50%, -50%, 0)',
          backfaceVisibility: 'hidden',
        }}
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -50, 30, 0],
          scale: [0.9, 1.15, 1, 0.9],
          opacity: [0.6, 1, 0.7, 0.6],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Subtle mesh overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(6,182,212,0.12), transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(168,85,247,0.1), transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(99,102,241,0.08), transparent 50%)
          `,
          contain: 'strict',
        }}
      />

      {/* Micro grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          contain: 'strict',
        }}
      />
    </div>
  );
}

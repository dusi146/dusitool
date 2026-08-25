'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music2,
  Sparkles,
  Disc,
  Radio,
} from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.75);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Autoplay attempt on mount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setAutoplayBlocked(true);
        });
    }
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch((err) => {
          console.error('Audio play error:', err);
        });
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
      if (val > 0 && isMuted) {
        setIsMuted(false);
        audioRef.current.muted = false;
      }
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.muted = false;
      setIsMuted(false);
    } else {
      audioRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = newProgress * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Soundwave heights variation for lively bouncy feeling
  const waveHeights = [18, 32, 48, 26, 42, 54, 30, 46, 22];

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative z-40">
      <audio
        ref={audioRef}
        src="/music.mp3"
        preload="metadata"
        loop
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
          }
        }}
      />

      {/* Autoplay blocked notification prompt */}
      {autoplayBlocked && !isPlaying && (
        <motion.button
          initial={{ opacity: 0, y: -8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          onClick={togglePlay}
          className="absolute -bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold text-cyan-200 bg-cyan-950/95 border border-cyan-400/50 rounded-full backdrop-blur-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer whitespace-nowrap z-50 animate-bounce"
        >
          <Sparkles className="w-3 h-3 text-cyan-300 animate-spin" />
          <span>Bấm để phát nhạc nền</span>
        </motion.button>
      )}

      {/* Liquid Glass Dynamic Island Player */}
      <div className="relative flex items-center gap-2 sm:gap-3 px-2 sm:px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.16] border-t-white/[0.35] backdrop-blur-3xl shadow-[0_10px_35px_-5px_rgba(0,0,0,0.5),0_0_20px_rgba(6,182,212,0.15)] hover:border-cyan-400/60 hover:shadow-[0_10px_40px_rgba(6,182,212,0.25)] transition-all duration-300">
        
        {/* Glowing Spinning Vinyl Disc */}
        <div
          onClick={togglePlay}
          className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 border border-white/20 p-1 flex items-center justify-center cursor-pointer shadow-md shrink-0 group"
          title={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
        >
          {/* Neon spinning outer ring */}
          <div
            className={`w-full h-full rounded-full flex items-center justify-center bg-gradient-to-tr from-cyan-500 via-teal-400 to-purple-500 p-[1.5px] ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={{ animationDuration: '4s' }}
          >
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
              {isPlaying ? (
                <Pause className="w-3 h-3 text-cyan-300 fill-cyan-300" />
              ) : (
                <Play className="w-3 h-3 text-cyan-300 fill-cyan-300 ml-0.5" />
              )}
            </div>
          </div>

          {/* Glowing pulse indicator when active */}
          {isPlaying && (
            <span className="absolute -inset-0.5 rounded-full bg-cyan-400/30 blur-[4px] pointer-events-none animate-pulse" />
          )}
        </div>

        {/* Track Info & Dynamic Soundwave Bars */}
        <div className="flex flex-col justify-center min-w-0 pr-1 select-none">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs md:text-sm font-bold tracking-tight text-white truncate max-w-[70px] min-[400px]:max-w-[100px] sm:max-w-[150px] md:max-w-[210px]">
              Tìm Em Remix
            </span>

            {/* Soundwave Visualizer Bars */}
            <div className="flex items-end gap-[2px] sm:gap-[2.5px] h-3.5 sm:h-4 px-0.5 shrink-0">
              {waveHeights.map((h, index) => (
                <motion.span
                  key={index}
                  className="w-[2px] sm:w-[2.5px] rounded-full bg-gradient-to-t from-cyan-400 via-teal-300 to-purple-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                  animate={{
                    height: isPlaying ? [3, h * 0.3, h * 0.55, 3] : 3,
                    opacity: isPlaying ? [0.65, 1, 0.85, 0.65] : 0.25,
                  }}
                  transition={{
                    duration: 0.7 + (index % 4) * 0.15,
                    repeat: isPlaying ? Infinity : 0,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: index * 0.05,
                  }}
                  style={{ minHeight: '3px' }}
                />
              ))}
            </div>
          </div>

          {/* Subtitle & Progress Timer */}
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-slate-400 font-medium leading-none mt-0.5 gap-2">
            <span className="text-cyan-300/90 font-semibold truncate hidden min-[400px]:inline">
              TikTok Trend
            </span>
            <span className="text-slate-400 tabular-nums font-mono">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Clickable Mini Seek Bar */}
          <div
            onClick={handleSeek}
            className="w-full h-1 bg-white/10 rounded-full mt-1 overflow-hidden cursor-pointer group/bar relative"
            title="Tua nhạc"
          >
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 group-hover/bar:brightness-125 transition-all duration-150 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Volume & Mute Controls */}
        <div
          className="relative flex items-center pl-1 sm:pl-1.5 border-l border-white/15 shrink-0"
          onMouseEnter={() => setShowVolumeSlider(true)}
          onMouseLeave={() => setShowVolumeSlider(false)}
        >
          <button
            onClick={toggleMute}
            title={isMuted ? 'Bật âm' : 'Tắt âm'}
            className="p-1 sm:p-1.5 rounded-full text-slate-300 hover:text-cyan-300 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-300" />
            )}
          </button>

          {/* Volume Slider Popup */}
          <AnimatePresence>
            {showVolumeSlider && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -6 }}
                className="absolute top-[calc(100%+12px)] right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 px-3 py-2 bg-slate-950/95 border border-white/20 rounded-2xl backdrop-blur-3xl shadow-2xl flex items-center gap-2 z-50"
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 sm:w-20 h-1.5 accent-cyan-400 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[10px] text-cyan-300 tabular-nums font-mono font-bold w-6 text-right">
                  {Math.round((isMuted ? 0 : volume) * 100)}%
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

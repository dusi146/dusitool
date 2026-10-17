'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const volumeMenuRef = useRef<HTMLDetailsElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const closeMenu = (event: PointerEvent) => {
      if (event.target instanceof Node && !volumeMenuRef.current?.contains(event.target) && volumeMenuRef.current) volumeMenuRef.current.open = false;
    };
    document.addEventListener('pointerdown', closeMenu);
    return () => document.removeEventListener('pointerdown', closeMenu);
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || isStarting) return;
    if (!audio.paused) { audio.pause(); return; }
    // The 12 MB track is requested only after an explicit play gesture.
    if (!audio.getAttribute('src')) audio.src = '/music.mp3';
    audio.volume = volume;
    audio.muted = isMuted;
    setError('');
    setIsStarting(true);
    try { await audio.play(); } catch { setError('Chưa phát được nhạc. Bấm phát để thử lại.'); } finally { setIsStarting(false); }
  };

  return (
    <div className="music-player" data-playing={isPlaying && !isMuted && volume > 0}>
      <audio ref={audioRef} preload="none" loop onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onTimeUpdate={(e) => setCurrentTime(Math.floor(e.currentTarget.currentTime))} onLoadedMetadata={(e) => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)} onError={() => { setIsPlaying(false); setIsStarting(false); setError('Chưa tải được nhạc. Vui lòng thử lại.'); }} />
      <button className="icon-button music-play" onClick={togglePlay} disabled={isStarting} aria-label={isStarting ? 'Đang tải nhạc' : isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'} title={isPlaying ? 'Tạm dừng nhạc' : 'Phát Tìm Em Remix'} aria-pressed={isPlaying}>{isPlaying ? <Pause size={15} fill="currentColor" aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}</button>
      <div className="music-track"><div className="music-title"><strong>Tìm Em Remix</strong><span className="soundwave" aria-hidden="true">{[0, 1, 2, 3, 4].map((index) => <i key={index} style={{ animationDelay: `${index * -0.17}s` }} />)}</span></div><div className="music-meta"><span>{isStarting ? 'Đang tải…' : isPlaying ? 'Đang phát' : 'Nhạc cho ngày sáng tạo'}</span><span>{formatTime(currentTime)}</span></div><input className="music-seek" aria-label="Tua nhạc" type="range" min={0} max={duration || 1} step={1} value={Math.min(currentTime, duration || 1)} disabled={!duration} onChange={(e) => { if (audioRef.current) { audioRef.current.currentTime = Number(e.target.value); setCurrentTime(Number(e.target.value)); } }} /></div>
      <details className="volume-menu" ref={volumeMenuRef} onKeyDown={(e) => { if (e.key === 'Escape' && volumeMenuRef.current) { volumeMenuRef.current.open = false; volumeMenuRef.current.querySelector('summary')?.focus(); } }}>
        <summary className="icon-button" aria-label="Điều chỉnh âm lượng" title="Điều chỉnh âm lượng">{isMuted || volume === 0 ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}</summary>
        <div className="volume-popup"><div className="volume-heading"><span>Âm lượng</span><span>{Math.round((isMuted ? 0 : volume) * 100)}%</span></div><div className="volume-controls"><button className="icon-button" aria-label={isMuted ? 'Bật âm' : 'Tắt âm'} aria-pressed={isMuted} onClick={() => { if (audioRef.current) audioRef.current.muted = !isMuted; setIsMuted(!isMuted); }}>{isMuted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}</button><input aria-label="Âm lượng" type="range" min={0} max={1} step={0.01} value={isMuted ? 0 : volume} onChange={(e) => { const value = Number(e.target.value); setVolume(value); setIsMuted(false); if (audioRef.current) { audioRef.current.volume = value; audioRef.current.muted = false; } }} /></div><label className="mobile-seek">Tua nhạc · {formatTime(currentTime)} / {formatTime(duration)}<input aria-label="Tua nhạc trên điện thoại" type="range" min={0} max={duration || 1} value={Math.min(currentTime, duration || 1)} disabled={!duration} onChange={(e) => { if (audioRef.current) audioRef.current.currentTime = Number(e.target.value); }} /></label></div>
      </details>
      {error && <span className="music-error" role="status">{error}</span>}
    </div>
  );
}

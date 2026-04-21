import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full w-full px-8 flex items-center justify-between">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      {/* Left Area: Track Info */}
      <div className="flex items-center gap-4 w-72 shrink-0">
        <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/40 rounded flex items-center justify-center relative overflow-hidden">
          <Music className={`w-6 h-6 text-cyan-400 ${isPlaying ? 'animate-pulse' : ''}`} />
          {isPlaying && (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-0.5 h-3 px-1">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ height: ['20%', '100%', '40%', '80%', '20%'] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 bg-cyan-400/50 rounded-full"
                />
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-bold text-white truncate drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
            {currentTrack.title}
          </span>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest truncate">
            Artificial Intelligence // Gen 01
          </span>
        </div>
      </div>

      {/* Center Area: Controls & Progress */}
      <div className="flex flex-col items-center gap-3 flex-1 max-w-xl mx-8">
        <div className="flex items-center gap-8">
          <button 
            onClick={prevTrack}
            className="text-slate-500 hover:text-cyan-400 transition-colors"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>

          <button 
            onClick={nextTrack}
            className="text-slate-500 hover:text-cyan-400 transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-3 w-full">
          <span className="text-[10px] font-mono text-slate-500 w-10 text-right">
            {formatTime(audioRef.current?.currentTime || 0)}
          </span>
          <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden relative cursor-pointer group">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-cyan-500 shadow-[0_0_10px_#22d3ee]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-slate-500 w-10">
            {formatTime(currentTrack.duration)}
          </span>
        </div>
      </div>

      {/* Right Area: Extra Controls */}
      <div className="flex items-center gap-6 w-72 justify-end text-slate-500 shrink-0">
        <div className="flex items-center gap-3">
          <Volume2 className="w-4 h-4" />
          <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-slate-500" />
          </div>
        </div>
        <button className="hover:text-cyan-400 transition-colors p-1">
          <div className="w-4 h-4 border border-current rounded-sm flex items-center justify-center text-[8px] font-bold">HD</div>
        </button>
      </div>
    </div>
  );
}

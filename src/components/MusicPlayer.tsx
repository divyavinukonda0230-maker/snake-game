import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, ListMusic } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  const currentTrack = TRACKS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-2 bg-pink-500/10 rounded-lg">
          <ListMusic className="w-5 h-5 text-pink-500" />
        </div>
        <div>
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/40">Now Playing</h3>
          <p className="text-white font-bold">Neural Audio Stream</p>
        </div>
      </div>

      <div className="relative aspect-square mb-8 rounded-2xl overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: -2 }}
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
        
        {/* Animated Glow based on track color */}
        <div 
          className="absolute -inset-4 opacity-20 blur-3xl pointer-events-none transition-colors duration-1000"
          style={{ background: currentTrack.color }}
        />
      </div>

      <div className="text-center mb-8">
        <motion.h2 
          key={`title-${currentIndex}`}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-black text-white tracking-tight mb-1 glitch-text"
        >
          {currentTrack.title}
        </motion.h2>
        <motion.p 
            key={`artist-${currentIndex}`}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-mono text-cyan-400 uppercase tracking-widest"
        >
          {currentTrack.artist}
        </motion.p>
      </div>

      <div className="space-y-4 mb-8">
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full rounded-full"
            style={{ background: currentTrack.color, width: `${progress}%` }}
            animate={{ width: isPlaying ? '100%' : `${progress}%` }}
            transition={{ duration: isPlaying ? 200 : 0.5, ease: "linear" }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-widest">
          <span>1:12</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={handlePrev}
          className="p-3 text-white/50 hover:text-white transition-colors"
        >
          <SkipBack className="w-6 h-6 fill-current" />
        </button>
        
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative group"
        >
          <div className="absolute inset-0 bg-white blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="relative w-16 h-16 bg-white text-slate-950 rounded-full flex items-center justify-center hover:scale-105 transition-transform active:scale-95">
            {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
          </div>
        </button>

        <button 
          onClick={handleNext}
          className="p-3 text-white/50 hover:text-white transition-colors"
        >
          <SkipForward className="w-6 h-6 fill-current" />
        </button>
      </div>

      <div className="flex items-center gap-4 px-4 py-3 bg-white/5 rounded-2xl border border-white/5">
        <Volume2 className="w-4 h-4 text-white/40" />
        <div className="flex-1 h-0.5 bg-white/10 rounded-full relative">
          <div className="absolute top-0 left-0 h-full w-2/3 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
}

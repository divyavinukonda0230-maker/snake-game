/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-400 selection:text-black overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 blur-[150px] rounded-full animate-pulse [animation-delay:2s]" />
        
        {/* Scanning Line Effect */}
        <div className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(transparent 0%, #fff 50%, transparent 100%)',
            backgroundSize: '100% 4px',
            animation: 'scan 10s linear infinite'
          }} 
        />
      </div>

      <main className="relative z-10 container mx-auto h-screen flex flex-col items-center justify-center p-6 gap-8 lg:flex-row lg:gap-16">
        
        {/* Left Side: Branding & Info (Hidden on small mobile if needed, but let's keep it clean) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex flex-col gap-6 max-w-xs"
        >
          <div className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
            <h1 className="text-5xl font-black tracking-tighter leading-none mb-4">
              NEON<br />
              <span className="text-cyan-400">BEATS</span>
            </h1>
            <p className="text-sm font-mono text-white/40 uppercase tracking-widest leading-relaxed">
              Synthesized Game Environment // Protocol 09 // Experimental Audio Sync
            </p>
          </div>
          
          <div className="flex flex-col gap-2 p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em]">System Status</span>
            <div className="flex items-center gap-2 font-mono text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-ping" />
              <span>STABLE_CONNECTION_OK</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs opacity-50">
              <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
              <span>NEURAL_LINK_ESTABLISHED</span>
            </div>
          </div>
        </motion.div>

        {/* Center: Snake Game */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <SnakeGame />
        </motion.section>

        {/* Right Side: Music Player */}
        <motion.section
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <MusicPlayer />
        </motion.section>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(100%); }
        }
      `}} />
    </div>
  );
}


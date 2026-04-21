/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="h-screen w-full bg-[#050505] text-slate-200 font-sans overflow-hidden flex flex-col border border-slate-800">
      {/* Header / Status Bar */}
      <header className="h-12 border-b border-cyan-500/20 bg-black/40 flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_8px_#22d3ee]"></div>
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">NeonSync // v.0.4.2</span>
        </div>
        <div className="flex gap-8 text-[10px] font-mono text-slate-500 uppercase tracking-tighter">
          <span>Connection: Stable</span>
          <span>Buffer: 100%</span>
          <span className="text-pink-500">System: Overdrive</span>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 relative">
        {/* Sidebar: AI Music Tracks & Stats */}
        <aside className="w-72 border-r border-slate-800 bg-black/20 p-6 flex flex-col gap-6 shrink-0 z-10">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-4">Library / AI-Generated</h3>
            <div className="space-y-3">
              {TRACKS.map((track, i) => (
                <div 
                  key={track.id}
                  className={`p-3 rounded-lg border flex flex-col gap-1 transition-all ${
                    i === 0 
                      ? 'bg-cyan-500/10 border-cyan-500/30' 
                      : 'bg-white/5 border-white/10 opacity-60'
                  }`}
                >
                  <span className={`text-xs font-bold ${i === 0 ? 'text-cyan-400' : 'text-slate-200'}`}>
                    {track.title}
                  </span>
                  <span className="text-[10px] text-slate-400 italic">
                    {i === 0 ? 'Synth-Wave / 124 BPM' : i === 1 ? 'Data-Core / 140 BPM' : 'Glitch Hop / 90 BPM'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto p-4 rounded-xl border border-pink-500/20 bg-pink-500/5">
            <div className="text-[10px] uppercase text-pink-400 font-bold mb-2">Game Stats</div>
            <div className="flex justify-between items-end">
              <span className="text-xs text-slate-400">High Score</span>
              <span className="text-xl font-mono text-pink-500">
                {highScore.toLocaleString()}
              </span>
            </div>
          </div>
        </aside>

        {/* Main: Snake Game Arena */}
        <main className="flex-1 relative flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_#111_0%,_#050505_100%)] min-w-0">
          {/* Score Floating Panel */}
          <div className="absolute top-10 left-10 p-4 bg-black/60 border border-cyan-500/20 rounded-lg backdrop-blur-md z-10">
            <div className="text-[10px] uppercase text-cyan-500 mb-1 leading-none">Current Score</div>
            <div className="text-4xl font-mono text-white tracking-tighter leading-none">
              {currentScore.toString().padStart(6, '0')}
            </div>
          </div>

          <div className="w-full h-full flex items-center justify-center p-8 overflow-hidden">
            <SnakeGame 
              onScoreChange={setCurrentScore} 
              onHighScoreChange={setHighScore}
            />
          </div>
        </main>
      </div>

      {/* Bottom: Music Control Bar */}
      <footer className="h-24 bg-black border-t border-slate-800 shrink-0 z-20">
        <MusicPlayer />
      </footer>
    </div>
  );
}



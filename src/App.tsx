/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 space-y-8">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-fuchsia-500 font-mono tracking-tighter shadow-lg">
        NEON SYNTH SNAKE
      </h1>
      
      <div className="text-xl text-cyan-300 font-mono">SCORE: {score}</div>
      
      <SnakeGame onScoreUpdate={setScore} />
      
      <MusicPlayer />
    </div>
  );
}

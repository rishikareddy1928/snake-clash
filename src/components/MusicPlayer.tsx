
import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';

const tracks = [
    { title: "Neon Pulse", artist: "SynthWave AI" },
    { title: "Cyber Glitch", artist: "DeepBeat Labs" },
    { title: "Retro Future", artist: "VaporCode" }
];

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrack, setCurrentTrack] = useState(0);

    const togglePlay = () => setIsPlaying(!isPlaying);
    const skipTrack = () => setCurrentTrack((prev) => (prev + 1) % tracks.length);
    const prevTrack = () => setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);

    return (
        <div className="w-full max-w-md p-6 bg-gray-900 border-2 border-fuchsia-500 rounded-xl shadow-[0_0_15px_rgba(217,70,239,0.5)]">
            <div className="flex items-center mb-4 text-fuchsia-400">
                <Music size={24} className="mr-2" />
                <h2 className="text-xl font-bold font-mono tracking-widest uppercase">Now Playing</h2>
            </div>
            
            <div className="text-center mb-6">
                <div className="text-2xl font-bold text-white">{tracks[currentTrack].title}</div>
                <div className="text-gray-400">{tracks[currentTrack].artist}</div>
            </div>

            <div className="flex justify-center items-center gap-6">
                <button onClick={prevTrack} className="text-fuchsia-400 hover:text-white"><SkipBack /></button>
                <button onClick={togglePlay} className="p-4 bg-fuchsia-600 rounded-full text-white hover:bg-fuchsia-700">
                    {isPlaying ? <Pause size={32} /> : <Play size={32} />}
                </button>
                <button onClick={skipTrack} className="text-fuchsia-400 hover:text-white"><SkipForward /></button>
            </div>
        </div>
    );
}

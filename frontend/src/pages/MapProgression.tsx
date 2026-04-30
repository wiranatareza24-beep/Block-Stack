import React from 'react';
import GameScene from '../game/GameScene';

const levels = [
  { id: 1, name: "Awakening", status: "Unlocked", color: "from-cyan-500 to-blue-500" },
  { id: 2, name: "Frostfall", status: "Locked", color: "from-gray-600 to-gray-800" },
  { id: 3, name: "Inferno", status: "Locked", color: "from-gray-600 to-gray-800" },
];

const MapProgression = () => {
  return (
    <div className="p-10 min-h-screen bg-[#0b0e14] text-white">
      <h1 className="text-4xl font-black mb-10 text-glow italic">WORLD MAP</h1>
      
      {/* AREA GAME STACK */}
      <div className="flex justify-center mb-12">
        <div className="w-full max-w-3xl h-[500px] bg-slate-900 rounded-[40px] border-4 border-cyan-500/20 overflow-hidden shadow-2xl shadow-cyan-500/10">
          <GameScene />
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {levels.map((lvl) => (
          <div 
            key={lvl.id} 
            className={`p-8 rounded-3xl bg-gradient-to-br ${lvl.color} border border-white/10 shadow-2xl cursor-pointer hover:scale-105 transition-all`}
          >
            <h2 className="text-2xl font-bold">{lvl.name}</h2>
            <p className="mt-2 text-sm opacity-70">{lvl.status}</p>
            {lvl.status === "Unlocked" && (
              <button className="mt-6 bg-white text-black px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest">
                Play Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapProgression;
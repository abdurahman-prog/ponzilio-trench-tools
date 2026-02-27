import React from 'react';
import { ArrowRight, Terminal, Zap, ShieldAlert } from 'lucide-react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      {/* Glitch Title */}
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 relative group cursor-default">
        <span className="absolute -inset-1 text-trench-green blur opacity-20 group-hover:opacity-50 transition-opacity">PONZILIO</span>
        <span className="relative text-white mix-blend-difference">PONZILIO</span>
        <span className="block text-2xl md:text-4xl text-trench-green mt-2 font-mono italic">TRENCH TOOLS</span>
      </h1>

      <p className="max-w-2xl text-gray-400 font-mono mb-12 text-lg">
        The trenches were dry, so we built the fuel. <br/>
        Essential tools for the <span className="text-white font-bold">derp.trade</span> ecosystem.
      </p>

      <button 
        onClick={onStart}
        className="group relative px-8 py-4 bg-trench-green text-black font-bold text-xl rounded overflow-hidden hover:scale-105 transition-transform"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        <span className="relative flex items-center gap-2">
          ENTER THE TRENCHES <ArrowRight size={24} />
        </span>
      </button>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full text-left">
        <div className="border border-trench-border p-6 rounded bg-trench-card hover:border-trench-green/50 transition-colors group">
          <Terminal className="text-trench-green mb-4 group-hover:animate-pulse" size={32} />
          <h3 className="text-xl font-bold text-white mb-2">PNL Generator</h3>
          <p className="text-gray-500 text-sm font-mono">
            Create high-quality flex cards for your X posts. No need to screenshot. Just input and generate.
          </p>
        </div>

        <div className="border border-trench-border p-6 rounded bg-trench-card hover:border-trench-red/50 transition-colors group">
          <ShieldAlert className="text-trench-red mb-4 group-hover:animate-bounce" size={32} />
          <h3 className="text-xl font-bold text-white mb-2">Liq Calculator</h3>
          <p className="text-gray-500 text-sm font-mono">
            Know exactly when you get rekt. Calculate liquidation prices for derp.trade AMM markets.
          </p>
        </div>

        <div className="border border-trench-border p-6 rounded bg-trench-card hover:border-purple-500/50 transition-colors group">
          <Zap className="text-purple-500 mb-4 group-hover:rotate-12 transition-transform" size={32} />
          <h3 className="text-xl font-bold text-white mb-2">Community Built</h3>
          <p className="text-gray-500 text-sm font-mono">
            Open source and built by trench warriors for trench warriors. Pure utility, no fluff.
          </p>
        </div>
      </div>
      
      <div className="mt-16 text-xs text-gray-600 font-mono">
        v1.0.0 // SYSTEM READY
      </div>
    </div>
  );
};

export default LandingPage;

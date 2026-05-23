import React, { useState, useEffect } from 'react';
import { Flame, ArrowRight, Sparkles } from 'lucide-react';

export default function HeroBanner({ onActionClick }) {
  // Simple countdown timer logic set for 48 hours out
  const [timeLeft, setTimeLeft] = useState({ hours: 47, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-neutral-800/80 my-8">
      {/* Subtle Background Pattern Blur Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 md:p-10 relative z-10">
        
        {/* Left Side Content Column */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-500 text-xs font-black uppercase tracking-widest animate-pulse">
            <Flame className="h-3.5 w-3.5" /> Special Deployment Offer
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-none">
            THE NEW <span className="text-amber-500">M4A1 CARBINE</span> SCALE VARIANT IS LIVE
          </h1>
          
          <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
            Engineered with a premium solid zinc alloy build weight, full modular component stripping arrays, and a real-feel working charging latch mechanism. Order yours today during this opening drop window.
          </p>

          {/* Deal Value Tags */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <div className="bg-neutral-950/60 border border-neutral-800 px-4 py-2 rounded-xl">
              <span className="block text-[10px] uppercase text-neutral-500 font-bold tracking-wider">Launch Pricing</span>
              <span className="text-white font-black text-sm">FLAT 15% OFF</span>
            </div>
            <div className="bg-neutral-950/60 border border-neutral-800 px-4 py-2 rounded-xl">
              <span className="block text-[10px] uppercase text-neutral-500 font-bold tracking-wider">Logistics Alert</span>
              <span className="text-amber-500 font-black text-sm">FREE PAN-INDIA COD</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={onActionClick}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black uppercase tracking-wider text-xs px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 group"
            >
              Secure This Drop 
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Right Side Visual Showcase Column & Timer */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
          <div className="w-full relative group max-w-sm lg:max-w-none">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative bg-neutral-950 border border-neutral-800/80 rounded-xl p-3 overflow-hidden aspect-video flex items-center justify-center">
             {/* Live Verified Target Asset */}
      <img 
        src="https://i.ebayimg.com/00/s/MTQyMFgxMjgw/z/dcQAAeSwQ-loupZ2/$_57.JPG?set_id=880000500F" 
        alt="Tactical precision M4A1 rifle miniature model showcase" 
        className="object-contain w-full h-full rounded-lg transition-transform duration-500 group-hover:scale-105"
      />
              <span className="absolute top-3 right-3 bg-neutral-900/90 border border-neutral-700 text-white px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="h-2.5 w-2.5 text-amber-500" /> 1:3 Precision Scale
              </span>
            </div>
          </div>

          {/* Real-time Countdown Timer Block */}
          <div className="w-full max-w-sm lg:max-w-none bg-neutral-950/80 border border-neutral-800/80 p-3 rounded-xl flex items-center justify-between px-6">
            <span className="text-[10px] font-black uppercase text-neutral-500 tracking-wider">Drop Allocation Closes In:</span>
            <div className="flex gap-2 font-mono text-xs font-bold text-white">
              <span className="bg-neutral-900 px-2 py-1 border border-neutral-800 rounded">{String(timeLeft.hours).padStart(2, '0')}h</span>
              <span className="text-amber-500 self-center animate-pulse">:</span>
              <span className="bg-neutral-900 px-2 py-1 border border-neutral-800 rounded">{String(timeLeft.minutes).padStart(2, '0')}m</span>
              <span className="text-amber-500 self-center animate-pulse">:</span>
              <span className="bg-neutral-900 px-2 py-1 border border-neutral-800 rounded">{String(timeLeft.seconds).padStart(2, '0')}s</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Zap } from "lucide-react";

interface LiveMeterProps {
  totalSubmissions: number;
  goal: number;
}

export default function LiveMeter({ totalSubmissions, goal }: LiveMeterProps) {
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const percentage = Math.min(100, Math.round((totalSubmissions / goal) * 100));

  const triggerCelebration = () => {
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 250);
  };

  useEffect(() => {
    if (percentage >= 100 && !hasCelebrated) {
      triggerCelebration();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasCelebrated(true);
    }
  }, [percentage, hasCelebrated]);

  return (
    <div className="glass-panel p-6 rounded-2xl w-full mb-8 relative overflow-hidden">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Live Fan Energy
          </h3>
          <div className="text-3xl font-black mt-1">
            {percentage}% <span className="text-sm font-normal text-slate-400">to unlock celebration</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-400">{totalSubmissions} <span className="text-sm font-normal text-slate-400">fans joined</span></div>
        </div>
      </div>
      
      <div className="h-6 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700 relative">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-rose-500 relative"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Animated highlight */}
          <div className="absolute inset-0 bg-white/20 w-full h-full" style={{
             animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
          }} />
        </motion.div>
      </div>
      
      {percentage >= 100 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center text-rose-400 font-bold animate-pulse"
        >
          GOAL REACHED! WE ARE AT MAXIMUM ENERGY!
        </motion.div>
      )}
    </div>
  );
}

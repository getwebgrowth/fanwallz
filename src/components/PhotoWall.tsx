"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FanData } from "./FanForm";
import { MapPin, Flag } from "lucide-react";

interface PhotoWallProps {
  fans: FanData[];
}

export default function PhotoWall({ fans }: PhotoWallProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-white">Live Fan Wall</h2>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
          <span className="text-sm font-semibold text-slate-300">LIVE</span>
        </div>
      </div>
      
      {fans.length === 0 ? (
        <div className="glass-panel p-12 rounded-2xl flex flex-col items-center justify-center text-center border-dashed border-2 border-slate-700">
          <p className="text-slate-400 text-lg mb-2">The wall is empty.</p>
          <p className="text-slate-500">Be the first to submit a photo!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {fans.map((fan) => (
              <motion.div
                key={fan.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="glass-panel rounded-xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300 shadow-xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={fan.imageUrl} 
                    alt={fan.nickname} 
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">
                      {fan.nickname}
                    </h3>
                    
                    <div className="flex flex-col gap-1 text-sm">
                      <div className="flex items-center gap-1.5 text-blue-300 font-semibold drop-shadow">
                        <Flag className="w-3.5 h-3.5" />
                        <span className="truncate">{fan.team}</span>
                      </div>
                      
                      {(fan.city || fan.country) && (
                        <div className="flex items-center gap-1.5 text-slate-300 drop-shadow">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="truncate text-xs">
                            {fan.city}{fan.city && fan.country ? ", " : ""}{fan.country}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import FanForm, { FanData } from "@/components/FanForm";
import LiveMeter from "@/components/LiveMeter";
import PhotoWall from "@/components/PhotoWall";
import { Users, ScanLine, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const DEMO_GOAL = 25; // Small goal for the MVP celebration

// Some mock fans to simulate live activity
const MOCK_FANS: Omit<FanData, "id" | "timestamp">[] = [
  { nickname: "Alex99", city: "London", country: "UK", team: "Home Team", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" },
  { nickname: "SarahFan", city: "New York", country: "USA", team: "Away Team", imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80" },
  { nickname: "Miguel", city: "Madrid", country: "Spain", team: "Home Team", imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80" },
];

export default function Home() {
  const [fans, setFans] = useState<FanData[]>([]);
  const [view, setView] = useState<"split" | "form" | "wall">("split");

  const addMockFan = (fanProps: Omit<FanData, "id" | "timestamp">) => {
    const newFan: FanData = {
      ...fanProps,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    setFans((prev) => [newFan, ...prev]);
  };

  // Simulate incoming live data for the MVP demo
  useEffect(() => {
    let mockIndex = 0;
    
    // Add initial fan after 2 seconds
    const timer1 = setTimeout(() => {
      addMockFan(MOCK_FANS[0]);
      mockIndex++;
    }, 2000);

    // Add another fan randomly every 15-25 seconds
    const interval = setInterval(() => {
      if (mockIndex < MOCK_FANS.length) {
        addMockFan(MOCK_FANS[mockIndex]);
        mockIndex++;
      }
    }, Math.random() * 10000 + 15000);

    return () => {
      clearTimeout(timer1);
      clearInterval(interval);
    };
  }, []);

  const handleNewSubmission = (data: Omit<FanData, "id" | "timestamp">) => {
    const newFan: FanData = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    // Add to the beginning of the list
    setFans((prev) => [newFan, ...prev]);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="mb-10 text-center flex flex-col items-center justify-center gap-6 border-b border-slate-800 pb-10">
        <div className="relative inline-block">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-rose-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <h1 className="relative text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-white via-blue-200 to-blue-500 tracking-tighter uppercase filter drop-shadow-lg">
            MEGA STADIUM <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">LIVE</span>
          </h1>
        </div>
        <p className="text-blue-200/70 text-lg md:text-xl font-medium tracking-wide">Be part of the action. Share your moment on the big screen.</p>
        
        {/* View Toggle for Demo Purposes (simulating different devices) */}
        <div className="flex bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700/50 backdrop-blur-md shadow-2xl">
          <button 
            onClick={() => setView("form")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${view === "form" ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]" : "text-slate-400 hover:text-white hover:bg-slate-700/50"}`}
          >
            <Smartphone className="w-4 h-4" />
            Mobile View (QR Landing Page)
          </button>
          <button 
            onClick={() => setView("wall")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${view === "wall" ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.5)]" : "text-slate-400 hover:text-white hover:bg-slate-700/50"}`}
          >
            <ScanLine className="w-4 h-4" />
            Big Screen View
          </button>
          <button 
            onClick={() => setView("split")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 hidden md:flex ${view === "split" ? "bg-gradient-to-r from-slate-600 to-slate-700 text-white shadow-[0_0_20px_rgba(71,85,105,0.5)]" : "text-slate-400 hover:text-white hover:bg-slate-700/50"}`}
          >
            Split Demo View
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className={`grid gap-8 ${view === "split" ? "md:grid-cols-12" : "grid-cols-1"}`}>
        
        {/* Form Section */}
        {(view === "split" || view === "form") && (
          <div className={view === "split" ? "md:col-span-4 lg:col-span-3" : "w-full max-w-md mx-auto"}>
            <div className="sticky top-6">
              <FanForm onSubmit={handleNewSubmission} />
              
              <div className="mt-8 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
                <Users className="w-4 h-4" />
                <span>Join {fans.length > 0 ? fans.length + 500 : 500}+ fans online</span>
              </div>
            </div>
          </div>
        )}

        {/* Live Wall Section */}
        {(view === "split" || view === "wall") && (
          <div className={view === "split" ? "md:col-span-8 lg:col-span-9 space-y-8" : "w-full space-y-8"}>
            
            {/* Big Screen Dashboard Header (Meter + QR Code) */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <LiveMeter totalSubmissions={fans.length} goal={DEMO_GOAL} />
              </div>
              
              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center border border-slate-700/50 shadow-[0_0_30px_rgba(59,130,246,0.15)] relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent"></div>
                <h3 className="text-lg font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 mb-4 z-10 text-center">
                  Scan to Join<br/>The Live Wall!
                </h3>
                <div className="bg-white p-3 rounded-xl shadow-xl z-10 transform group-hover:scale-105 transition-transform duration-500">
                  <QRCodeSVG 
                    value="https://live-fan-wall-demo.vercel.app" 
                    size={140} 
                    bgColor={"#ffffff"}
                    fgColor={"#0f172a"}
                    level={"H"}
                    imageSettings={{
                      src: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Soccer_ball.svg",
                      x: undefined,
                      y: undefined,
                      height: 24,
                      width: 24,
                      excavate: true,
                    }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 z-10">
                  <span className="animate-pulse w-2.5 h-2.5 bg-green-500 rounded-full"></span>
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest">LIVE EVENT</span>
                </div>
              </div>
            </div>

            <PhotoWall fans={fans} />
          </div>
        )}
      </div>
    </div>
  );
}

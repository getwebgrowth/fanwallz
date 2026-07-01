"use client";

import { useState, useRef } from "react";
import { Camera, Send, Upload, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface FanData {
  id: string;
  nickname: string;
  city: string;
  country: string;
  team: string;
  imageUrl: string;
  timestamp: number;
}

interface FanFormProps {
  onSubmit: (data: Omit<FanData, "id" | "timestamp">) => void;
}

export default function FanForm({ onSubmit }: FanFormProps) {
  const [formData, setFormData] = useState({
    nickname: "",
    city: "",
    country: "",
    team: "",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nickname || !formData.team || !imagePreview) return;
    
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      onSubmit({ ...formData, imageUrl: imagePreview });
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset form after a few seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ nickname: "", city: "", country: "", team: "" });
        setImagePreview(null);
      }, 5000);
    }, 800);
  };

  return (
    <div className="glass-panel p-6 rounded-2xl w-full max-w-md mx-auto relative overflow-hidden">
      <AnimatePresence>
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 z-10 p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10, delay: 0.1 }}
            >
              <CheckCircle2 className="w-20 h-20 text-green-400 mb-4 mx-auto" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">You&apos;re on the Wall!</h3>
            <p className="text-slate-300">Look up at the big screen to see your face in the crowd.</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mb-6 text-center">
        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-rose-400 uppercase tracking-wider">
          Join the Fan Wall
        </h2>
        <p className="text-sm text-slate-400 mt-1">Submit your selfie to the live screen!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Photo Upload Area */}
        <div 
          className="relative h-48 rounded-xl border-2 border-dashed border-slate-600 bg-slate-800/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-blue-400 transition-colors group"
          onClick={() => fileInputRef.current?.click()}
        >
          {imagePreview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                <Camera className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-slate-300">Tap to snap a selfie</p>
              <p className="text-xs text-slate-500 mt-1">or upload from gallery</p>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            capture="user"
            onChange={handleImageUpload} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase mb-1 block">Nickname *</label>
            <input 
              type="text" 
              name="nickname"
              required
              value={formData.nickname}
              onChange={handleInputChange}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
              placeholder="e.g. GoalScorer99"
            />
          </div>
          
          <div className="col-span-1">
            <label className="text-xs font-semibold text-slate-400 uppercase mb-1 block">City</label>
            <input 
              type="text" 
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
              placeholder="London"
            />
          </div>

          <div className="col-span-1">
            <label className="text-xs font-semibold text-slate-400 uppercase mb-1 block">Country</label>
            <input 
              type="text" 
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
              placeholder="UK"
            />
          </div>

          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase mb-1 block">Who are you cheering for? *</label>
            <input 
              type="text" 
              name="team"
              required
              value={formData.team}
              onChange={handleInputChange}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
              placeholder="Home Team"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={!formData.nickname || !formData.team || !imagePreview || isSubmitting}
          className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
        >
          {isSubmitting ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
              <Upload className="w-5 h-5" />
            </motion.div>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Send to Live Wall</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

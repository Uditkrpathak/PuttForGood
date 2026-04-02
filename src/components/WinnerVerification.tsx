"use client";

import { useState, useEffect } from "react";
import { Upload, CheckCircle, Clock, AlertTriangle, X, Trophy, History, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

interface WinnerProof {
  id: string;
  draw_id: string;
  prize_amount: number;
  verification_status: "pending" | "verified" | "rejected";
  draws?: {
    draw_month: string;
  }
}

export default function WinnerVerification() {
  const [winnings, setWinnings] = useState<WinnerProof[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [selectedDraw, setSelectedDraw] = useState<WinnerProof | null>(null);

  useEffect(() => {
    async function fetchWinnings() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from("winners")
          .select("*, draws(draw_month)")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        
        if (data) setWinnings(data as unknown as WinnerProof[]);
      }
      setLoading(false);
    }
    fetchWinnings();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "bg-green-500/10 text-green-400 border-green-500/20";
      case "pending": return "bg-primary/10 text-primary border-primary/20";
      case "rejected": return "bg-red-500/10 text-red-400 border-red-500/20";
      default: return "bg-white/10 text-white/40 border-white/20";
    }
  };

  const openUpload = (draw: WinnerProof) => {
    setSelectedDraw(draw);
    setShowUpload(true);
  };

  if (loading) {
    return (
        <div className="mt-12 p-12 glass-dark rounded-[2.5rem] flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
    );
  }

  return (
    <div className="mt-12 p-8 md:p-12 glass-dark rounded-[2.5rem] border border-white/5 bg-gradient-to-tr from-accent/5 to-transparent">
      <div className="flex items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-3">
            <Trophy className="text-accent w-8 h-8" />
            Winnings & Verification
          </h2>
          <p className="text-white/40 mt-1 italic">Verify your winning Stableford scores to claim prizes.</p>
        </div>
      </div>

      {winnings.length === 0 ? (
        <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[2rem] bg-black/20">
            <Trophy className="w-12 h-12 text-white/5 mx-auto mb-4" />
            <p className="text-white/20 font-bold italic">No winnings recorded yet. Keep playing!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {winnings.map((win, i) => (
            <div 
                key={win.id}
                className="p-6 bg-white/5 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-accent/30 transition-all cursor-pointer"
                onClick={() => win.verification_status === "pending" && openUpload(win)}
            >
                <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black ${win.verification_status === "verified" ? "bg-green-500/20 text-green-400" : "bg-accent/20 text-accent"}`}>
                    {win.verification_status === "verified" ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                </div>
                <div>
                    <div className="text-white font-bold text-lg">${win.prize_amount}</div>
                    <div className="text-white/30 text-xs font-medium uppercase tracking-widest leading-relaxed">{win.draws?.draw_month || 'Recent Draw'}</div>
                </div>
                </div>

                <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider ${getStatusColor(win.verification_status)}`}>
                {win.verification_status === "pending" ? "Upload Proof" : win.verification_status}
                </div>
            </div>
            ))}
        </div>
      )}

      <AnimatePresence>
        {showUpload && selectedDraw && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#0A0F1E] p-10 rounded-[3rem] border border-accent/20 max-w-xl w-full relative overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setShowUpload(false)}
                className="absolute top-6 right-6 p-3 rounded-full hover:bg-white/10 text-white/40 transition-colors"
                title="Close"
              >
                  <X className="w-6 h-6" />
              </button>

              <div className="mb-10">
                <h3 className="text-3xl font-black text-white mb-4">Verification Required</h3>
                <p className="text-white/40 italic">You won <span className="text-accent font-bold">${selectedDraw.prize_amount}</span> in the {selectedDraw.draws?.draw_month}! We need a screenshot of your official golf scoring app to verify the result.</p>
              </div>

              <div className="border-4 border-dashed border-white/5 hover:border-accent/30 rounded-[2rem] p-16 text-center group transition-all cursor-pointer">
                <input type="file" className="hidden" id="proof-upload" />
                <label htmlFor="proof-upload" className="cursor-pointer">
                  <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:bg-accent/20 transition-all">
                    <Upload className="w-10 h-10 text-accent" />
                  </div>
                  <p className="text-white font-bold text-xl mb-2">Drop your screenshot here</p>
                  <p className="text-white/30 text-sm">or click to browse local files</p>
                </label>
              </div>

              <div className="mt-10 flex items-center gap-4 p-6 bg-accent/5 border border-accent/10 rounded-2xl">
                 <AlertTriangle className="text-accent w-6 h-6" />
                 <p className="text-white/60 text-xs italic leading-relaxed">Admin will review your submission within 24 hours. Once verified, funds will be settled via your connected Stripe account.</p>
              </div>
              
              <button 
                onClick={() => setShowUpload(false)}
                className="w-full btn-primary py-5 mt-10 text-lg shadow-[0_0_30px_rgba(59,130,246,0.2)]"
              >
                Submit for Review
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

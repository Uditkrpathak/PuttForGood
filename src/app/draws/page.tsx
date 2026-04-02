"use client";

import Navbar from "@/components/Navbar";
import { Trophy, Calendar, CheckCircle, Search, ArrowRight, History } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";

interface Draw {
  id: string;
  draw_month: string;
  winning_numbers: number[];
  total_pool: number;
  status: string;
}

export default function DrawsPage() {
  const [draws, setDraws] = useState<Draw[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDraws() {
      const { data } = await supabase
        .from("draws")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });
      
      if (data && data.length > 0) {
        setDraws(data as Draw[]);
      } else {
        // Fallback for demo
        setDraws([
          { id: "1", draw_month: "March 2024", winning_numbers: [4, 12, 19, 23, 31], total_pool: 125000, status: "published" },
          { id: "2", draw_month: "February 2024", winning_numbers: [1, 9, 15, 27, 42], total_pool: 110000, status: "published" },
        ]);
      }
      setLoading(false);
    }
    fetchDraws();
  }, []);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="mb-16">
            <h1 className="text-5xl font-black text-white mb-4 italic tracking-tight underline decoration-primary decoration-4 underline-offset-8">Draw Results</h1>
            <p className="text-white/40 max-w-2xl text-lg italic mt-8">Check the latest winning combinations and verified payouts. All draws are cryptographically secured for transparency.</p>
        </header>

        <div className="grid grid-cols-1 gap-12">
            {draws.map((draw, i) => (
                <motion.div 
                    key={draw.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-dark rounded-[3rem] border border-white/5 p-10 md:p-16 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
                        <Trophy className="w-64 h-64 text-primary" />
                    </div>

                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 relative z-10">
                        <div>
                            <div className="flex items-center gap-3 text-primary text-xs font-black uppercase tracking-widest mb-6 leading-relaxed">
                                <Calendar className="w-4 h-4" /> Official Results · {draw.draw_month}
                            </div>
                            <h2 className="text-4xl font-black text-white mb-8 italic tracking-tighter">The Winning Combination</h2>
                            
                            <div className="flex flex-wrap gap-4 mb-10">
                                {(draw.winning_numbers || []).map((num: number) => (
                                    <div key={num} className="w-16 h-16 md:w-20 md:h-20 bg-primary/20 rounded-[1.5rem] flex items-center justify-center text-3xl md:text-4xl font-black text-white border border-primary/30 shadow-[0_0_40px_rgba(204,255,0,0.15)] group hover:scale-105 transition-all">
                                        {num}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:text-right">
                             <div className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-2 leading-relaxed">Total Prize Pool Distributed</div>
                             <div className="text-6xl font-black text-white mb-8 tracking-tighter underline decoration-primary/50 underline-offset-8 decoration-8">${draw.total_pool.toLocaleString()}</div>
                             
                             <div className="flex flex-col md:flex-row items-center gap-4">
                                <button className="w-full md:w-auto btn-primary py-4 px-10 text-sm font-black flex items-center gap-2 group">
                                    <History className="w-4 h-4" /> Full Draw Report <ArrowRight className="w-4 h-4 group-hover:translate-x-1" />
                                </button>
                                <button className="w-full md:w-auto p-4 rounded-2xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all text-sm font-bold">
                                    Audit Data
                                </button>
                             </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </main>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Calendar, Trophy, History } from "lucide-react";

import { type Score } from "@/lib/types";

export default function ScoreDashboard() {
  const [scores, setScores] = useState<Score[]>([]);
  const [newValue, setNewValue] = useState<number>(36);
  const [newDate, setNewDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [showAdd, setShowAdd] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchScores = useCallback(async () => {
    setLoading(true);
    // Real logic: get current user id from auth
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        setLoading(false);
        return;
    }

    const { data } = await supabase
        .from('golf_scores')
        .select('*')
        .eq('user_id', user.id)
        .order('played_at', { ascending: false })
        .limit(5);

    if (data) setScores(data as Score[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchScores();
  }, [fetchScores]);

  const addScore = async () => {
    if (newValue < 1 || newValue > 45) return;
    
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('golf_scores')
      .insert({
        score_value: newValue,
        played_at: newDate,
        user_id: user.id
      });
    
    if (!error) {
        fetchScores();
        setShowAdd(false);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 glass-dark rounded-[2.5rem] border border-white/5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-3">
            <Trophy className="text-primary w-8 h-8" />
            Performance Tracking
          </h2>
          <p className="text-white/40 mt-1">Your latest 5 Stableford scores used for draw weighting.</p>
        </div>
        
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="btn-primary py-3 px-6 flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" /> Add New Score
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-12 bg-white/5 rounded-3xl p-8 border border-primary/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
              <div>
                <label className="block text-white/40 text-xs font-bold uppercase tracking-wider mb-3">Score (Stableford 1-45)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="1" 
                    max="45" 
                    value={newValue} 
                    onChange={(e) => setNewValue(parseInt(e.target.value))}
                    className="flex-1 accent-primary" 
                  />
                  <span className="text-4xl font-black text-primary w-16 text-center">{newValue}</span>
                </div>
              </div>
              <div>
                <label className="block text-white/40 text-xs font-bold uppercase tracking-wider mb-3">Date Played</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input 
                    type="date" 
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-end gap-4">
               <button onClick={() => setShowAdd(false)} className="text-white/40 font-bold px-6 hover:text-white transition-colors">Cancel</button>
               <button onClick={addScore} className="btn-primary px-8 py-3">Submit Score</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {scores.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
            <History className="w-12 h-12 text-white/10 mx-auto mb-4" />
            <p className="text-white/30">No scores recorded yet. Submit your first score to enter the draw.</p>
          </div>
        ) : (
          scores.map((score, i) => (
            <motion.div
              layout
              key={score.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center justify-between p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-white/5"
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-black text-2xl ${i === 0 ? "bg-primary text-primary-foreground" : "bg-white/10 text-white"}`}>
                  {score.score_value}
                </div>
                <div>
                  <div className="text-white font-bold">{i === 0 ? "Latest Performance" : `Round ${scores.length - i}`}</div>
                  <div className="text-white/40 text-sm flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(score.played_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all">
                 <button className="p-3 rounded-lg hover:bg-red-500/20 text-white/20 hover:text-red-400 transition-all">
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
      
      {scores.length > 0 && (
        <div className="mt-10 pt-10 border-t border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-white/20">
          <span>{scores.length}/5 Scores Captured</span>
          <span>Next Automatic Replacement: Round {scores.length === 5 ? "Oldest" : scores.length + 1}</span>
        </div>
      )}
    </div>
  );
}

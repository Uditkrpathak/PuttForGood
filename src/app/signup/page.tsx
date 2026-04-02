"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Check, ArrowRight, Heart, Trophy, ShieldCheck, Mail, Lock, User, Eye, EyeOff, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

import { type Charity } from "@/lib/types";

export default function SignupFlow() {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedCharity, setSelectedCharity] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [charities, setCharities] = useState<Charity[]>([]);

  useEffect(() => {
    async function fetchCharities() {
      const { data } = await supabase.from("charities").select("*").eq("is_active", true);
      if (data && data.length > 0) {
        setCharities(data);
      } else {
        // Fallback to static if DB is empty for demo
        setCharities([
          { id: "1", name: "Green Trees Foundation", category: "Environment", description: null, impact_goal: null, location: null, image_url: null },
          { id: "2", name: "Water for Life", category: "Health", description: null, impact_goal: null, location: null, image_url: null },
          { id: "3", name: "Junior Golf Academy", category: "Sports", description: null, impact_goal: null, location: null, image_url: null },
        ]);
      }
    }
    fetchCharities();
  }, []);

  const handleCreateAccount = async () => {
    if (step === 1) {
      if (!fullName || !email || !password) {
        setError("Please fill in all fields");
        return;
      }
      setError(null);
      setStep(2);
    } else if (step === 2) {
      if (!selectedCharity) return;
      
      setLoading(true);
      setError(null);

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          }
        }
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (authData.user) {
        // Update profile with selected charity
        const { error: profileError } = await supabase
          .from("profiles")
          .update({ selected_charity_id: selectedCharity })
          .eq("id", authData.user.id);
        
        if (profileError) {
            console.error("Profile update error:", profileError);
        }
        setStep(3);
      }
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col pt-32 pb-24">
      <Navbar />
      
      <div className="container mx-auto px-6 flex-1 flex flex-col items-center justify-center">
        <div className="max-w-2xl w-full">
            {/* Progress Bars */}
            <div className="flex items-center gap-2 mb-12">
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`flex-1 h-2 rounded-full transition-all duration-500 ${step >= s ? "bg-primary shadow-[0_0_10px_rgba(204,255,0,0.5)]" : "bg-white/10"}`} />
                ))}
            </div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="glass-dark p-10 md:p-16 rounded-[3rem] border border-white/5"
                    >
                        <h2 className="text-4xl font-black text-white mb-4 italic tracking-tight underline decoration-primary decoration-4 underline-offset-4">Create Your Account</h2>
                        <p className="text-white/40 mb-10 text-lg italic">Join the premium community of golfers giving back.</p>
                        
                        <div className="space-y-6">
                            {error && (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold italic">
                                    {error}
                                </div>
                            )}
                            <div className="relative group">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                                <input 
                                    type="text" 
                                    placeholder="Full Name" 
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 group-hover:border-white/30 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-primary/50 transition-all font-medium" 
                                />
                            </div>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                                <input 
                                    type="email" 
                                    placeholder="Email Address" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 group-hover:border-white/30 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-primary/50 transition-all font-medium" 
                                />
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="Create Password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 group-hover:border-white/30 rounded-2xl py-4 pl-14 pr-14 text-white focus:outline-none focus:border-primary/50 transition-all font-medium" 
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-primary transition-all focus:outline-none"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <button 
                            onClick={handleCreateAccount}
                            className="w-full btn-primary py-5 mt-10 text-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 group shadow-2xl"
                        >
                            Next Step <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-all" />
                        </button>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="glass-dark p-10 md:p-16 rounded-[3rem] border border-white/5"
                    >
                        <h2 className="text-4xl font-black text-white mb-4 italic tracking-tight underline decoration-primary decoration-4 underline-offset-4">Select Your Cause</h2>
                        <p className="text-white/40 mb-10 text-lg italic">At least 10% of your sub goes directly to your choice.</p>
                        
                        <div className="space-y-4">
                            {charities.map((c) => (
                                <button 
                                    key={c.id}
                                    onClick={() => setSelectedCharity(c.id)}
                                    className={`w-full p-6 rounded-2xl border transition-all flex items-center justify-between group ${selectedCharity === c.id ? "bg-primary border-primary" : "bg-black/40 border-white/10 hover:border-white/30"}`}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${selectedCharity === c.id ? "bg-white/20 text-white shadow-inner" : "bg-white/5 text-white/20"}`}>
                                            <Heart className={`w-6 h-6 ${selectedCharity === c.id ? "fill-white" : ""}`} />
                                        </div>
                                        <div className="text-left">
                                            <div className={`font-bold text-lg ${selectedCharity === c.id ? "text-primary-foreground" : "text-white group-hover:text-primary"}`}>{c.name}</div>
                                            <div className={`text-xs font-black uppercase tracking-widest ${selectedCharity === c.id ? "text-primary-foreground/60" : "text-white/20"}`}>{c.category}</div>
                                        </div>
                                    </div>
                                    {selectedCharity === c.id && <Check className="text-primary-foreground w-6 h-6" />}
                                </button>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                            <button onClick={() => setStep(1)} className="text-white/40 font-bold hover:text-white transition-all italic tracking-tighter uppercase text-xs">Back</button>
                            <button 
                                onClick={handleCreateAccount}
                                disabled={!selectedCharity || loading}
                                className={`btn-primary px-12 py-5 text-xl font-black uppercase tracking-widest shadow-2xl transition-all flex items-center gap-3 ${(!selectedCharity || loading) ? "opacity-50 grayscale cursor-not-allowed" : ""}`}
                            >
                                {loading ? (
                                    <>Processing... <Loader2 className="w-6 h-6 animate-spin" /></>
                                ) : (
                                    <>Continue <Check className="w-6 h-6" /></>
                                )}
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-dark p-10 md:p-16 rounded-[4rem] border border-primary/30 text-center relative overflow-hidden"
                    >
                         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_var(--color-primary)_0%,_transparent_40%)] opacity-10" />
                         
                         <div className="w-24 h-24 bg-primary/20 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-[0_0_40px_rgba(204,255,0,0.2)]">
                             <ShieldCheck className="w-12 h-12 text-primary" />
                         </div>

                         <h2 className="text-4xl font-black text-white mb-4 italic tracking-tight underline decoration-primary decoration-4 underline-offset-4">Welcome to the Club</h2>
                         <p className="text-white/40 mb-12 text-lg italic max-w-sm mx-auto">Your foundation is ready. You are now eligible to win the $125k April Jackpot while supporting {charities.find(c => c.id === selectedCharity)?.name || 'your chosen cause'}.</p>
                         
                         <Link href="/dashboard" className="w-full btn-primary py-5 text-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 group">
                             Enter Dashboard <Trophy className="w-6 h-6 group-hover:rotate-12 transition-all" />
                         </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

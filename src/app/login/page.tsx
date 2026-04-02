"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Mail, Lock, LogIn, ArrowRight, User, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (!authError) {
        router.push("/dashboard");
    } else {
        setError(authError.message);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-background flex flex-col pt-32 pb-24">
      <Navbar />
      
      <div className="container mx-auto px-6 flex-1 flex flex-col items-center justify-center">
        <div className="max-w-xl w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark p-10 md:p-16 rounded-[3rem] border border-white/5"
            >
                <div>
                     <h2 className="text-4xl font-black text-white mb-3 italic tracking-tight underline decoration-primary decoration-4 underline-offset-4">Sign In</h2>
                     <p className="text-white/40 mb-10 text-lg italic uppercase tracking-widest text-[10px]">PuttForGood Player Access</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold italic">
                            {error}
                        </div>
                    )}
                    <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                        <input 
                            type="email" 
                            placeholder="Email Address" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-black/40 border border-white/10 group-hover:border-white/30 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-primary/50 transition-all font-medium" 
                        />
                    </div>
                    <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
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

                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-5 text-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all group active:scale-95"
                    >
                        {loading ? "Authenticating..." : (
                            <>
                                Access Dashboard <ArrowRight className="w-6 h-6 group-hover:translate-x-1" />
                            </>
                        )}
                    </button>
                    
                    <div className="pt-8 border-t border-white/5">
                        <button 
                            type="button"
                            className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all"
                        >
                            <User className="w-5 h-5" /> Sign in with Social
                        </button>
                    </div>

                    <div className="mt-8 text-center text-sm">
                        <span className="text-white/30">New to the platform?</span>{" "}
                        <Link href="/signup" className="text-primary font-black uppercase tracking-widest text-[10px] hover:underline decoration-primary/50">Create Account</Link>
                    </div>
                </form>
            </motion.div>
        </div>
      </div>
    </main>
  );
}

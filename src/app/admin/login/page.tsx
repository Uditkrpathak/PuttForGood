"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Lock, User, ShieldCheck, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data: { user }, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (loginError) {
        setError(loginError.message);
        setLoading(false);
        return;
    }

    if (user) {
        // Verify admin status
        const { data: profile } = await supabase
            .from("profiles")
            .select("is_admin")
            .eq("id", user.id)
            .single();
        
        if (profile?.is_admin) {
            router.push("/admin");
        } else {
            setError("Unauthorized access. Admin privileges required.");
            await supabase.auth.signOut();
        }
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#020617] flex flex-col pt-32 pb-24 relative overflow-hidden">
        {/* Abstract Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <Navbar />
      
      <div className="container mx-auto px-6 flex-1 flex flex-col items-center justify-center relative z-10">
        <div className="max-w-md w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark p-12 rounded-[3.5rem] border border-white/5 relative overflow-hidden"
            >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <History className="w-32 h-32 text-primary" />
                </div>

                <div className="text-center mb-10">
                     <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(204,255,0,0.1)]">
                        <ShieldCheck className="text-primary w-8 h-8" />
                     </div>
                     <h2 className="text-3xl font-black text-white mb-2 italic tracking-tight">Admin Gateway</h2>
                     <p className="text-white/30 text-xs font-black uppercase tracking-widest leading-relaxed">System Operator Authentication</p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-6">
                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs font-bold text-center italic">
                            {error}
                        </div>
                    )}

                    <div className="relative group">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                        <input 
                            type="email" 
                            placeholder="Operator Email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-black/60 border border-white/5 group-hover:border-white/20 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-primary/50 transition-all font-medium text-sm" 
                        />
                    </div>

                    <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-5 h-5" />
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Secure Key" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full bg-black/60 border border-white/5 group-hover:border-white/20 rounded-2xl py-4 pl-14 pr-14 text-white focus:outline-none focus:border-primary/50 transition-all font-medium text-sm" 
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
                        className="w-full btn-primary py-5 text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all group shadow-[0_0_30px_rgba(204,255,0,0.1)] hover:shadow-[0_0_40px_rgba(204,255,0,0.2)]"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                            <>
                                Authenticate Access <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                            </>
                        )}
                    </button>
                    
                    <div className="mt-8 text-center text-[10px] font-bold text-white/10 uppercase tracking-widest leading-relaxed">
                        Authorized Personnel Only.<br />Strict access monitoring in effect.
                    </div>
                </form>
            </motion.div>
        </div>
      </div>
    </main>
  );
}

// Internal component mock for history icon decorative use
function History({ className }: { className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l4 2" />
        </svg>
    )
}

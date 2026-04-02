"use client";

import ScoreDashboard from "@/components/ScoreDashboard";
import Navbar from "@/components/Navbar";
import DrawIntegrity from "@/components/DrawIntegrity";
import WinnerVerification from "@/components/WinnerVerification";
import { ShieldCheck, Trophy, Heart, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

interface Charity {
  id: string;
  name: string;
  category: string;
}

interface Profile {
  id: string;
  full_name: string | null;
  subscription_status: 'active' | 'inactive' | 'lapsed';
  renewal_date: string | null;
  selected_charity_id: string | null;
  charities?: Charity;
}

export default function Dashboard() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [charity, setCharity] = useState<Charity | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    async function getProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // ... (fetch logic)
        const { data: profileData } = await supabase
          .from("profiles")
          .select("*, charities(*)")
          .eq("id", user.id)
          .single();
        
        if (profileData) {
          setProfile(profileData);
          if (profileData.charities) {
            setCharity(profileData.charities);
          }
        }

        // Handle simulated checkout success
        if (typeof window !== 'undefined' && window.location.search.includes('success=true')) {
            await supabase.from('profiles').update({ 
               subscription_status: 'active',
               renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
            }).eq('id', user.id);
            alert("Payment successful! Your subscription is active.");
            window.history.replaceState({}, document.title, window.location.pathname); // clear URL
            
            if (profileData) {
               profileData.subscription_status = 'active';
               profileData.renewal_date = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
               setProfile(profileData);
            }
        }
      }
      setLoading(false);
    }
    getProfile();
  }, []);

  const handleCheckout = async () => {
    if (!profile) return;
    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "monthly", userId: profile.id }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Checkout failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error starting checkout");
    }
    setCheckoutLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  const cards = [
    { 
        title: "Subscription", 
        value: profile?.subscription_status === 'active' ? "Active" : "Inactive", 
        sub: profile?.renewal_date ? `Renews on ${new Date(profile.renewal_date).toLocaleDateString()}` : "No active sub", 
        icon: ShieldCheck, 
        color: profile?.subscription_status === 'active' ? "text-green-400" : "text-white/20",
        action: profile?.subscription_status !== 'active' ? (
           <button 
             onClick={handleCheckout} 
             disabled={checkoutLoading}
             className="mt-4 px-4 py-2 bg-primary text-black text-xs font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all w-full flex justify-center gap-2 items-center"
           >
             {checkoutLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Activate for $10/mo"}
           </button>
        ) : null
    },
    { title: "Next Draw", value: "12d 14h", sub: "April Monthly Jackpot", icon: Trophy, color: "text-primary" },
    { 
        title: "Total Impact", 
        value: "$0.00", 
        sub: charity ? `To: ${charity.name}` : "No charity selected", 
        icon: Heart, 
        color: "text-accent" 
    },
  ];

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="mb-12">
            <h1 className="text-4xl font-black text-white mb-2">
                Welcome Back, <span className="text-primary italic">{profile?.full_name?.split(' ')[0] || 'Player'}</span>
            </h1>
            <p className="text-white/40">You&apos;re currently eligible for the $125k April Jackpot.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {cards.map((card, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="p-8 glass-dark rounded-[2rem] border border-white/5 relative group hover:border-white/10 transition-all overflow-hidden"
             >
               <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-110">
                 <card.icon className={`w-20 h-20 ${card.color}`} />
               </div>
               
               <div className="text-white/40 text-xs font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                 <card.icon className={`w-4 h-4 ${card.color}`} />
                 {card.title}
               </div>
               
               <div className="text-4xl font-black text-white mb-2">{card.value}</div>
               <div className="text-white/30 text-sm">{card.sub}</div>
               {card.action && <div className="mt-4 relative z-10">{card.action}</div>}
             </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <ScoreDashboard />
            <WinnerVerification />
        </div>

        <div className="mt-16 bg-primary/10 border border-primary/20 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 group cursor-pointer hover:bg-primary/20 transition-all">
            <div className="flex items-center gap-8">
                <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-all">
                    <Heart className="text-primary w-10 h-10" />
                </div>
                <div>
                   <h3 className="text-2xl font-black text-white group-hover:text-primary transition-all">Explore Charity Marketplace</h3>
                   <p className="text-white/40 max-w-md mt-1 italic">Discover over 40+ local charities you can support with your weekly rounds.</p>
                </div>
            </div>
            <Link href="/charities" className="btn-primary flex items-center gap-2 py-4 px-8 group-hover:scale-105">
                Go Explore <ArrowRight className="w-5 h-5" />
            </Link>
        </div>
      </div>
      
      <DrawIntegrity />
    </main>
  );
}

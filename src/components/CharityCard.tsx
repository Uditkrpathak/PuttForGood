"use client";

import { Heart, ExternalLink, MapPin, Target, Loader2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export interface Charity {
  id: string;
  name: string;
  category: string;
  description: string | null;
  impact_goal: string | null;
  location: string | null;
  image_url: string | null;
}

export default function CharityCard({ charity }: { charity: Charity }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSelect = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({ selected_charity_id: charity.id })
      .eq("id", user.id);

    if (!error) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group glass-dark rounded-[2rem] border border-white/5 overflow-hidden hover:border-primary/30 transition-all flex flex-col"
    >
      <div className="relative h-48 bg-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <div className="absolute top-4 left-4 z-20 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
          {charity.category}
        </div>
        <div className="w-full h-full flex items-center justify-center text-white/10 font-black text-2xl group-hover:scale-110 transition-transform duration-500 italic">
           {charity.name.split(' ')[0]} PHOTO
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-2xl font-black text-white group-hover:text-primary transition-all leading-tight">{charity.name}</h3>
          <button className="p-2 text-white/20 hover:text-red-400 transition-colors">
            <Heart className="w-6 h-6" />
          </button>
        </div>

        <p className="text-white/40 text-sm mb-6 line-clamp-2 leading-relaxed italic">{charity.description}</p>
        
        <div className="space-y-4 mb-8 flex-1">
          <div className="flex items-center gap-3 text-xs text-white/60 font-medium">
            <MapPin className="w-4 h-4 text-primary" />
            {charity.location}
          </div>
          <div className="flex items-center gap-3 text-xs text-white/60 font-medium">
            <Target className="w-4 h-4 text-accent" />
            Impact: <span className="text-white font-bold">{charity.impact_goal}</span>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex items-center justify-between gap-4">
           <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 transition-all">
             View Profile <ExternalLink className="w-4 h-4" />
           </button>
           <button 
             onClick={handleSelect}
             disabled={loading || success}
             className={`px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-black hover:scale-105 active:scale-95 transition-all flex items-center gap-2 ${success ? "bg-green-500 text-white" : ""}`}
           >
             {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (success ? <Check className="w-4 h-4" /> : "Select")}
           </button>
        </div>
      </div>
    </motion.div>
  );
}

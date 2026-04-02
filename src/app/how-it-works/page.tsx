"use client";

import Navbar from "@/components/Navbar";
import { ShieldCheck, Trophy, Heart, ArrowRight, CheckCircle, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HowItWorks() {
  const steps = [
    { 
        title: "Join the Club", 
        description: "Set up your account and choose which charity you want to support with every round you play.", 
        icon: Smartphone, 
        color: "text-primary" 
    },
    { 
        title: "Play Your Rounds", 
        description: "Play your regular golf rounds and capture your Stableford scores using your favorite scoring app.", 
        icon: Trophy, 
        color: "text-accent" 
    },
    { 
        title: "Support Your Cause", 
        description: "10% of your subscription goes directly to your selected charity, making every putt matter.", 
        icon: Heart, 
        color: "text-red-400" 
    },
    { 
        title: "Win Big Rewards", 
        description: "Enter our monthly jackpot draws. The more consistent you play, the better your chances.", 
        icon: ShieldCheck, 
        color: "text-green-400" 
    }
  ];

  return (
    <main className="min-h-screen bg-background pt-32 pb-24 text-white">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="mb-24 text-center">
            <div className="flex items-center justify-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-6">
                <CheckCircle className="w-5 h-5" /> Verified & Scalable Impact
            </div>
            <h1 className="text-6xl font-black mb-6 italic tracking-tight underline decoration-primary decoration-8 underline-offset-8">How it <span className="text-primary italic">Works</span></h1>
            <p className="text-white/40 max-w-xl mx-auto text-xl leading-relaxed italic mt-12">The world’s first subscription-based golf platform designed to drive social change through performance.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {steps.map((step, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-10 glass-dark rounded-[3rem] border border-white/5 relative group hover:border-white/10 transition-all"
                >
                    <div className="text-8xl font-black text-white/5 absolute top-4 right-4 pointer-events-none italic opacity-0 group-hover:opacity-100 transition-all font-serif">0{i+1}</div>
                    <div className={`w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-all shadow-[0_0_20px_rgba(255,255,255,0.05)]`}>
                        <step.icon className={`w-8 h-8 ${step.color}`} />
                    </div>
                    <h3 className="text-2xl font-black mb-4 italic tracking-tight group-hover:text-primary transition-all">{step.title}</h3>
                    <p className="text-white/40 leading-relaxed italic text-sm">{step.description}</p>
                </motion.div>
            ))}
        </div>

        <section className="p-16 glass-dark rounded-[4rem] border border-primary/20 text-center relative overflow-hidden bg-gradient-to-t from-primary/5 to-transparent">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(204,255,0,0.1),_transparent_40%)]" />
            <h2 className="text-4xl font-black mb-8 italic tracking-tight relative z-10">Ready to make your rounds matter?</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
                <Link href="/signup" className="btn-primary py-5 px-12 text-xl font-black uppercase tracking-widest flex items-center gap-3 shadow-[0_0_40px_rgba(204,255,0,0.2)]">
                    Join Platform <ArrowRight className="w-6 h-6" />
                </Link>
                <Link href="/charities" className="text-white/40 font-bold px-8 hover:text-white transition-all text-lg italic underline decoration-white/10 underline-offset-4 decoration-2">
                    Browse Charities
                </Link>
            </div>
        </section>
      </div>
    </main>
  );
}

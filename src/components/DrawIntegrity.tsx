"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Info, FileText, Lock } from "lucide-react";

export default function DrawIntegrity() {
  const steps = [
    { title: "Score Verification", icon: ShieldCheck, text: "Wait for round verification from your course platform." },
    { title: "Monthly Pool Lockdown", icon: Lock, text: "The prize pool is locked on the 1st of every month at UTC PM." },
    { title: "Algorithmic Draw", icon: FileText, text: "Winners are generated using our weighted score-based algorithm." },
    { title: "Blockchain Settlement", icon: Lock, text: "All payouts are recorded on-chain for total transparency." },
  ];

  return (
    <div className="py-16 md:py-24 border-t border-white/5 relative overflow-hidden mt-32">
        <div className="container mx-auto px-6 max-w-5xl">
            <header className="mb-20">
                <div className="flex items-center gap-3 text-sm font-black tracking-widest text-[#BFFF00] uppercase mb-4">
                    <ShieldCheck className="w-5 h-5" /> Integrity First
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">Total Transparency for <span className="text-primary italic">Every Draw.</span></h2>
                <p className="text-white/40 mt-4 max-w-2xl leading-relaxed">PuttForGood isn’t a lottery. It’s a performance-weighted reward pool where every dollar is tracked and every winner is verified.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {steps.map((step, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="p-8 glass-dark rounded-[1.5rem] border border-white/5 relative group transition-all"
                    >
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 border border-primary/20">
                            <step.icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-white font-bold mb-3">{step.title}</h3>
                        <p className="text-white/30 text-sm leading-relaxed">{step.text}</p>
                    </motion.div>
                ))}
            </div>
            
            <div className="mt-16 bg-card border border-white/5 p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all scale-150">
                    <Info className="w-40 h-40 text-primary" />
                </div>
                
                <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-2">How We Handle Your Funds</h4>
                    <p className="text-white/40 text-sm italic max-w-lg">Each subscription fee is split: 10% Charity (Minimum), 45% Prize Pool, and 45% Platform Operations & Verified Payouts. All calculations are audited monthly.</p>
                </div>
                <button className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-10 rounded-full transition-all border border-white/5">
                    View Audit Report
                </button>
            </div>
        </div>
    </div>
  );
}

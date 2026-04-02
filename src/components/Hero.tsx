"use client";

import { motion } from "framer-motion";
import { Heart, Trophy, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden lg:pt-48 lg:pb-32">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_-20%,_var(--color-primary)_0%,_transparent_40%)] opacity-10" />
      
      <div className="container relative z-10 px-6 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-white/70 text-sm font-medium mb-8 border border-white/5"
          >
            <Heart className="w-4 h-4 text-primary animate-pulse" />
            <span>Over <span className="text-primary font-bold">$1.2M</span> Donated to Local Charities</span>
          </motion.div>

          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-5xl font-black text-white md:text-7xl lg:text-8xl leading-[1.1] mb-8"
          >
            Win <span className="text-primary italic">Big</span>. <br/>
            Give <span className="text-accent italic">Bigger</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/50 max-w-2xl mx-auto mb-10"
          >
            The premium golf subscription that turns your weekly scores into charitable impact. Win monthly cash pools while supporting causes that matter.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup" className="btn-primary w-full sm:w-auto px-8 py-4 text-lg">
              Start Subscription <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 text-white font-bold hover:bg-white/5 transition-all">
              See Draw Mechanics
            </button>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32">
            {[
                { icon: Trophy, title: "Monthly Prize Pool", text: "Subscription fees go directly into transparent prize pools calculated in real-time." },
                { icon: ShieldCheck, title: "Verified Results", text: "Submit your Stableford scores and get verified by our automated draw engine." },
                { icon: Heart, title: "Direct Charity Impact", text: "At least 10% of your sub goes directly to your chosen charity. Always." }
            ].map((feature, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className="p-8 glass-dark rounded-3xl border border-white/5 relative group hover:border-primary/20 transition-all"
                >
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                        <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-white/40 leading-relaxed">{feature.text}</p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}

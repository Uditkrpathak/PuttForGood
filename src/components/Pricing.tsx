"use client";

import { Check, Zap } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Monthly Player",
    price: "29",
    period: "/mo",
    description: "Perfect for regular golfers who want to support and win.",
    features: [
      "Enter 5 scores per month",
      "Standard Draw Eligibility",
      "10% Charity Contribution",
      "Basic Performance Stats",
    ],
    cta: "Start Monthly",
    recommended: false,
  },
  {
    name: "Annual Legend",
    price: "290",
    period: "/yr",
    description: "Get 2 months free and maximum charitable impact.",
    features: [
      "Unlimited Score Entries",
      "Priority Draw Verification",
      "Choice of 3 Charities",
      "Advanced Performance Analytics",
      "Exclusive Annual Rewards",
    ],
    cta: "Go Annual",
    recommended: true,
  },
];

export default function Pricing() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">Choose Your Impact</h2>
          <p className="text-white/40">Select the plan that fits your game. Cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border transition-all ${
                plan.recommended
                  ? "bg-primary/5 border-primary shadow-[0_0_40px_rgba(204,255,0,0.1)]"
                  : "bg-card border-white/5 hover:border-white/20"
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" />
                  Most Impact
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">${plan.price}</span>
                <span className="text-white/40 font-medium">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-white/70 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.recommended ? "bg-primary text-primary-foreground" : "bg-white/10 text-white"}`}>
                      <Check className="w-3 h-3" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-2xl font-bold transition-all ${
                  plan.recommended
                    ? "bg-primary text-primary-foreground hover:scale-[1.02] active:scale-95"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

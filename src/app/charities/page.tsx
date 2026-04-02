"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import CharityCard, { type Charity } from "@/components/CharityCard";
import { Search, History, HelpCircle } from "lucide-react";

export default function CharityDirectory() {
  const [charities, setCharities] = useState<Charity[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
     const fetchCharities = async () => {
        const { data } = await supabase
            .from('charities')
            .select('*')
            .eq('is_active', true);
        
        if (data) setCharities(data as Charity[]);
     };
     fetchCharities();
  }, []);

  const categories = ["All", "Environment", "Health", "Sports", "Social", "Education"];

  const filteredCharities = charities.filter(c => 
    (activeCategory === "All" || c.category === activeCategory) &&
    ((c.name || "").toLowerCase().includes(searchTerm.toLowerCase()) || 
     (c.description || "").toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="mb-16">
            <h1 className="text-5xl font-black text-white mb-4">Choose Your <span className="text-primary italic">Impact</span></h1>
            <p className="text-white/40 max-w-2xl text-lg italic">Select a partner charity to receive 10% or more of your global subscription fee. Change your selection at any time.</p>
        </header>

        <div className="flex flex-col lg:flex-row items-center gap-6 mb-12">
            {/* Search Input */}
            <div className="relative w-full lg:flex-1 group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 group-hover:text-primary transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search by name, cause or mission..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white/5 border border-white/5 group-hover:border-white/10 rounded-[2rem] py-6 pl-16 pr-8 text-white text-lg focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-white/20"
                />
            </div>
            
            {/* Category Pills */}
            <div className="flex items-center gap-3 overflow-x-auto pb-4 lg:pb-0 w-full lg:w-auto scrollbar-hide">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] transition-all whitespace-nowrap border ${
                            activeCategory === cat ? "bg-primary text-primary-foreground border-primary" : "bg-white/5 text-white/40 border-white/5 hover:border-white/20"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        {/* Charity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCharities.length > 0 ? (
                filteredCharities.map((charity, i) => (
                    <CharityCard key={charity.id} charity={charity} />
                ))
            ) : (
                <div className="col-span-full py-40 text-center border-4 border-dashed border-white/5 rounded-[4rem]">
                    <History className="w-20 h-20 text-white/10 mx-auto mb-8 animate-spin-slow" />
                    <h3 className="text-4xl font-black text-white mb-4">No Charities Found</h3>
                    <p className="text-white/30 text-xl font-medium italic">We&apos;re searching for more impact partners. Try adjusting your search query.</p>
                </div>
            )}
        </div>

        {/* Impact FAQ Footer */}
        <div className="mt-32 p-12 glass-dark rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex-1">
                <div className="flex items-center gap-3 text-primary text-xs font-black uppercase tracking-widest mb-6">
                    <HelpCircle className="w-5 h-5" /> Independent Giving
                </div>
                <h3 className="text-3xl font-black text-white mb-6">Want to give more?</h3>
                <p className="text-white/40 text-lg leading-relaxed italic max-w-xl">You can voluntarily increase your percentage or make independent donations not tied to gameplay through our secure checkout.</p>
            </div>
            <button className="btn-primary px-12 py-5 text-xl group whitespace-nowrap">
                Make Donation <Search className="ml-3 w-6 h-6 inline group-hover:translate-x-1 transition-all" />
            </button>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { runAlgorithmicSimulation, publishDraw, DrawResult } from "@/lib/drawEngine";
import { 
  Users, 
  Trophy, 
  Heart, 
  BarChart3, 
  Search, 
  MoreVertical, 
  Play, 
  Save, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  CreditCard
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"users" | "draws" | "charities" | "winners" | "analytics">("users");

  const [users, setUsers] = useState<any[]>([]);
  const [charities, setCharities] = useState<any[]>([]);
  const [winners, setWinners] = useState<any[]>([]);
  const [stats, setStats] = useState({ pool: 125000, totalUsers: 0 });
  const [drawSimulation, setDrawSimulation] = useState<DrawResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAdminData() {
        setLoading(true);
        // Fetch Users
        const { data: userData } = await supabase.from('profiles').select('*, charities(name)').limit(10);
        if (userData) setUsers(userData);

        // Fetch Winners
        const { data: winnerData } = await supabase.from('winners').select('*, profiles(full_name)').limit(5);
        if (winnerData) setWinners(winnerData);

        // Fetch Charities
        const { data: charityData } = await supabase.from('charities').select('*');
        if (charityData) setCharities(charityData);

        // Fetch Pool Stats (Mock/Calculated)
        const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
        setStats(prev => ({ ...prev, totalUsers: count || 0 }));
        
        setLoading(false);
    }
    fetchAdminData();
  }, []);

  const simulateDrawInAdmin = async () => {
    setLoading(true);
    try {
        const res = await runAlgorithmicSimulation(stats.pool);
        setDrawSimulation(res);
    } catch (err) {
        console.error(err);
    }
    setLoading(false);
  };

  const publishAndAlert = async () => {
      setLoading(true);
      if (drawSimulation) {
          await publishDraw(drawSimulation);
          alert('Draw Published & Results Saved!');
      }
      setLoading(false);
  };

  const tabs = [
    { id: "users", icon: Users, label: "Users" },
    { id: "draws", icon: Trophy, label: "Draws" },
    { id: "charities", icon: Heart, label: "Charities" },
    { id: "winners", icon: CheckCircle, label: "Winners" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
  ];

  return (
    <main className="min-h-screen bg-[#050B1D] pt-32 pb-24">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
                <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[10px] mb-2">
                    <TrendingUp className="w-4 h-4" /> System Control Center
                </div>
                <h1 className="text-4xl font-black text-white italic tracking-tight underline decoration-primary decoration-4 underline-offset-4">Admin Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
                 <div className="glass-dark border border-white/5 p-4 rounded-2xl flex items-center gap-4">
                    <div className="text-right">
                        <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Total Prize Pool</div>
                        <div className="text-white font-black text-xl">${stats.pool.toLocaleString()}</div>
                    </div>
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                        <Trophy className="text-primary w-6 h-6" />
                    </div>
                 </div>
            </div>
        </header>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mb-12 bg-white/5 p-2 rounded-2xl w-fit border border-white/5">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                        activeTab === tab.id ? "bg-primary text-primary-foreground" : "text-white/40 hover:text-white"
                    }`}
                >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                </button>
            ))}
        </div>

        {/* Tab Content Rendering */}
        <AnimatePresence mode="wait">
            {activeTab === "users" && (
                <motion.div
                    key="users"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="glass-dark rounded-[2.5rem] border border-white/5 overflow-hidden"
                >
                    <div className="p-8 border-b border-white/5 flex items-center justify-between gap-6">
                        <div className="relative flex-1 max-w-sm group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-all w-4 h-4" />
                            <input 
                                type="text" 
                                placeholder="Search by email or name..." 
                                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-primary/50"
                            />
                        </div>
                        <button className="btn-primary py-3 px-6 text-sm">Add New Manager</button>
                    </div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="p-8 text-white/40 text-xs font-black uppercase tracking-widest">User & Status</th>
                                <th className="p-8 text-white/40 text-xs font-black uppercase tracking-widest">Selected Charity</th>
                                <th className="p-8 text-white/40 text-xs font-black uppercase tracking-widest">Last Entry</th>
                                <th className="p-8 text-white/40 text-xs font-black uppercase tracking-widest">Subscription</th>
                                <th className="p-8 text-white/40 text-xs font-black uppercase tracking-widest">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {users.map((item, i) => (
                                <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-all text-white/70">
                                    <td className="p-8 flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center font-bold">{(item.full_name || 'U')[0]}</div>
                                        <div>
                                            <div className="text-white font-bold">{item.full_name || 'Anonymous Player'}</div>
                                            <div className="text-xs text-white/30 italic whitespace-nowrap">ID: {item.id.slice(0, 8)}...</div>
                                        </div>
                                    </td>
                                    <td className="p-8 italic">{item.charities?.name || 'No selection'}</td>
                                    <td className="p-8">Apr 0{i + 1}, 2024</td>
                                    <td className="p-8">
                                       <span className={`px-3 py-1 border rounded-full text-[10px] font-black uppercase tracking-widest leading-relaxed inline-block ${
                                          item.subscription_status === 'active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                                       }`}>
                                          {item.subscription_status}
                                       </span>
                                    </td>
                                    <td className="p-8">
                                        <button className="text-white/20 hover:text-white transition-all"><MoreVertical className="w-5 h-5" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            )}

            {activeTab === "draws" && (
                <motion.div
                    key="draws"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                    <div className="glass-dark rounded-[2.5rem] border border-white/5 p-10 flex flex-col items-center justify-center text-center">
                        <Trophy className="w-20 h-20 text-primary mb-8 animate-bounce-slow" />
                        <h2 className="text-3xl font-black text-white mb-4 italic tracking-tight">Configure Monthly Draw</h2>
                        <p className="text-white/40 mb-10 max-w-sm italic">Simulate the draw algorithm before publishing official results to the blockchain.</p>
                        
                        <div className="w-full flex flex-col gap-4">
                            <button 
                                onClick={simulateDrawInAdmin}
                                disabled={loading}
                                className="w-full btn-primary py-5 text-lg flex items-center justify-center gap-3"
                            >
                                <Play className="w-5 h-5 fill-current" /> {loading ? "Simulating..." : "Run Full Simulation"}
                            </button>
                            <button className="w-full py-5 rounded-2xl bg-white/5 text-white/40 font-bold hover:bg-white/10 transition-all">
                                Custom Algorithmic Weights
                            </button>
                        </div>
                    </div>

                    <div className="glass-dark rounded-[2.5rem] border border-white/5 p-10 relative overflow-hidden">
                        {drawSimulation ? (
                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                                <div className="text-primary text-[10px] font-black uppercase tracking-widest mb-6">Latest Simulation Output</div>
                                <div className="flex items-center gap-3 mb-10">
                                    {drawSimulation.winningNumbers.map((n: number, j: number) => (
                                        <div key={j} className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-2xl font-black text-white border border-white/10 shadow-2xl">
                                            {n}
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                                        <div>
                                            <div className="text-white font-bold">Match 4 Payout</div>
                                            <div className="text-white/30 text-xs italic leading-relaxed">4 Total Winners Detected</div>
                                        </div>
                                        <div className="text-accent font-black text-xl underline decoration-accent/30 decoration-2 underline-offset-4">${drawSimulation.payouts.match4.toFixed(0)}</div>
                                    </div>
                                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                                        <div>
                                            <div className="text-white font-bold">Match 3 Payout</div>
                                            <div className="text-white/30 text-xs italic leading-relaxed">42 Total Winners Detected</div>
                                        </div>
                                        <div className="text-white/40 font-black text-xl">${drawSimulation.payouts.match3.toFixed(0)}</div>
                                    </div>
                                </div>

                                 <button 
                                    onClick={publishAndAlert}
                                    disabled={loading}
                                    className="w-full mt-10 py-5 bg-green-500 text-black font-black uppercase tracking-widest text-sm rounded-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                                 >
                                    <Save className="w-4 h-4" /> {loading ? "Publishing..." : "Publish Results to Live"}
                                 </button>
                            </motion.div>
                        ) : (
                            <div className="h-full flex items-center justify-center text-white/10 text-xl font-black italic tracking-widest animate-pulse whitespace-nowrap">WAITING FOR SIMULATION...</div>
                        )}
                    </div>
                </motion.div>
            )}

            {activeTab === "winners" && (
                <motion.div
                    key="winners"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="glass-dark rounded-[2.5rem] border border-white/5 p-10"
                >
                    <header className="flex items-center justify-between gap-6 mb-12 border-b border-white/5 pb-10">
                        <div>
                            <h2 className="text-2xl font-black text-white italic tracking-tight">Pending Verifications</h2>
                            <p className="text-white/40 text-sm italic">Review proof screenshots and authorize payouts.</p>
                        </div>
                    </header>

                    <div className="space-y-4">
                        {winners.length > 0 ? winners.map((winner, i) => (
                            <div key={winner.id} className="group p-8 bg-white/5 rounded-[2rem] border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-12 hover:bg-white/10 transition-all relative">
                                <div className="absolute inset-y-0 left-0 w-1.5 bg-accent rounded-l-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                                
                                <div className="flex items-center gap-8">
                                    <div className="text-white/10 font-bold text-4xl">0{i+1}</div>
                                    <div>
                                        <div className="text-white font-bold text-xl">{winner.profiles?.full_name || 'Verification #'+winner.id.slice(0,4)}</div>
                                        <div className="text-xs text-white/30 italic uppercase tracking-widest mt-1">Status: {winner.verification_status}</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-12">
                                     <div className="text-right">
                                        <div className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1 leading-relaxed">Prize Amount</div>
                                        <div className="text-2xl font-black text-accent italic tracking-tighter">${winner.prize_amount.toLocaleString()}</div>
                                     </div>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-20 text-white/20 italic tracking-widest uppercase text-xs font-black">No pending verifications found</div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </main>
  );
}

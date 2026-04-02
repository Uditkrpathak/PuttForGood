"use client";

import Link from "next/link";
import { Heart, Trophy, User as UserIcon, Menu, LogOut, Shield } from "lucide-react";
import { type User } from "@supabase/supabase-js";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    const checkAdmin = async (userId: string) => {
        const { data } = await supabase
            .from('profiles')
            .select('is_admin')
            .eq('id', userId)
            .single();
        setIsAdmin(!!data?.is_admin);
    };

    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) checkAdmin(session.user.id);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) checkAdmin(session.user.id);
      else setIsAdmin(false);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 glass-dark border-b border-white/10" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center rotate-3 transition-transform group-hover:rotate-12">
            <Trophy className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">
            PUTT<span className="text-primary">FOR</span>GOOD
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <Link href="/charities" className="hover:text-primary transition-colors">Charities</Link>
          <Link href="/draws" className="hover:text-primary transition-colors">Pay & Play</Link>
          <Link href="/how-it-works" className="hover:text-primary transition-colors">How it Works</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              {isAdmin && (
                <Link href="/admin" className="hidden md:flex items-center gap-2 text-sm font-black text-primary hover:text-white transition-all mr-6 group">
                   <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
                   Admin Center
                </Link>
              )}
              <Link href="/dashboard" className="hidden md:flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-all">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <UserIcon className="w-4 h-4" />
                </div>
                Portal
              </Link>
              <button 
                onClick={handleLogout}
                className="text-white/40 hover:text-red-400 transition-all ml-4"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden md:block text-sm font-medium text-white/70 hover:text-white">
                Sign In
              </Link>
              <Link href="/signup" className="btn-primary py-2 px-5 text-sm">
                Join Platform
              </Link>
            </>
          )}
          <button className="md:hidden text-white">
            <Menu />
          </button>
        </div>
      </div>
    </nav>
  );
}

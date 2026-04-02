import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import ImpactStats from "@/components/ImpactStats";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ImpactStats />

      {/* Charities Teaser Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight underline decoration-primary decoration-4 underline-offset-8">Featured Impact Partners</h2>
            <p className="text-white/40 max-w-xl mx-auto">Choose a partner charity when you sign up. We’ve already helped over 40+ organizations worldwide.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-video glass rounded-3xl flex items-center justify-center opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer border border-white/5 relative group">
                <div className="absolute inset-0 bg-primary/10 rounded-3xl scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all" />
                <span className="text-white/20 font-black relative z-10">CHARITY LOGO</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      {/* Footer Teaser */}
      <footer className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-black">P</span>
              </div>
              <span className="text-xl font-black text-white">PUTTFORGOOD</span>
            </div>
            <p className="text-white/30 max-w-sm leading-relaxed">A modern, subscription-based golf platform combining performance tracking with massive charitable impact.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 italic">Navigation</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-primary transition-all">Draw Results</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Charity Partners</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Membership Tiers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 italic">Support</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-primary transition-all">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Terms of Play</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}

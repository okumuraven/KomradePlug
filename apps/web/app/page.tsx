import Link from 'next/link';
import { Flame, Compass, Zap, MapPin, Plus } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-dark overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-[-10%] -left-[10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] -right-[10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-black rounded-xl border border-white/10 flex items-center justify-center">
            <span className="text-primary font-black text-2xl tracking-tighter">K</span>
          </div>
          <div>
            <span className="text-xl font-black tracking-tighter italic">KOMRADE <span className="text-primary">PLUG</span></span>
            <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest leading-none">Campus Events, Plugged In</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/explore" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">EXPLORE</Link>
          <Link href="/trending" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">TRENDING</Link>
          <Link href="/login" className="btn btn-ghost px-4 py-2">LOGIN</Link>
          <Link href="/signup" className="btn btn-primary px-6 py-2.5">JOIN NOW</Link>
        </div>
        <Link href="/signup" className="md:hidden btn btn-primary px-5 py-2 text-xs">JOIN THE PLUG</Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-12 pb-20 md:px-12 lg:px-20 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[10px] font-black tracking-widest text-gray-300 uppercase">Live in 20+ Campuses</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] italic">
            YOUR CAMPUS<br />
            <span className="text-primary">PLUGGED IN.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 font-medium leading-relaxed max-w-lg">
            Discover the hottest bashes, tech hackathons, and cultural nights. One canonical feed per campo, shareable to WhatsApp in one tap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/signup" className="btn btn-primary text-lg px-10 py-5 group shadow-2xl shadow-primary/30">
              GET STARTED
              <Zap size={20} className="ml-2 fill-current" />
            </Link>
            <Link href="/explore" className="btn btn-outline text-lg px-10 py-5">
              EXPLORE EVENTS
            </Link>
          </div>
        </div>

        {/* Feature Cards Grid (Desktop) / Carousel (Mobile Simulation) */}
        <div className="grid grid-cols-2 gap-4 lg:gap-6">
          <div className="card p-6 lg:p-8 space-y-4 hover:-translate-y-2 transition-all cursor-default">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Flame size={28} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-xl font-black italic tracking-tight">PLUG SCORE</h3>
              <p className="text-sm text-gray-500 font-medium">Live hype meter per event. Know what's blazing before you step out.</p>
            </div>
          </div>

          <div className="card p-6 lg:p-8 space-y-4 translate-y-6 hover:translate-y-4 transition-all cursor-default">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500">
              <Compass size={28} />
            </div>
            <div>
              <h3 className="text-xl font-black italic tracking-tight">CAMPO FEED</h3>
              <p className="text-sm text-gray-500 font-medium">Switch between campuses. Filter by bashes, career talks, or hackathons.</p>
            </div>
          </div>

          <div className="card p-6 lg:p-8 space-y-4 hover:-translate-y-2 transition-all cursor-default">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
              <Zap size={28} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-xl font-black italic tracking-tight">NIKO HII</h3>
              <p className="text-sm text-gray-500 font-medium">One-tap RSVP. See which comrades are attending with live counts.</p>
            </div>
          </div>

          <div className="card p-6 lg:p-8 space-y-4 translate-y-6 hover:translate-y-4 transition-all cursor-default border-primary/20">
            <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
              <Plus size={28} />
            </div>
            <div>
              <h3 className="text-xl font-black italic tracking-tight">WEKA EVENT</h3>
              <p className="text-sm text-gray-500 font-medium">Any comrade can post an event in under 2 minutes. Plug the vibe!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Mobile App Style */}
      <footer className="relative z-10 px-6 py-12 md:px-12 lg:px-20 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">© 2026 KOMRADE PLUG — BUILT FOR THE CAMPUS CULTURE</p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><MapPin size={18} /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors font-bold text-xs">INSTAGRAM</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors font-bold text-xs">TWITTER</a>
        </div>
      </footer>
    </main>
  );
}

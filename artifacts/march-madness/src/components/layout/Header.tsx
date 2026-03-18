import { Link } from "wouter";
import { Trophy } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-primary overflow-hidden shadow-[0_0_15px_rgba(204,0,0,0.5)] group-hover:shadow-[0_0_25px_rgba(204,0,0,0.8)] transition-shadow duration-300">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Bain Logo" 
                className="w-8 h-8 object-contain brightness-0 invert"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wider text-white leading-none">Bain & Company</span>
              <span className="font-sans text-xs text-primary font-bold tracking-widest uppercase mt-1">Madness 2026</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#bracket" className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Bracket</a>
            <a href="#teams" className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Teams</a>
            <a href="#schedule" className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Schedule</a>
            <a href="#standings" className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Standings</a>
          </nav>

          <div className="flex items-center">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all font-semibold text-sm text-white">
              <Trophy className="w-4 h-4 text-primary" />
              <span>Current Leader: Unhinged Unit</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

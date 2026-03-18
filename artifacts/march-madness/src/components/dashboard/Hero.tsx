import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full min-h-[45vh] flex flex-col justify-center overflow-hidden border-b border-white/10">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Abstract dark corporate background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-background/20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Live Tournament Data</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-[1.1]">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">THE FIRM'S</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-500 to-orange-500 drop-shadow-[0_0_30px_rgba(204,0,0,0.4)]">MADNESS</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl font-sans leading-relaxed mb-10">
            Welcome to the 2026 Bain & Company collegiate simulation. Seven elite teams. Seven unhinged nicknames. One data-driven champion. Track the bracket, analyze the stats, and watch the chaos unfold.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a 
              href="#bracket"
              className="px-8 py-4 rounded-xl font-bold bg-primary text-white shadow-[0_0_20px_rgba(204,0,0,0.3)] hover:shadow-[0_0_30px_rgba(204,0,0,0.5)] hover:-translate-y-1 transition-all duration-300"
            >
              View Bracket
            </a>
            <a 
              href="#standings"
              className="px-8 py-4 rounded-xl font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300"
            >
              Firm Leaderboard
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}

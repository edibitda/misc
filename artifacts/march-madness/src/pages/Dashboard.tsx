import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/dashboard/Hero";
import { BracketView } from "@/components/dashboard/BracketView";
import { TeamCard } from "@/components/dashboard/TeamCard";
import { ScheduleTable } from "@/components/dashboard/ScheduleTable";
import { Leaderboard } from "@/components/dashboard/Leaderboard";
import { TEAMS } from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <Hero />
        
        <motion.div 
          className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Bracket Section */}
          <motion.section variants={itemVariants} id="bracket" className="scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-white/10 pb-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Tournament Bracket</h2>
                <p className="text-muted-foreground mt-2 font-sans">The path to the 2026 Bain championship.</p>
              </div>
              <div className="flex gap-3">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="w-3 h-3 rounded-sm bg-white/5 border border-white/10"></span> Final
                </span>
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="w-3 h-3 rounded-sm bg-primary/20 border border-primary/50"></span> Live
                </span>
              </div>
            </div>
            
            <div className="bg-card/30 rounded-2xl border border-white/5 p-4 md:p-8 backdrop-blur-sm">
              <BracketView />
            </div>
          </motion.section>

          {/* Teams Grid */}
          <motion.section variants={itemVariants} id="teams" className="scroll-mt-24">
            <div className="mb-10 border-b border-white/10 pb-6">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white">The Elite Seven</h2>
              <p className="text-muted-foreground mt-2 font-sans">Key stats for the qualifying simulation teams.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Object.keys(TEAMS).map((teamId) => (
                <TeamCard key={teamId} teamId={teamId} />
              ))}
            </div>
          </motion.section>

          {/* Schedule & Standings Row */}
          <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div id="schedule" className="lg:col-span-2 scroll-mt-24">
              <div className="mb-8 border-b border-white/10 pb-4">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Game Schedule</h2>
              </div>
              <ScheduleTable />
            </div>
            
            <div id="standings" className="scroll-mt-24">
              <div className="mb-8 border-b border-white/10 pb-4">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Standings</h2>
              </div>
              <Leaderboard />
            </div>
          </motion.section>

        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/60 py-12 mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 opacity-50">
            <img 
              src={`${import.meta.env.BASE_URL}images/logo.png`} 
              alt="Bain Logo" 
              className="w-6 h-6 object-contain brightness-0 invert"
            />
            <span className="font-display font-bold tracking-widest text-white uppercase text-sm">Bain & Company</span>
          </div>
          <p className="text-sm text-muted-foreground font-semibold tracking-wider uppercase">
            Internal Use Only. Confidential Simulation Data.
          </p>
        </div>
      </footer>
    </div>
  );
}

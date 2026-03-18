import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/dashboard/Hero";
import { BracketView } from "@/components/dashboard/BracketView";
import { TeamCards } from "@/components/dashboard/TeamCard";
import { GameSchedule } from "@/components/dashboard/GameSchedule";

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
          <motion.section variants={itemVariants} id="bracket" className="scroll-mt-24 -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-white/10 pb-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">Full Tournament Bracket</h2>
                </div>
              </div>
            </div>
            
            <div className="bg-card/30 border-y border-white/5 px-4 py-6">
              <BracketView />
            </div>
          </motion.section>

          <motion.section variants={itemVariants} id="schedule" className="scroll-mt-24">
            <div className="mb-10 border-b border-white/10 pb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Game Schedule</h2>
            </div>
            <GameSchedule />
          </motion.section>

          <motion.section variants={itemVariants} id="teams" className="scroll-mt-24">
            <div className="mb-10 border-b border-white/10 pb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Our Teams</h2>
            </div>
            <TeamCards />
          </motion.section>
        </motion.div>
      </main>

      <footer className="border-t border-white/10 bg-black/60 py-12 mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 opacity-50">
            <img 
              src={`${import.meta.env.BASE_URL}images/logo.png`} 
              alt="Bain Logo" 
              className="w-6 h-6 object-contain brightness-0 invert"
            />
            <span className="font-bold tracking-widest text-white uppercase text-sm">Bain & Company</span>
          </div>
          <p className="text-sm text-muted-foreground font-semibold tracking-wider uppercase">
            Internal Use Only. Confidential Simulation Data.
          </p>
        </div>
      </footer>
    </div>
  );
}

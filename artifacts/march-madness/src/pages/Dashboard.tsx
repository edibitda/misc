import { motion } from "framer-motion";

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

    </div>
  );
}

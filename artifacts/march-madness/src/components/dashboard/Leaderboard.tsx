import { LEADERBOARD, TEAMS } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Trophy, TrendingUp } from "lucide-react";

export function Leaderboard() {
  return (
    <Card className="flex flex-col h-full border-primary/20 shadow-[0_0_30px_rgba(204,0,0,0.1)]">
      <div className="p-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Firm Rankings</h3>
          <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest font-semibold">Points based on wins & upsets</p>
        </div>
        <Trophy className="w-8 h-8 text-primary opacity-50" />
      </div>
      
      <div className="flex-1 p-0">
        <ul className="divide-y divide-white/5">
          {LEADERBOARD.map((entry, index) => {
            const team = TEAMS[entry.teamId];
            const isTop3 = index < 3;
            
            return (
              <li key={entry.teamId} className="flex items-center p-4 hover:bg-white/[0.02] transition-colors">
                <div className="w-8 text-center mr-4">
                  <span className={`text-lg font-display font-bold ${
                    index === 0 ? "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" : 
                    index === 1 ? "text-gray-300" : 
                    index === 2 ? "text-amber-700" : "text-muted-foreground"
                  }`}>
                    #{entry.rank}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-white font-bold truncate">{team.school}</h4>
                    {isTop3 && <TrendingUp className="w-3 h-3 text-green-500" />}
                  </div>
                  <p className="text-xs text-primary font-bold uppercase tracking-wider truncate">
                    {team.nickname}
                  </p>
                </div>
                
                <div className="text-right ml-4">
                  <div className="text-xl font-mono font-bold text-white">
                    {entry.points}
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                    PTS
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      
      <div className="p-4 border-t border-white/10 bg-black/40 text-center">
        <button 
          onClick={() => alert("Scoring methodology modal would open here.")}
          className="text-xs text-primary hover:text-white font-semibold tracking-widest uppercase transition-colors"
        >
          View Scoring Methodology
        </button>
      </div>
    </Card>
  );
}

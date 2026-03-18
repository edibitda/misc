import { TEAMS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Crosshair, Shield } from "lucide-react";

interface TeamCardProps {
  teamId: string;
}

export function TeamCard({ teamId }: TeamCardProps) {
  const team = TEAMS[teamId];
  if (!team) return null;

  return (
    <Card className="group relative overflow-hidden hover:border-primary/50 hover:shadow-[0_8px_30px_-12px_rgba(204,0,0,0.5)] transition-all duration-500">
      {/* Accent Top Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-md bg-secondary border border-white/10 text-sm font-display font-bold text-white">
                {team.seed}
              </span>
              <h3 className="text-xl font-bold text-white font-display uppercase tracking-wide">
                {team.school}
              </h3>
            </div>
            <p className="text-primary font-bold text-sm uppercase tracking-widest ml-11">
              "{team.nickname}"
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1">Record</span>
            <span className="text-lg font-mono text-white bg-white/5 px-2 py-1 rounded border border-white/10">{team.record}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Crosshair className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold uppercase">PPG</span>
            </div>
            <span className="text-lg font-bold text-white">{team.ppg}</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Shield className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold uppercase">RPG</span>
            </div>
            <span className="text-lg font-bold text-white">{team.rpg}</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Activity className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold uppercase">APG</span>
            </div>
            <span className="text-lg font-bold text-white">{team.apg}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

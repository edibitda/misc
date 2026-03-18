import { GAMES, TEAMS } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";
import { clsx } from "clsx";

export function ScheduleTable() {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10 font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Round</th>
              <th className="px-6 py-4">Matchup</th>
              <th className="px-6 py-4 text-right">Result/Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {GAMES.map((game) => {
              const homeTeam = TEAMS[game.homeTeamId];
              const awayTeam = TEAMS[game.awayTeamId];
              
              const isFinal = game.status === "FINAL";
              const isLive = game.status === "LIVE";
              
              return (
                <tr key={game.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-white/80">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{game.date.split(',')[0]}</span>
                      <Clock className="w-4 h-4 text-muted-foreground ml-2" />
                      <span>{game.date.split(',')[1]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white border border-white/10">
                      {game.round}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 w-32 justify-end">
                        <span className="text-white font-semibold">{homeTeam?.school || 'TBD'}</span>
                        <span className="text-xs text-muted-foreground">({homeTeam?.seed || '-'})</span>
                      </div>
                      <span className="text-muted-foreground font-bold text-xs px-2">VS</span>
                      <div className="flex items-center gap-2 w-32">
                        <span className="text-xs text-muted-foreground">({awayTeam?.seed || '-'})</span>
                        <span className="text-white font-semibold">{awayTeam?.school || 'TBD'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {isFinal ? (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/40 border border-white/10 font-mono">
                        <span className={clsx((game.homeScore || 0) > (game.awayScore || 0) ? "text-primary font-bold" : "text-white/60")}>
                          {game.homeScore}
                        </span>
                        <span className="text-muted-foreground">-</span>
                        <span className={clsx((game.awayScore || 0) > (game.homeScore || 0) ? "text-primary font-bold" : "text-white/60")}>
                          {game.awayScore}
                        </span>
                      </div>
                    ) : isLive ? (
                      <span className="inline-flex items-center gap-1.5 text-primary font-bold text-xs tracking-widest animate-pulse">
                        <span className="w-2 h-2 bg-primary rounded-full" />
                        IN PROGRESS
                      </span>
                    ) : (
                      <span className="text-muted-foreground font-semibold text-xs tracking-widest uppercase">
                        Scheduled
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

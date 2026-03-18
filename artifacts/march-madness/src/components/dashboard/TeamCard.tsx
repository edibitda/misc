import { TEAM_NICKNAMES } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

const OUR_TEAMS = [
  { seed: 2, school: "UConn", nickname: "Unhinged Unit", record: "31-3", ppg: 81.5, rpg: 38.6, apg: 18.5 },
  { seed: 4, school: "Kansas", nickname: "Killer Kings", record: "22-10", ppg: 75.8, rpg: 36.1, apg: 19.0 },
  { seed: 7, school: "Saint Mary's", nickname: "Mary's Mayhem Makers", record: "26-7", ppg: 74.2, rpg: 39.8, apg: 16.1 },
  { seed: 8, school: "Ohio St", nickname: "O is for Offense", record: "20-13", ppg: 75.3, rpg: 36.8, apg: 13.9 },
  { seed: 8, school: "Clemson", nickname: "Shot Clock Clutchers", record: "21-11", ppg: 77.4, rpg: 34.8, apg: 14.7 },
  { seed: 8, school: "Villanova", nickname: "Vigilant Vigilantes", record: "18-15", ppg: 70.8, rpg: 34.9, apg: 12.8 },
  { seed: 10, school: "Santa Clara", nickname: "Swishy Shooters", record: "20-13", ppg: 76.9, rpg: 38.5, apg: 14.8 },
];

export function TeamCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {OUR_TEAMS.map((team) => (
        <Card key={team.school} className="group relative overflow-hidden border-red-900/30 hover:border-red-500/50 hover:shadow-[0_8px_30px_-12px_rgba(204,0,0,0.5)] transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex items-center justify-center w-8 h-8 rounded-md bg-red-900/30 border border-red-500/30 text-sm font-bold text-red-400">
                    {team.seed}
                  </span>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                    {team.school}
                  </h3>
                </div>
                <p className="text-red-400 font-bold text-sm uppercase tracking-widest ml-11">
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
                <span className="text-xs font-semibold uppercase text-muted-foreground">PPG</span>
                <span className="text-lg font-bold text-white">{team.ppg}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase text-muted-foreground">RPG</span>
                <span className="text-lg font-bold text-white">{team.rpg}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase text-muted-foreground">APG</span>
                <span className="text-lg font-bold text-white">{team.apg}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

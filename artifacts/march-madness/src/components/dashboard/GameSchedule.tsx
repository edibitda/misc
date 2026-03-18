import { getLogoUrl } from "@/lib/data";
import { clsx } from "clsx";

type Game = {
  time: string;
  seed1: number;
  team1: string;
  seed2: number;
  team2: string;
  ourTeam: "team1" | "team2";
};

type DaySchedule = {
  day: string;
  date: string;
  note: string;
  games: Game[];
};

const SCHEDULE: DaySchedule[] = [
  {
    day: "Thursday",
    date: "03/19",
    note: "all times Pacific",
    games: [
      { time: "9:15am", seed1: 8, team1: "Ohio St.", seed2: 9, team2: "TCU", ourTeam: "team1" },
      { time: "4:35pm", seed1: 7, team1: "Saint Mary's", seed2: 10, team2: "Texas A&M", ourTeam: "team1" },
    ],
  },
  {
    day: "Friday",
    date: "03/20",
    note: "all times Pacific",
    games: [
      { time: "9:15am", seed1: 7, team1: "Kentucky", seed2: 10, team2: "Santa Clara", ourTeam: "team2" },
      { time: "1:10pm", seed1: 8, team1: "Villanova", seed2: 9, team2: "Utah State", ourTeam: "team1" },
      { time: "3:50pm", seed1: 8, team1: "Clemson", seed2: 9, team2: "Iowa", ourTeam: "team1" },
      { time: "6:45pm", seed1: 4, team1: "Kansas", seed2: 13, team2: "Cal Baptist", ourTeam: "team1" },
      { time: "7:00pm", seed1: 2, team1: "UConn", seed2: 15, team2: "Furman", ourTeam: "team1" },
    ],
  },
];

function TeamLogo({ name, size = 20 }: { name: string; size?: number }) {
  const url = getLogoUrl(name);
  if (!url) return <div style={{ width: size, height: size }} className="shrink-0" />;
  return (
    <img
      src={url}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      className="shrink-0 object-contain"
      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
    />
  );
}

export function GameSchedule() {
  return (
    <div className="space-y-8">
      {SCHEDULE.map((day) => (
        <div key={day.date}>
          <div className="flex items-baseline gap-2 mb-4">
            <h3 className="text-lg font-bold text-white">{day.day}, {day.date}</h3>
            <span className="text-xs text-white/30 uppercase tracking-wider">({day.note})</span>
          </div>
          <div className="space-y-3">
            {day.games.map((game, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 hover:border-red-900/40 transition-colors"
              >
                <span className="text-sm font-mono text-white/40 w-16 shrink-0">{game.time}</span>
                <div className="flex items-center gap-6 flex-1">
                  <div className={clsx(
                    "flex items-center gap-2 flex-1",
                    game.ourTeam === "team1" && "text-red-200 font-bold"
                  )}>
                    <TeamLogo name={game.team1} />
                    <span className="text-xs text-white/40 font-mono w-4">{game.seed1}</span>
                    <span className={clsx("text-sm", game.ourTeam === "team1" ? "text-red-200" : "text-white/60")}>{game.team1}</span>
                  </div>
                  <span className="text-xs text-white/20 font-bold">vs.</span>
                  <div className={clsx(
                    "flex items-center gap-2 flex-1",
                    game.ourTeam === "team2" && "text-red-200 font-bold"
                  )}>
                    <TeamLogo name={game.team2} />
                    <span className="text-xs text-white/40 font-mono w-4">{game.seed2}</span>
                    <span className={clsx("text-sm", game.ourTeam === "team2" ? "text-red-200" : "text-white/60")}>{game.team2}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

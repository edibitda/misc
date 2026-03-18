import { REGIONS, FINAL_FOUR, CHAMPIONSHIP, TEAM_NICKNAMES, type Matchup, type Region } from "@/lib/data";
import { clsx } from "clsx";

function TeamRow({ seed, name, score, isWinner, highlight, isEmpty }: {
  seed: number;
  name: string;
  score?: number;
  isWinner: boolean;
  highlight?: "red" | "purple";
  isEmpty?: boolean;
}) {
  const nickname = TEAM_NICKNAMES[name];
  if (isEmpty || name === "—") {
    return (
      <div className="flex items-center justify-between px-2 py-1.5 text-xs">
        <span className="text-white/15 italic">TBD</span>
      </div>
    );
  }
  return (
    <div className={clsx(
      "flex items-center justify-between px-2 py-1.5 text-xs",
      isWinner && "font-bold",
      highlight === "red" && "bg-red-900/40 border-l-2 border-red-500",
      highlight === "purple" && "bg-purple-900/30 border-l-2 border-purple-400",
    )}>
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <span className={clsx(
          "w-5 text-center font-mono text-[10px] shrink-0",
          highlight === "red" ? "text-red-400" : highlight === "purple" ? "text-purple-400" : "text-white/40"
        )}>{seed}</span>
        <span className={clsx(
          "truncate",
          isWinner ? "text-white" : "text-white/70",
          highlight === "red" && "text-red-200 font-semibold",
          highlight === "purple" && "text-purple-200"
        )} title={nickname ? `${name} — "${nickname}"` : name}>
          {name}
        </span>
      </div>
      <span className={clsx(
        "font-mono ml-2 w-6 text-right shrink-0",
        score == null ? "text-white/20" : isWinner && highlight === "red" ? "text-red-400" : isWinner ? "text-white" : "text-white/40"
      )}>
        {score ?? ""}
      </span>
    </div>
  );
}

function MatchupCard({ matchup, compact, isPlaceholder }: { matchup: Matchup; compact?: boolean; isPlaceholder?: boolean }) {
  const w1 = matchup.status === "FINAL" && (matchup.score1 || 0) > (matchup.score2 || 0);
  const w2 = matchup.status === "FINAL" && (matchup.score2 || 0) > (matchup.score1 || 0);
  const empty1 = matchup.team1.name === "—" || matchup.team1.name === "TBD";
  const empty2 = matchup.team2.name === "—" || matchup.team2.name === "TBD";

  return (
    <div className={clsx(
      "border rounded",
      isPlaceholder || (empty1 && empty2) ? "border-white/5 bg-white/[0.02]" : "border-white/10 bg-card/60",
      compact ? "w-[175px]" : "w-[190px]"
    )}>
      <TeamRow
        seed={matchup.team1.seed}
        name={matchup.team1.name}
        score={matchup.score1}
        isWinner={w1}
        highlight={matchup.team1.highlight}
        isEmpty={empty1}
      />
      <div className="h-px bg-white/5" />
      <TeamRow
        seed={matchup.team2.seed}
        name={matchup.team2.name}
        score={matchup.score2}
        isWinner={w2}
        highlight={matchup.team2.highlight}
        isEmpty={empty2}
      />
    </div>
  );
}

function RoundColumn({ matchups, label, compact }: { matchups: Matchup[]; label: string; compact?: boolean }) {
  const allPlaceholder = matchups.every(m => m.team1.name === "—" && m.team2.name === "—");
  return (
    <div className="flex flex-col items-center">
      <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3 whitespace-nowrap">{label}</div>
      <div className="flex flex-col justify-around h-full gap-2">
        {matchups.map((m, i) => (
          <MatchupCard key={i} matchup={m} compact={compact} isPlaceholder={allPlaceholder} />
        ))}
      </div>
    </div>
  );
}

function RegionBracket({ region }: { region: Region }) {
  const { round64, round32, sweet16, elite8 } = region.matchups;

  return (
    <div className="mb-12">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary" />
        {region.name} Region
      </h3>
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-4 items-center min-w-fit">
          <RoundColumn matchups={round64} label="Round of 64" compact />
          <div className="flex flex-col gap-1 text-white/10 self-center">
            {[...Array(4)].map((_, i) => <div key={i} className="text-sm leading-6">›</div>)}
          </div>
          <RoundColumn matchups={round32} label="Round of 32" compact />
          <div className="flex flex-col gap-1 text-white/10 self-center">
            {[...Array(2)].map((_, i) => <div key={i} className="text-sm leading-6">›</div>)}
          </div>
          <RoundColumn matchups={sweet16} label="Sweet 16" />
          <div className="text-white/10 text-sm self-center">›</div>
          <RoundColumn matchups={elite8} label="Elite 8" />
        </div>
      </div>
    </div>
  );
}

export function BracketView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4 mb-2">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-4 h-3 bg-red-900/40 border-l-2 border-red-500 rounded-sm" />
          <span className="text-white/60">Our Teams</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-4 h-3 bg-purple-900/30 border-l-2 border-purple-400 rounded-sm" />
          <span className="text-white/60">13-16 Seeds (West / Midwest / South)</span>
        </div>
      </div>

      {REGIONS.map((region) => (
        <RegionBracket key={region.name} region={region} />
      ))}

      <div className="border-t border-white/10 pt-8">
        <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-2">
          <TrophyIcon />
          Final Four & Championship
          <span className="text-sm text-muted-foreground font-normal ml-2">Indianapolis — April 4-6</span>
        </h3>
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-8 flex-wrap justify-center">
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Semifinal 1</div>
              <div className="text-[10px] text-white/20 mb-1">East vs West</div>
              <MatchupCard matchup={FINAL_FOUR[0]} isPlaceholder />
            </div>
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Semifinal 2</div>
              <div className="text-[10px] text-white/20 mb-1">South vs Midwest</div>
              <MatchupCard matchup={FINAL_FOUR[1]} isPlaceholder />
            </div>
          </div>
          <div className="text-white/10 text-lg">↓</div>
          <div className="text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Championship — April 6</div>
            <div className="transform scale-110">
              <MatchupCard matchup={CHAMPIONSHIP} isPlaceholder />
            </div>
            <div className="mt-4 text-center">
              <div className="w-12 h-12 mx-auto rounded-full border-2 border-dashed border-white/15 flex items-center justify-center text-white/20 mb-2">
                <TrophyIcon />
              </div>
              <span className="text-sm font-bold text-white/30 tracking-wider uppercase">
                2026 Champion
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrophyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
  );
}

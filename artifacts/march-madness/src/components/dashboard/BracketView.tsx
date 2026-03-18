import { REGIONS, FINAL_FOUR, CHAMPIONSHIP, TEAM_NICKNAMES, getLogoUrl, type Matchup, type BracketTeam } from "@/lib/data";
import { clsx } from "clsx";

function TeamLogo({ name, size = 16 }: { name: string; size?: number }) {
  const url = getLogoUrl(name);
  if (!url || name === "—" || name === "TBD") {
    return <div style={{ width: size, height: size }} className="shrink-0" />;
  }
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

function TeamRow({ team, score, isWinner, mirrored }: {
  team: BracketTeam;
  score?: number;
  isWinner: boolean;
  mirrored?: boolean;
}) {
  const isEmpty = team.name === "—" || team.name === "TBD";
  const nickname = TEAM_NICKNAMES[team.name];

  if (isEmpty) {
    return (
      <div className={clsx("flex items-center h-[22px] px-1.5 text-[10px]", mirrored && "flex-row-reverse")}>
        <span className="text-white/20 italic text-[9px]">TBD</span>
      </div>
    );
  }

  const content = (
    <>
      <TeamLogo name={team.name} size={14} />
      <span className={clsx(
        "font-mono text-[9px] w-4 text-center shrink-0",
        team.highlight === "red" ? "text-red-400 font-bold" : team.highlight === "purple" ? "text-purple-400 font-bold" : "text-white/40"
      )}>{team.seed}</span>
      <span className={clsx(
        "truncate text-[11px] leading-tight",
        isWinner ? "text-white font-semibold" : "text-white/60",
        team.highlight === "red" && "text-red-200 font-bold",
        team.highlight === "purple" && "text-purple-200 font-semibold",
      )} title={nickname ? `${team.name} — "${nickname}"` : team.name}>
        {team.name}
      </span>
    </>
  );

  const scoreEl = (
    <span className={clsx(
      "font-mono text-[10px] w-5 shrink-0",
      mirrored ? "text-left" : "text-right",
      score == null ? "text-white/10" : isWinner ? "text-white font-bold" : "text-white/40"
    )}>
      {score ?? ""}
    </span>
  );

  return (
    <div
      data-highlight={team.highlight || undefined}
      data-team={team.name}
      className={clsx(
        "flex items-center gap-1 h-[22px] px-1.5",
        team.highlight === "red" && "bg-red-900/40 border-red-500",
        team.highlight === "purple" && "bg-purple-900/30 border-purple-400",
        team.highlight === "red" && (mirrored ? "border-r-2" : "border-l-2"),
        team.highlight === "purple" && (mirrored ? "border-r-2" : "border-l-2"),
        mirrored && "flex-row-reverse"
      )}>
      {content}
      <div className="flex-1" />
      {scoreEl}
    </div>
  );
}

function MatchupCard({ matchup, mirrored, width }: { matchup: Matchup; mirrored?: boolean; width?: string }) {
  const w1 = matchup.status === "FINAL" && (matchup.score1 || 0) > (matchup.score2 || 0);
  const w2 = matchup.status === "FINAL" && (matchup.score2 || 0) > (matchup.score1 || 0);
  const allEmpty = (matchup.team1.name === "—" || matchup.team1.name === "TBD") && (matchup.team2.name === "—" || matchup.team2.name === "TBD");

  return (
    <div className={clsx(
      "border rounded-sm",
      allEmpty ? "border-white/15 bg-white/[0.02]" : "border-white/20 bg-[#1a1a2e]/80",
    )} style={{ width: width || "155px" }}>
      <TeamRow team={matchup.team1} score={matchup.score1} isWinner={w1} mirrored={mirrored} />
      <div className="h-px bg-white/15" />
      <TeamRow team={matchup.team2} score={matchup.score2} isWinner={w2} mirrored={mirrored} />
    </div>
  );
}

function ConnectorLines({ count, mirrored }: { count: number; mirrored: boolean }) {
  return (
    <div className="flex flex-col justify-around h-full" style={{ width: "20px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col items-stretch relative" style={{ flex: 1 }}>
          <div className="absolute top-1/4 bottom-1/4" style={{
            [mirrored ? 'right' : 'left']: 0,
            width: '10px',
            borderTop: '1px solid rgba(255,255,255,0.25)',
            borderBottom: '1px solid rgba(255,255,255,0.25)',
            [mirrored ? 'borderRight' : 'borderLeft']: 'none',
            [mirrored ? 'borderLeft' : 'borderRight']: '1px solid rgba(255,255,255,0.25)',
          }} />
          <div className="absolute top-1/2" style={{
            [mirrored ? 'left' : 'right']: 0,
            width: '10px',
            height: '1px',
            background: 'rgba(255,255,255,0.25)',
          }} />
        </div>
      ))}
    </div>
  );
}

function RegionHalf({ regionName, mirrored }: { regionName: string; mirrored: boolean }) {
  const region = REGIONS.find(r => r.name === regionName)!;
  const { round64, round32, sweet16, elite8 } = region.matchups;

  const roundsWithConnectors = [
    { matchups: round64, w: "155px", connectNext: 8 },
    { matchups: round32, w: "140px", connectNext: 4 },
    { matchups: sweet16, w: "140px", connectNext: 2 },
    { matchups: elite8, w: "140px", connectNext: 0 },
  ];

  if (mirrored) roundsWithConnectors.reverse();

  const elements: React.ReactNode[] = [];
  roundsWithConnectors.forEach((round, i) => {
    const isOriginalFirst = mirrored ? i === roundsWithConnectors.length - 1 : i === 0;
    const isOriginalLast = mirrored ? i === 0 : i === roundsWithConnectors.length - 1;

    if (mirrored && !isOriginalLast && round.connectNext > 0) {
      elements.push(
        <ConnectorLines key={`conn-before-${i}`} count={round.connectNext / 2} mirrored={mirrored} />
      );
    }

    elements.push(
      <div key={`round-${i}`} className="flex flex-col justify-around h-full" style={{ gap: `${Math.max(2, 44 / round.matchups.length)}px` }}>
        {round.matchups.map((m, j) => (
          <MatchupCard key={j} matchup={m} mirrored={mirrored} width={round.w} />
        ))}
      </div>
    );

    if (!mirrored && !isOriginalLast && round.connectNext > 0) {
      elements.push(
        <ConnectorLines key={`conn-after-${i}`} count={round.connectNext / 2} mirrored={mirrored} />
      );
    }
  });

  return (
    <div className="flex flex-col">
      <div className={clsx(
        "text-[11px] font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5",
        mirrored ? "justify-end text-right" : "justify-start"
      )}>
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        <span className="text-white/50">{region.name}</span>
      </div>
      <div className={clsx("flex items-stretch", mirrored && "justify-end")} style={{ minHeight: "420px", gap: "2px" }}>
        {elements}
      </div>
    </div>
  );
}

export function BracketView() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 mb-1">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-4 h-3 bg-red-900/40 border-l-2 border-red-500 rounded-sm" />
          <span className="text-white/50">Our Teams</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-4 h-3 bg-purple-900/30 border-l-2 border-purple-400 rounded-sm" />
          <span className="text-white/50">13-16 Seeds (West / Midwest / South)</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-4">
        <div style={{ minWidth: "1300px" }}>
          <div className="grid grid-cols-2 gap-x-6">
            <RegionHalf regionName="East" mirrored={false} />
            <RegionHalf regionName="West" mirrored={true} />
          </div>

          <div className="flex justify-center py-6">
            <div className="flex flex-col items-center gap-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <TrophyIcon />
                FINAL FOUR
                <span className="text-[10px] text-white/30 font-normal ml-1">Indianapolis — April 4-6</span>
              </h4>
              <div className="flex gap-6 items-center">
                <div className="text-center">
                  <div className="text-[9px] text-white/25 mb-1 uppercase tracking-wider">East vs West</div>
                  <MatchupCard matchup={FINAL_FOUR[0]} width="155px" />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="text-[9px] text-primary uppercase tracking-wider font-bold">Championship</div>
                  <MatchupCard matchup={CHAMPIONSHIP} width="155px" />
                  <div className="w-8 h-8 rounded-full border border-dashed border-white/15 flex items-center justify-center text-white/15 mt-1">
                    <TrophyIcon />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[9px] text-white/25 mb-1 uppercase tracking-wider">South vs Midwest</div>
                  <MatchupCard matchup={FINAL_FOUR[1]} width="155px" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6">
            <RegionHalf regionName="South" mirrored={false} />
            <RegionHalf regionName="Midwest" mirrored={true} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TrophyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
  );
}

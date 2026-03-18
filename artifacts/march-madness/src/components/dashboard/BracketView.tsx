import { GAMES, TEAMS, type Game } from "@/lib/data";
import { clsx } from "clsx";

function MatchupCard({ game }: { game: Game }) {
  const homeTeam = TEAMS[game.homeTeamId];
  const awayTeam = TEAMS[game.awayTeamId];

  const homeWon = game.status === "FINAL" && (game.homeScore || 0) > (game.awayScore || 0);
  const awayWon = game.status === "FINAL" && (game.awayScore || 0) > (game.homeScore || 0);

  return (
    <div className="relative bg-card/80 border border-white/10 rounded-lg p-3 w-64 shadow-lg hover:border-primary/30 hover:bg-card transition-all z-10">
      <div className="absolute -top-2.5 left-3 bg-background px-2 text-[10px] font-bold text-muted-foreground tracking-widest uppercase rounded border border-white/10">
        {game.status === "LIVE" ? (
          <span className="text-primary flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> LIVE
          </span>
        ) : game.status}
      </div>

      <div className="flex flex-col gap-2 mt-2">
        {/* Home Team */}
        <div className={clsx("flex items-center justify-between p-1.5 rounded", homeWon ? "bg-white/5" : "")}>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-4">{homeTeam?.seed || '-'}</span>
            <span className={clsx("font-semibold text-sm", homeWon ? "text-white" : "text-white/70")}>
              {homeTeam?.school || 'TBD'}
            </span>
          </div>
          <span className={clsx("font-mono text-sm", homeWon ? "text-primary font-bold" : "text-white/50")}>
            {game.homeScore !== null ? game.homeScore : '-'}
          </span>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/5" />

        {/* Away Team */}
        <div className={clsx("flex items-center justify-between p-1.5 rounded", awayWon ? "bg-white/5" : "")}>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-4">{awayTeam?.seed || '-'}</span>
            <span className={clsx("font-semibold text-sm", awayWon ? "text-white" : "text-white/70")}>
              {awayTeam?.school || 'TBD'}
            </span>
          </div>
          <span className={clsx("font-mono text-sm", awayWon ? "text-primary font-bold" : "text-white/50")}>
            {game.awayScore !== null ? game.awayScore : '-'}
          </span>
        </div>
      </div>
    </div>
  );
}

export function BracketView() {
  const quarterfinals = GAMES.filter(g => g.round === "Quarterfinals");
  const semifinals = GAMES.filter(g => g.round === "Semifinals");
  const finals = GAMES.filter(g => g.round === "Championship");

  return (
    <div className="w-full overflow-x-auto pb-8 pt-4 hide-scrollbar">
      <div className="min-w-[900px] flex justify-between items-center gap-8 relative px-4">
        
        {/* Connection Lines (Abstracted for simplicity in a flex layout) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ minHeight: '600px' }}>
          {/* We use CSS borders instead for reliable responsive connections where possible, 
              but abstracting the bracket lines visually is often cleaner in pure React without heavy calc.
              Adding some decorative background lines to simulate a bracket structure. */}
          <path d="M 280 150 L 320 150 L 320 220 L 360 220" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
          <path d="M 280 450 L 320 450 L 320 380 L 360 380" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
          <path d="M 630 220 L 670 220 L 670 300 L 710 300" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
          <path d="M 630 380 L 670 380 L 670 300 L 710 300" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
        </svg>

        {/* Round 1 */}
        <div className="flex flex-col gap-16 w-64 z-10">
          <div className="text-center mb-4">
            <h4 className="font-display text-primary tracking-widest uppercase text-sm">Round of 8</h4>
          </div>
          
          {/* UConn Bye Slot */}
          <div className="relative bg-card/40 border border-white/5 rounded-lg p-3 w-64 opacity-70 border-dashed">
             <div className="text-xs text-muted-foreground uppercase text-center py-4 tracking-widest font-bold">
               #2 UConn (BYE)
             </div>
          </div>

          {quarterfinals.map(game => (
            <MatchupCard key={game.id} game={game} />
          ))}
        </div>

        {/* Round 2 */}
        <div className="flex flex-col justify-around gap-24 w-64 h-full z-10">
          <div className="text-center mb-4">
            <h4 className="font-display text-primary tracking-widest uppercase text-sm">Semifinals</h4>
          </div>
          {semifinals.map(game => (
            <MatchupCard key={game.id} game={game} />
          ))}
        </div>

        {/* Round 3 */}
        <div className="flex flex-col justify-center w-64 z-10 h-full">
          <div className="text-center mb-4">
            <h4 className="font-display text-primary tracking-widest uppercase text-sm">Championship</h4>
          </div>
          {finals.map(game => (
            <div key={game.id} className="transform scale-110">
              <MatchupCard game={game} />
            </div>
          ))}
          
          <div className="mt-8 text-center">
            <div className="w-16 h-16 mx-auto rounded-full border-2 border-dashed border-white/20 flex items-center justify-center text-white/20 mb-3">
              <TrophyIcon />
            </div>
            <span className="text-sm font-bold text-muted-foreground tracking-widest uppercase">2026 Champion</span>
          </div>
        </div>

      </div>
    </div>
  );
}

function TrophyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
  );
}

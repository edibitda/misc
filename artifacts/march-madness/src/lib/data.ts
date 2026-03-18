export type BracketTeam = {
  seed: number;
  name: string;
  highlight?: "red" | "purple";
};

export type Matchup = {
  team1: BracketTeam;
  team2: BracketTeam;
  score1?: number;
  score2?: number;
  status?: "FINAL" | "LIVE" | "UPCOMING";
};

export type Region = {
  name: string;
  matchups: {
    round64: Matchup[];
    round32: Matchup[];
    sweet16: Matchup[];
    elite8: Matchup[];
  };
};

const OUR_TEAMS = [
  "UConn", "Kansas", "Saint Mary's", "Ohio St.", "Clemson", "Villanova", "Santa Clara"
];

function isOurTeam(name: string): boolean {
  return OUR_TEAMS.includes(name);
}

function isPurple(seed: number, region: string): boolean {
  return seed >= 13 && (region === "West" || region === "Midwest" || region === "South");
}

function t(seed: number, name: string, region: string): BracketTeam {
  return {
    seed,
    name,
    highlight: isOurTeam(name) ? "red" : isPurple(seed, region) ? "purple" : undefined,
  };
}

function upcoming(t1: BracketTeam, t2: BracketTeam): Matchup {
  return { team1: t1, team2: t2, status: "UPCOMING" };
}

export const REGIONS: Region[] = [
  {
    name: "East",
    matchups: {
      round64: [
        { team1: t(1, "Duke", "East"), team2: t(16, "Siena", "East"), status: "UPCOMING" },
        { team1: t(8, "Ohio St.", "East"), team2: t(9, "TCU", "East"), status: "UPCOMING" },
        { team1: t(5, "St. John's", "East"), team2: t(12, "Northern Iowa", "East"), status: "UPCOMING" },
        { team1: t(4, "Kansas", "East"), team2: t(13, "Cal Baptist", "East"), status: "UPCOMING" },
        { team1: t(6, "Louisville", "East"), team2: t(11, "South Florida", "East"), status: "UPCOMING" },
        { team1: t(3, "Michigan St.", "East"), team2: t(14, "North Dakota St.", "East"), status: "UPCOMING" },
        { team1: t(7, "UCLA", "East"), team2: t(10, "UCF", "East"), status: "UPCOMING" },
        { team1: t(2, "UConn", "East"), team2: t(15, "Furman", "East"), status: "UPCOMING" },
      ],
      round32: [
        upcoming(t(1, "Duke", "East"), t(8, "—", "East")),
        upcoming(t(4, "—", "East"), t(5, "—", "East")),
        upcoming(t(3, "—", "East"), t(6, "—", "East")),
        upcoming(t(2, "—", "East"), t(7, "—", "East")),
      ],
      sweet16: [
        upcoming(t(1, "—", "East"), t(4, "—", "East")),
        upcoming(t(3, "—", "East"), t(2, "—", "East")),
      ],
      elite8: [
        upcoming(t(1, "—", "East"), t(2, "—", "East")),
      ],
    },
  },
  {
    name: "West",
    matchups: {
      round64: [
        { team1: t(1, "Arizona", "West"), team2: t(16, "LIU", "West"), status: "UPCOMING" },
        { team1: t(8, "Villanova", "West"), team2: t(9, "Utah St.", "West"), status: "UPCOMING" },
        { team1: t(5, "Wisconsin", "West"), team2: t(12, "High Point", "West"), status: "UPCOMING" },
        { team1: t(4, "Arkansas", "West"), team2: t(13, "Hawaii", "West"), status: "UPCOMING" },
        { team1: t(6, "BYU", "West"), team2: t(11, "Texas/NC St.", "West"), status: "UPCOMING" },
        { team1: t(3, "Gonzaga", "West"), team2: t(14, "Kennesaw St.", "West"), status: "UPCOMING" },
        { team1: t(7, "Miami (FL)", "West"), team2: t(10, "Missouri", "West"), status: "UPCOMING" },
        { team1: t(2, "Purdue", "West"), team2: t(15, "Queens", "West"), status: "UPCOMING" },
      ],
      round32: [
        upcoming(t(1, "—", "West"), t(8, "—", "West")),
        upcoming(t(4, "—", "West"), t(5, "—", "West")),
        upcoming(t(3, "—", "West"), t(6, "—", "West")),
        upcoming(t(2, "—", "West"), t(7, "—", "West")),
      ],
      sweet16: [
        upcoming(t(1, "—", "West"), t(4, "—", "West")),
        upcoming(t(3, "—", "West"), t(2, "—", "West")),
      ],
      elite8: [
        upcoming(t(1, "—", "West"), t(2, "—", "West")),
      ],
    },
  },
  {
    name: "South",
    matchups: {
      round64: [
        { team1: t(1, "Florida", "South"), team2: t(16, "PV A&M/Lehigh", "South"), status: "UPCOMING" },
        { team1: t(8, "Clemson", "South"), team2: t(9, "Iowa", "South"), status: "UPCOMING" },
        { team1: t(5, "Vanderbilt", "South"), team2: t(12, "McNeese", "South"), status: "UPCOMING" },
        { team1: t(4, "Nebraska", "South"), team2: t(13, "Troy", "South"), status: "UPCOMING" },
        { team1: t(6, "North Carolina", "South"), team2: t(11, "VCU", "South"), status: "UPCOMING" },
        { team1: t(3, "Illinois", "South"), team2: t(14, "Penn", "South"), status: "UPCOMING" },
        { team1: t(7, "Saint Mary's", "South"), team2: t(10, "Texas A&M", "South"), status: "UPCOMING" },
        { team1: t(2, "Houston", "South"), team2: t(15, "Idaho", "South"), status: "UPCOMING" },
      ],
      round32: [
        upcoming(t(1, "—", "South"), t(8, "—", "South")),
        upcoming(t(4, "—", "South"), t(5, "—", "South")),
        upcoming(t(3, "—", "South"), t(6, "—", "South")),
        upcoming(t(2, "—", "South"), t(7, "—", "South")),
      ],
      sweet16: [
        upcoming(t(1, "—", "South"), t(4, "—", "South")),
        upcoming(t(3, "—", "South"), t(2, "—", "South")),
      ],
      elite8: [
        upcoming(t(1, "—", "South"), t(2, "—", "South")),
      ],
    },
  },
  {
    name: "Midwest",
    matchups: {
      round64: [
        { team1: t(1, "Michigan", "Midwest"), team2: t(16, "Howard", "Midwest"), status: "UPCOMING" },
        { team1: t(8, "Georgia", "Midwest"), team2: t(9, "Saint Louis", "Midwest"), status: "UPCOMING" },
        { team1: t(5, "Texas Tech", "Midwest"), team2: t(12, "Akron", "Midwest"), status: "UPCOMING" },
        { team1: t(4, "Alabama", "Midwest"), team2: t(13, "Hofstra", "Midwest"), status: "UPCOMING" },
        { team1: t(6, "Tennessee", "Midwest"), team2: t(11, "SMU/Miami (OH)", "Midwest"), status: "UPCOMING" },
        { team1: t(3, "Virginia", "Midwest"), team2: t(14, "Wright St.", "Midwest"), status: "UPCOMING" },
        { team1: t(7, "Kentucky", "Midwest"), team2: t(10, "Santa Clara", "Midwest"), status: "UPCOMING" },
        { team1: t(2, "Iowa St.", "Midwest"), team2: t(15, "Tennessee St.", "Midwest"), status: "UPCOMING" },
      ],
      round32: [
        upcoming(t(1, "—", "Midwest"), t(8, "—", "Midwest")),
        upcoming(t(4, "—", "Midwest"), t(5, "—", "Midwest")),
        upcoming(t(3, "—", "Midwest"), t(6, "—", "Midwest")),
        upcoming(t(2, "—", "Midwest"), t(7, "—", "Midwest")),
      ],
      sweet16: [
        upcoming(t(1, "—", "Midwest"), t(4, "—", "Midwest")),
        upcoming(t(3, "—", "Midwest"), t(2, "—", "Midwest")),
      ],
      elite8: [
        upcoming(t(1, "—", "Midwest"), t(2, "—", "Midwest")),
      ],
    },
  },
];

export type FinalFourMatchup = Matchup;

export const FINAL_FOUR: FinalFourMatchup[] = [
  upcoming(t(0, "East Winner", ""), t(0, "West Winner", "")),
  upcoming(t(0, "South Winner", ""), t(0, "Midwest Winner", "")),
];

export const CHAMPIONSHIP: FinalFourMatchup = upcoming(
  t(0, "TBD", ""),
  t(0, "TBD", "")
);

export const TEAM_NICKNAMES: Record<string, string> = {
  "UConn": "Unhinged Unit",
  "Kansas": "Killer Kings",
  "Saint Mary's": "Mary's Mayhem Makers",
  "Ohio St.": "O is for Offense",
  "Clemson": "Shot Clock Clutchers",
  "Villanova": "Vigilant Vigilantes",
  "Santa Clara": "Swishy Shooters",
};

const NCAA_LOGO_BASE = "https://i.turner.ncaa.com/sites/default/files/images/logos/schools/bgl";

const LOGO_SLUGS: Record<string, string> = {
  "Duke": "duke", "Siena": "siena", "Ohio St.": "ohio-st", "TCU": "tcu",
  "St. John's": "st-johns", "Northern Iowa": "northern-iowa", "Kansas": "kansas",
  "Cal Baptist": "california-baptist", "Louisville": "louisville", "South Florida": "south-fla",
  "Michigan St.": "michigan-st", "North Dakota St.": "north-dakota-st", "UCLA": "ucla",
  "UCF": "ucf", "UConn": "uconn", "Furman": "furman",
  "Arizona": "arizona", "LIU": "liu", "Villanova": "villanova", "Utah St.": "utah-st",
  "Wisconsin": "wisconsin", "High Point": "high-point", "Arkansas": "arkansas",
  "Hawaii": "hawaii", "BYU": "byu", "Texas/NC St.": "texas", "Gonzaga": "gonzaga",
  "Kennesaw St.": "kennesaw-st", "Miami (FL)": "miami-fl", "Missouri": "missouri",
  "Purdue": "purdue", "Queens": "queens",
  "Florida": "florida", "PV A&M/Lehigh": "prairie-view", "Clemson": "clemson",
  "Iowa": "iowa", "Vanderbilt": "vanderbilt", "McNeese": "mcneese",
  "Nebraska": "nebraska", "Troy": "troy", "North Carolina": "north-carolina",
  "VCU": "vcu", "Illinois": "illinois", "Penn": "penn",
  "Saint Mary's": "saint-marys", "Texas A&M": "texas-am", "Houston": "houston", "Idaho": "idaho",
  "Michigan": "michigan", "Howard": "howard", "Georgia": "georgia",
  "Saint Louis": "saint-louis", "Texas Tech": "texas-tech", "Akron": "akron",
  "Alabama": "alabama", "Hofstra": "hofstra", "Tennessee": "tennessee",
  "SMU/Miami (OH)": "smu", "Virginia": "virginia", "Wright St.": "wright-st",
  "Kentucky": "kentucky", "Santa Clara": "santa-clara", "Iowa St.": "iowa-st",
  "Tennessee St.": "tennessee-st",
};

export function getLogoUrl(teamName: string): string | null {
  const slug = LOGO_SLUGS[teamName];
  if (!slug) return null;
  return `${NCAA_LOGO_BASE}/${slug}.svg`;
}

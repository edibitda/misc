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
  "UConn", "Kansas", "Saint Mary's", "Ohio St", "Clemson", "Villanova", "Santa Clara"
];

function h(name: string): "red" | "purple" | undefined {
  if (OUR_TEAMS.includes(name)) return "red";
  return undefined;
}

function purpleWestMidwestSouth(seed: number, region: string): "purple" | undefined {
  if (seed >= 13 && (region === "West" || region === "Midwest" || region === "South")) return "purple";
  return undefined;
}

function t(seed: number, name: string, region: string): BracketTeam {
  return {
    seed,
    name,
    highlight: h(name) || purpleWestMidwestSouth(seed, region),
  };
}

export const REGIONS: Region[] = [
  {
    name: "East",
    matchups: {
      round64: [
        { team1: t(1, "Duke", "East"), team2: t(16, "Fairleigh Dickinson", "East"), score1: 88, score2: 55, status: "FINAL" },
        { team1: t(8, "Ohio St", "East"), team2: t(9, "Memphis", "East"), score1: 74, score2: 70, status: "FINAL" },
        { team1: t(5, "Michigan St", "East"), team2: t(12, "Drake", "East"), score1: 72, score2: 65, status: "FINAL" },
        { team1: t(4, "Marquette", "East"), team2: t(13, "Vermont", "East"), score1: 78, score2: 61, status: "FINAL" },
        { team1: t(6, "BYU", "East"), team2: t(11, "UC Irvine", "East"), score1: 67, score2: 63, status: "FINAL" },
        { team1: t(3, "Baylor", "East"), team2: t(14, "Colgate", "East"), score1: 85, score2: 62, status: "FINAL" },
        { team1: t(7, "Dayton", "East"), team2: t(10, "New Mexico", "East"), score1: 71, score2: 68, status: "FINAL" },
        { team1: t(2, "UConn", "East"), team2: t(15, "Oral Roberts", "East"), score1: 92, score2: 58, status: "FINAL" },
      ],
      round32: [
        { team1: t(1, "Duke", "East"), team2: t(8, "Ohio St", "East"), score1: 82, score2: 76, status: "FINAL" },
        { team1: t(5, "Michigan St", "East"), team2: t(4, "Marquette", "East"), score1: 68, score2: 73, status: "FINAL" },
        { team1: t(6, "BYU", "East"), team2: t(3, "Baylor", "East"), score1: 61, score2: 79, status: "FINAL" },
        { team1: t(7, "Dayton", "East"), team2: t(2, "UConn", "East"), score1: 64, score2: 87, status: "FINAL" },
      ],
      sweet16: [
        { team1: t(1, "Duke", "East"), team2: t(4, "Marquette", "East"), score1: 76, score2: 70, status: "FINAL" },
        { team1: t(3, "Baylor", "East"), team2: t(2, "UConn", "East"), score1: 69, score2: 81, status: "FINAL" },
      ],
      elite8: [
        { team1: t(1, "Duke", "East"), team2: t(2, "UConn", "East"), score1: 72, score2: 78, status: "FINAL" },
      ],
    },
  },
  {
    name: "West",
    matchups: {
      round64: [
        { team1: t(1, "Gonzaga", "West"), team2: t(16, "Grambling", "West"), score1: 91, score2: 52, status: "FINAL" },
        { team1: t(8, "Missouri", "West"), team2: t(9, "Xavier", "West"), score1: 66, score2: 70, status: "FINAL" },
        { team1: t(5, "San Diego St", "West"), team2: t(12, "Liberty", "West"), score1: 64, score2: 59, status: "FINAL" },
        { team1: t(4, "Auburn", "West"), team2: t(13, "Iona", "West"), score1: 83, score2: 61, status: "FINAL" },
        { team1: t(6, "Iowa St", "West"), team2: t(11, "VCU", "West"), score1: 72, score2: 66, status: "FINAL" },
        { team1: t(3, "Texas Tech", "West"), team2: t(14, "Montana St", "West"), score1: 80, score2: 55, status: "FINAL" },
        { team1: t(7, "Saint Mary's", "West"), team2: t(10, "Santa Clara", "West"), score1: 75, score2: 71, status: "FINAL" },
        { team1: t(2, "Arizona", "West"), team2: t(15, "Robert Morris", "West"), score1: 89, score2: 56, status: "FINAL" },
      ],
      round32: [
        { team1: t(1, "Gonzaga", "West"), team2: t(9, "Xavier", "West"), score1: 84, score2: 68, status: "FINAL" },
        { team1: t(5, "San Diego St", "West"), team2: t(4, "Auburn", "West"), score1: 63, score2: 71, status: "FINAL" },
        { team1: t(6, "Iowa St", "West"), team2: t(3, "Texas Tech", "West"), score1: 67, score2: 74, status: "FINAL" },
        { team1: t(7, "Saint Mary's", "West"), team2: t(2, "Arizona", "West"), score1: 70, score2: 73, status: "FINAL" },
      ],
      sweet16: [
        { team1: t(1, "Gonzaga", "West"), team2: t(4, "Auburn", "West"), score1: 79, score2: 72, status: "FINAL" },
        { team1: t(3, "Texas Tech", "West"), team2: t(2, "Arizona", "West"), score1: 65, score2: 71, status: "FINAL" },
      ],
      elite8: [
        { team1: t(1, "Gonzaga", "West"), team2: t(2, "Arizona", "West"), score1: 74, score2: 69, status: "FINAL" },
      ],
    },
  },
  {
    name: "South",
    matchups: {
      round64: [
        { team1: t(1, "Alabama", "South"), team2: t(16, "Stetson", "South"), score1: 95, score2: 58, status: "FINAL" },
        { team1: t(8, "Clemson", "South"), team2: t(9, "Northwestern", "South"), score1: 72, score2: 68, status: "FINAL" },
        { team1: t(5, "Wisconsin", "South"), team2: t(12, "Grand Canyon", "South"), score1: 69, score2: 62, status: "FINAL" },
        { team1: t(4, "Illinois", "South"), team2: t(13, "Morehead St", "South"), score1: 81, score2: 63, status: "FINAL" },
        { team1: t(6, "Florida", "South"), team2: t(11, "James Madison", "South"), score1: 74, score2: 77, status: "FINAL" },
        { team1: t(3, "Kentucky", "South"), team2: t(14, "Wagner", "South"), score1: 87, score2: 60, status: "FINAL" },
        { team1: t(7, "Nevada", "South"), team2: t(10, "Utah St", "South"), score1: 68, score2: 72, status: "FINAL" },
        { team1: t(2, "North Carolina", "South"), team2: t(15, "Princeton", "South"), score1: 84, score2: 66, status: "FINAL" },
      ],
      round32: [
        { team1: t(1, "Alabama", "South"), team2: t(8, "Clemson", "South"), score1: 80, score2: 71, status: "FINAL" },
        { team1: t(5, "Wisconsin", "South"), team2: t(4, "Illinois", "South"), score1: 65, score2: 73, status: "FINAL" },
        { team1: t(11, "James Madison", "South"), team2: t(3, "Kentucky", "South"), score1: 62, score2: 78, status: "FINAL" },
        { team1: t(10, "Utah St", "South"), team2: t(2, "North Carolina", "South"), score1: 60, score2: 82, status: "FINAL" },
      ],
      sweet16: [
        { team1: t(1, "Alabama", "South"), team2: t(4, "Illinois", "South"), score1: 77, score2: 71, status: "FINAL" },
        { team1: t(3, "Kentucky", "South"), team2: t(2, "North Carolina", "South"), score1: 74, score2: 79, status: "FINAL" },
      ],
      elite8: [
        { team1: t(1, "Alabama", "South"), team2: t(2, "North Carolina", "South"), score1: 70, score2: 75, status: "FINAL" },
      ],
    },
  },
  {
    name: "Midwest",
    matchups: {
      round64: [
        { team1: t(1, "Houston", "Midwest"), team2: t(16, "Longwood", "Midwest"), score1: 86, score2: 49, status: "FINAL" },
        { team1: t(8, "Villanova", "Midwest"), team2: t(9, "TCU", "Midwest"), score1: 71, score2: 67, status: "FINAL" },
        { team1: t(5, "Creighton", "Midwest"), team2: t(12, "McNeese St", "Midwest"), score1: 78, score2: 66, status: "FINAL" },
        { team1: t(4, "Kansas", "Midwest"), team2: t(13, "Samford", "Midwest"), score1: 85, score2: 60, status: "FINAL" },
        { team1: t(6, "Texas A&M", "Midwest"), team2: t(11, "NC State", "Midwest"), score1: 70, score2: 74, status: "FINAL" },
        { team1: t(3, "Purdue", "Midwest"), team2: t(14, "Oakland", "Midwest"), score1: 82, score2: 76, status: "FINAL" },
        { team1: t(7, "Indiana", "Midwest"), team2: t(10, "Colorado St", "Midwest"), score1: 66, score2: 63, status: "FINAL" },
        { team1: t(2, "Tennessee", "Midwest"), team2: t(15, "Kennesaw St", "Midwest"), score1: 90, score2: 55, status: "FINAL" },
      ],
      round32: [
        { team1: t(1, "Houston", "Midwest"), team2: t(8, "Villanova", "Midwest"), score1: 78, score2: 65, status: "FINAL" },
        { team1: t(5, "Creighton", "Midwest"), team2: t(4, "Kansas", "Midwest"), score1: 67, score2: 75, status: "FINAL" },
        { team1: t(11, "NC State", "Midwest"), team2: t(3, "Purdue", "Midwest"), score1: 64, score2: 80, status: "FINAL" },
        { team1: t(7, "Indiana", "Midwest"), team2: t(2, "Tennessee", "Midwest"), score1: 63, score2: 77, status: "FINAL" },
      ],
      sweet16: [
        { team1: t(1, "Houston", "Midwest"), team2: t(4, "Kansas", "Midwest"), score1: 72, score2: 68, status: "FINAL" },
        { team1: t(3, "Purdue", "Midwest"), team2: t(2, "Tennessee", "Midwest"), score1: 75, score2: 71, status: "FINAL" },
      ],
      elite8: [
        { team1: t(1, "Houston", "Midwest"), team2: t(3, "Purdue", "Midwest"), score1: 68, score2: 65, status: "FINAL" },
      ],
    },
  },
];

export type FinalFourMatchup = Matchup;

export const FINAL_FOUR: FinalFourMatchup[] = [
  { team1: t(2, "UConn", "East"), team2: t(1, "Gonzaga", "West"), score1: 83, score2: 76, status: "FINAL" },
  { team1: t(2, "North Carolina", "South"), team2: t(1, "Houston", "Midwest"), score1: 79, score2: 74, status: "FINAL" },
];

export const CHAMPIONSHIP: FinalFourMatchup = {
  team1: t(2, "UConn", "East"),
  team2: t(2, "North Carolina", "South"),
  score1: 81,
  score2: 72,
  status: "FINAL",
};

export const TEAM_NICKNAMES: Record<string, string> = {
  "UConn": "Unhinged Unit",
  "Kansas": "Killer Kings",
  "Saint Mary's": "Mary's Mayhem Makers",
  "Ohio St": "O is for Offense",
  "Clemson": "Shot Clock Clutchers",
  "Villanova": "Vigilant Vigilantes",
  "Santa Clara": "Swishy Shooters",
};

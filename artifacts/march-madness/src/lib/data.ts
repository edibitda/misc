export type Team = {
  id: string;
  seed: number;
  school: string;
  nickname: string;
  record: string;
  ppg: number;
  rpg: number;
  apg: number;
  color: string;
};

export const TEAMS: Record<string, Team> = {
  uconn: {
    id: "uconn",
    seed: 2,
    school: "UConn",
    nickname: "Unhinged Unit",
    record: "31-3",
    ppg: 81.5,
    rpg: 38.6,
    apg: 18.5,
    color: "#000E2F",
  },
  kansas: {
    id: "kansas",
    seed: 4,
    school: "Kansas",
    nickname: "Killer Kings",
    record: "22-10",
    ppg: 75.8,
    rpg: 36.1,
    apg: 19.0,
    color: "#0051BA",
  },
  stmarys: {
    id: "stmarys",
    seed: 7,
    school: "Saint Mary's",
    nickname: "Mary's Mayhem Makers",
    record: "26-7",
    ppg: 74.2,
    rpg: 39.8,
    apg: 16.1,
    color: "#E51937",
  },
  ohiost: {
    id: "ohiost",
    seed: 8,
    school: "Ohio St",
    nickname: "O is for Offense",
    record: "20-13",
    ppg: 75.3,
    rpg: 36.8,
    apg: 13.9,
    color: "#CE1141",
  },
  clemson: {
    id: "clemson",
    seed: 8,
    school: "Clemson",
    nickname: "Shot clock clutchers",
    record: "21-11",
    ppg: 77.4,
    rpg: 34.8,
    apg: 14.7,
    color: "#F56600",
  },
  villanova: {
    id: "villanova",
    seed: 8,
    school: "Villanova",
    nickname: "Vigilant Vigilantes",
    record: "18-15",
    ppg: 70.8,
    rpg: 34.9,
    apg: 12.8,
    color: "#00205B",
  },
  santaclara: {
    id: "santaclara",
    seed: 10,
    school: "Santa Clara",
    nickname: "Swishy Shooters",
    record: "20-13",
    ppg: 76.9,
    rpg: 38.5,
    apg: 14.8,
    color: "#862633",
  },
};

export type GameStatus = "FINAL" | "LIVE" | "UPCOMING";

export type Game = {
  id: string;
  round: string;
  date: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: GameStatus;
  isUpset?: boolean;
};

// Mocking a tournament flow
export const GAMES: Game[] = [
  // Quarterfinals
  {
    id: "q1",
    round: "Quarterfinals",
    date: "Mar 20, 7:00 PM EST",
    homeTeamId: "kansas",
    awayTeamId: "clemson",
    homeScore: 78,
    awayScore: 71,
    status: "FINAL",
  },
  {
    id: "q2",
    round: "Quarterfinals",
    date: "Mar 20, 9:30 PM EST",
    homeTeamId: "stmarys",
    awayTeamId: "villanova",
    homeScore: 65,
    awayScore: 68,
    status: "FINAL",
    isUpset: true,
  },
  {
    id: "q3",
    round: "Quarterfinals",
    date: "Mar 21, 6:00 PM EST",
    homeTeamId: "ohiost",
    awayTeamId: "santaclara",
    homeScore: 82,
    awayScore: 85,
    status: "FINAL",
    isUpset: true,
  },
  // UConn gets a bye to semifinals
  // Semifinals
  {
    id: "s1",
    round: "Semifinals",
    date: "Mar 23, 6:00 PM EST",
    homeTeamId: "uconn",
    awayTeamId: "kansas",
    homeScore: 88,
    awayScore: 79,
    status: "FINAL",
  },
  {
    id: "s2",
    round: "Semifinals",
    date: "Mar 23, 8:30 PM EST",
    homeTeamId: "villanova",
    awayTeamId: "santaclara",
    homeScore: 72,
    awayScore: 70,
    status: "LIVE",
  },
  // Finals
  {
    id: "f1",
    round: "Championship",
    date: "Mar 25, 9:00 PM EST",
    homeTeamId: "uconn",
    awayTeamId: "villanova", // Assuming Villanova wins for the bracket setup
    homeScore: null,
    awayScore: null,
    status: "UPCOMING",
  },
];

// Leaderboard derived from mock logic
export const LEADERBOARD = [
  { teamId: "uconn", rank: 1, points: 150 },
  { teamId: "villanova", rank: 2, points: 120 },
  { teamId: "santaclara", rank: 3, points: 90 },
  { teamId: "kansas", rank: 4, points: 85 },
  { teamId: "stmarys", rank: 5, points: 40 },
  { teamId: "ohiost", rank: 6, points: 35 },
  { teamId: "clemson", rank: 7, points: 30 },
];

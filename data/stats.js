/** Cristiano Ronaldo — FIFA World Cup career data (as of 17 June 2026) */
export const PLAYER = {
  name: 'Cristiano Ronaldo',
  country: 'Portugal',
  position: 'Forward',
  age: 41,
  caps: 229,
  internationalGoals: 143,
  worldCupTournaments: 6,
  lastUpdated: '2026-06-18',
};

export const CAREER_TOTALS = {
  appearances: 23,
  goals: 8,
  assists: 2,
  minutes: 1860,
  shots: 68,
  shotsOnTarget: 28,
  penaltiesScored: 3,
  yellowCards: 2,
  bestFinish: '4th place (2006)',
  records: [
    'First male player to score at 5 different World Cups (2022)',
    'Only player alongside Lionel Messi to appear at 6 World Cups (2026)',
    'Oldest outfield player to start a World Cup match (41y 132d, 2026)',
    'Oldest player to score a World Cup hat-trick (33, vs Spain 2018)',
    'Portugal\'s all-time World Cup top scorer (8 goals)',
  ],
};

export const TOURNAMENTS = [
  {
    year: 2006,
    host: 'Germany',
    age: 21,
    result: '4th place',
    appearances: 6,
    goals: 1,
    assists: 0,
    minutes: 450,
    started: 6,
  },
  {
    year: 2010,
    host: 'South Africa',
    age: 25,
    result: 'Round of 16',
    appearances: 4,
    goals: 1,
    assists: 1,
    minutes: 360,
    started: 4,
  },
  {
    year: 2014,
    host: 'Brazil',
    age: 29,
    result: 'Group stage',
    appearances: 3,
    goals: 1,
    assists: 1,
    minutes: 270,
    started: 3,
  },
  {
    year: 2018,
    host: 'Russia',
    age: 33,
    result: 'Round of 16',
    appearances: 4,
    goals: 4,
    assists: 0,
    minutes: 360,
    started: 4,
  },
  {
    year: 2022,
    host: 'Qatar',
    age: 37,
    result: 'Quarter-finals',
    appearances: 5,
    goals: 1,
    assists: 0,
    minutes: 420,
    started: 4,
  },
  {
    year: 2026,
    host: 'USA / Mexico / Canada',
    age: 41,
    result: 'In progress',
    appearances: 1,
    goals: 0,
    assists: 0,
    minutes: 90,
    started: 1,
  },
];

export const MATCHES = [
  // 2006
  { year: 2006, date: '2006-06-11', opponent: 'Angola', result: '1-0 W', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2006, date: '2006-06-17', opponent: 'Iran', result: '2-0 W', goals: 1, assists: 0, minutes: 90, started: true, stage: 'Group', notes: 'Penalty' },
  { year: 2006, date: '2006-06-21', opponent: 'Mexico', result: '2-1 W', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2006, date: '2006-06-25', opponent: 'Netherlands', result: '1-0 W', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Round of 16' },
  { year: 2006, date: '2006-06-30', opponent: 'England', result: '0-0 (3-1 pens) W', goals: 0, assists: 0, minutes: 120, started: true, stage: 'Quarter-final', notes: 'Missed penalty in shootout' },
  { year: 2006, date: '2006-07-05', opponent: 'France', result: '0-1 L', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Semi-final' },
  // 2010
  { year: 2010, date: '2010-06-15', opponent: 'Ivory Coast', result: '0-0 D', goals: 0, assists: 1, minutes: 90, started: true, stage: 'Group' },
  { year: 2010, date: '2010-06-21', opponent: 'North Korea', result: '7-0 W', goals: 1, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2010, date: '2010-06-25', opponent: 'Brazil', result: '0-0 D', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2010, date: '2010-06-29', opponent: 'Spain', result: '0-1 L', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Round of 16' },
  // 2014
  { year: 2014, date: '2014-06-16', opponent: 'Germany', result: '0-4 L', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2014, date: '2014-06-22', opponent: 'USA', result: '2-2 D', goals: 0, assists: 1, minutes: 90, started: true, stage: 'Group' },
  { year: 2014, date: '2014-06-26', opponent: 'Ghana', result: '2-1 W', goals: 1, assists: 0, minutes: 90, started: true, stage: 'Group' },
  // 2018
  { year: 2018, date: '2018-06-15', opponent: 'Spain', result: '3-3 D', goals: 3, assists: 0, minutes: 90, started: true, stage: 'Group', notes: 'Hat-trick' },
  { year: 2018, date: '2018-06-20', opponent: 'Morocco', result: '1-0 W', goals: 1, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2018, date: '2018-06-25', opponent: 'Iran', result: '1-1 D', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2018, date: '2018-06-30', opponent: 'Uruguay', result: '1-2 L', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Round of 16' },
  // 2022
  { year: 2022, date: '2022-11-24', opponent: 'Ghana', result: '3-2 W', goals: 1, assists: 0, minutes: 90, started: true, stage: 'Group', notes: 'Penalty; first man to score at 5 World Cups' },
  { year: 2022, date: '2022-11-28', opponent: 'Uruguay', result: '2-0 W', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2022, date: '2022-12-02', opponent: 'South Korea', result: '1-2 L', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group' },
  { year: 2022, date: '2022-12-06', opponent: 'Switzerland', result: '6-1 W', goals: 0, assists: 0, minutes: 65, started: false, stage: 'Round of 16', notes: 'Benched for first time at a WC' },
  { year: 2022, date: '2022-12-10', opponent: 'Morocco', result: '0-1 L', goals: 0, assists: 0, minutes: 44, started: false, stage: 'Quarter-final', notes: 'Substitute' },
  // 2026
  { year: 2026, date: '2026-06-17', opponent: 'DR Congo', result: '1-1 D', goals: 0, assists: 0, minutes: 90, started: true, stage: 'Group', notes: '6th World Cup; oldest outfield starter' },
];

export const UPCOMING_MATCHES = [
  {
    id: 'por-uzb',
    date: '2026-06-23',
    opponent: 'Uzbekistan',
    venue: 'NRG Stadium, Houston',
    stage: 'Group',
    opponentFifaRank: 62,
    opponentStrength: 0.45,
    portugalWinProb: 0.72,
  },
  {
    id: 'col-por',
    date: '2026-06-27',
    opponent: 'Colombia',
    venue: 'Hard Rock Stadium, Miami',
    stage: 'Group',
    opponentFifaRank: 14,
    opponentStrength: 0.78,
    portugalWinProb: 0.48,
  },
];

export const KNOCKOUT_SCENARIOS = [
  { stage: 'Round of 32', probability: 0.88, avgOpponentStrength: 0.65 },
  { stage: 'Round of 16', probability: 0.62, avgOpponentStrength: 0.72 },
  { stage: 'Quarter-final', probability: 0.38, avgOpponentStrength: 0.80 },
  { stage: 'Semi-final', probability: 0.18, avgOpponentStrength: 0.88 },
  { stage: 'Final', probability: 0.08, avgOpponentStrength: 0.92 },
];

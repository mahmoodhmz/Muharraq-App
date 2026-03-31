export interface Championship {
  id: number;
  sport: 'football' | 'basketball' | 'handball' | 'all';
  competition: string;
  competitionAr: string;
  year: number;
  type: 'league' | 'cup' | 'super_cup' | 'regional' | 'international';
  playerCount?: number;
  description?: string;
  descriptionAr?: string;
}

export const championships: Championship[] = [
  // Football Championships
  { id: 1, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2023, type: 'league', playerCount: 25 },
  { id: 2, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 2022, type: 'cup', playerCount: 25 },
  { id: 3, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2021, type: 'league', playerCount: 24 },
  { id: 4, sport: 'football', competition: 'Super Cup', competitionAr: 'كأس السوبر', year: 2021, type: 'super_cup', playerCount: 23 },
  { id: 5, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2019, type: 'league', playerCount: 25 },
  { id: 6, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 2019, type: 'cup', playerCount: 24 },
  { id: 7, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2017, type: 'league', playerCount: 25 },
  { id: 8, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 2016, type: 'cup', playerCount: 23 },
  { id: 9, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2015, type: 'league', playerCount: 24 },
  { id: 10, sport: 'football', competition: 'Super Cup', competitionAr: 'كأس السوبر', year: 2015, type: 'super_cup', playerCount: 22 },
  { id: 11, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2013, type: 'league', playerCount: 25 },
  { id: 12, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 2012, type: 'cup', playerCount: 23 },
  { id: 13, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2010, type: 'league', playerCount: 24 },
  { id: 14, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2008, type: 'league', playerCount: 22 },
  { id: 15, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 2007, type: 'cup', playerCount: 22 },
  { id: 16, sport: 'football', competition: 'Super Cup', competitionAr: 'كأس السوبر', year: 2007, type: 'super_cup', playerCount: 20 },
  { id: 17, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2005, type: 'league', playerCount: 22 },
  { id: 18, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 2004, type: 'cup', playerCount: 21 },
  { id: 19, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 2002, type: 'league', playerCount: 22 },
  { id: 20, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 1999, type: 'league', playerCount: 20 },
  { id: 21, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 1998, type: 'cup', playerCount: 20 },
  { id: 22, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 1995, type: 'league', playerCount: 18 },
  { id: 23, sport: 'football', competition: 'GCC Club Championship', competitionAr: 'بطولة أندية الخليج', year: 1993, type: 'regional', playerCount: 22 },
  { id: 24, sport: 'football', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', year: 1990, type: 'league', playerCount: 18 },
  { id: 25, sport: 'football', competition: 'King\'s Cup', competitionAr: 'كأس الملك', year: 1988, type: 'cup', playerCount: 18 },
  // Basketball Championships
  { id: 26, sport: 'basketball', competition: 'Bahrain Basketball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة السلة', year: 2023, type: 'league', playerCount: 15 },
  { id: 27, sport: 'basketball', competition: 'Basketball King\'s Cup', competitionAr: 'كأس الملك لكرة السلة', year: 2022, type: 'cup', playerCount: 15 },
  { id: 28, sport: 'basketball', competition: 'Bahrain Basketball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة السلة', year: 2020, type: 'league', playerCount: 14 },
  { id: 29, sport: 'basketball', competition: 'Basketball Super Cup', competitionAr: 'كأس السوبر لكرة السلة', year: 2020, type: 'super_cup', playerCount: 13 },
  { id: 30, sport: 'basketball', competition: 'Bahrain Basketball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة السلة', year: 2018, type: 'league', playerCount: 14 },
  { id: 31, sport: 'basketball', competition: 'Basketball King\'s Cup', competitionAr: 'كأس الملك لكرة السلة', year: 2017, type: 'cup', playerCount: 14 },
  { id: 32, sport: 'basketball', competition: 'Bahrain Basketball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة السلة', year: 2015, type: 'league', playerCount: 13 },
  { id: 33, sport: 'basketball', competition: 'GCC Basketball Championship', competitionAr: 'بطولة الخليج لكرة السلة', year: 2014, type: 'regional', playerCount: 15 },
  { id: 34, sport: 'basketball', competition: 'Bahrain Basketball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة السلة', year: 2012, type: 'league', playerCount: 13 },
  { id: 35, sport: 'basketball', competition: 'Basketball King\'s Cup', competitionAr: 'كأس الملك لكرة السلة', year: 2011, type: 'cup', playerCount: 13 },
  // Handball Championships
  { id: 36, sport: 'handball', competition: 'Bahrain Handball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة اليد', year: 2023, type: 'league', playerCount: 18 },
  { id: 37, sport: 'handball', competition: 'Handball King\'s Cup', competitionAr: 'كأس الملك لكرة اليد', year: 2022, type: 'cup', playerCount: 18 },
  { id: 38, sport: 'handball', competition: 'Bahrain Handball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة اليد', year: 2021, type: 'league', playerCount: 17 },
  { id: 39, sport: 'handball', competition: 'Handball Super Cup', competitionAr: 'كأس السوبر لكرة اليد', year: 2021, type: 'super_cup', playerCount: 16 },
  { id: 40, sport: 'handball', competition: 'Bahrain Handball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة اليد', year: 2019, type: 'league', playerCount: 17 },
  { id: 41, sport: 'handball', competition: 'Handball King\'s Cup', competitionAr: 'كأس الملك لكرة اليد', year: 2018, type: 'cup', playerCount: 17 },
  { id: 42, sport: 'handball', competition: 'Bahrain Handball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة اليد', year: 2016, type: 'league', playerCount: 16 },
  { id: 43, sport: 'handball', competition: 'GCC Handball Championship', competitionAr: 'بطولة الخليج لكرة اليد', year: 2015, type: 'regional', playerCount: 18 },
  { id: 44, sport: 'handball', competition: 'Bahrain Handball Premier League', competitionAr: 'دوري البحرين الممتاز لكرة اليد', year: 2013, type: 'league', playerCount: 16 },
  { id: 45, sport: 'handball', competition: 'Handball King\'s Cup', competitionAr: 'كأس الملك لكرة اليد', year: 2012, type: 'cup', playerCount: 16 },
];

export const championshipStats = {
  total: championships.length,
  football: championships.filter(c => c.sport === 'football').length,
  basketball: championships.filter(c => c.sport === 'basketball').length,
  handball: championships.filter(c => c.sport === 'handball').length,
  firstYear: 1941,
  latestYear: 2023,
};

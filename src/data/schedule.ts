export type Sport = 'football' | 'basketball' | 'handball';
export type TeamLevel = 'first' | 'u21' | 'u18' | 'u16';
export type MatchResult = 'win' | 'loss' | 'draw' | 'upcoming';
export type MatchLocation = 'home' | 'away';

export interface Match {
  id: number;
  sport: Sport;
  level: TeamLevel;
  date: string;
  time: string;
  opponent: string;
  opponentAr: string;
  venue: string;
  venueAr: string;
  competition: string;
  competitionAr: string;
  location: MatchLocation;
  result: MatchResult;
  muharraqScore?: number;
  opponentScore?: number;
}

const footballFirstTeam: Match[] = [
  { id: 1, sport: 'football', level: 'first', date: '2024-01-05', time: '18:00', opponent: 'Al-Riffa', opponentAr: 'الرفاع', venue: 'Muharraq Stadium', venueAr: 'ملعب المحرق', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'home', result: 'win', muharraqScore: 3, opponentScore: 1 },
  { id: 2, sport: 'football', level: 'first', date: '2024-01-12', time: '19:00', opponent: 'Al-Ahli', opponentAr: 'الأهلي', venue: 'National Stadium', venueAr: 'الملعب الوطني', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'away', result: 'draw', muharraqScore: 2, opponentScore: 2 },
  { id: 3, sport: 'football', level: 'first', date: '2024-01-19', time: '18:30', opponent: 'East Riffa', opponentAr: 'شرق الرفاع', venue: 'Muharraq Stadium', venueAr: 'ملعب المحرق', competition: 'King\'s Cup', competitionAr: 'كأس الملك', location: 'home', result: 'win', muharraqScore: 2, opponentScore: 0 },
  { id: 4, sport: 'football', level: 'first', date: '2024-01-26', time: '20:00', opponent: 'Busaiteen', opponentAr: 'بوسيتين', venue: 'Busaiteen Club', venueAr: 'نادي بوسيتين', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'away', result: 'win', muharraqScore: 1, opponentScore: 0 },
  { id: 5, sport: 'football', level: 'first', date: '2024-02-02', time: '18:00', opponent: 'Al-Hidd', opponentAr: 'الحد', venue: 'Muharraq Stadium', venueAr: 'ملعب المحرق', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'home', result: 'loss', muharraqScore: 1, opponentScore: 2 },
  { id: 6, sport: 'football', level: 'first', date: '2024-02-09', time: '19:30', opponent: 'Al-Shabab', opponentAr: 'الشباب', venue: 'Shabab Stadium', venueAr: 'ملعب الشباب', competition: 'King\'s Cup', competitionAr: 'كأس الملك', location: 'away', result: 'win', muharraqScore: 3, opponentScore: 2 },
  { id: 7, sport: 'football', level: 'first', date: '2024-02-16', time: '18:00', opponent: 'Al-Riffa', opponentAr: 'الرفاع', venue: 'Riffa Club', venueAr: 'نادي الرفاع', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'away', result: 'draw', muharraqScore: 1, opponentScore: 1 },
  { id: 8, sport: 'football', level: 'first', date: '2024-03-01', time: '19:00', opponent: 'Manama', opponentAr: 'المنامة', venue: 'Muharraq Stadium', venueAr: 'ملعب المحرق', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'home', result: 'upcoming' },
  { id: 9, sport: 'football', level: 'first', date: '2024-03-08', time: '20:00', opponent: 'Isa Town', opponentAr: 'مدينة عيسى', venue: 'Isa Town Stadium', venueAr: 'ملعب مدينة عيسى', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'away', result: 'upcoming' },
  { id: 10, sport: 'football', level: 'first', date: '2024-03-15', time: '18:30', opponent: 'Al-Ahli', opponentAr: 'الأهلي', venue: 'Muharraq Stadium', venueAr: 'ملعب المحرق', competition: 'King\'s Cup Final', competitionAr: 'نهائي كأس الملك', location: 'home', result: 'upcoming' },
  { id: 11, sport: 'football', level: 'first', date: '2024-03-22', time: '19:00', opponent: 'Al-Hidd', opponentAr: 'الحد', venue: 'National Stadium', venueAr: 'الملعب الوطني', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'away', result: 'upcoming' },
  { id: 12, sport: 'football', level: 'first', date: '2024-03-29', time: '18:00', opponent: 'Busaiteen', opponentAr: 'بوسيتين', venue: 'Muharraq Stadium', venueAr: 'ملعب المحرق', competition: 'Bahrain Premier League', competitionAr: 'دوري البحرين الممتاز', location: 'home', result: 'upcoming' },
];

const footballU21: Match[] = [
  { id: 101, sport: 'football', level: 'u21', date: '2024-01-06', time: '16:00', opponent: 'Al-Riffa U21', opponentAr: 'الرفاع تحت 21', venue: 'Muharraq Youth Complex', venueAr: 'مجمع شباب المحرق', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'home', result: 'win', muharraqScore: 4, opponentScore: 1 },
  { id: 102, sport: 'football', level: 'u21', date: '2024-01-13', time: '15:30', opponent: 'Manama U21', opponentAr: 'المنامة تحت 21', venue: 'Manama Stadium', venueAr: 'ملعب المنامة', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'away', result: 'win', muharraqScore: 2, opponentScore: 0 },
  { id: 103, sport: 'football', level: 'u21', date: '2024-01-20', time: '16:00', opponent: 'Al-Ahli U21', opponentAr: 'الأهلي تحت 21', venue: 'Muharraq Youth Complex', venueAr: 'مجمع شباب المحرق', competition: 'Youth Cup', competitionAr: 'كأس الشباب', location: 'home', result: 'draw', muharraqScore: 1, opponentScore: 1 },
  { id: 104, sport: 'football', level: 'u21', date: '2024-01-27', time: '15:00', opponent: 'East Riffa U21', opponentAr: 'شرق الرفاع تحت 21', venue: 'East Riffa Ground', venueAr: 'ملعب شرق الرفاع', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'away', result: 'win', muharraqScore: 3, opponentScore: 2 },
  { id: 105, sport: 'football', level: 'u21', date: '2024-02-03', time: '16:00', opponent: 'Al-Hidd U21', opponentAr: 'الحد تحت 21', venue: 'Muharraq Youth Complex', venueAr: 'مجمع شباب المحرق', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'home', result: 'win', muharraqScore: 2, opponentScore: 1 },
  { id: 106, sport: 'football', level: 'u21', date: '2024-02-10', time: '15:30', opponent: 'Busaiteen U21', opponentAr: 'بوسيتين تحت 21', venue: 'Busaiteen Youth', venueAr: 'شباب بوسيتين', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'away', result: 'loss', muharraqScore: 0, opponentScore: 1 },
  { id: 107, sport: 'football', level: 'u21', date: '2024-03-02', time: '16:00', opponent: 'Al-Riffa U21', opponentAr: 'الرفاع تحت 21', venue: 'Muharraq Youth Complex', venueAr: 'مجمع شباب المحرق', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'home', result: 'upcoming' },
  { id: 108, sport: 'football', level: 'u21', date: '2024-03-09', time: '15:00', opponent: 'Manama U21', opponentAr: 'المنامة تحت 21', venue: 'Manama Youth', venueAr: 'شباب المنامة', competition: 'Youth Cup', competitionAr: 'كأس الشباب', location: 'away', result: 'upcoming' },
  { id: 109, sport: 'football', level: 'u21', date: '2024-03-16', time: '16:00', opponent: 'Al-Ahli U21', opponentAr: 'الأهلي تحت 21', venue: 'Muharraq Youth Complex', venueAr: 'مجمع شباب المحرق', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'home', result: 'upcoming' },
  { id: 110, sport: 'football', level: 'u21', date: '2024-03-23', time: '15:30', opponent: 'East Riffa U21', opponentAr: 'شرق الرفاع تحت 21', venue: 'Muharraq Youth Complex', venueAr: 'مجمع شباب المحرق', competition: 'Youth League', competitionAr: 'دوري الشباب', location: 'home', result: 'upcoming' },
];

const footballU18: Match[] = [
  { id: 201, sport: 'football', level: 'u18', date: '2024-01-07', time: '14:00', opponent: 'Al-Riffa U18', opponentAr: 'الرفاع تحت 18', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'win', muharraqScore: 3, opponentScore: 0 },
  { id: 202, sport: 'football', level: 'u18', date: '2024-01-14', time: '14:00', opponent: 'Al-Ahli U18', opponentAr: 'الأهلي تحت 18', venue: 'Ahli Academy', venueAr: 'أكاديمية الأهلي', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'draw', muharraqScore: 2, opponentScore: 2 },
  { id: 203, sport: 'football', level: 'u18', date: '2024-01-21', time: '14:30', opponent: 'Manama U18', opponentAr: 'المنامة تحت 18', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U18 Cup', competitionAr: 'كأس تحت 18', location: 'home', result: 'win', muharraqScore: 5, opponentScore: 1 },
  { id: 204, sport: 'football', level: 'u18', date: '2024-01-28', time: '14:00', opponent: 'Al-Hidd U18', opponentAr: 'الحد تحت 18', venue: 'Hidd Academy', venueAr: 'أكاديمية الحد', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'win', muharraqScore: 2, opponentScore: 1 },
  { id: 205, sport: 'football', level: 'u18', date: '2024-02-04', time: '14:00', opponent: 'East Riffa U18', opponentAr: 'شرق الرفاع تحت 18', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'win', muharraqScore: 4, opponentScore: 2 },
  { id: 206, sport: 'football', level: 'u18', date: '2024-02-11', time: '14:30', opponent: 'Busaiteen U18', opponentAr: 'بوسيتين تحت 18', venue: 'Busaiteen Academy', venueAr: 'أكاديمية بوسيتين', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'loss', muharraqScore: 1, opponentScore: 2 },
  { id: 207, sport: 'football', level: 'u18', date: '2024-03-03', time: '14:00', opponent: 'Al-Riffa U18', opponentAr: 'الرفاع تحت 18', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'upcoming' },
  { id: 208, sport: 'football', level: 'u18', date: '2024-03-10', time: '14:00', opponent: 'Al-Ahli U18', opponentAr: 'الأهلي تحت 18', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U18 Cup', competitionAr: 'كأس تحت 18', location: 'home', result: 'upcoming' },
  { id: 209, sport: 'football', level: 'u18', date: '2024-03-17', time: '14:30', opponent: 'Manama U18', opponentAr: 'المنامة تحت 18', venue: 'Manama Academy', venueAr: 'أكاديمية المنامة', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'upcoming' },
  { id: 210, sport: 'football', level: 'u18', date: '2024-03-24', time: '14:00', opponent: 'Al-Hidd U18', opponentAr: 'الحد تحت 18', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'upcoming' },
];

const footballU16: Match[] = [
  { id: 301, sport: 'football', level: 'u16', date: '2024-01-08', time: '12:00', opponent: 'Al-Riffa U16', opponentAr: 'الرفاع تحت 16', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'win', muharraqScore: 3, opponentScore: 1 },
  { id: 302, sport: 'football', level: 'u16', date: '2024-01-15', time: '12:00', opponent: 'Manama U16', opponentAr: 'المنامة تحت 16', venue: 'Manama Academy', venueAr: 'أكاديمية المنامة', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'win', muharraqScore: 2, opponentScore: 0 },
  { id: 303, sport: 'football', level: 'u16', date: '2024-01-22', time: '12:30', opponent: 'Al-Ahli U16', opponentAr: 'الأهلي تحت 16', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U16 Cup', competitionAr: 'كأس تحت 16', location: 'home', result: 'win', muharraqScore: 4, opponentScore: 0 },
  { id: 304, sport: 'football', level: 'u16', date: '2024-01-29', time: '12:00', opponent: 'East Riffa U16', opponentAr: 'شرق الرفاع تحت 16', venue: 'East Riffa Academy', venueAr: 'أكاديمية شرق الرفاع', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'draw', muharraqScore: 1, opponentScore: 1 },
  { id: 305, sport: 'football', level: 'u16', date: '2024-02-05', time: '12:00', opponent: 'Al-Hidd U16', opponentAr: 'الحد تحت 16', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'win', muharraqScore: 5, opponentScore: 2 },
  { id: 306, sport: 'football', level: 'u16', date: '2024-02-12', time: '12:30', opponent: 'Busaiteen U16', opponentAr: 'بوسيتين تحت 16', venue: 'Busaiteen Academy', venueAr: 'أكاديمية بوسيتين', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'win', muharraqScore: 3, opponentScore: 0 },
  { id: 307, sport: 'football', level: 'u16', date: '2024-03-04', time: '12:00', opponent: 'Al-Riffa U16', opponentAr: 'الرفاع تحت 16', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
  { id: 308, sport: 'football', level: 'u16', date: '2024-03-11', time: '12:00', opponent: 'Manama U16', opponentAr: 'المنامة تحت 16', venue: 'Manama Academy', venueAr: 'أكاديمية المنامة', competition: 'U16 Cup', competitionAr: 'كأس تحت 16', location: 'away', result: 'upcoming' },
  { id: 309, sport: 'football', level: 'u16', date: '2024-03-18', time: '12:30', opponent: 'Al-Ahli U16', opponentAr: 'الأهلي تحت 16', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
  { id: 310, sport: 'football', level: 'u16', date: '2024-03-25', time: '12:00', opponent: 'East Riffa U16', opponentAr: 'شرق الرفاع تحت 16', venue: 'Muharraq Academy', venueAr: 'أكاديمية المحرق', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
];

const basketballFirstTeam: Match[] = [
  { id: 401, sport: 'basketball', level: 'first', date: '2024-01-06', time: '19:00', opponent: 'Al-Riffa', opponentAr: 'الرفاع', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'home', result: 'win', muharraqScore: 89, opponentScore: 72 },
  { id: 402, sport: 'basketball', level: 'first', date: '2024-01-13', time: '19:30', opponent: 'Al-Ahli', opponentAr: 'الأهلي', venue: 'Ahli Sports Hall', venueAr: 'قاعة الأهلي الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'win', muharraqScore: 95, opponentScore: 81 },
  { id: 403, sport: 'basketball', level: 'first', date: '2024-01-20', time: '18:00', opponent: 'Manama', opponentAr: 'المنامة', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'King\'s Cup', competitionAr: 'كأس الملك', location: 'home', result: 'win', muharraqScore: 78, opponentScore: 65 },
  { id: 404, sport: 'basketball', level: 'first', date: '2024-01-27', time: '19:00', opponent: 'Isa Town', opponentAr: 'مدينة عيسى', venue: 'Isa Town Hall', venueAr: 'قاعة مدينة عيسى', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'loss', muharraqScore: 71, opponentScore: 84 },
  { id: 405, sport: 'basketball', level: 'first', date: '2024-02-03', time: '19:00', opponent: 'Al-Hidd', opponentAr: 'الحد', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'home', result: 'win', muharraqScore: 102, opponentScore: 88 },
  { id: 406, sport: 'basketball', level: 'first', date: '2024-02-10', time: '19:30', opponent: 'Al-Shabab', opponentAr: 'الشباب', venue: 'Shabab Hall', venueAr: 'قاعة الشباب', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'win', muharraqScore: 87, opponentScore: 79 },
  { id: 407, sport: 'basketball', level: 'first', date: '2024-03-02', time: '19:00', opponent: 'Al-Riffa', opponentAr: 'الرفاع', venue: 'Riffa Hall', venueAr: 'قاعة الرفاع', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'upcoming' },
  { id: 408, sport: 'basketball', level: 'first', date: '2024-03-09', time: '19:30', opponent: 'Al-Ahli', opponentAr: 'الأهلي', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'King\'s Cup Semi', competitionAr: 'نصف نهائي كأس الملك', location: 'home', result: 'upcoming' },
  { id: 409, sport: 'basketball', level: 'first', date: '2024-03-16', time: '18:00', opponent: 'Manama', opponentAr: 'المنامة', venue: 'National Hall', venueAr: 'القاعة الوطنية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'upcoming' },
  { id: 410, sport: 'basketball', level: 'first', date: '2024-03-23', time: '19:00', opponent: 'Isa Town', opponentAr: 'مدينة عيسى', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'home', result: 'upcoming' },
];

const basketballU21: Match[] = [
  { id: 501, sport: 'basketball', level: 'u21', date: '2024-01-07', time: '17:00', opponent: 'Al-Riffa U21', opponentAr: 'الرفاع تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'win', muharraqScore: 75, opponentScore: 60 },
  { id: 502, sport: 'basketball', level: 'u21', date: '2024-01-14', time: '17:00', opponent: 'Manama U21', opponentAr: 'المنامة تحت 21', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'win', muharraqScore: 82, opponentScore: 68 },
  { id: 503, sport: 'basketball', level: 'u21', date: '2024-01-21', time: '17:30', opponent: 'Al-Ahli U21', opponentAr: 'الأهلي تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 Cup', competitionAr: 'كأس تحت 21', location: 'home', result: 'loss', muharraqScore: 64, opponentScore: 71 },
  { id: 504, sport: 'basketball', level: 'u21', date: '2024-01-28', time: '17:00', opponent: 'Isa Town U21', opponentAr: 'مدينة عيسى تحت 21', venue: 'Isa Town Hall', venueAr: 'قاعة مدينة عيسى', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'win', muharraqScore: 79, opponentScore: 65 },
  { id: 505, sport: 'basketball', level: 'u21', date: '2024-02-04', time: '17:00', opponent: 'Al-Hidd U21', opponentAr: 'الحد تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'win', muharraqScore: 88, opponentScore: 70 },
  { id: 506, sport: 'basketball', level: 'u21', date: '2024-02-11', time: '17:30', opponent: 'Al-Shabab U21', opponentAr: 'الشباب تحت 21', venue: 'Shabab Hall', venueAr: 'قاعة الشباب', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'draw', muharraqScore: 72, opponentScore: 72 },
  { id: 507, sport: 'basketball', level: 'u21', date: '2024-03-03', time: '17:00', opponent: 'Al-Riffa U21', opponentAr: 'الرفاع تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'upcoming' },
  { id: 508, sport: 'basketball', level: 'u21', date: '2024-03-10', time: '17:00', opponent: 'Manama U21', opponentAr: 'المنامة تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 Cup', competitionAr: 'كأس تحت 21', location: 'home', result: 'upcoming' },
  { id: 509, sport: 'basketball', level: 'u21', date: '2024-03-17', time: '17:30', opponent: 'Al-Ahli U21', opponentAr: 'الأهلي تحت 21', venue: 'Ahli Hall', venueAr: 'قاعة الأهلي', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'upcoming' },
  { id: 510, sport: 'basketball', level: 'u21', date: '2024-03-24', time: '17:00', opponent: 'Isa Town U21', opponentAr: 'مدينة عيسى تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'upcoming' },
];

const basketballU18: Match[] = [
  { id: 601, sport: 'basketball', level: 'u18', date: '2024-01-08', time: '15:00', opponent: 'Al-Riffa U18', opponentAr: 'الرفاع تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'win', muharraqScore: 65, opponentScore: 48 },
  { id: 602, sport: 'basketball', level: 'u18', date: '2024-01-15', time: '15:00', opponent: 'Manama U18', opponentAr: 'المنامة تحت 18', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'win', muharraqScore: 72, opponentScore: 55 },
  { id: 603, sport: 'basketball', level: 'u18', date: '2024-01-22', time: '15:30', opponent: 'Al-Ahli U18', opponentAr: 'الأهلي تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 Cup', competitionAr: 'كأس تحت 18', location: 'home', result: 'win', muharraqScore: 58, opponentScore: 44 },
  { id: 604, sport: 'basketball', level: 'u18', date: '2024-01-29', time: '15:00', opponent: 'East Riffa U18', opponentAr: 'شرق الرفاع تحت 18', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'loss', muharraqScore: 50, opponentScore: 61 },
  { id: 605, sport: 'basketball', level: 'u18', date: '2024-02-05', time: '15:00', opponent: 'Al-Hidd U18', opponentAr: 'الحد تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'win', muharraqScore: 80, opponentScore: 62 },
  { id: 606, sport: 'basketball', level: 'u18', date: '2024-02-12', time: '15:30', opponent: 'Isa Town U18', opponentAr: 'مدينة عيسى تحت 18', venue: 'Isa Town Hall', venueAr: 'قاعة مدينة عيسى', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'win', muharraqScore: 69, opponentScore: 54 },
  { id: 607, sport: 'basketball', level: 'u18', date: '2024-03-04', time: '15:00', opponent: 'Al-Riffa U18', opponentAr: 'الرفاع تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'upcoming' },
  { id: 608, sport: 'basketball', level: 'u18', date: '2024-03-11', time: '15:00', opponent: 'Manama U18', opponentAr: 'المنامة تحت 18', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U18 Cup', competitionAr: 'كأس تحت 18', location: 'away', result: 'upcoming' },
  { id: 609, sport: 'basketball', level: 'u18', date: '2024-03-18', time: '15:30', opponent: 'Al-Ahli U18', opponentAr: 'الأهلي تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'upcoming' },
  { id: 610, sport: 'basketball', level: 'u18', date: '2024-03-25', time: '15:00', opponent: 'East Riffa U18', opponentAr: 'شرق الرفاع تحت 18', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'upcoming' },
];

const basketballU16: Match[] = [
  { id: 701, sport: 'basketball', level: 'u16', date: '2024-01-09', time: '13:00', opponent: 'Al-Riffa U16', opponentAr: 'الرفاع تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'win', muharraqScore: 55, opponentScore: 40 },
  { id: 702, sport: 'basketball', level: 'u16', date: '2024-01-16', time: '13:00', opponent: 'Manama U16', opponentAr: 'المنامة تحت 16', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'win', muharraqScore: 62, opponentScore: 48 },
  { id: 703, sport: 'basketball', level: 'u16', date: '2024-01-23', time: '13:30', opponent: 'Al-Ahli U16', opponentAr: 'الأهلي تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 Cup', competitionAr: 'كأس تحت 16', location: 'home', result: 'win', muharraqScore: 48, opponentScore: 35 },
  { id: 704, sport: 'basketball', level: 'u16', date: '2024-01-30', time: '13:00', opponent: 'East Riffa U16', opponentAr: 'شرق الرفاع تحت 16', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'draw', muharraqScore: 52, opponentScore: 52 },
  { id: 705, sport: 'basketball', level: 'u16', date: '2024-02-06', time: '13:00', opponent: 'Al-Hidd U16', opponentAr: 'الحد تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'win', muharraqScore: 70, opponentScore: 55 },
  { id: 706, sport: 'basketball', level: 'u16', date: '2024-02-13', time: '13:30', opponent: 'Busaiteen U16', opponentAr: 'بوسيتين تحت 16', venue: 'Busaiteen Hall', venueAr: 'قاعة بوسيتين', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'win', muharraqScore: 58, opponentScore: 44 },
  { id: 707, sport: 'basketball', level: 'u16', date: '2024-03-05', time: '13:00', opponent: 'Al-Riffa U16', opponentAr: 'الرفاع تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
  { id: 708, sport: 'basketball', level: 'u16', date: '2024-03-12', time: '13:00', opponent: 'Manama U16', opponentAr: 'المنامة تحت 16', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U16 Cup', competitionAr: 'كأس تحت 16', location: 'away', result: 'upcoming' },
  { id: 709, sport: 'basketball', level: 'u16', date: '2024-03-19', time: '13:30', opponent: 'Al-Ahli U16', opponentAr: 'الأهلي تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
  { id: 710, sport: 'basketball', level: 'u16', date: '2024-03-26', time: '13:00', opponent: 'East Riffa U16', opponentAr: 'شرق الرفاع تحت 16', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'upcoming' },
];

const handballFirstTeam: Match[] = [
  { id: 801, sport: 'handball', level: 'first', date: '2024-01-05', time: '20:00', opponent: 'Al-Ahli', opponentAr: 'الأهلي', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'home', result: 'win', muharraqScore: 32, opponentScore: 25 },
  { id: 802, sport: 'handball', level: 'first', date: '2024-01-12', time: '20:30', opponent: 'Al-Hidd', opponentAr: 'الحد', venue: 'Hidd Hall', venueAr: 'قاعة الحد', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'win', muharraqScore: 28, opponentScore: 22 },
  { id: 803, sport: 'handball', level: 'first', date: '2024-01-19', time: '19:30', opponent: 'Manama', opponentAr: 'المنامة', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'King\'s Cup', competitionAr: 'كأس الملك', location: 'home', result: 'win', muharraqScore: 35, opponentScore: 28 },
  { id: 804, sport: 'handball', level: 'first', date: '2024-01-26', time: '20:00', opponent: 'Al-Riffa', opponentAr: 'الرفاع', venue: 'Riffa Hall', venueAr: 'قاعة الرفاع', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'loss', muharraqScore: 24, opponentScore: 30 },
  { id: 805, sport: 'handball', level: 'first', date: '2024-02-02', time: '20:00', opponent: 'Isa Town', opponentAr: 'مدينة عيسى', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'home', result: 'win', muharraqScore: 38, opponentScore: 29 },
  { id: 806, sport: 'handball', level: 'first', date: '2024-02-09', time: '20:30', opponent: 'East Riffa', opponentAr: 'شرق الرفاع', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'win', muharraqScore: 30, opponentScore: 26 },
  { id: 807, sport: 'handball', level: 'first', date: '2024-03-01', time: '20:00', opponent: 'Al-Ahli', opponentAr: 'الأهلي', venue: 'Ahli Hall', venueAr: 'قاعة الأهلي', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'upcoming' },
  { id: 808, sport: 'handball', level: 'first', date: '2024-03-08', time: '20:30', opponent: 'Al-Hidd', opponentAr: 'الحد', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'King\'s Cup SF', competitionAr: 'نصف نهائي كأس الملك', location: 'home', result: 'upcoming' },
  { id: 809, sport: 'handball', level: 'first', date: '2024-03-15', time: '19:30', opponent: 'Manama', opponentAr: 'المنامة', venue: 'National Hall', venueAr: 'القاعة الوطنية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'away', result: 'upcoming' },
  { id: 810, sport: 'handball', level: 'first', date: '2024-03-22', time: '20:00', opponent: 'Al-Riffa', opponentAr: 'الرفاع', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'Premier League', competitionAr: 'الدوري الممتاز', location: 'home', result: 'upcoming' },
];

const handballU21: Match[] = [
  { id: 901, sport: 'handball', level: 'u21', date: '2024-01-06', time: '18:00', opponent: 'Al-Ahli U21', opponentAr: 'الأهلي تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'win', muharraqScore: 28, opponentScore: 20 },
  { id: 902, sport: 'handball', level: 'u21', date: '2024-01-13', time: '18:00', opponent: 'Manama U21', opponentAr: 'المنامة تحت 21', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'win', muharraqScore: 31, opponentScore: 24 },
  { id: 903, sport: 'handball', level: 'u21', date: '2024-01-20', time: '18:30', opponent: 'Al-Riffa U21', opponentAr: 'الرفاع تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 Cup', competitionAr: 'كأس تحت 21', location: 'home', result: 'draw', muharraqScore: 22, opponentScore: 22 },
  { id: 904, sport: 'handball', level: 'u21', date: '2024-01-27', time: '18:00', opponent: 'Al-Hidd U21', opponentAr: 'الحد تحت 21', venue: 'Hidd Hall', venueAr: 'قاعة الحد', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'win', muharraqScore: 26, opponentScore: 19 },
  { id: 905, sport: 'handball', level: 'u21', date: '2024-02-03', time: '18:00', opponent: 'East Riffa U21', opponentAr: 'شرق الرفاع تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'win', muharraqScore: 34, opponentScore: 27 },
  { id: 906, sport: 'handball', level: 'u21', date: '2024-02-10', time: '18:30', opponent: 'Isa Town U21', opponentAr: 'مدينة عيسى تحت 21', venue: 'Isa Town Hall', venueAr: 'قاعة مدينة عيسى', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'loss', muharraqScore: 21, opponentScore: 25 },
  { id: 907, sport: 'handball', level: 'u21', date: '2024-03-02', time: '18:00', opponent: 'Al-Ahli U21', opponentAr: 'الأهلي تحت 21', venue: 'Ahli Hall', venueAr: 'قاعة الأهلي', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'away', result: 'upcoming' },
  { id: 908, sport: 'handball', level: 'u21', date: '2024-03-09', time: '18:00', opponent: 'Manama U21', opponentAr: 'المنامة تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 Cup', competitionAr: 'كأس تحت 21', location: 'home', result: 'upcoming' },
  { id: 909, sport: 'handball', level: 'u21', date: '2024-03-16', time: '18:30', opponent: 'Al-Riffa U21', opponentAr: 'الرفاع تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'upcoming' },
  { id: 910, sport: 'handball', level: 'u21', date: '2024-03-23', time: '18:00', opponent: 'Al-Hidd U21', opponentAr: 'الحد تحت 21', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U21 League', competitionAr: 'دوري تحت 21', location: 'home', result: 'upcoming' },
];

const handballU18: Match[] = [
  { id: 1001, sport: 'handball', level: 'u18', date: '2024-01-07', time: '16:00', opponent: 'Al-Ahli U18', opponentAr: 'الأهلي تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'win', muharraqScore: 24, opponentScore: 16 },
  { id: 1002, sport: 'handball', level: 'u18', date: '2024-01-14', time: '16:00', opponent: 'Manama U18', opponentAr: 'المنامة تحت 18', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'win', muharraqScore: 27, opponentScore: 20 },
  { id: 1003, sport: 'handball', level: 'u18', date: '2024-01-21', time: '16:30', opponent: 'Al-Riffa U18', opponentAr: 'الرفاع تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 Cup', competitionAr: 'كأس تحت 18', location: 'home', result: 'win', muharraqScore: 30, opponentScore: 22 },
  { id: 1004, sport: 'handball', level: 'u18', date: '2024-01-28', time: '16:00', opponent: 'Al-Hidd U18', opponentAr: 'الحد تحت 18', venue: 'Hidd Hall', venueAr: 'قاعة الحد', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'loss', muharraqScore: 18, opponentScore: 22 },
  { id: 1005, sport: 'handball', level: 'u18', date: '2024-02-04', time: '16:00', opponent: 'East Riffa U18', opponentAr: 'شرق الرفاع تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'win', muharraqScore: 26, opponentScore: 18 },
  { id: 1006, sport: 'handball', level: 'u18', date: '2024-02-11', time: '16:30', opponent: 'Isa Town U18', opponentAr: 'مدينة عيسى تحت 18', venue: 'Isa Town Hall', venueAr: 'قاعة مدينة عيسى', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'win', muharraqScore: 32, opponentScore: 25 },
  { id: 1007, sport: 'handball', level: 'u18', date: '2024-03-03', time: '16:00', opponent: 'Al-Ahli U18', opponentAr: 'الأهلي تحت 18', venue: 'Ahli Hall', venueAr: 'قاعة الأهلي', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'away', result: 'upcoming' },
  { id: 1008, sport: 'handball', level: 'u18', date: '2024-03-10', time: '16:00', opponent: 'Manama U18', opponentAr: 'المنامة تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 Cup', competitionAr: 'كأس تحت 18', location: 'home', result: 'upcoming' },
  { id: 1009, sport: 'handball', level: 'u18', date: '2024-03-17', time: '16:30', opponent: 'Al-Riffa U18', opponentAr: 'الرفاع تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'upcoming' },
  { id: 1010, sport: 'handball', level: 'u18', date: '2024-03-24', time: '16:00', opponent: 'Al-Hidd U18', opponentAr: 'الحد تحت 18', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U18 League', competitionAr: 'دوري تحت 18', location: 'home', result: 'upcoming' },
];

const handballU16: Match[] = [
  { id: 1101, sport: 'handball', level: 'u16', date: '2024-01-08', time: '14:00', opponent: 'Al-Ahli U16', opponentAr: 'الأهلي تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'win', muharraqScore: 20, opponentScore: 12 },
  { id: 1102, sport: 'handball', level: 'u16', date: '2024-01-15', time: '14:00', opponent: 'Manama U16', opponentAr: 'المنامة تحت 16', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'win', muharraqScore: 22, opponentScore: 15 },
  { id: 1103, sport: 'handball', level: 'u16', date: '2024-01-22', time: '14:30', opponent: 'Al-Riffa U16', opponentAr: 'الرفاع تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 Cup', competitionAr: 'كأس تحت 16', location: 'home', result: 'win', muharraqScore: 25, opponentScore: 18 },
  { id: 1104, sport: 'handball', level: 'u16', date: '2024-01-29', time: '14:00', opponent: 'East Riffa U16', opponentAr: 'شرق الرفاع تحت 16', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'draw', muharraqScore: 18, opponentScore: 18 },
  { id: 1105, sport: 'handball', level: 'u16', date: '2024-02-05', time: '14:00', opponent: 'Al-Hidd U16', opponentAr: 'الحد تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'win', muharraqScore: 28, opponentScore: 20 },
  { id: 1106, sport: 'handball', level: 'u16', date: '2024-02-12', time: '14:30', opponent: 'Isa Town U16', opponentAr: 'مدينة عيسى تحت 16', venue: 'Isa Town Hall', venueAr: 'قاعة مدينة عيسى', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'win', muharraqScore: 24, opponentScore: 16 },
  { id: 1107, sport: 'handball', level: 'u16', date: '2024-03-04', time: '14:00', opponent: 'Al-Ahli U16', opponentAr: 'الأهلي تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
  { id: 1108, sport: 'handball', level: 'u16', date: '2024-03-11', time: '14:00', opponent: 'Manama U16', opponentAr: 'المنامة تحت 16', venue: 'Manama Hall', venueAr: 'قاعة المنامة', competition: 'U16 Cup', competitionAr: 'كأس تحت 16', location: 'away', result: 'upcoming' },
  { id: 1109, sport: 'handball', level: 'u16', date: '2024-03-18', time: '14:30', opponent: 'Al-Riffa U16', opponentAr: 'الرفاع تحت 16', venue: 'Muharraq Sports Hall', venueAr: 'قاعة المحرق الرياضية', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'home', result: 'upcoming' },
  { id: 1110, sport: 'handball', level: 'u16', date: '2024-03-25', time: '14:00', opponent: 'East Riffa U16', opponentAr: 'شرق الرفاع تحت 16', venue: 'East Riffa Hall', venueAr: 'قاعة شرق الرفاع', competition: 'U16 League', competitionAr: 'دوري تحت 16', location: 'away', result: 'upcoming' },
];

export const allMatches: Match[] = [
  ...footballFirstTeam,
  ...footballU21,
  ...footballU18,
  ...footballU16,
  ...basketballFirstTeam,
  ...basketballU21,
  ...basketballU18,
  ...basketballU16,
  ...handballFirstTeam,
  ...handballU21,
  ...handballU18,
  ...handballU16,
];

export function getMatches(sport: Sport, level: TeamLevel): Match[] {
  return allMatches.filter(m => m.sport === sport && m.level === level);
}

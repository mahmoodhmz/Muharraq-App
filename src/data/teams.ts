export type Sport = 'football' | 'basketball' | 'handball';
export type TeamLevel = 'first' | 'u21' | 'u18' | 'u16';

export interface Player {
  id: number;
  sport: Sport;
  level: TeamLevel;
  name: string;
  nameAr: string;
  position: string;
  positionAr: string;
  jerseyNumber: number;
  nationality: string;
  nationalityAr: string;
  age: number;
  isFeatured?: boolean;
  goals?: number;
  assists?: number;
  matchesPlayed?: number;
  bgColor: string;
}

export interface Staff {
  id: number;
  sport: Sport;
  level: TeamLevel;
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  nationality: string;
  nationalityAr: string;
  bgColor: string;
}

export const players: Player[] = [
  // Football First Team
  { id: 1, sport: 'football', level: 'first', name: 'Ahmed Al-Muharraq', nameAr: 'أحمد المحرق', position: 'Goalkeeper', positionAr: 'حارس مرمى', jerseyNumber: 1, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 28, bgColor: '#CC0000', goals: 0, assists: 0, matchesPlayed: 18 },
  { id: 2, sport: 'football', level: 'first', name: 'Khalid Hassan', nameAr: 'خالد حسن', position: 'Right Back', positionAr: 'ظهير أيمن', jerseyNumber: 2, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 25, bgColor: '#8B0000', goals: 1, assists: 3, matchesPlayed: 17 },
  { id: 3, sport: 'football', level: 'first', name: 'Omar Al-Farsi', nameAr: 'عمر الفارسي', position: 'Centre Back', positionAr: 'قلب دفاع', jerseyNumber: 5, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 27, bgColor: '#333333', goals: 2, assists: 1, matchesPlayed: 18 },
  { id: 4, sport: 'football', level: 'first', name: 'Yusuf Abdulla', nameAr: 'يوسف عبدالله', position: 'Centre Back', positionAr: 'قلب دفاع', jerseyNumber: 6, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 26, bgColor: '#CC0000', goals: 1, assists: 2, matchesPlayed: 16 },
  { id: 5, sport: 'football', level: 'first', name: 'Ali Al-Sayed', nameAr: 'علي السيد', position: 'Left Back', positionAr: 'ظهير أيسر', jerseyNumber: 3, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 24, bgColor: '#8B0000', goals: 1, assists: 4, matchesPlayed: 17 },
  { id: 6, sport: 'football', level: 'first', name: 'Mohamed Qassim', nameAr: 'محمد قاسم', position: 'Defensive Mid', positionAr: 'وسط دفاعي', jerseyNumber: 8, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 29, bgColor: '#333333', goals: 2, assists: 5, matchesPlayed: 18 },
  { id: 7, sport: 'football', level: 'first', name: 'Jassim Al-Rumaihi', nameAr: 'جاسم الرميحي', position: 'Central Mid', positionAr: 'وسط مركزي', jerseyNumber: 10, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 26, bgColor: '#CC0000', isFeatured: true, goals: 7, assists: 8, matchesPlayed: 18 },
  { id: 8, sport: 'football', level: 'first', name: 'Hassan Al-Amin', nameAr: 'حسن الأمين', position: 'Attacking Mid', positionAr: 'وسط هجومي', jerseyNumber: 7, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 23, bgColor: '#8B0000', goals: 5, assists: 6, matchesPlayed: 16 },
  { id: 9, sport: 'football', level: 'first', name: 'Abdulrahman Saleh', nameAr: 'عبدالرحمن صالح', position: 'Right Wing', positionAr: 'جناح أيمن', jerseyNumber: 11, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 22, bgColor: '#333333', goals: 4, assists: 7, matchesPlayed: 15 },
  { id: 10, sport: 'football', level: 'first', name: 'Tariq Mahmood', nameAr: 'طارق محمود', position: 'Left Wing', positionAr: 'جناح أيسر', jerseyNumber: 9, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 24, bgColor: '#CC0000', goals: 8, assists: 3, matchesPlayed: 17 },
  { id: 11, sport: 'football', level: 'first', name: 'Nasser Ibrahim', nameAr: 'ناصر إبراهيم', position: 'Striker', positionAr: 'مهاجم', jerseyNumber: 18, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 25, bgColor: '#8B0000', goals: 12, assists: 2, matchesPlayed: 18 },
  { id: 12, sport: 'football', level: 'first', name: 'Faisal Al-Bastaki', nameAr: 'فيصل الباستكي', position: 'Striker', positionAr: 'مهاجم', jerseyNumber: 20, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 27, bgColor: '#333333', goals: 9, assists: 1, matchesPlayed: 17 },
  { id: 13, sport: 'football', level: 'first', name: 'Carlos Mendez', nameAr: 'كارلوس منديز', position: 'Centre Back', positionAr: 'قلب دفاع', jerseyNumber: 4, nationality: 'Brazilian', nationalityAr: 'برازيلي', age: 30, bgColor: '#CC0000', goals: 3, assists: 1, matchesPlayed: 14 },
  { id: 14, sport: 'football', level: 'first', name: 'Ivan Petrov', nameAr: 'إيفان بيتروف', position: 'Goalkeeper', positionAr: 'حارس مرمى', jerseyNumber: 12, nationality: 'Bulgarian', nationalityAr: 'بلغاري', age: 32, bgColor: '#8B0000', goals: 0, assists: 0, matchesPlayed: 4 },
  { id: 15, sport: 'football', level: 'first', name: 'Mahmood Bubashit', nameAr: 'محمود بوبشيت', position: 'Central Mid', positionAr: 'وسط مركزي', jerseyNumber: 14, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 21, bgColor: '#333333', goals: 3, assists: 4, matchesPlayed: 12 },
  { id: 16, sport: 'football', level: 'first', name: 'Sami Al-Thawadi', nameAr: 'سامي الثوادي', position: 'Defensive Mid', positionAr: 'وسط دفاعي', jerseyNumber: 15, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 28, bgColor: '#CC0000', goals: 1, assists: 3, matchesPlayed: 15 },
  { id: 17, sport: 'football', level: 'first', name: 'Ammar Al-Hayki', nameAr: 'عمار الهيكي', position: 'Right Back', positionAr: 'ظهير أيمن', jerseyNumber: 22, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 23, bgColor: '#8B0000', goals: 0, assists: 2, matchesPlayed: 10 },
  { id: 18, sport: 'football', level: 'first', name: 'Jamal Al-Madani', nameAr: 'جمال المدني', position: 'Left Wing', positionAr: 'جناح أيسر', jerseyNumber: 17, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 22, bgColor: '#333333', goals: 2, assists: 5, matchesPlayed: 11 },
  { id: 19, sport: 'football', level: 'first', name: 'Rashid Al-Zain', nameAr: 'راشد الزين', position: 'Striker', positionAr: 'مهاجم', jerseyNumber: 25, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 24, bgColor: '#CC0000', goals: 5, assists: 1, matchesPlayed: 9 },
  { id: 20, sport: 'football', level: 'first', name: 'Waleed Al-Hajri', nameAr: 'وليد الحاجري', position: 'Centre Back', positionAr: 'قلب دفاع', jerseyNumber: 23, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 26, bgColor: '#8B0000', goals: 0, assists: 1, matchesPlayed: 8 },
  // Football U21
  { id: 21, sport: 'football', level: 'u21', name: 'Saleh Al-Nuaimi', nameAr: 'صالح النعيمي', position: 'Goalkeeper', positionAr: 'حارس مرمى', jerseyNumber: 1, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 20, bgColor: '#CC0000', goals: 0, assists: 0, matchesPlayed: 10 },
  { id: 22, sport: 'football', level: 'u21', name: 'Hamad Al-Sabah', nameAr: 'حمد الصباح', position: 'Right Back', positionAr: 'ظهير أيمن', jerseyNumber: 2, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 19, bgColor: '#8B0000', goals: 2, assists: 3, matchesPlayed: 10 },
  { id: 23, sport: 'football', level: 'u21', name: 'Fares Al-Jasim', nameAr: 'فارس الجاسم', position: 'Centre Back', positionAr: 'قلب دفاع', jerseyNumber: 5, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 20, bgColor: '#333333', goals: 1, assists: 0, matchesPlayed: 10 },
  { id: 24, sport: 'football', level: 'u21', name: 'Bilal Yousif', nameAr: 'بلال يوسف', position: 'Centre Back', positionAr: 'قلب دفاع', jerseyNumber: 6, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 20, bgColor: '#CC0000', goals: 0, assists: 1, matchesPlayed: 9 },
  { id: 25, sport: 'football', level: 'u21', name: 'Ziad Al-Hammadi', nameAr: 'زياد الحمادي', position: 'Central Mid', positionAr: 'وسط مركزي', jerseyNumber: 8, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 19, bgColor: '#8B0000', goals: 4, assists: 6, matchesPlayed: 10 },
  { id: 26, sport: 'football', level: 'u21', name: 'Khalifa Buhazza', nameAr: 'خليفة بوحزة', position: 'Attacking Mid', positionAr: 'وسط هجومي', jerseyNumber: 10, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 20, bgColor: '#333333', goals: 6, assists: 5, matchesPlayed: 10 },
  { id: 27, sport: 'football', level: 'u21', name: 'Mishal Al-Ali', nameAr: 'مشعل العلي', position: 'Striker', positionAr: 'مهاجم', jerseyNumber: 9, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 20, bgColor: '#CC0000', goals: 10, assists: 2, matchesPlayed: 10 },
  { id: 28, sport: 'football', level: 'u21', name: 'Younis Makki', nameAr: 'يونس مكي', position: 'Right Wing', positionAr: 'جناح أيمن', jerseyNumber: 7, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 19, bgColor: '#8B0000', goals: 3, assists: 7, matchesPlayed: 9 },
  { id: 29, sport: 'football', level: 'u21', name: 'Jaffar Al-Jufairi', nameAr: 'جعفر الجفيري', position: 'Left Wing', positionAr: 'جناح أيسر', jerseyNumber: 11, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 19, bgColor: '#333333', goals: 5, assists: 4, matchesPlayed: 10 },
  { id: 30, sport: 'football', level: 'u21', name: 'Adnan Salman', nameAr: 'عدنان سلمان', position: 'Defensive Mid', positionAr: 'وسط دفاعي', jerseyNumber: 4, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 20, bgColor: '#CC0000', goals: 1, assists: 2, matchesPlayed: 8 },
  // Basketball First Team
  { id: 51, sport: 'basketball', level: 'first', name: 'Ahmed Al-Hajri', nameAr: 'أحمد الحاجري', position: 'Point Guard', positionAr: 'صانع ألعاب', jerseyNumber: 5, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 26, bgColor: '#CC0000', isFeatured: true, goals: 18, assists: 7, matchesPlayed: 16 },
  { id: 52, sport: 'basketball', level: 'first', name: 'Marcus Williams', nameAr: 'ماركوس ويليامز', position: 'Shooting Guard', positionAr: 'حارس مهاجم', jerseyNumber: 3, nationality: 'American', nationalityAr: 'أمريكي', age: 28, bgColor: '#8B0000', goals: 22, assists: 5, matchesPlayed: 16 },
  { id: 53, sport: 'basketball', level: 'first', name: 'Khalid Nasser', nameAr: 'خالد ناصر', position: 'Small Forward', positionAr: 'جناح صغير', jerseyNumber: 7, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 24, bgColor: '#333333', goals: 15, assists: 4, matchesPlayed: 15 },
  { id: 54, sport: 'basketball', level: 'first', name: 'Jordan Smith', nameAr: 'جوردان سميث', position: 'Power Forward', positionAr: 'جناح قوي', jerseyNumber: 12, nationality: 'American', nationalityAr: 'أمريكي', age: 30, bgColor: '#CC0000', goals: 19, assists: 8, matchesPlayed: 14 },
  { id: 55, sport: 'basketball', level: 'first', name: 'Ali Hamdan', nameAr: 'علي حمدان', position: 'Center', positionAr: 'مركز', jerseyNumber: 15, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 27, bgColor: '#8B0000', goals: 14, assists: 6, matchesPlayed: 16 },
  { id: 56, sport: 'basketball', level: 'first', name: 'Omar Khalil', nameAr: 'عمر خليل', position: 'Point Guard', positionAr: 'صانع ألعاب', jerseyNumber: 1, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 23, bgColor: '#333333', goals: 12, assists: 9, matchesPlayed: 13 },
  { id: 57, sport: 'basketball', level: 'first', name: 'Tariq Buali', nameAr: 'طارق بوعلي', position: 'Shooting Guard', positionAr: 'حارس مهاجم', jerseyNumber: 9, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 25, bgColor: '#CC0000', goals: 16, assists: 3, matchesPlayed: 15 },
  { id: 58, sport: 'basketball', level: 'first', name: 'Hassan Jaffar', nameAr: 'حسن جعفر', position: 'Small Forward', positionAr: 'جناح صغير', jerseyNumber: 11, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 22, bgColor: '#8B0000', goals: 11, assists: 5, matchesPlayed: 12 },
  { id: 59, sport: 'basketball', level: 'first', name: 'DeShawn Carter', nameAr: 'ديشون كارتر', position: 'Power Forward', positionAr: 'جناح قوي', jerseyNumber: 6, nationality: 'American', nationalityAr: 'أمريكي', age: 29, bgColor: '#333333', goals: 20, assists: 7, matchesPlayed: 16 },
  { id: 60, sport: 'basketball', level: 'first', name: 'Yusuf Al-Mannai', nameAr: 'يوسف المناعي', position: 'Center', positionAr: 'مركز', jerseyNumber: 14, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 26, bgColor: '#CC0000', goals: 13, assists: 4, matchesPlayed: 14 },
  { id: 61, sport: 'basketball', level: 'first', name: 'Abdulla Al-Tamimi', nameAr: 'عبدالله التميمي', position: 'Shooting Guard', positionAr: 'حارس مهاجم', jerseyNumber: 21, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 21, bgColor: '#8B0000', goals: 9, assists: 2, matchesPlayed: 10 },
  { id: 62, sport: 'basketball', level: 'first', name: 'Salman Al-Aradi', nameAr: 'سلمان العرادي', position: 'Point Guard', positionAr: 'صانع ألعاب', jerseyNumber: 4, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 24, bgColor: '#333333', goals: 10, assists: 11, matchesPlayed: 11 },
  // Handball First Team
  { id: 101, sport: 'handball', level: 'first', name: 'Mohammed Al-Hajj', nameAr: 'محمد الحاج', position: 'Goalkeeper', positionAr: 'حارس مرمى', jerseyNumber: 1, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 27, bgColor: '#CC0000', isFeatured: true, goals: 0, assists: 0, matchesPlayed: 16 },
  { id: 102, sport: 'handball', level: 'first', name: 'Karim Al-Zubari', nameAr: 'كريم الزبارة', position: 'Left Wing', positionAr: 'جناح أيسر', jerseyNumber: 7, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 25, bgColor: '#8B0000', goals: 42, assists: 8, matchesPlayed: 16 },
  { id: 103, sport: 'handball', level: 'first', name: 'Suhail Ebrahim', nameAr: 'سهيل إبراهيم', position: 'Left Back', positionAr: 'ظهير أيسر', jerseyNumber: 10, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 26, bgColor: '#333333', goals: 35, assists: 12, matchesPlayed: 15 },
  { id: 104, sport: 'handball', level: 'first', name: 'Ali Hassan', nameAr: 'علي حسن', position: 'Pivot', positionAr: 'ميرو', jerseyNumber: 9, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 28, bgColor: '#CC0000', goals: 28, assists: 15, matchesPlayed: 16 },
  { id: 105, sport: 'handball', level: 'first', name: 'Jassim Rashid', nameAr: 'جاسم راشد', position: 'Centre Back', positionAr: 'وسط خلفي', jerseyNumber: 5, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 29, bgColor: '#8B0000', goals: 38, assists: 18, matchesPlayed: 16 },
  { id: 106, sport: 'handball', level: 'first', name: 'Faisal Al-Mahari', nameAr: 'فيصل المهاري', position: 'Right Back', positionAr: 'ظهير أيمن', jerseyNumber: 6, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 24, bgColor: '#333333', goals: 30, assists: 10, matchesPlayed: 14 },
  { id: 107, sport: 'handball', level: 'first', name: 'Nabil Mansoor', nameAr: 'نبيل منصور', position: 'Right Wing', positionAr: 'جناح أيمن', jerseyNumber: 11, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 23, bgColor: '#CC0000', goals: 45, assists: 5, matchesPlayed: 16 },
  { id: 108, sport: 'handball', level: 'first', name: 'Hussain Al-Shirawi', nameAr: 'حسين الشيراوي', position: 'Goalkeeper', positionAr: 'حارس مرمى', jerseyNumber: 12, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 25, bgColor: '#8B0000', goals: 0, assists: 0, matchesPlayed: 6 },
  { id: 109, sport: 'handball', level: 'first', name: 'Yasser Al-Khatri', nameAr: 'ياسر الخطري', position: 'Left Wing', positionAr: 'جناح أيسر', jerseyNumber: 8, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 22, bgColor: '#333333', goals: 25, assists: 7, matchesPlayed: 12 },
  { id: 110, sport: 'handball', level: 'first', name: 'Ahmed Buali', nameAr: 'أحمد بوعلي', position: 'Pivot', positionAr: 'ميرو', jerseyNumber: 4, nationality: 'Bahraini', nationalityAr: 'بحريني', age: 27, bgColor: '#CC0000', goals: 20, assists: 11, matchesPlayed: 13 },
];

export const staff: Staff[] = [
  // Football First Team
  { id: 1, sport: 'football', level: 'first', name: 'Sami Al-Ansari', nameAr: 'سامي الأنصاري', role: 'Head Coach', roleAr: 'المدرب الرئيسي', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#1A1A1A' },
  { id: 2, sport: 'football', level: 'first', name: 'Roberto Silva', nameAr: 'روبرتو سيلفا', role: 'Assistant Coach', roleAr: 'المدرب المساعد', nationality: 'Brazilian', nationalityAr: 'برازيلي', bgColor: '#333333' },
  { id: 3, sport: 'football', level: 'first', name: 'Dr. Yousif Al-Qassim', nameAr: 'د. يوسف القاسم', role: 'Team Doctor', roleAr: 'طبيب الفريق', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#555555' },
  { id: 4, sport: 'football', level: 'first', name: 'Khaled Ibrahim', nameAr: 'خالد إبراهيم', role: 'Fitness Coach', roleAr: 'مدرب اللياقة', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#1A1A1A' },
  // Basketball First Team
  { id: 5, sport: 'basketball', level: 'first', name: 'Coach Hadi Al-Fardan', nameAr: 'كوتش هادي الفردان', role: 'Head Coach', roleAr: 'المدرب الرئيسي', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#1A1A1A' },
  { id: 6, sport: 'basketball', level: 'first', name: 'James Thompson', nameAr: 'جيمس تومبسون', role: 'Assistant Coach', roleAr: 'المدرب المساعد', nationality: 'American', nationalityAr: 'أمريكي', bgColor: '#333333' },
  { id: 7, sport: 'basketball', level: 'first', name: 'Dr. Amira Al-Khalifa', nameAr: 'د. أميرة الخليفة', role: 'Team Doctor', roleAr: 'طبيب الفريق', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#555555' },
  // Handball First Team
  { id: 8, sport: 'handball', level: 'first', name: 'Mahmood Al-Noaimi', nameAr: 'محمود النعيمي', role: 'Head Coach', roleAr: 'المدرب الرئيسي', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#1A1A1A' },
  { id: 9, sport: 'handball', level: 'first', name: 'Luca Ferrari', nameAr: 'لوكا فيراري', role: 'Assistant Coach', roleAr: 'المدرب المساعد', nationality: 'Italian', nationalityAr: 'إيطالي', bgColor: '#333333' },
  { id: 10, sport: 'handball', level: 'first', name: 'Hassan Al-Durra', nameAr: 'حسن الدرة', role: 'Fitness Coach', roleAr: 'مدرب اللياقة', nationality: 'Bahraini', nationalityAr: 'بحريني', bgColor: '#555555' },
];

export function getPlayers(sport: Sport, level: TeamLevel): Player[] {
  const sportPlayers = players.filter(p => p.sport === sport && p.level === level);
  if (sportPlayers.length === 0) {
    // Return first team players for other levels as fallback
    return players.filter(p => p.sport === sport && p.level === 'first').slice(0, 15);
  }
  return sportPlayers;
}

export function getStaff(sport: Sport, level: TeamLevel): Staff[] {
  const teamStaff = staff.filter(s => s.sport === sport && s.level === level);
  if (teamStaff.length === 0) {
    return staff.filter(s => s.sport === sport && s.level === 'first');
  }
  return teamStaff;
}

export function getFeaturedPlayer(): Player {
  return players.find(p => p.isFeatured && p.sport === 'football') || players[6];
}

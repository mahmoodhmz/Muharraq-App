export interface BoardMember {
  id: number;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  bgColor: string;
}

export interface President {
  id: number;
  name: string;
  nameAr: string;
  startYear: number;
  endYear: number | null;
}

export interface HonoraryMember {
  id: number;
  name: string;
  nameAr: string;
  contribution: string;
  contributionAr: string;
  year: number;
  bgColor: string;
}

export const boardMembers: BoardMember[] = [
  { id: 1, name: 'Sheikh Khalid Al-Muharraq', nameAr: 'الشيخ خالد المحرق', title: 'President', titleAr: 'رئيس النادي', bgColor: '#CC0000' },
  { id: 2, name: 'Ahmed Jassim Al-Fardan', nameAr: 'أحمد جاسم الفردان', title: 'Vice President', titleAr: 'نائب الرئيس', bgColor: '#8B0000' },
  { id: 3, name: 'Mohammed Ali Al-Bastaki', nameAr: 'محمد علي الباستكي', title: 'Secretary General', titleAr: 'الأمين العام', bgColor: '#333333' },
  { id: 4, name: 'Yusuf Hassan Al-Madani', nameAr: 'يوسف حسن المدني', title: 'Financial Director', titleAr: 'المدير المالي', bgColor: '#555555' },
  { id: 5, name: 'Khalifa Abdulla Al-Zubari', nameAr: 'خليفة عبدالله الزبارة', title: 'Sports Director', titleAr: 'المدير الرياضي', bgColor: '#CC0000' },
  { id: 6, name: 'Nasser Ibrahim Al-Noaimi', nameAr: 'ناصر إبراهيم النعيمي', title: 'Board Member', titleAr: 'عضو مجلس إدارة', bgColor: '#8B0000' },
  { id: 7, name: 'Ali Saleh Al-Hammadi', nameAr: 'علي صالح الحمادي', title: 'Board Member', titleAr: 'عضو مجلس إدارة', bgColor: '#333333' },
  { id: 8, name: 'Tariq Mohamed Al-Rashidi', nameAr: 'طارق محمد الراشدي', title: 'Board Member', titleAr: 'عضو مجلس إدارة', bgColor: '#555555' },
  { id: 9, name: 'Faisal Hamad Al-Qassim', nameAr: 'فيصل حمد القاسم', title: 'Legal Advisor', titleAr: 'المستشار القانوني', bgColor: '#CC0000' },
];

export const pastPresidents: President[] = [
  { id: 1, name: 'Founding Committee', nameAr: 'لجنة التأسيس', startYear: 1941, endYear: 1945 },
  { id: 2, name: 'Abdulaziz Al-Muharraq', nameAr: 'عبدالعزيز المحرق', startYear: 1945, endYear: 1952 },
  { id: 3, name: 'Hassan Yusuf Al-Fardan', nameAr: 'حسن يوسف الفردان', startYear: 1952, endYear: 1960 },
  { id: 4, name: 'Mohamed Khalil Al-Bastaki', nameAr: 'محمد خليل الباستكي', startYear: 1960, endYear: 1968 },
  { id: 5, name: 'Abdulla Ibrahim Al-Zain', nameAr: 'عبدالله إبراهيم الزين', startYear: 1968, endYear: 1975 },
  { id: 6, name: 'Khalid Nasser Al-Rumaihi', nameAr: 'خالد ناصر الرميحي', startYear: 1975, endYear: 1982 },
  { id: 7, name: 'Ali Hassan Al-Hajji', nameAr: 'علي حسن الحاجي', startYear: 1982, endYear: 1990 },
  { id: 8, name: 'Jassim Ahmed Al-Noaimi', nameAr: 'جاسم أحمد النعيمي', startYear: 1990, endYear: 1998 },
  { id: 9, name: 'Saleh Mohammed Al-Mannai', nameAr: 'صالح محمد المناعي', startYear: 1998, endYear: 2006 },
  { id: 10, name: 'Tariq Ali Al-Hajri', nameAr: 'طارق علي الحاجري', startYear: 2006, endYear: 2014 },
  { id: 11, name: 'Mahmood Khalifa Al-Fardan', nameAr: 'محمود خليفة الفردان', startYear: 2014, endYear: 2020 },
  { id: 12, name: 'Sheikh Khalid Al-Muharraq', nameAr: 'الشيخ خالد المحرق', startYear: 2020, endYear: null },
];

export const honoraryMembers: HonoraryMember[] = [
  { id: 1, name: 'H.H. Sheikh Ahmed Al-Khalifa', nameAr: 'سمو الشيخ أحمد آل خليفة', contribution: 'Club Patron & Lifelong Supporter', contributionAr: 'راعي النادي والمؤيد مدى الحياة', year: 1980, bgColor: '#FFD700' },
  { id: 2, name: 'Yusuf Al-Bastaki', nameAr: 'يوسف الباستكي', contribution: 'Club Founder', contributionAr: 'مؤسس النادي', year: 1941, bgColor: '#CC0000' },
  { id: 3, name: 'Dr. Khalid Al-Rumaihi', nameAr: 'د. خالد الرميحي', contribution: 'Outstanding Service to Club Medicine', contributionAr: 'خدمة متميزة في الطب الرياضي للنادي', year: 2005, bgColor: '#1A1A1A' },
  { id: 4, name: 'Abdulkarim Al-Hajj', nameAr: 'عبدالكريم الحاج', contribution: 'Club Legend - Football', contributionAr: 'أسطورة النادي في كرة القدم', year: 1998, bgColor: '#CC0000' },
  { id: 5, name: 'Hamad Ibrahim', nameAr: 'حمد إبراهيم', contribution: 'Youth Development Pioneer', contributionAr: 'رائد تطوير الشباب', year: 2010, bgColor: '#8B0000' },
  { id: 6, name: 'Ali Al-Thawadi', nameAr: 'علي الثوادي', contribution: 'Basketball Legend', contributionAr: 'أسطورة كرة السلة', year: 2015, bgColor: '#333333' },
];

export const clubHistory = {
  founded: 1941,
  location: 'Muharraq, Kingdom of Bahrain',
  locationAr: 'المحرق، مملكة البحرين',
  nickname: 'العريس',
  nicknameEn: 'The Groom',
  colors: 'Red and White',
  colorsAr: 'الأحمر والأبيض',
  description: `Muharraq Club (Arabic: نادي المحرق) is one of Bahrain's most prestigious and successful sports clubs, founded in 1941 in the historic city of Muharraq. Known as "العريس" (The Groom), the club has been a dominant force in Bahraini sports for over eight decades.

The club was established by a group of passionate sports enthusiasts from the Muharraq Governorate with a vision to foster athletic excellence and community spirit. Over the years, Muharraq Club has grown into a multi-sport powerhouse, fielding competitive teams in football, basketball, handball, and other sports.

In football, Muharraq has won the Bahrain Premier League numerous times, making them one of the most successful clubs in the country's football history. Their distinctive red and white colors have become synonymous with excellence, dedication, and sporting heritage in Bahrain.

The basketball team has similarly achieved remarkable success, claiming multiple national league titles and cups, while the handball section has consistently been among the elite teams in Bahraini handball competitions.

Beyond sports, Muharraq Club plays a vital role in the community, running youth academies that have developed generations of talented athletes. The club is deeply rooted in the cultural and social fabric of Muharraq and the wider Kingdom of Bahrain.

Today, Muharraq Club continues its proud tradition under new leadership, investing in modern facilities, professional coaching, and youth development to ensure that the club remains at the pinnacle of Bahraini sports for generations to come.`,
  descriptionAr: `نادي المحرق (بالعربية: نادي المحرق) هو أحد أكثر الأندية الرياضية مكانةً ونجاحاً في البحرين، تأسس عام 1941 في مدينة المحرق التاريخية. يُعرف بلقب "العريس"، وقد كان النادي قوة مهيمنة في الرياضة البحرينية لأكثر من ثمانية عقود.

أسس النادي مجموعة من المتحمسين للرياضة من محافظة المحرق بهدف تعزيز التميز الرياضي وروح المجتمع. على مر السنين، نما نادي المحرق ليصبح قوة رياضية متعددة الأنشطة، يضم فرقاً تنافسية في كرة القدم وكرة السلة وكرة اليد والرياضات الأخرى.

في كرة القدم، فاز المحرق بدوري البحرين الممتاز مرات عديدة، مما يجعله أحد أكثر الأندية نجاحاً في تاريخ كرة القدم البحرينية. أصبحت ألوانه المميزة الحمراء والبيضاء رمزاً للتميز والتفاني والإرث الرياضي في البحرين.`,
};

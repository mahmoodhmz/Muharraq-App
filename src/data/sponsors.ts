export type SponsorTier = 'main' | 'gold' | 'silver' | 'partner';

export interface Sponsor {
  id: number;
  name: string;
  nameAr: string;
  tier: SponsorTier;
  bgColor: string;
  textColor: string;
  industry: string;
  industryAr: string;
  website?: string;
}

export const sponsors: Sponsor[] = [
  // Main Sponsor
  { id: 1, name: 'Bahrain Bourse', nameAr: 'بورصة البحرين', tier: 'main', bgColor: '#CC0000', textColor: '#FFFFFF', industry: 'Financial Services', industryAr: 'الخدمات المالية', website: '#' },
  // Gold Sponsors
  { id: 2, name: 'Batelco', nameAr: 'باتيلكو', tier: 'gold', bgColor: '#1A2A6C', textColor: '#FFFFFF', industry: 'Telecommunications', industryAr: 'الاتصالات' },
  { id: 3, name: 'Gulf Air', nameAr: 'الخليج للطيران', tier: 'gold', bgColor: '#003366', textColor: '#FFFFFF', industry: 'Aviation', industryAr: 'الطيران' },
  { id: 4, name: 'Bahrain Finance House', nameAr: 'بيت التمويل البحريني', tier: 'gold', bgColor: '#006633', textColor: '#FFFFFF', industry: 'Banking', industryAr: 'البنوك' },
  { id: 5, name: 'ALBA (Aluminium Bahrain)', nameAr: 'ألبا البحرين', tier: 'gold', bgColor: '#C0C0C0', textColor: '#1A1A1A', industry: 'Manufacturing', industryAr: 'التصنيع' },
  // Silver Sponsors
  { id: 6, name: 'Zain Bahrain', nameAr: 'زين البحرين', tier: 'silver', bgColor: '#E60028', textColor: '#FFFFFF', industry: 'Telecommunications', industryAr: 'الاتصالات' },
  { id: 7, name: 'NBB (National Bank of Bahrain)', nameAr: 'بنك البحرين الوطني', tier: 'silver', bgColor: '#003087', textColor: '#FFFFFF', industry: 'Banking', industryAr: 'البنوك' },
  { id: 8, name: 'Seef Properties', nameAr: 'سيف للعقارات', tier: 'silver', bgColor: '#7B4F2E', textColor: '#FFFFFF', industry: 'Real Estate', industryAr: 'العقارات' },
  { id: 9, name: 'Ithmaar Bank', nameAr: 'بنك إثمار', tier: 'silver', bgColor: '#1B5E20', textColor: '#FFFFFF', industry: 'Banking', industryAr: 'البنوك' },
  { id: 10, name: 'Bahrain Petroleum Co.', nameAr: 'شركة نفط البحرين', tier: 'silver', bgColor: '#4A0000', textColor: '#FFFFFF', industry: 'Energy', industryAr: 'الطاقة' },
  // Official Partners
  { id: 11, name: 'Nike', nameAr: 'نايك', tier: 'partner', bgColor: '#000000', textColor: '#FFFFFF', industry: 'Sports Apparel', industryAr: 'الملابس الرياضية' },
  { id: 12, name: 'Bahrain Sports Council', nameAr: 'مجلس الرياضة البحريني', tier: 'partner', bgColor: '#1565C0', textColor: '#FFFFFF', industry: 'Government Sports', industryAr: 'الرياضة الحكومية' },
  { id: 13, name: 'Al-Ahlia Insurance', nameAr: 'الأهلية للتأمين', tier: 'partner', bgColor: '#0D47A1', textColor: '#FFFFFF', industry: 'Insurance', industryAr: 'التأمين' },
  { id: 14, name: 'Muharraq Municipality', nameAr: 'بلدية المحرق', tier: 'partner', bgColor: '#1A237E', textColor: '#FFFFFF', industry: 'Government', industryAr: 'حكومي' },
  { id: 15, name: 'Bahrain Airport Services', nameAr: 'خدمات مطار البحرين', tier: 'partner', bgColor: '#00838F', textColor: '#FFFFFF', industry: 'Airport Services', industryAr: 'خدمات المطار' },
  { id: 16, name: 'Crescent Petroleum', nameAr: 'كريسنت للبترول', tier: 'partner', bgColor: '#1B5E20', textColor: '#FFFFFF', industry: 'Energy', industryAr: 'الطاقة' },
];

export function getSponsorsByTier(tier: SponsorTier): Sponsor[] {
  return sponsors.filter(s => s.tier === tier);
}

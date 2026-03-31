export type ProductCategory = 'jerseys' | 'training' | 'accessories' | 'limited';

export interface Product {
  id: number;
  category: ProductCategory;
  name: string;
  nameAr: string;
  price: number;
  originalPrice?: number;
  sizes?: string[];
  isOnSale?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  bgColor: string;
  season?: string;
  description?: string;
  descriptionAr?: string;
}

export const products: Product[] = [
  // Jerseys
  { id: 1, category: 'jerseys', name: 'Home Jersey 2023/24', nameAr: 'قميص المنزل 2023/24', price: 18.00, sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], isFeatured: true, isNew: true, bgColor: '#CC0000', season: '2023/24', description: 'Official home jersey with authentic club crest', descriptionAr: 'القميص الرسمي للمنزل مع شعار النادي الأصلي' },
  { id: 2, category: 'jerseys', name: 'Away Jersey 2023/24', nameAr: 'قميص الضيافة 2023/24', price: 18.00, sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], isNew: true, bgColor: '#FFFFFF', season: '2023/24', description: 'Official away jersey', descriptionAr: 'القميص الرسمي للضيافة' },
  { id: 3, category: 'jerseys', name: 'Third Kit 2023/24', nameAr: 'القميص الثالث 2023/24', price: 18.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#1A1A1A', season: '2023/24' },
  { id: 4, category: 'jerseys', name: 'Home Jersey 2022/23', nameAr: 'قميص المنزل 2022/23', price: 12.00, originalPrice: 18.00, sizes: ['S', 'M', 'L', 'XL'], isOnSale: true, bgColor: '#990000', season: '2022/23' },
  { id: 5, category: 'jerseys', name: 'Away Jersey 2022/23', nameAr: 'قميص الضيافة 2022/23', price: 12.00, originalPrice: 18.00, sizes: ['M', 'L', 'XL'], isOnSale: true, bgColor: '#F0F0F0', season: '2022/23' },
  { id: 6, category: 'jerseys', name: 'Basketball Home Jersey 23/24', nameAr: 'قميص السلة المنزلي 23/24', price: 16.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#CC0000', season: '2023/24' },
  { id: 7, category: 'jerseys', name: 'Basketball Away Jersey 23/24', nameAr: 'قميص السلة الضيافة 23/24', price: 16.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#EEEEEE', season: '2023/24' },
  { id: 8, category: 'jerseys', name: 'Handball Jersey 2023/24', nameAr: 'قميص اليد 2023/24', price: 15.00, sizes: ['S', 'M', 'L', 'XL'], bgColor: '#CC0000', season: '2023/24' },
  // Training Kit
  { id: 9, category: 'training', name: 'Training Polo Shirt', nameAr: 'قميص بولو للتدريب', price: 10.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#990000', isFeatured: true },
  { id: 10, category: 'training', name: 'Training Shorts', nameAr: 'شورت التدريب', price: 7.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#1A1A1A' },
  { id: 11, category: 'training', name: 'Training Jacket', nameAr: 'جاكيت التدريب', price: 22.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#CC0000', isFeatured: true },
  { id: 12, category: 'training', name: 'Training Tracksuit', nameAr: 'بدلة التدريب', price: 28.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#990000' },
  { id: 13, category: 'training', name: 'Training T-Shirt', nameAr: 'تيشيرت التدريب', price: 8.00, sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], bgColor: '#333333' },
  { id: 14, category: 'training', name: 'Goalkeeper Training Set', nameAr: 'طقم حارس المرمى للتدريب', price: 35.00, sizes: ['S', 'M', 'L', 'XL'], bgColor: '#FFD700' },
  // Accessories
  { id: 15, category: 'accessories', name: 'Club Scarf', nameAr: 'وشاح النادي', price: 5.00, bgColor: '#CC0000', isFeatured: true },
  { id: 16, category: 'accessories', name: 'Club Cap', nameAr: 'قبعة النادي', price: 6.00, bgColor: '#CC0000' },
  { id: 17, category: 'accessories', name: 'Keychain', nameAr: 'حلقة مفاتيح', price: 2.00, bgColor: '#1A1A1A' },
  { id: 18, category: 'accessories', name: 'Coffee Mug', nameAr: 'ماج قهوة', price: 4.00, bgColor: '#CC0000' },
  { id: 19, category: 'accessories', name: 'Water Bottle', nameAr: 'زجاجة ماء', price: 5.00, bgColor: '#333333' },
  { id: 20, category: 'accessories', name: 'Club Badge Pin', nameAr: 'دبوس شعار النادي', price: 1.500, bgColor: '#FFD700' },
  { id: 21, category: 'accessories', name: 'Notebook', nameAr: 'دفتر ملاحظات', price: 3.00, bgColor: '#990000' },
  { id: 22, category: 'accessories', name: 'Tote Bag', nameAr: 'حقيبة توت', price: 4.500, bgColor: '#1A1A1A' },
  // Limited Edition
  { id: 23, category: 'limited', name: 'Anniversary Jersey 2024', nameAr: 'قميص الذكرى السنوية 2024', price: 35.00, sizes: ['S', 'M', 'L', 'XL'], isFeatured: true, isNew: true, bgColor: '#FFD700', description: 'Special 83rd anniversary edition', descriptionAr: 'إصدار خاص للذكرى الثالثة والثمانين' },
  { id: 24, category: 'limited', name: 'Champions Edition Jersey', nameAr: 'قميص إصدار البطل', price: 30.00, originalPrice: 45.00, sizes: ['S', 'M', 'L'], isOnSale: true, bgColor: '#CC0000' },
  { id: 25, category: 'limited', name: 'Signed Football', nameAr: 'كرة موقعة', price: 50.00, bgColor: '#FFFFFF', isFeatured: true },
  { id: 26, category: 'limited', name: 'Framed Team Photo', nameAr: 'صورة الفريق في إطار', price: 25.00, bgColor: '#1A1A1A' },
  { id: 27, category: 'limited', name: 'Heritage Retro Jersey', nameAr: 'قميص تراثي كلاسيكي', price: 28.00, sizes: ['S', 'M', 'L', 'XL', 'XXL'], bgColor: '#8B0000', isNew: true },
];

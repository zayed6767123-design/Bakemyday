import type {
  FaqItem,
  MenuCategory,
  MenuItem,
  StoreConfig,
} from '../types/bakery';

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  name: 'بيك ماي داي',
  city: 'عمّان',
  whatsappNumber: '962790000000',
  instagramHandle: 'bakemyday_jordan',
  minPrepDays: 3,
  workingDays: 'الأحد – الخميس',
  workingHours: '10 ص – 6 م',
  deliveryFee: 3,
  palette: 'blush-sage',
  closedWeekdays: [5, 6],
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'cakes', label: 'كيك' },
  { id: 'bento', label: 'بنتو' },
  { id: 'boxes', label: 'بوكسات' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'bento-blush-cake',
    name: 'كيكة بنتو',
    category: 'bento',
    shortDesc: 'علبة لشخصين إلى 3 أشخاص مع ملعقة خشبية.',
    basePrice: 10,
    image: '/src/assets/images/cake_bento_blush_box_1797947621815.jpg',
    sizes: [
      { id: '4in', label: 'صغير (4 إنش)', priceDelta: 0 },
      { id: '5in', label: 'وسط (5 إنش)', priceDelta: 5 },
    ],
    flavors: ['فانيلا وفراولة', 'شوكولاتة', 'ريد فيلفيت'],
    allowsInscription: true,
  },
  {
    id: 'raspberry-rose-cake',
    name: 'كيكة التوت والورد',
    category: 'cakes',
    shortDesc: 'كريمة زبدة خفيفة مع توت طازج وبتلات ورد.',
    basePrice: 26,
    image: '/src/assets/images/cake_raspberry_rose_hero_1797947621222.jpg',
    sizes: [
      { id: '6in', label: 'وسط (8–10 أشخاص)', priceDelta: 0 },
      { id: '8in', label: 'كبير (14–16 شخص)', priceDelta: 12 },
    ],
    flavors: ['فانيلا وتوت', 'شوكولاتة وتوت', 'ريد فيلفيت'],
    allowsInscription: true,
  },
  {
    id: 'pistachio-rose-cake',
    name: 'كيكة الفستق والورد',
    category: 'cakes',
    shortDesc: 'فستق حلبي مطحون وكريمة مريمية ناعمة.',
    basePrice: 24,
    image: '/src/assets/images/cake_pistachio_rose_slice_1797947623242.jpg',
    sizes: [
      { id: '6in', label: 'وسط (8–10 أشخاص)', priceDelta: 0 },
      { id: '8in', label: 'كبير (12–14 شخص)', priceDelta: 10 },
    ],
    flavors: ['فستق وماء ورد', 'فستق وتوت'],
    allowsInscription: true,
  },
  {
    id: 'two-tier-floral',
    name: 'كيكة مناسبات طابقين',
    category: 'cakes',
    shortDesc: 'مناسبة للخطوبة وأعياد الميلاد الكبيرة.',
    basePrice: 55,
    image: '/src/assets/images/cake_celebration_two_tier_1797947621937.jpg',
    sizes: [
      { id: 'small', label: 'طابقين (15–18 شخص)', priceDelta: 0 },
      { id: 'large', label: 'طابقين كبير (25–30 شخص)', priceDelta: 18 },
    ],
    flavors: ['فانيلا وتوت', 'شوكولاتة وبندق', 'فستق وهيل'],
    allowsInscription: true,
  },
  {
    id: 'cupcakes-gift-box',
    name: 'بوكس كب كيك',
    category: 'boxes',
    shortDesc: 'تشكيلة فراولة وفانيلا وفستق جاهزة للإهداء.',
    basePrice: 14,
    image: '/src/assets/images/box_cupcakes_pastel_ribbon_1797947622760.jpg',
    sizes: [
      { id: '6pcs', label: '6 قطع', priceDelta: 0 },
      { id: '12pcs', label: '12 قطعة', priceDelta: 11 },
    ],
    flavors: ['مشكّل', 'شوكولاتة', 'فستق'],
    allowsInscription: false,
  },
  {
    id: 'mini-tarts-box',
    name: 'بوكس ميني تارت',
    category: 'boxes',
    shortDesc: 'تارت شوكولاتة وليمون ميرانغ وشو فراولة.',
    basePrice: 16,
    image: '/src/assets/images/box_mini_tarts_assorted_1797947624029.jpg',
    sizes: [
      { id: '6pcs', label: '6 قطع', priceDelta: 0 },
      { id: '12pcs', label: '12 قطعة', priceDelta: 13 },
    ],
    flavors: ['تشكيلة مشكلة', 'شوكولاتة وتوت'],
    allowsInscription: false,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'lead-time',
    question: 'قبل كم يوم لازم أطلب؟',
    answer: 'يفضّل الحجز قبل 3 أيام عمل، والجمعة والسبت إجازة.',
  },
  {
    id: 'delivery',
    question: 'في توصيل؟ وكم تكلفته؟',
    answer: 'نعم، توصيل مبرد داخل عمّان بـ 3 دنانير، أو استلام مجاني من الموقع.',
  },
  {
    id: 'payment',
    question: 'شو طرق الدفع المتاحة؟',
    answer: 'كليك، زين كاش، أورانج موني، أو كاش عند الاستلام بعد تأكيد الطلب عبر واتساب.',
  },
  {
    id: 'custom',
    question: 'بقدر أبعث صورة تصميم من عندي؟',
    answer: 'أكيد، بعد ما يفتح واتساب برسالة الطلب ابعثي الصورة وبنتفق على التفاصيل فوراً.',
  },
];

import type {
  FaqItem,
  MenuItem,
  StoreConfig,
} from '../types/bakery';
import { DEFAULT_THEME_COLORS } from '../utils/theme';

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  name: 'بيك ماي داي',
  city: 'عمّان',
  whatsappNumber: '962790000000',
  instagramHandle: 'bakemyday_jordan',
  minPrepDays: 3,
  workingDays: 'الأحد – الخميس',
  workingHours: '10:00 ص – 6:00 م',
  deliveryFee: 3,
  palette: 'blush-sage',
  customColors: { ...DEFAULT_THEME_COLORS },
  displayFont: 'el-messiri',
  bodyFont: 'ibm-plex',
  closedWeekdays: [5, 6],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'raspberry-rose-cake',
    name: 'كيكة التوت والورد',
    category: 'cakes',
    categoryLabel: 'كيك المناسبات',
    shortDesc: 'طبقات إسفنجية ناعمة مع كريمة خفيفة وتوت طازج.',
    servings: '8–10 أشخاص',
    price: 26,
    image: '/src/assets/images/cake_raspberry_rose_hero_1797947621222.jpg',
  },
  {
    id: 'bento-blush-cake',
    name: 'كيكة البنتو الكلاسيكية',
    category: 'bento',
    categoryLabel: 'كيك البنتو',
    shortDesc: 'حجم لطيف للإهداء داخل علبة أنيقة مع ملعقة خشبية.',
    servings: '2–3 أشخاص',
    price: 10,
    image: '/src/assets/images/cake_bento_blush_box_1797947621815.jpg',
  },
  {
    id: 'pistachio-rose-cake',
    name: 'كيكة الفستق وماء الورد',
    category: 'cakes',
    categoryLabel: 'كيك المناسبات',
    shortDesc: 'فستق حلبي طبيعي مطحون مع بتلات الورد الدمشقي.',
    servings: '8–10 أشخاص',
    price: 24,
    image: '/src/assets/images/cake_pistachio_rose_slice_1797947623242.jpg',
  },
  {
    id: 'two-tier-floral',
    name: 'كيكة الخطوبة (طابقين)',
    category: 'cakes',
    categoryLabel: 'كيك المناسبات',
    shortDesc: 'مصمّمة للحفلات وأعياد الميلاد الكبيرة بلمسة ورد ناعمة.',
    servings: '15–18 شخص',
    price: 55,
    image: '/src/assets/images/cake_celebration_two_tier_1797947621937.jpg',
  },
  {
    id: 'cupcakes-gift-box',
    name: 'بوكس كب كيك مشكّل',
    category: 'boxes',
    categoryLabel: 'بوكسات الضيافة',
    shortDesc: 'فراولة وفانيلا وفستق في علبة هدايا مربوطة بشريطة.',
    servings: '6 قطع',
    price: 14,
    image: '/src/assets/images/box_cupcakes_pastel_ribbon_1797947622760.jpg',
  },
  {
    id: 'mini-tarts-box',
    name: 'بوكس ميني تارت فرنسي',
    category: 'boxes',
    categoryLabel: 'بوكسات الضيافة',
    shortDesc: 'تارت شوكولاتة داكنة، ليمون ميرانغ، وشو فراولة طازج.',
    servings: '6 قطع',
    price: 16,
    image: '/src/assets/images/box_mini_tarts_assorted_1797947624029.jpg',
  },
];

export function getFaqItems(config: StoreConfig): FaqItem[] {
  const prepText =
    config.minPrepDays === 0
      ? 'يمكنك الطلب في نفس اليوم حسب التوفر.'
      : `يفضّل الحجز قبل ${config.minPrepDays} أيام عمل.`;
  const deliveryText =
    config.deliveryFee === 0
      ? `نعم، توصيل مجاني داخل ${config.city}، أو استلام مباشر من الموقع.`
      : `نعم، توصيل مبرد داخل ${config.city} برسوم ${config.deliveryFee} د.أ، أو استلام مباشر من الموقع مجاناً.`;

  return [
    {
      id: 'lead-time',
      question: 'قبل كم يوم لازم أحجز الطلب؟',
      answer: `${prepText} دوامنا ${config.workingDays}، والجمعة والسبت إجازة.`,
    },
    {
      id: 'delivery',
      question: 'هل يتوفر توصيل وكم تكلفته؟',
      answer: deliveryText,
    },
    {
      id: 'payment',
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'بعد إرسال الطلب عبر واتساب، يمكنك الدفع عبر كليك، زين كاش، أورانج موني، أو كاش عند الاستلام.',
    },
    {
      id: 'custom',
      question: 'كيف أضيف عبارة أو أعدّل النكهة أو أبعث صورة؟',
      answer: 'أرسلي طلبك من السلة بضغطة زر، وداخل محادثة واتساب اكتبي العبارة أو أرفقي الصورة قبل تأكيد الطلب.',
    },
  ];
}

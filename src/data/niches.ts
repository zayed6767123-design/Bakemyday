import type {
  CustomThemeColors,
  MenuCategory,
  MenuItem,
  PhotoTone,
  StoreNiche,
} from '../types/bakery';
import { isDarkHex } from '../utils/theme';
import { MENU_ITEMS } from './menu';

export interface NicheHeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  cta: string;
  category: MenuCategory;
  image: string;
  alt: string;
  ambientEdgeMatch?: boolean;
}

export interface NicheCategoryCard {
  id: MenuCategory;
  label: string;
  image: string;
  ambientEdgeMatch?: boolean;
}

export interface NicheFeaturedBanner {
  kicker: string;
  title: string;
  desc: string;
  cta: string;
  itemId: string;
}

export interface NichePreset {
  id: StoreNiche;
  label: string;
  subtitle: string;
  coverImage: string;
  heroSlides: NicheHeroSlide[];
  categories: NicheCategoryCard[];
  categoryHeading: string;
  items: MenuItem[];
  featured: NicheFeaturedBanner;
}

export type ResolvedBackdrop = 'beige' | 'dark' | 'sage' | 'blush' | 'navy';

const COOKIE_STACK_BY_BACKDROP: Record<ResolvedBackdrop, string> = {
  beige: '/src/assets/images/cookies_stack_choc_1798029886612.jpg',
  dark: '/src/assets/images/cookies_stack_dark_1798030256297.jpg',
  sage: '/src/assets/images/cookies_stack_sage_1798030258184.jpg',
  blush: '/src/assets/images/cookies_stack_blush_1798030257008.jpg',
  navy: '/src/assets/images/cookies_stack_navy_1798030260256.jpg',
};

const COOKIE_BOX_BY_BACKDROP: Record<ResolvedBackdrop, string> = {
  beige: '/src/assets/images/cookies_hero_box_1798029884168.jpg',
  dark: '/src/assets/images/cookies_box_dark_1798030257814.jpg',
  sage: '/src/assets/images/cookies_box_sage_1798030259310.jpg',
  blush: '/src/assets/images/cookies_box_blush_1798030484639.jpg',
  navy: '/src/assets/images/cookies_box_navy_1798030485021.jpg',
};

const CAKE_HERO_MAP: Record<ResolvedBackdrop, string> = {
  beige: '/src/assets/images/cake_raspberry_rose_hero_1797947621222.jpg',
  dark: '/src/assets/images/cake_hero_dark_1798030486034.jpg',
  sage: '/src/assets/images/cake_hero_sage_1798030486280.jpg',
  blush: '/src/assets/images/cake_hero_blush_1798031172691.jpg',
  navy: '/src/assets/images/cake_hero_navy_1798031170823.jpg',
};

const CAKE_TWO_TIER_MAP: Record<ResolvedBackdrop, string> = {
  beige: '/src/assets/images/cake_celebration_two_tier_1797947621937.jpg',
  dark: '/src/assets/images/cake_two_tier_dark_1798031172915.jpg',
  sage: '/src/assets/images/cake_two_tier_sage_1798031506341.jpg',
  blush: '/src/assets/images/cake_two_tier_blush_1798031172959.jpg',
  navy: '/src/assets/images/cake_two_tier_navy_1798031172684.jpg',
};

const CAKE_PISTACHIO_MAP: Partial<Record<ResolvedBackdrop, string>> = {
  beige: '/src/assets/images/cake_pistachio_rose_slice_1797947623242.jpg',
  navy: '/src/assets/images/cake_pistachio_navy_1798031174552.jpg',
};

const SHAWARMA_MAP: Record<ResolvedBackdrop, string> = {
  beige: '/src/assets/images/shawarma_wraps_platter_1798029887895.jpg',
  dark: '/src/assets/images/shawarma_dark_1798030485862.jpg',
  sage: '/src/assets/images/shawarma_sage_1798030486681.jpg',
  blush: '/src/assets/images/shawarma_blush_1798031506951.jpg',
  navy: '/src/assets/images/shawarma_navy_1798031506273.jpg',
};

const FATAYER_TRAY_MAP: Partial<Record<ResolvedBackdrop, string>> = {
  beige: '/src/assets/images/fatayer_assorted_tray_1798029884901.jpg',
  dark: '/src/assets/images/fatayer_tray_dark_1798031507499.jpg',
  sage: '/src/assets/images/fatayer_tray_sage_1798031510082.jpg',
};

const BROASTED_MAP: Partial<Record<ResolvedBackdrop, string>> = {
  beige: '/src/assets/images/broasted_crispy_chicken_1798029887017.jpg',
  dark: '/src/assets/images/broasted_dark_1798031510731.jpg',
};

export const NICHE_IDS: StoreNiche[] = [
  'cakes',
  'cookies',
  'fatayer',
  'shawarma',
  'broasted',
];

export function isValidNiche(value: unknown): value is StoreNiche {
  return typeof value === 'string' && NICHE_IDS.includes(value as StoreNiche);
}

export function isValidPhotoTone(value: unknown): value is PhotoTone {
  return (
    value === 'auto' ||
    value === 'beige' ||
    value === 'dark' ||
    value === 'sage' ||
    value === 'blush' ||
    value === 'navy'
  );
}

function hexToHsl(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [30, 0.2, 0.9];
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, s, l];
}

/**
 * Automatically selects the studio photo backdrop strictly from the store's
 * PRIMARY background color (colors.canvas) so the page stays calm & cohesive.
 */
export function resolvePhotoBackdrop(colors?: CustomThemeColors): ResolvedBackdrop {
  if (!colors) return 'beige';
  if (isDarkHex(colors.canvas)) return 'dark';

  const [h, s, l] = hexToHsl(colors.canvas);
  // Crisp pure white or very soft warm neutral -> clean warm cream studio backdrop
  if (l > 0.965 && s < 0.06) return 'beige';
  if (s >= 0.045) {
    if (h >= 72 && h < 178) return 'sage';
    if (h >= 178 && h < 275) return 'navy';
    if (h >= 275 || h <= 16) return 'blush';
    return 'beige';
  }
  // Cool neutral gray vs warm stone
  if (h >= 170 && h <= 270) return 'navy';
  return 'beige';
}

function buildCookiePreset(backdrop: ResolvedBackdrop): NichePreset {
  const stackImg = COOKIE_STACK_BY_BACKDROP[backdrop];
  const boxImg = COOKIE_BOX_BY_BACKDROP[backdrop];
  const doubleImg = '/src/assets/images/cookies_double_stuffed_1798031746713.jpg';
  const doubleAmbient = backdrop !== 'beige';

  return {
    id: 'cookies',
    label: 'كوكيز',
    subtitle: 'كوكيز محشية وبوكسات هدايا',
    coverImage: stackImg,
    categoryHeading: 'اختار نوع الكوكيز',
    heroSlides: [
      {
        id: 'ck-1',
        kicker: 'طازج يومياً · من الفرن مباشرة',
        title: 'كوكيز سميك بقلب شوكولاتة ذائبة',
        subtitle: 'اختار الأصناف والكمية وأرسل طلبك جاهزاً عبر واتساب.',
        cta: 'شوف الكوكيز',
        category: 'classic',
        image: stackImg,
        alt: 'كوكيز شوكولاتة داكنة',
        ambientEdgeMatch: false,
      },
      {
        id: 'ck-2',
        kicker: 'محشية بقلب غاناش سائل',
        title: 'كوكيز دبل شوكليت بملح بحري',
        subtitle: 'قوام غني وطري من جوا مع قرمشة خفيفة من برّا.',
        cta: 'تصفّح الكلاسيك',
        category: 'classic',
        image: doubleImg,
        alt: 'كوكيز دبل شوكليت محشي',
        ambientEdgeMatch: doubleAmbient,
      },
      {
        id: 'ck-3',
        kicker: 'للضيافة والجمعات',
        title: 'بوكسات كوكيز مرتّبة وجاهزة للإهداء',
        subtitle: 'تشكيلة شوكولاتة، فستق وماكاديميا بتغليف أنيق.',
        cta: 'شوف البوكسات',
        category: 'boxes',
        image: boxImg,
        alt: 'بوكس كوكيز مشكّل',
        ambientEdgeMatch: false,
      },
    ],
    categories: [
      {
        id: 'classic',
        label: 'كوكيز كلاسيك',
        image: stackImg,
        ambientEdgeMatch: false,
      },
      {
        id: 'boxes',
        label: 'بوكسات كوكيز',
        image: boxImg,
        ambientEdgeMatch: false,
      },
    ],
    items: [
      {
        id: 'cookie-choc-stack',
        name: 'كوكيز شوكولاتة داكنة ذائبة',
        category: 'classic',
        categoryLabel: 'كوكيز كلاسيك',
        shortDesc: 'حبة كبيرة مخبوزة طازجة بحواف مقرمشة وقلب شوكولاتة سائل.',
        servings: 'قطعة كبيرة (120غ)',
        price: 3.5,
        image: stackImg,
        ambientEdgeMatch: false,
      },
      {
        id: 'cookie-double-stuffed',
        name: 'كوكيز دبل شوكليت محشي',
        category: 'classic',
        categoryLabel: 'كوكيز كلاسيك',
        shortDesc: 'عجينة كاكاو داكنة محشية غاناش شوكولاتة ذائبة ورشة ملح بحري.',
        servings: 'قطعتين كبيرتين',
        price: 6.5,
        image: doubleImg,
        ambientEdgeMatch: doubleAmbient,
      },
      {
        id: 'cookie-gift-box-9',
        name: 'بوكس كوكيز مشكّل للضيافة',
        category: 'boxes',
        categoryLabel: 'بوكسات كوكيز',
        shortDesc: 'شوكولاتة داكنة، ماكاديميا بيضاء، وكوكيز فستق في علبة أنيقة.',
        servings: '9 قطع كبيرة',
        price: 14,
        image: boxImg,
        ambientEdgeMatch: false,
      },
      {
        id: 'cookie-pistachio-box',
        name: 'بوكس كوكيز فستق وشوكولاتة',
        category: 'boxes',
        categoryLabel: 'بوكسات كوكيز',
        shortDesc: 'مختارات الفستق الحلبي والماكاديميا جاهزة للإهداء والزيارات.',
        servings: '6 قطع كبيرة',
        price: 11,
        image: boxImg,
        imagePosition: 'center 70%',
        ambientEdgeMatch: false,
      },
    ],
    featured: {
      kicker: 'الأكثر طلباً',
      title: 'بوكس الكوكيز المشكّل (9 قطع)',
      desc: 'مناسب لجمعات العائلة والأصحاب — شوكولاتة داكنة، فستق، وماكاديميا بيضاء في علبة مرتّبة.',
      cta: 'أضفه للسلة',
      itemId: 'cookie-gift-box-9',
    },
  };
}

function buildCakePreset(backdrop: ResolvedBackdrop): NichePreset {
  const heroCakeImg = CAKE_HERO_MAP[backdrop];
  const twoTierImg = CAKE_TWO_TIER_MAP[backdrop];
  const exactPistachio = CAKE_PISTACHIO_MAP[backdrop];
  const pistachioImg =
    exactPistachio ?? '/src/assets/images/cake_pistachio_rose_slice_1797947623242.jpg';
  const needsAmbientForOther = backdrop !== 'beige';

  const items: MenuItem[] = MENU_ITEMS.map((item) => {
    if (item.id === 'raspberry-rose-cake') {
      return { ...item, image: heroCakeImg, ambientEdgeMatch: false };
    }
    if (item.id === 'two-tier-floral') {
      return { ...item, image: twoTierImg, ambientEdgeMatch: false };
    }
    if (item.id === 'pistachio-rose-cake') {
      return {
        ...item,
        image: pistachioImg,
        ambientEdgeMatch: !exactPistachio && needsAmbientForOther,
      };
    }
    return { ...item, ambientEdgeMatch: needsAmbientForOther };
  });

  return {
    id: 'cakes',
    label: 'كيك',
    subtitle: 'كيك مناسبات، بنتو، بوكسات',
    coverImage: heroCakeImg,
    categoryHeading: 'تسوّقي حسب القسم',
    heroSlides: [
      {
        id: 'cake-1',
        kicker: 'تشكيلة اليوم · طازجة بالطلب',
        title: 'كيك فاخر يُحضّر خصيصاً لمناسبتك',
        subtitle: 'اختاري صنفك وأرسلي طلبك مباشرة عبر واتساب خلال ثوانٍ.',
        cta: 'تصفّحي الأصناف',
        category: 'cakes',
        image: heroCakeImg,
        alt: 'كيكة التوت والورد',
        ambientEdgeMatch: false,
      },
      {
        id: 'cake-2',
        kicker: 'المناسبات والخطوبة',
        title: 'لمسة أناقة لكل لحظة مميزة',
        subtitle: 'كيكات بطابقين ونكهات متوازنة تصل بحالتها المثالية.',
        cta: 'شوفي كيك المناسبات',
        category: 'cakes',
        image: twoTierImg,
        alt: 'كيكة الخطوبة طابقين',
        ambientEdgeMatch: false,
      },
      {
        id: 'cake-3',
        kicker: 'الضيافة والهدايا',
        title: 'بوكسات مرتّبة جاهزة للإهداء',
        subtitle: 'ميني تارت فرنسي وكب كيك بنكهات فاخرة للزيارات.',
        cta: 'شوفي بوكسات الضيافة',
        category: 'boxes',
        image: '/src/assets/images/box_mini_tarts_assorted_1797947624029.jpg',
        alt: 'بوكس ميني تارت فرنسي',
        ambientEdgeMatch: needsAmbientForOther,
      },
    ],
    categories: [
      {
        id: 'cakes',
        label: 'كيك المناسبات',
        image: heroCakeImg,
        ambientEdgeMatch: false,
      },
      {
        id: 'bento',
        label: 'كيك البنتو',
        image: '/src/assets/images/cake_bento_blush_box_1797947621815.jpg',
        ambientEdgeMatch: needsAmbientForOther,
      },
      {
        id: 'boxes',
        label: 'بوكسات الضيافة',
        image: '/src/assets/images/box_cupcakes_pastel_ribbon_1797947622760.jpg',
        ambientEdgeMatch: needsAmbientForOther,
      },
    ],
    items,
    featured: {
      kicker: 'مناسبات وخطوبة',
      title: 'كيكة الخطوبة بطابقين جاهزة للطلب',
      desc: 'أضيفيها لسلتك الآن، وبعد إرسال رسالة واتساب يمكنك مشاركة صورة التصميم أو أي تعديل تفضلينه مباشرة.',
      cta: 'أضيفيها للسلة',
      itemId: 'two-tier-floral',
    },
  };
}

function buildShawarmaPreset(backdrop: ResolvedBackdrop): NichePreset {
  const platterImg = SHAWARMA_MAP[backdrop];
  const sajImg = '/src/assets/images/shawarma_saj_wrap_1798031745208.jpg';
  const boxImg = '/src/assets/images/shawarma_family_box_1798031745595.jpg';
  const extraAmbient = backdrop !== 'beige';

  return {
    id: 'shawarma',
    label: 'شاورما',
    subtitle: 'وجبات، صاج، بوكسات عائلي',
    coverImage: platterImg,
    categoryHeading: 'أقسام المنيو',
    heroSlides: [
      {
        id: 'sh-1',
        kicker: 'محمّص على الصاج · طازج',
        title: 'شاورما متبّلة مع ثومية وبطاطا ذهبية',
        subtitle: 'اطلب وجبتك أو بوكس العائلة مباشرة عبر واتساب بدون انتظار.',
        cta: 'اطلب الآن',
        category: 'meals',
        image: platterImg,
        alt: 'وجبة شاورما عربي',
        ambientEdgeMatch: false,
      },
      {
        id: 'sh-2',
        kicker: 'ساندويش صاج محمّص',
        title: 'نكهة أصلية بخبز صاج رقيق ومقرمش',
        subtitle: 'دجاج متبّل مع ثومية كريمية ومخلل لفت وخيار.',
        cta: 'شوف الوجبات',
        category: 'meals',
        image: sajImg,
        alt: 'ساندويش شاورما صاج',
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'sh-3',
        kicker: 'للجمعات والعائلة',
        title: 'بوكس شاورما مشكّل يكفي 4 أشخاص',
        subtitle: 'قطع شاورما عربية مرتّبة مع بطاطا وثومية وصوص حار.',
        cta: 'شوف البوكسات',
        category: 'boxes',
        image: boxImg,
        alt: 'بوكس شاورما للعائلة',
        ambientEdgeMatch: extraAmbient,
      },
    ],
    categories: [
      {
        id: 'meals',
        label: 'وجبات شاورما',
        image: platterImg,
        ambientEdgeMatch: false,
      },
      {
        id: 'boxes',
        label: 'بوكسات عائلي',
        image: boxImg,
        ambientEdgeMatch: extraAmbient,
      },
    ],
    items: [
      {
        id: 'shawarma-arabic-meal',
        name: 'وجبة شاورما دجاج عربي',
        category: 'meals',
        categoryLabel: 'وجبات شاورما',
        shortDesc: 'خبز صاج محمّص مع دجاج متبّل، مخلل، ثومية كريمية وبطاطا.',
        servings: 'شخص واحد',
        price: 4.5,
        image: platterImg,
        ambientEdgeMatch: false,
      },
      {
        id: 'shawarma-saj-wrap',
        name: 'ساندويش شاورما صاج محمّص',
        category: 'meals',
        categoryLabel: 'وجبات شاورما',
        shortDesc: 'محمّص على الصاج مع صوص ثوم طازج ومخلل خيار ولفت.',
        servings: 'ساندويش كبير',
        price: 2.25,
        image: sajImg,
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'shawarma-family-box',
        name: 'بوكس شاورما للعائلة',
        category: 'boxes',
        categoryLabel: 'بوكسات عائلي',
        shortDesc: 'قطع شاورما عربية مشكّلة مع بطاطا ذهبية وثومية ومخللات.',
        servings: '4 أشخاص',
        price: 15,
        image: boxImg,
        ambientEdgeMatch: extraAmbient,
      },
    ],
    featured: {
      kicker: 'عرض العائلة',
      title: 'بوكس شاورما للعائلة (4 أشخاص)',
      desc: 'شاورما عربية محمّصة مع بطاطا مقرمشة، ثومية كريمية، ومخللات مشكلة.',
      cta: 'أضفه للسلة',
      itemId: 'shawarma-family-box',
    },
  };
}

function buildFatayerPreset(backdrop: ResolvedBackdrop): NichePreset {
  const exactTray = FATAYER_TRAY_MAP[backdrop];
  const trayImg =
    exactTray ?? '/src/assets/images/fatayer_assorted_tray_1798029884901.jpg';
  const trayAmbient = !exactTray && backdrop !== 'beige';
  const manakishImg = '/src/assets/images/fatayer_cheese_manakish_1798029884947.jpg';
  const spinachImg = '/src/assets/images/fatayer_spinach_muhammara_1798031747991.jpg';
  const extraAmbient = backdrop !== 'beige';

  return {
    id: 'fatayer',
    label: 'فطاير',
    subtitle: 'فطاير، مناقيش، صواني ضيافة',
    coverImage: trayImg,
    categoryHeading: 'أقسام المخبز',
    heroSlides: [
      {
        id: 'ft-1',
        kicker: 'طازج من الفرن يومياً',
        title: 'فطاير ومناقيش ذهبية على أصولها',
        subtitle: 'عجينة هشة وحشوات بلدية طازجة توصلك ساخنة عبر واتساب.',
        cta: 'تصفّح المنيو',
        category: 'assorted',
        image: trayImg,
        alt: 'صينية فطاير مشكّلة',
        ambientEdgeMatch: trayAmbient,
      },
      {
        id: 'ft-2',
        kicker: 'فطور وجمعات صباحية',
        title: 'قوارب جبنة عكاوي وموزاريلا',
        subtitle: 'أجبان فاخرة وزعتر بلدي جاهزة للاستلام أو التوصيل.',
        cta: 'شوف الفطاير',
        category: 'baking',
        image: manakishImg,
        alt: 'قوارب جبنة فطاير',
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'ft-3',
        kicker: 'مخبوزة بزيت الزيتون',
        title: 'سبانخ مثلثة ومحمّرة بالسمسم',
        subtitle: 'نكهات بلدية طازجة مناسبة للفطور والضيافة.',
        cta: 'شوف الفطاير',
        category: 'baking',
        image: spinachImg,
        alt: 'فطاير سبانخ ومحمّرة',
        ambientEdgeMatch: extraAmbient,
      },
    ],
    categories: [
      {
        id: 'assorted',
        label: 'صواني ضيافة',
        image: trayImg,
        ambientEdgeMatch: trayAmbient,
      },
      {
        id: 'baking',
        label: 'فطاير طازجة',
        image: spinachImg,
        ambientEdgeMatch: extraAmbient,
      },
    ],
    items: [
      {
        id: 'fatayer-hospitality-tray',
        name: 'صينية فطاير مشكّلة للضيافة',
        category: 'assorted',
        categoryLabel: 'صواني ضيافة',
        shortDesc: 'ميني زعتر بلدي، سبانخ مثلثة، وجبنة عكاوي طازجة من الفرن.',
        servings: '20 قطعة',
        price: 12,
        image: trayImg,
        ambientEdgeMatch: trayAmbient,
      },
      {
        id: 'fatayer-cheese-boats',
        name: 'قوارب جبنة عكاوي وموزاريلا',
        category: 'baking',
        categoryLabel: 'فطاير طازجة',
        shortDesc: 'عجينة ذهبية هشة محشوة أجبان فاخرة ورشة حبة البركة.',
        servings: '6 قطع',
        price: 6,
        image: manakishImg,
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'fatayer-spinach-muhammara',
        name: 'فطاير سبانخ ومحمّرة بالسمسم',
        category: 'baking',
        categoryLabel: 'فطاير طازجة',
        shortDesc: 'مخبوزة بزيت الزيتون البكر ومغطاة بالسمسم المحمّص.',
        servings: '6 قطع',
        price: 6.5,
        image: spinachImg,
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'fatayer-zaatar-platter',
        name: 'بوكس مناقيش زعتر وجبنة',
        category: 'assorted',
        categoryLabel: 'صواني ضيافة',
        shortDesc: 'زعتر بلدي طازج مع زيت زيتون وفطاير جبنة للفطور والجمعات.',
        servings: '12 قطعة',
        price: 8.5,
        image: trayImg,
        imagePosition: '20% center',
        ambientEdgeMatch: trayAmbient,
      },
    ],
    featured: {
      kicker: 'جاهزة للمناسبات',
      title: 'صينية فطاير مشكّلة (20 قطعة)',
      desc: 'زعتر بلدي، سبانخ، وجبنة عكاوي — خيار مثالي للفطور الصباحي، المكاتب، والضيافة.',
      cta: 'أضفها للسلة',
      itemId: 'fatayer-hospitality-tray',
    },
  };
}

function buildBroastedPreset(backdrop: ResolvedBackdrop): NichePreset {
  const exactImg = BROASTED_MAP[backdrop];
  const mealImg =
    exactImg ?? '/src/assets/images/broasted_crispy_chicken_1798029887017.jpg';
  const mealAmbient = !exactImg && backdrop !== 'beige';
  const spicyImg = '/src/assets/images/broasted_spicy_box_1798031745498.jpg';
  const familyImg = '/src/assets/images/broasted_family_bucket_1798031745972.jpg';
  const extraAmbient = backdrop !== 'beige';

  return {
    id: 'broasted',
    label: 'بروستد',
    subtitle: 'وجبات فردية وعائلية مقرمشة',
    coverImage: mealImg,
    categoryHeading: 'أقسام المنيو',
    heroSlides: [
      {
        id: 'br-1',
        kicker: 'ذهبي ومقرمش · ساخن',
        title: 'بروستد طازج مع ثومية وكولسلو وبطاطا',
        subtitle: 'اختر وجبتك وأرسل طلبك فوراً على واتساب.',
        cta: 'اطلب الآن',
        category: 'meals',
        image: mealImg,
        alt: 'وجبة بروستد ذهبي',
        ambientEdgeMatch: mealAmbient,
      },
      {
        id: 'br-2',
        kicker: 'نكهة سبايسي مقرمشة',
        title: 'بوكس بروستد حار مع صوص ثوم كريمي',
        subtitle: 'قرمشة مثالية وتتبيلة متوازنة مع بطاطا مبهرة.',
        cta: 'شوف الوجبات',
        category: 'meals',
        image: spicyImg,
        alt: 'بوكس بروستد سبايسي',
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'br-3',
        kicker: 'عرض العائلة والجمعات',
        title: 'وجبة عائلية 8 قطع كاملة مع كل الإضافات',
        subtitle: 'بطاطا عائلية، كولسلو طازج، وثومية كريمية.',
        cta: 'شوف العائلية',
        category: 'family',
        image: familyImg,
        alt: 'وجبة بروستد عائلية',
        ambientEdgeMatch: extraAmbient,
      },
    ],
    categories: [
      {
        id: 'meals',
        label: 'وجبات فردية',
        image: mealImg,
        ambientEdgeMatch: mealAmbient,
      },
      {
        id: 'family',
        label: 'وجبات عائلية',
        image: familyImg,
        ambientEdgeMatch: extraAmbient,
      },
    ],
    items: [
      {
        id: 'broasted-4pcs-meal',
        name: 'وجبة بروستد ذهبي (4 قطع)',
        category: 'meals',
        categoryLabel: 'وجبات فردية',
        shortDesc: 'دجاج مقرمش من برا وطري من جوا مع بطاطا وكولسلو وثومية.',
        servings: 'شخص واحد',
        price: 5.5,
        image: mealImg,
        ambientEdgeMatch: mealAmbient,
      },
      {
        id: 'broasted-spicy-box',
        name: 'بوكس بروستد سبايسي مقرمش',
        category: 'meals',
        categoryLabel: 'وجبات فردية',
        shortDesc: 'تتبيلة حارة متوازنة مع صوص ثوم كريمي وبطاطا مبهرة.',
        servings: '4 قطع',
        price: 6,
        image: spicyImg,
        ambientEdgeMatch: extraAmbient,
      },
      {
        id: 'broasted-family-8pcs',
        name: 'وجبة بروستد عائلية (8 قطع)',
        category: 'family',
        categoryLabel: 'وجبات عائلية',
        shortDesc: 'مثالية للجمعات: 8 قطع ذهبية مع بطاطا عائلية وثومية وكولسلو.',
        servings: '3–4 أشخاص',
        price: 10.5,
        image: familyImg,
        ambientEdgeMatch: extraAmbient,
      },
    ],
    featured: {
      kicker: 'الأوفر للعائلة',
      title: 'وجبة بروستد عائلية (8 قطع)',
      desc: 'ثماني قطع ذهبية مقرمشة مع بطاطا عائلية وثومية كريمية وسلطة كولسلو.',
      cta: 'أضفها للسلة',
      itemId: 'broasted-family-8pcs',
    },
  };
}

export const NICHE_PRESETS: Record<StoreNiche, NichePreset> = {
  cakes: buildCakePreset('beige'),
  cookies: buildCookiePreset('beige'),
  fatayer: buildFatayerPreset('beige'),
  shawarma: buildShawarmaPreset('beige'),
  broasted: buildBroastedPreset('beige'),
};

export function getNichePreset(
  niche: StoreNiche,
  colors?: CustomThemeColors
): NichePreset {
  const backdrop = resolvePhotoBackdrop(colors);
  if (niche === 'cookies') return buildCookiePreset(backdrop);
  if (niche === 'cakes') return buildCakePreset(backdrop);
  if (niche === 'shawarma') return buildShawarmaPreset(backdrop);
  if (niche === 'fatayer') return buildFatayerPreset(backdrop);
  if (niche === 'broasted') return buildBroastedPreset(backdrop);
  return buildCakePreset(backdrop);
}

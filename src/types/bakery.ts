export type PaletteKey = string;

export type FontKey =
  | 'el-messiri'
  | 'ibm-plex'
  | 'cairo'
  | 'tajawal'
  | 'alexandria'
  | 'readex'
  | 'almarai'
  | 'changa'
  | 'amiri'
  | 'noto-sans-arabic'
  | 'noto-naskh-arabic'
  | 'vazirmatn'
  | 'reem-kufi'
  | 'kufam'
  | 'aref-ruqaa'
  | 'markazi-text'
  | 'lalezar'
  | 'rakkas'
  | 'lemonada'
  | 'baloo-bhaijaan-2'
  | 'marhey'
  | 'mada'
  | 'zain'
  | 'rubik'
  | 'scheherazade-new'
  | 'lateef'
  | 'harmattan'
  | 'mirza'
  | 'gulzar'
  | 'jomhuria'
  | 'katibeh'
  | 'qahiri'
  | 'playfair-display'
  | 'cormorant-garamond'
  | 'fraunces'
  | 'bodoni-moda'
  | 'libre-baskerville'
  | 'dm-serif-display'
  | 'lora'
  | 'merriweather'
  | 'inter'
  | 'dm-sans'
  | 'plus-jakarta-sans'
  | 'manrope'
  | 'poppins'
  | 'montserrat'
  | 'space-grotesk'
  | 'sora'
  | 'syne'
  | 'outfit'
  | 'work-sans'
  | 'lato'
  | 'raleway'
  | 'oswald'
  | 'bebas-neue'
  | 'pacifico';

export interface CustomThemeColors {
  canvas: string;
  surface: string;
  sand: string;
  ink: string;
  accent: string;
  button: string;
}

export type StoreNiche =
  | 'cakes'
  | 'cookies'
  | 'fatayer'
  | 'shawarma'
  | 'broasted';

export type PhotoTone = 'auto' | 'beige' | 'dark' | 'sage' | 'blush' | 'navy';

export type MenuCategory = string;

export interface StoreConfig {
  name: string;
  city: string;
  whatsappNumber: string;
  instagramHandle: string;
  minPrepDays: number;
  workingDays: string;
  workingHours: string;
  deliveryFee: number;
  palette: PaletteKey;
  customColors: CustomThemeColors;
  displayFont: FontKey;
  bodyFont: FontKey;
  closedWeekdays: number[];
  niche: StoreNiche;
  photoTone: PhotoTone;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  shortDesc: string;
  servings: string;
  price: number;
  image: string;
  imagePosition?: string;
  ambientEdgeMatch?: boolean;
}

export interface CartItem {
  itemId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

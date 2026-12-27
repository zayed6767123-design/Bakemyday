import type { CustomThemeColors, FontKey, PaletteKey } from '../types/bakery';

export type FontScript = 'ar' | 'en';

export interface FontOption {
  id: FontKey;
  label: string;
  styleNote: string;
  script: FontScript;
  family: string;
  googleQuery: string;
}

export interface FontPairing {
  id: string;
  label: string;
  mood: string;
  script: FontScript;
  display: FontKey;
  body: FontKey;
}

export type PaletteGroup =
  | 'all'
  | 'warm'
  | 'green'
  | 'pink'
  | 'blue'
  | 'purple'
  | 'neutral'
  | 'dark';

export interface PalettePreset {
  id: string;
  label: string;
  group: Exclude<PaletteGroup, 'all'>;
  colors: CustomThemeColors;
}

export const PALETTE_GROUPS: { id: PaletteGroup; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'warm', label: 'دافئ وبني' },
  { id: 'green', label: 'زيتي وأخضر' },
  { id: 'pink', label: 'وردي وعنابي' },
  { id: 'blue', label: 'أزرق وسماوي' },
  { id: 'purple', label: 'بنفسجي وذهبي' },
  { id: 'neutral', label: 'محايد ورمادي' },
  { id: 'dark', label: 'داكن ليلي' },
];

export const ARABIC_FONTS: FontOption[] = [
  { id: 'el-messiri', label: 'المسيري', styleNote: 'فخم وأنيق', script: 'ar', family: '"El Messiri", system-ui, sans-serif', googleQuery: 'El+Messiri:wght@500;600;700' },
  { id: 'ibm-plex', label: 'IBM Plex', styleNote: 'عصري هادئ', script: 'ar', family: '"IBM Plex Sans Arabic", system-ui, sans-serif', googleQuery: 'IBM+Plex+Sans+Arabic:wght@400;500;600;700' },
  { id: 'cairo', label: 'كايرو', styleNote: 'واضح وقوي', script: 'ar', family: '"Cairo", system-ui, sans-serif', googleQuery: 'Cairo:wght@400;500;600;700' },
  { id: 'tajawal', label: 'تجوال', styleNote: 'بسيط وناعم', script: 'ar', family: '"Tajawal", system-ui, sans-serif', googleQuery: 'Tajawal:wght@400;500;700' },
  { id: 'alexandria', label: 'الإسكندرية', styleNote: 'هندسي عصري', script: 'ar', family: '"Alexandria", system-ui, sans-serif', googleQuery: 'Alexandria:wght@400;500;600;700' },
  { id: 'readex', label: 'ريدكس برو', styleNote: 'مريح للجوال', script: 'ar', family: '"Readex Pro", system-ui, sans-serif', googleQuery: 'Readex+Pro:wght@400;500;600;700' },
  { id: 'almarai', label: 'المراعي', styleNote: 'أنيق للبراندات', script: 'ar', family: '"Almarai", system-ui, sans-serif', googleQuery: 'Almarai:wght@400;700' },
  { id: 'changa', label: 'شانجا', styleNote: 'جريء ومميز', script: 'ar', family: '"Changa", system-ui, sans-serif', googleQuery: 'Changa:wght@400;500;600;700' },
  { id: 'amiri', label: 'أميري', styleNote: 'كلاسيكي شرقي', script: 'ar', family: '"Amiri", Georgia, serif', googleQuery: 'Amiri:wght@400;700' },
  { id: 'noto-sans-arabic', label: 'نوتو سانس', styleNote: 'نظيف وعالمي', script: 'ar', family: '"Noto Sans Arabic", system-ui, sans-serif', googleQuery: 'Noto+Sans+Arabic:wght@400;500;600;700' },
  { id: 'noto-naskh-arabic', label: 'نوتو نسخ', styleNote: 'رسمي ومقروء', script: 'ar', family: '"Noto Naskh Arabic", Georgia, serif', googleQuery: 'Noto+Naskh+Arabic:wght@400;500;600;700' },
  { id: 'vazirmatn', label: 'وزيرمتن', styleNote: 'عصري للواجهات', script: 'ar', family: '"Vazirmatn", system-ui, sans-serif', googleQuery: 'Vazirmatn:wght@400;500;600;700' },
  { id: 'reem-kufi', label: 'ريم كوفي', styleNote: 'كوفي هندسي', script: 'ar', family: '"Reem Kufi", system-ui, sans-serif', googleQuery: 'Reem+Kufi:wght@400;500;600;700' },
  { id: 'kufam', label: 'كوفام', styleNote: 'كوفي معاصر', script: 'ar', family: '"Kufam", system-ui, sans-serif', googleQuery: 'Kufam:wght@400;500;600;700' },
  { id: 'aref-ruqaa', label: 'عارف رقعة', styleNote: 'رقعة يدوي', script: 'ar', family: '"Aref Ruqaa", Georgia, serif', googleQuery: 'Aref+Ruqaa:wght@400;700' },
  { id: 'markazi-text', label: 'مركزي', styleNote: 'تحريري راقٍ', script: 'ar', family: '"Markazi Text", Georgia, serif', googleQuery: 'Markazi+Text:wght@400;500;600;700' },
  { id: 'lalezar', label: 'لالزار', styleNote: 'عريض وجريء', script: 'ar', family: '"Lalezar", system-ui, sans-serif', googleQuery: 'Lalezar' },
  { id: 'rakkas', label: 'رقاص', styleNote: 'فني كلاسيكي', script: 'ar', family: '"Rakkas", Georgia, serif', googleQuery: 'Rakkas' },
  { id: 'lemonada', label: 'ليمونادة', styleNote: 'مرح وعفوي', script: 'ar', family: '"Lemonada", system-ui, sans-serif', googleQuery: 'Lemonada:wght@400;500;600;700' },
  { id: 'baloo-bhaijaan-2', label: 'بالو', styleNote: 'دائري لطيف', script: 'ar', family: '"Baloo Bhaijaan 2", system-ui, sans-serif', googleQuery: 'Baloo+Bhaijaan+2:wght@400;500;600;700' },
  { id: 'marhey', label: 'مرحي', styleNote: 'شبابي مبهج', script: 'ar', family: '"Marhey", system-ui, sans-serif', googleQuery: 'Marhey:wght@400;500;600;700' },
  { id: 'mada', label: 'مدى', styleNote: 'مينيمال هادئ', script: 'ar', family: '"Mada", system-ui, sans-serif', googleQuery: 'Mada:wght@400;500;600;700' },
  { id: 'zain', label: 'زين', styleNote: 'عصري حاد', script: 'ar', family: '"Zain", system-ui, sans-serif', googleQuery: 'Zain:wght@400;700' },
  { id: 'rubik', label: 'روبيك', styleNote: 'حديث ناعم', script: 'ar', family: '"Rubik", system-ui, sans-serif', googleQuery: 'Rubik:wght@400;500;600;700' },
  { id: 'scheherazade-new', label: 'شهرزاد', styleNote: 'أدبي تقليدي', script: 'ar', family: '"Scheherazade New", Georgia, serif', googleQuery: 'Scheherazade+New:wght@400;500;600;700' },
  { id: 'lateef', label: 'لطيف', styleNote: 'انسيابي ناعم', script: 'ar', family: '"Lateef", Georgia, serif', googleQuery: 'Lateef:wght@400;500;600;700' },
  { id: 'harmattan', label: 'هرمتان', styleNote: 'واضح ومتزن', script: 'ar', family: '"Harmattan", system-ui, sans-serif', googleQuery: 'Harmattan:wght@400;500;600;700' },
  { id: 'mirza', label: 'ميرزا', styleNote: 'شاعري رقيق', script: 'ar', family: '"Mirza", Georgia, serif', googleQuery: 'Mirza:wght@400;500;600;700' },
  { id: 'gulzar', label: 'غلزار', styleNote: 'نستعليق فاخر', script: 'ar', family: '"Gulzar", Georgia, serif', googleQuery: 'Gulzar' },
  { id: 'jomhuria', label: 'جمهورية', styleNote: 'عنوان ضخم', script: 'ar', family: '"Jomhuria", system-ui, sans-serif', googleQuery: 'Jomhuria' },
  { id: 'katibeh', label: 'كتيبة', styleNote: 'نسخ مزخرف', script: 'ar', family: '"Katibeh", Georgia, serif', googleQuery: 'Katibeh' },
  { id: 'qahiri', label: 'قاهري', styleNote: 'كوفي فني', script: 'ar', family: '"Qahiri", system-ui, sans-serif', googleQuery: 'Qahiri' },
  // 24 English Google Fonts (luxury, editorial, modern sans, bold display, script)
  { id: 'playfair-display', label: 'Playfair Display', styleNote: 'Luxury Serif', script: 'en', family: '"Playfair Display", Georgia, serif', googleQuery: 'Playfair+Display:wght@500;600;700' },
  { id: 'cormorant-garamond', label: 'Cormorant', styleNote: 'Editorial Serif', script: 'en', family: '"Cormorant Garamond", Georgia, serif', googleQuery: 'Cormorant+Garamond:wght@500;600;700' },
  { id: 'fraunces', label: 'Fraunces', styleNote: 'Warm Boutique', script: 'en', family: '"Fraunces", Georgia, serif', googleQuery: 'Fraunces:wght@500;600;700' },
  { id: 'bodoni-moda', label: 'Bodoni Moda', styleNote: 'High Fashion', script: 'en', family: '"Bodoni Moda", Georgia, serif', googleQuery: 'Bodoni+Moda:wght@500;600;700' },
  { id: 'libre-baskerville', label: 'Libre Baskerville', styleNote: 'Classic Serif', script: 'en', family: '"Libre Baskerville", Georgia, serif', googleQuery: 'Libre+Baskerville:wght@400;700' },
  { id: 'dm-serif-display', label: 'DM Serif', styleNote: 'Bold Headline', script: 'en', family: '"DM Serif Display", Georgia, serif', googleQuery: 'DM+Serif+Display' },
  { id: 'lora', label: 'Lora', styleNote: 'Refined Serif', script: 'en', family: '"Lora", Georgia, serif', googleQuery: 'Lora:wght@400;500;600;700' },
  { id: 'merriweather', label: 'Merriweather', styleNote: 'Readable Serif', script: 'en', family: '"Merriweather", Georgia, serif', googleQuery: 'Merriweather:wght@400;700' },
  { id: 'inter', label: 'Inter', styleNote: 'Ultra Clean UI', script: 'en', family: '"Inter", system-ui, sans-serif', googleQuery: 'Inter:wght@400;500;600;700' },
  { id: 'dm-sans', label: 'DM Sans', styleNote: 'Modern Clean', script: 'en', family: '"DM Sans", system-ui, sans-serif', googleQuery: 'DM+Sans:wght@400;500;700' },
  { id: 'plus-jakarta-sans', label: 'Plus Jakarta', styleNote: 'Sleek Startup', script: 'en', family: '"Plus Jakarta Sans", system-ui, sans-serif', googleQuery: 'Plus+Jakarta+Sans:wght@400;500;600;700' },
  { id: 'manrope', label: 'Manrope', styleNote: 'Crisp Geometric', script: 'en', family: '"Manrope", system-ui, sans-serif', googleQuery: 'Manrope:wght@400;500;600;700' },
  { id: 'poppins', label: 'Poppins', styleNote: 'Trendy Soft', script: 'en', family: '"Poppins", system-ui, sans-serif', googleQuery: 'Poppins:wght@400;500;600;700' },
  { id: 'montserrat', label: 'Montserrat', styleNote: 'Strong Brand', script: 'en', family: '"Montserrat", system-ui, sans-serif', googleQuery: 'Montserrat:wght@400;500;600;700' },
  { id: 'space-grotesk', label: 'Space Grotesk', styleNote: 'Tech Studio', script: 'en', family: '"Space Grotesk", system-ui, sans-serif', googleQuery: 'Space+Grotesk:wght@400;500;600;700' },
  { id: 'sora', label: 'Sora', styleNote: 'Minimal Future', script: 'en', family: '"Sora", system-ui, sans-serif', googleQuery: 'Sora:wght@400;500;600;700' },
  { id: 'syne', label: 'Syne', styleNote: 'Agency Bold', script: 'en', family: '"Syne", system-ui, sans-serif', googleQuery: 'Syne:wght@500;600;700' },
  { id: 'outfit', label: 'Outfit', styleNote: 'Clean Rounded', script: 'en', family: '"Outfit", system-ui, sans-serif', googleQuery: 'Outfit:wght@400;500;600;700' },
  { id: 'work-sans', label: 'Work Sans', styleNote: 'Balanced UI', script: 'en', family: '"Work Sans", system-ui, sans-serif', googleQuery: 'Work+Sans:wght@400;500;600;700' },
  { id: 'lato', label: 'Lato', styleNote: 'Warm Neutral', script: 'en', family: '"Lato", system-ui, sans-serif', googleQuery: 'Lato:wght@400;700' },
  { id: 'raleway', label: 'Raleway', styleNote: 'Airy Luxury', script: 'en', family: '"Raleway", system-ui, sans-serif', googleQuery: 'Raleway:wght@400;500;600;700' },
  { id: 'oswald', label: 'Oswald', styleNote: 'Tall Impact', script: 'en', family: '"Oswald", system-ui, sans-serif', googleQuery: 'Oswald:wght@500;600;700' },
  { id: 'bebas-neue', label: 'Bebas Neue', styleNote: 'Bold Poster', script: 'en', family: '"Bebas Neue", system-ui, sans-serif', googleQuery: 'Bebas+Neue' },
  { id: 'pacifico', label: 'Pacifico', styleNote: 'Bakery Script', script: 'en', family: '"Pacifico", Georgia, serif', googleQuery: 'Pacifico' },
];

export const FONT_PAIRINGS: FontPairing[] = [
  // Arabic Pairings (16)
  { id: 'pair-luxury', label: 'المسيري + IBM Plex', mood: 'فخم وهادئ', script: 'ar', display: 'el-messiri', body: 'ibm-plex' },
  { id: 'pair-cairo-tajawal', label: 'كايرو + تجوال', mood: 'الأنسب للمتاجر', script: 'ar', display: 'cairo', body: 'tajawal' },
  { id: 'pair-alex-readex', label: 'الإسكندرية + ريدكس', mood: 'عصري جداً', script: 'ar', display: 'alexandria', body: 'readex' },
  { id: 'pair-amiri-ibm', label: 'أميري + IBM Plex', mood: 'شرقي أنيق', script: 'ar', display: 'amiri', body: 'ibm-plex' },
  { id: 'pair-reem-almarai', label: 'ريم كوفي + المراعي', mood: 'براند فاخر', script: 'ar', display: 'reem-kufi', body: 'almarai' },
  { id: 'pair-changa-cairo', label: 'شانجا + كايرو', mood: 'قوي وملفت', script: 'ar', display: 'changa', body: 'cairo' },
  { id: 'pair-aref-naskh', label: 'عارف رقعة + نوتو نسخ', mood: 'دافئ وحِرفي', script: 'ar', display: 'aref-ruqaa', body: 'noto-naskh-arabic' },
  { id: 'pair-kufam-vaz', label: 'كوفام + وزيرمتن', mood: 'معماري نظيف', script: 'ar', display: 'kufam', body: 'vazirmatn' },
  { id: 'pair-markazi-mada', label: 'مركزي + مدى', mood: 'تحريري ناعم', script: 'ar', display: 'markazi-text', body: 'mada' },
  { id: 'pair-lalezar-tajawal', label: 'لالزار + تجوال', mood: 'بوستر شبابي', script: 'ar', display: 'lalezar', body: 'tajawal' },
  { id: 'pair-rakkas-rubik', label: 'رقاص + روبيك', mood: 'كافيهات ومخبز', script: 'ar', display: 'rakkas', body: 'rubik' },
  { id: 'pair-baloo-rubik', label: 'بالو + روبيك', mood: 'حلويات لطيفة', script: 'ar', display: 'baloo-bhaijaan-2', body: 'rubik' },
  { id: 'pair-lemonada-readex', label: 'ليمونادة + ريدكس', mood: 'مرح وعصري', script: 'ar', display: 'lemonada', body: 'readex' },
  { id: 'pair-marhey-zain', label: 'مرحي + زين', mood: 'مبهج للأطفال', script: 'ar', display: 'marhey', body: 'zain' },
  { id: 'pair-katibeh-amiri', label: 'كتيبة + أميري', mood: 'تراثي راقٍ', script: 'ar', display: 'katibeh', body: 'amiri' },
  { id: 'pair-zain-noto', label: 'زين + نوتو سانس', mood: 'سريع ومريح', script: 'ar', display: 'zain', body: 'noto-sans-arabic' },
  // English Pairings (8)
  { id: 'pair-en-playfair', label: 'Playfair + Inter', mood: 'Luxury Boutique', script: 'en', display: 'playfair-display', body: 'inter' },
  { id: 'pair-en-cormorant', label: 'Cormorant + DM Sans', mood: 'Editorial Chic', script: 'en', display: 'cormorant-garamond', body: 'dm-sans' },
  { id: 'pair-en-fraunces', label: 'Fraunces + Jakarta', mood: 'Warm Artisan', script: 'en', display: 'fraunces', body: 'plus-jakarta-sans' },
  { id: 'pair-en-bodoni', label: 'Bodoni + Manrope', mood: 'High Fashion', script: 'en', display: 'bodoni-moda', body: 'manrope' },
  { id: 'pair-en-syne', label: 'Syne + Space Grotesk', mood: 'Design Studio', script: 'en', display: 'syne', body: 'space-grotesk' },
  { id: 'pair-en-poppins', label: 'Poppins + Lato', mood: 'Modern Friendly', script: 'en', display: 'poppins', body: 'lato' },
  { id: 'pair-en-oswald', label: 'Oswald + Work Sans', mood: 'Bold Restaurant', script: 'en', display: 'oswald', body: 'work-sans' },
  { id: 'pair-en-pacifico', label: 'Pacifico + Outfit', mood: 'Sweet Bakery', script: 'en', display: 'pacifico', body: 'outfit' },
];

export const PALETTE_PRESETS: PalettePreset[] = [
  // Warm & Cream (4 distinct)
  { id: 'blush-sage', label: 'كريمي وشوكولاتة', group: 'warm', colors: { canvas: '#F6EFE6', surface: '#FFFDF9', sand: '#EAE0D2', ink: '#2A1B14', accent: '#9E6234', button: '#362218' } },
  { id: 'caramel-honey', label: 'عسل وكراميل', group: 'warm', colors: { canvas: '#F4E3C3', surface: '#FFFBF2', sand: '#E8D2AA', ink: '#2F2110', accent: '#A86E1E', button: '#473014' } },
  { id: 'peach-terracotta', label: 'خوخي وفخاري', group: 'warm', colors: { canvas: '#F5DDD0', surface: '#FFF9F5', sand: '#E9CBB9', ink: '#3B2016', accent: '#BA5A3A', button: '#5A2A1A' } },
  { id: 'mocha-espresso', label: 'موكا وكتان', group: 'warm', colors: { canvas: '#E3D6C9', surface: '#FAF6F1', sand: '#D5C4B4', ink: '#261A14', accent: '#7D4E38', button: '#332018' } },

  // Green & Olive (3 distinct)
  { id: 'sage-olive', label: 'زيتي وميرمية', group: 'green', colors: { canvas: '#DFE8DD', surface: '#FAFCF9', sand: '#CFE0CB', ink: '#1D2B20', accent: '#4A6E4E', button: '#233627' } },
  { id: 'mint-fresh', label: 'نعناع بارد', group: 'green', colors: { canvas: '#D5ECE5', surface: '#F7FCFA', sand: '#C0E0D7', ink: '#12312B', accent: '#1E826E', button: '#16463D' } },
  { id: 'forest-gold', label: 'أخضر غابة وذهبي', group: 'green', colors: { canvas: '#1A3026', surface: '#243F33', sand: '#1E382D', ink: '#EEF4F0', accent: '#D4B062', button: '#D4B062' } },

  // Pink, Rose & Burgundy (3 distinct)
  { id: 'blush-pink', label: 'زهري باستيل', group: 'pink', colors: { canvas: '#F6DFE5', surface: '#FFF9FB', sand: '#ECCAD3', ink: '#3A1F28', accent: '#BA5672', button: '#522434' } },
  { id: 'berry-burgundy', label: 'توت وعنابي هادئ', group: 'pink', colors: { canvas: '#EFE0E3', surface: '#FEF9FA', sand: '#E3CDD2', ink: '#33161D', accent: '#8E2B42', button: '#4A1824' } },
  { id: 'deep-burgundy', label: 'عنابي ليلي فاخر', group: 'pink', colors: { canvas: '#32141D', surface: '#421C27', sand: '#381721', ink: '#F9EEF1', accent: '#E097A8', button: '#E7BAC5' } },

  // Blue & Teal (3 distinct)
  { id: 'sky-slate', label: 'أزرق سماوي هادئ', group: 'blue', colors: { canvas: '#DAE6F2', surface: '#F9FCFF', sand: '#C6D8E9', ink: '#15273B', accent: '#2E6A9E', button: '#1C3B57' } },
  { id: 'coastal-teal', label: 'فيروزي وبحري', group: 'blue', colors: { canvas: '#D2E9EA', surface: '#F7FCFC', sand: '#BDDDDD', ink: '#112E30', accent: '#177A80', button: '#134245' } },
  { id: 'royal-navy', label: 'كحلي ملكي ليلي', group: 'blue', colors: { canvas: '#142238', surface: '#1E304C', sand: '#182841', ink: '#F0F5FA', accent: '#79B1E8', button: '#DCE8F5' } },

  // Purple & Gold (3 distinct)
  { id: 'lavender-milk', label: 'لافندر ناعم', group: 'purple', colors: { canvas: '#E5DEF0', surface: '#FBF9FF', sand: '#D6CBE8', ink: '#291E3B', accent: '#7251A3', button: '#3B2859' } },
  { id: 'butter-gold', label: 'أصفر زبدة وذهبي', group: 'purple', colors: { canvas: '#F7EAC8', surface: '#FFFDF6', sand: '#ECDBAC', ink: '#2E2510', accent: '#B0821A', button: '#403112' } },
  { id: 'royal-plum', label: 'بنفسجي ملكي داكن', group: 'purple', colors: { canvas: '#251734', surface: '#322045', sand: '#2B1B3C', ink: '#F3EDF8', accent: '#C5A0E6', button: '#E0CEF0' } },

  // Neutral & Charcoal (4 distinct)
  { id: 'mono-paper', label: 'أبيض وأسود مينيمال', group: 'neutral', colors: { canvas: '#F7F7F5', surface: '#FFFFFF', sand: '#E9E9E5', ink: '#141414', accent: '#3F3F46', button: '#171717' } },
  { id: 'stone-cool', label: 'رمادي حجري بارد', group: 'neutral', colors: { canvas: '#E1E5EA', surface: '#FAFBFD', sand: '#D2D8E0', ink: '#1C2430', accent: '#485668', button: '#1F2937' } },
  { id: 'dark-espresso', label: 'إسبريسو ليلي', group: 'dark', colors: { canvas: '#1B130F', surface: '#281D17', sand: '#221813', ink: '#F5ECE2', accent: '#D8A46F', button: '#D8A46F' } },
  { id: 'dark-gold', label: 'أسود وذهبي', group: 'dark', colors: { canvas: '#141416', surface: '#202024', sand: '#1A1A1D', ink: '#F5F2EB', accent: '#D4AE5F', button: '#D4AE5F' } },
];

export const DEFAULT_THEME_COLORS: CustomThemeColors = {
  ...PALETTE_PRESETS[0].colors,
};

const VALID_HEX = /^#([0-9a-fA-F]{6})$/;

export function normalizeHex(hex: string, fallback: string): string {
  return VALID_HEX.test(hex) ? hex : fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

/** Mix color A toward color B by ratio (0..1). */
export function mixHex(hexA: string, hexB: string, ratio: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(
    r1 + (r2 - r1) * ratio,
    g1 + (g2 - g1) * ratio,
    b1 + (b2 - b1) * ratio
  );
}

export function getFontFamily(fontId: FontKey): string {
  return (
    ARABIC_FONTS.find((f) => f.id === fontId)?.family ??
    ARABIC_FONTS[0].family
  );
}

const loadedFullFontIds = new Set<string>(['el-messiri', 'ibm-plex']);
const loadedPreviewFontIds = new Set<string>(['el-messiri', 'ibm-plex']);
const startedScripts = new Set<FontScript>();

export function ensureFontLoaded(fontId: FontKey): void {
  if (typeof document === 'undefined' || loadedFullFontIds.has(fontId)) return;
  const font = ARABIC_FONTS.find((f) => f.id === fontId);
  if (!font) return;
  loadedFullFontIds.add(fontId);
  loadedPreviewFontIds.add(fontId);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${font.googleQuery}&display=swap`;
  link.dataset.fontId = fontId;
  document.head.appendChild(link);
}

/**
 * Loads lightweight single-weight previews for one script ('ar' or 'en') in
 * small staggered batches so opening the font picker stays fast on mobile.
 */
export function ensurePreviewFontsForScript(script: FontScript): void {
  if (typeof document === 'undefined' || startedScripts.has(script)) return;
  startedScripts.add(script);

  const remaining = ARABIC_FONTS.filter(
    (f) => f.script === script && !loadedPreviewFontIds.has(f.id)
  );
  if (remaining.length === 0) return;

  const batchSize = 6;
  const batches: FontOption[][] = [];
  for (let i = 0; i < remaining.length; i += batchSize) {
    batches.push(remaining.slice(i, i + batchSize));
  }

  batches.forEach((batch, index) => {
    window.setTimeout(() => {
      const toLoad = batch.filter((f) => !loadedPreviewFontIds.has(f.id));
      if (toLoad.length === 0) return;
      toLoad.forEach((f) => loadedPreviewFontIds.add(f.id));

      // Request only one lightweight face per font for fast preview rendering
      const query = toLoad
        .map((f) => {
          const familyName = f.googleQuery.split(':')[0];
          const hasWeight = f.googleQuery.includes(':wght@');
          let previewWeight = '';
          if (hasWeight) {
            if (f.googleQuery.includes('700')) previewWeight = ':wght@700';
            else if (f.googleQuery.includes('600')) previewWeight = ':wght@600';
            else if (f.googleQuery.includes('400')) previewWeight = ':wght@400';
          }
          return `family=${familyName}${previewWeight}`;
        })
        .join('&');

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
      link.dataset.fontBatch = `${script}-${index}`;
      document.head.appendChild(link);
    }, index * 200);
  });
}

export function resolveThemeColors(
  palette: PaletteKey,
  customColors?: Partial<CustomThemeColors>
): CustomThemeColors {
  const preset = PALETTE_PRESETS.find((p) => p.id === palette);
  const base = preset ? preset.colors : DEFAULT_THEME_COLORS;
  if (palette !== 'custom' && !customColors) return base;
  return {
    canvas: normalizeHex(customColors?.canvas ?? base.canvas, base.canvas),
    surface: normalizeHex(customColors?.surface ?? base.surface, base.surface),
    sand: normalizeHex(customColors?.sand ?? base.sand, base.sand),
    ink: normalizeHex(customColors?.ink ?? base.ink, base.ink),
    accent: normalizeHex(customColors?.accent ?? base.accent, base.accent),
    button: normalizeHex(customColors?.button ?? base.button, base.button),
  };
}

export function isDarkHex(hex: string): boolean {
  const [r, g, b] = hexToRgb(normalizeHex(hex, '#F8F3EC'));
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

export function applyThemeToDocument(
  colors: CustomThemeColors,
  displayFont: FontKey,
  bodyFont: FontKey
): void {
  ensureFontLoaded(displayFont);
  ensureFontLoaded(bodyFont);

  const root = document.documentElement;
  const darkPage = isDarkHex(colors.canvas);
  const line = darkPage
    ? mixHex(colors.surface, colors.ink, 0.16)
    : mixHex(colors.sand, colors.ink, 0.12);
  const muted = mixHex(colors.ink, colors.canvas, darkPage ? 0.32 : 0.36);
  const accentSoft = darkPage
    ? mixHex(colors.accent, colors.surface, 0.78)
    : mixHex(colors.accent, colors.surface, 0.85);
  const buttonHover = isDarkHex(colors.button)
    ? mixHex(colors.button, '#FFFFFF', 0.16)
    : mixHex(colors.button, '#000000', 0.14);

  root.style.setProperty('--theme-canvas', colors.canvas);
  root.style.setProperty('--theme-surface', colors.surface);
  root.style.setProperty('--theme-sand', colors.sand);
  root.style.setProperty('--theme-line', line);
  root.style.setProperty('--theme-ink', colors.ink);
  root.style.setProperty('--theme-muted', muted);
  root.style.setProperty('--theme-caramel', colors.accent);
  root.style.setProperty('--theme-caramel-soft', accentSoft);
  root.style.setProperty('--theme-espresso', colors.button);
  root.style.setProperty('--theme-espresso-hover', buttonHover);

  root.style.setProperty('--font-display-active', getFontFamily(displayFont));
  root.style.setProperty('--font-body-active', getFontFamily(bodyFont));
}

export function isValidPaletteKey(value: unknown): value is PaletteKey {
  if (typeof value !== 'string') return false;
  return (
    value === 'custom' || PALETTE_PRESETS.some((preset) => preset.id === value)
  );
}

export function isValidFontKey(value: unknown): value is FontKey {
  if (typeof value !== 'string') return false;
  return ARABIC_FONTS.some((font) => font.id === value);
}

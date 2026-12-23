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
  // Warm & Brown (10)
  { id: 'blush-sage', label: 'بيج وشوكولاتة', group: 'warm', colors: { canvas: '#F8F3EC', surface: '#FFFDF9', sand: '#EFE6D9', ink: '#2A1B14', accent: '#A86B3B', button: '#362218' } },
  { id: 'caramel', label: 'كراميل دافئ', group: 'warm', colors: { canvas: '#F7F1E7', surface: '#FFFDF8', sand: '#EDE2D2', ink: '#2B1C12', accent: '#B57338', button: '#432818' } },
  { id: 'latte-cream', label: 'لاتيه وكريم', group: 'warm', colors: { canvas: '#FBF7F2', surface: '#FFFFFF', sand: '#F1E8DD', ink: '#3B2C22', accent: '#9B7558', button: '#4D3729' } },
  { id: 'cinnamon', label: 'قرفة وحليب', group: 'warm', colors: { canvas: '#F6EDE4', surface: '#FFFCF8', sand: '#EADBCD', ink: '#2F1C14', accent: '#A65632', button: '#4A2416' } },
  { id: 'honey-oat', label: 'عسل وشوفان', group: 'warm', colors: { canvas: '#FAF5E9', surface: '#FFFEFA', sand: '#EFE5CE', ink: '#2E2516', accent: '#B88424', button: '#423319' } },
  { id: 'terracotta', label: 'فخاري وترابي', group: 'warm', colors: { canvas: '#F9F2EC', surface: '#FFFCF9', sand: '#EFE1D6', ink: '#332018', accent: '#B55B3D', button: '#5C2C1E' } },
  { id: 'peach-bakery', label: 'خوخي ومخبوز', group: 'warm', colors: { canvas: '#FDF4EE', surface: '#FFFFFF', sand: '#F6E3D7', ink: '#3A231B', accent: '#C96F4A', button: '#4F2A1E' } },
  { id: 'espresso-linen', label: 'إسبريسو وكتان', group: 'warm', colors: { canvas: '#F2ECE4', surface: '#FAF7F2', sand: '#E3D9CC', ink: '#241913', accent: '#805739', button: '#2E1E16' } },
  { id: 'almond-amber', label: 'لوز وعنبر', group: 'warm', colors: { canvas: '#F8F2E8', surface: '#FFFDF9', sand: '#ECE2D0', ink: '#2B2014', accent: '#C07F2E', button: '#3C2A17' } },
  { id: 'mocha-sand', label: 'موكا ورمل', group: 'warm', colors: { canvas: '#F4EDE7', surface: '#FCF9F6', sand: '#E6DBD2', ink: '#2D211D', accent: '#8D5B4C', button: '#3B2822' } },

  // Olive & Green (9)
  { id: 'olive', label: 'زيتي بارد', group: 'green', colors: { canvas: '#F3F5F2', surface: '#FCFDFB', sand: '#E4E9E3', ink: '#1F2A24', accent: '#4F6D5A', button: '#1F2A24' } },
  { id: 'sage-cream', label: 'ميرمية وكريم', group: 'green', colors: { canvas: '#F4F6F0', surface: '#FFFFFF', sand: '#E5EADF', ink: '#253127', accent: '#627C62', button: '#2E3F31' } },
  { id: 'pistachio-milk', label: 'فستق وحليب', group: 'green', colors: { canvas: '#F4F7EF', surface: '#FFFFFF', sand: '#E4ECDB', ink: '#24301D', accent: '#6E8B45', button: '#2C3D21' } },
  { id: 'matcha-oat', label: 'ماتشا وشوفان', group: 'green', colors: { canvas: '#F6F5EE', surface: '#FFFEFB', sand: '#E6E7D8', ink: '#232C20', accent: '#5E7A48', button: '#2A3723' } },
  { id: 'emerald-ivory', label: 'زمرد وعاجي', group: 'green', colors: { canvas: '#F2F7F5', surface: '#FFFFFF', sand: '#DCEBE5', ink: '#123128', accent: '#1F7A61', button: '#144437' } },
  { id: 'mint-fresh', label: 'نعناع منعش', group: 'green', colors: { canvas: '#F1F9F6', surface: '#FFFFFF', sand: '#DAF0E8', ink: '#17332C', accent: '#2A8D76', button: '#1A4B40' } },
  { id: 'forest-gold', label: 'غابة وذهبي', group: 'green', colors: { canvas: '#F3F5F1', surface: '#FCFDFA', sand: '#E2E7DF', ink: '#19261E', accent: '#A2803E', button: '#1B3124' } },
  { id: 'eucalyptus', label: 'أوكالبتوس هادئ', group: 'green', colors: { canvas: '#F2F6F4', surface: '#FFFFFF', sand: '#DEE7E4', ink: '#1F2F2B', accent: '#487067', button: '#253D37' } },
  { id: 'lime-stone', label: 'زيتون وحجر', group: 'green', colors: { canvas: '#F5F4EE', surface: '#FDFDF9', sand: '#E8E6D9', ink: '#292B1D', accent: '#757B3A', button: '#383B20' } },

  // Pink, Rose & Burgundy (10)
  { id: 'rose', label: 'وردي ناعم', group: 'pink', colors: { canvas: '#FAF3F3', surface: '#FFFCFC', sand: '#F2E5E5', ink: '#351F24', accent: '#A65D6A', button: '#4A252E' } },
  { id: 'berry', label: 'موكا وتوت', group: 'pink', colors: { canvas: '#F6F0EE', surface: '#FFFCFB', sand: '#ECE1DE', ink: '#2D191B', accent: '#9E5947', button: '#3D1F24' } },
  { id: 'blush-silk', label: 'بلاش حريري', group: 'pink', colors: { canvas: '#FDF5F7', surface: '#FFFFFF', sand: '#F5E3E8', ink: '#382028', accent: '#C46F87', button: '#522835' } },
  { id: 'dusty-rose', label: 'ورد عتيق', group: 'pink', colors: { canvas: '#F7F0F0', surface: '#FFFCFC', sand: '#ECDFDF', ink: '#352224', accent: '#9F666D', button: '#4E2D32' } },
  { id: 'burgundy-cream', label: 'عنابي وكريم', group: 'pink', colors: { canvas: '#F8F3F1', surface: '#FFFFFF', sand: '#ECE1DE', ink: '#311419', accent: '#8A283A', button: '#4B1520' } },
  { id: 'raspberry', label: 'توت أحمر', group: 'pink', colors: { canvas: '#FBF3F5', surface: '#FFFFFF', sand: '#F3DFE5', ink: '#331621', accent: '#B0345B', button: '#4F182B' } },
  { id: 'coral-cream', label: 'مرجاني دافئ', group: 'pink', colors: { canvas: '#FEF5F1', surface: '#FFFFFF', sand: '#F8E3DA', ink: '#3A211B', accent: '#D05E47', button: '#5A251B' } },
  { id: 'crimson-linen', label: 'قرمزي وكتان', group: 'pink', colors: { canvas: '#F9F4F2', surface: '#FFFFFF', sand: '#EFE4E0', ink: '#2F1515', accent: '#9B2C2C', button: '#4A1818' } },
  { id: 'flamingo-soft', label: 'فلامنغو هادئ', group: 'pink', colors: { canvas: '#FCF4F6', surface: '#FFFFFF', sand: '#F4E2E7', ink: '#3A1E28', accent: '#C95A7E', button: '#592335' } },
  { id: 'mahogany-rose', label: 'ماهوجني ووردي', group: 'pink', colors: { canvas: '#F6EFEE', surface: '#FCF9F8', sand: '#E9DDDA', ink: '#2E1A19', accent: '#8D4946', button: '#3E201F' } },

  // Blue, Teal & Sky (9)
  { id: 'ocean', label: 'أزرق كحلي', group: 'blue', colors: { canvas: '#F2F5F8', surface: '#FFFFFF', sand: '#E3EAF1', ink: '#162436', accent: '#2F6592', button: '#1B3450' } },
  { id: 'sky-cloud', label: 'سماوي وسحاب', group: 'blue', colors: { canvas: '#F2F7FC', surface: '#FFFFFF', sand: '#DFECF7', ink: '#16293B', accent: '#367BB5', button: '#1C3F5E' } },
  { id: 'teal-linen', label: 'فيروزي وكتان', group: 'blue', colors: { canvas: '#F1F7F7', surface: '#FFFFFF', sand: '#DCEBEB', ink: '#122E30', accent: '#1F7A80', button: '#143F42' } },
  { id: 'denim-sand', label: 'دينيم ورمل', group: 'blue', colors: { canvas: '#F4F5F6', surface: '#FFFFFF', sand: '#E4E8EC', ink: '#1F2A38', accent: '#486588', button: '#243447' } },
  { id: 'royal-ivory', label: 'ملكي وعاجي', group: 'blue', colors: { canvas: '#F4F5FA', surface: '#FFFFFF', sand: '#E4E7F4', ink: '#161F42', accent: '#2E47A3', button: '#1B2B63' } },
  { id: 'turquoise-ice', label: 'تركواز ثلجي', group: 'blue', colors: { canvas: '#F0F9F9', surface: '#FFFFFF', sand: '#D9F0F0', ink: '#103133', accent: '#148A94', button: '#114A4F' } },
  { id: 'powder-blue', label: 'أزرق بودرة', group: 'blue', colors: { canvas: '#F3F6F9', surface: '#FFFFFF', sand: '#E2E9F0', ink: '#1E2A36', accent: '#587BA0', button: '#2A3F54' } },
  { id: 'cobalt-pearl', label: 'كوبالت ولؤلؤي', group: 'blue', colors: { canvas: '#F3F6FB', surface: '#FFFFFF', sand: '#DFE7F5', ink: '#122245', accent: '#2558B5', button: '#17366E' } },
  { id: 'sea-slate', label: 'بحري ورمادي', group: 'blue', colors: { canvas: '#F2F5F6', surface: '#FFFFFF', sand: '#E0E7E9', ink: '#1B2A2E', accent: '#3B6E7C', button: '#213B42' } },

  // Purple, Lavender & Gold (8)
  { id: 'lavender-milk', label: 'لافندر وحليب', group: 'purple', colors: { canvas: '#F7F4FA', surface: '#FFFFFF', sand: '#EBE4F3', ink: '#2B213A', accent: '#7B5EA6', button: '#3C2B54' } },
  { id: 'plum-ivory', label: 'برقوقي وعاجي', group: 'purple', colors: { canvas: '#F8F3F7', surface: '#FFFFFF', sand: '#EDE2EB', ink: '#311A2D', accent: '#7F3F70', button: '#46213E' } },
  { id: 'lilac-silk', label: 'ليلكي ناعم', group: 'purple', colors: { canvas: '#F9F5FC', surface: '#FFFFFF', sand: '#EFE5F7', ink: '#312140', accent: '#8E62B5', button: '#452C5C' } },
  { id: 'indigo-cream', label: 'نيلي وكريم', group: 'purple', colors: { canvas: '#F4F4F9', surface: '#FFFFFF', sand: '#E5E4F2', ink: '#1E1D3D', accent: '#4C469C', button: '#29265B' } },
  { id: 'gold-ivory', label: 'ذهبي وعاجي', group: 'purple', colors: { canvas: '#FAF7F0', surface: '#FFFFFF', sand: '#EFE9D8', ink: '#292318', accent: '#A6832D', button: '#332A19' } },
  { id: 'royal-gold', label: 'بنفسجي وذهبي', group: 'purple', colors: { canvas: '#F7F4F9', surface: '#FFFFFF', sand: '#EAE3F0', ink: '#261A33', accent: '#A88234', button: '#3A2352' } },
  { id: 'mauve-stone', label: 'موف وحجر', group: 'purple', colors: { canvas: '#F6F2F4', surface: '#FFFCFD', sand: '#E9E1E5', ink: '#30232A', accent: '#886174', button: '#422E38' } },
  { id: 'saffron-sand', label: 'زعفران ورمل', group: 'purple', colors: { canvas: '#FCF6EA', surface: '#FFFFFF', sand: '#F3E6CD', ink: '#332612', accent: '#C48A1D', button: '#463214' } },

  // Neutral, Minimal & Charcoal (6)
  { id: 'slate-gold', label: 'فحمي وذهبي', group: 'neutral', colors: { canvas: '#F4F3F0', surface: '#FFFFFF', sand: '#E8E5DE', ink: '#1C1D20', accent: '#9C7A3C', button: '#1F2126' } },
  { id: 'mono-paper', label: 'أبيض وأسود', group: 'neutral', colors: { canvas: '#F7F7F5', surface: '#FFFFFF', sand: '#EAEAE6', ink: '#141414', accent: '#404040', button: '#171717' } },
  { id: 'taupe-silk', label: 'رمادي دافئ', group: 'neutral', colors: { canvas: '#F5F2EE', surface: '#FDFCFB', sand: '#E8E3DC', ink: '#2E2A26', accent: '#7D6F63', button: '#38322C' } },
  { id: 'stone-cool', label: 'حجر بارد', group: 'neutral', colors: { canvas: '#F3F4F6', surface: '#FFFFFF', sand: '#E5E7EB', ink: '#1F2937', accent: '#4B5563', button: '#111827' } },
  { id: 'greige-lux', label: 'جريج فاخر', group: 'neutral', colors: { canvas: '#F2EFEA', surface: '#FCFBFA', sand: '#E3DED6', ink: '#25221E', accent: '#6F665B', button: '#2C2823' } },
  { id: 'silver-ink', label: 'فضي وحبر', group: 'neutral', colors: { canvas: '#F4F5F7', surface: '#FFFFFF', sand: '#E4E7EC', ink: '#1D222B', accent: '#5A6577', button: '#1E242E' } },

  // Dark Luxury Modes (8)
  { id: 'dark-espresso', label: 'إسبريسو ليلي', group: 'dark', colors: { canvas: '#1A1310', surface: '#261C17', sand: '#221813', ink: '#F5ECE2', accent: '#D8A46F', button: '#D8A46F' } },
  { id: 'dark-olive', label: 'زيتي ليلي', group: 'dark', colors: { canvas: '#171E1A', surface: '#212B25', sand: '#1D2621', ink: '#EEF1EC', accent: '#A8BFA9', button: '#DCE4DA' } },
  { id: 'dark-gold', label: 'أسود وذهبي', group: 'dark', colors: { canvas: '#131314', surface: '#1E1E21', sand: '#18181B', ink: '#F4F1EA', accent: '#D4AE5F', button: '#D4AE5F' } },
  { id: 'dark-navy', label: 'كحلي ليلي', group: 'dark', colors: { canvas: '#111827', surface: '#1B253A', sand: '#161E2F', ink: '#F1F5F9', accent: '#6BA7E5', button: '#E2E8F0' } },
  { id: 'dark-burgundy', label: 'عنابي ليلي', group: 'dark', colors: { canvas: '#1F1115', surface: '#2C181E', sand: '#261419', ink: '#F7ECEE', accent: '#D88B99', button: '#E5B2BC' } },
  { id: 'dark-emerald', label: 'زمردي ليلي', group: 'dark', colors: { canvas: '#0F1E1A', surface: '#162B25', sand: '#132420', ink: '#EAF4F0', accent: '#65C4A4', button: '#CBEADF' } },
  { id: 'dark-plum', label: 'بنفسجي ليلي', group: 'dark', colors: { canvas: '#191321', surface: '#241C30', sand: '#1E1728', ink: '#F2ECF7', accent: '#C19CE0', button: '#DECBEF' } },
  { id: 'dark-charcoal', label: 'فحمي عصري', group: 'dark', colors: { canvas: '#18191B', surface: '#232528', sand: '#1D1F22', ink: '#F2F3F4', accent: '#B8BDC4', button: '#E8EAEC' } },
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

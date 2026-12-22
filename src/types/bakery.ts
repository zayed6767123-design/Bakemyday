export type PaletteKey = 'blush-sage' | 'caramel' | 'berry';

export type MenuCategory = 'cakes' | 'bento' | 'boxes';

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
  closedWeekdays: number[];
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

export type PaletteKey = 'blush-sage' | 'caramel' | 'berry';

export type MenuCategory = 'all' | 'cakes' | 'bento' | 'boxes';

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

export interface ItemSize {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  shortDesc: string;
  basePrice: number;
  image: string;
  sizes: ItemSize[];
  flavors: string[];
  allowsInscription: boolean;
}

export interface CartItem {
  cartId: string;
  itemId: string;
  name: string;
  image: string;
  sizeLabel: string;
  flavor: string;
  inscription: string;
  quantity: number;
  unitPrice: number;
}

export type FulfillmentType = 'delivery' | 'pickup';

export interface OrderDetails {
  customerName: string;
  fulfillment: FulfillmentType;
  date: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

import type { CartItem, OrderDetails, StoreConfig } from '../types/bakery';

export function formatAmount(amount: number): string {
  return Number.isInteger(amount) ? amount.toString() : amount.toFixed(2);
}

export function formatJod(amount: number): string {
  return `${formatAmount(amount)} د.أ`;
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(value: string): Date | null {
  if (!value) return null;
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

export function getTodayMidnight(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function getEarliestValidDate(
  minPrepDays: number,
  closedWeekdays: number[] = [5, 6]
): Date {
  const date = getTodayMidnight();
  date.setDate(date.getDate() + Math.max(0, minPrepDays));

  let guard = 0;
  while (closedWeekdays.includes(date.getDay()) && guard < 14) {
    date.setDate(date.getDate() + 1);
    guard += 1;
  }
  return date;
}

const ARABIC_WEEKDAYS = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

export interface DateValidationResult {
  isPast: boolean;
  isTooSoon: boolean;
  isClosedDay: boolean;
  weekdayName: string;
  formattedDate: string;
}

export function validatePickupDate(
  isoDate: string,
  minPrepDays: number,
  closedWeekdays: number[] = [5, 6]
): DateValidationResult {
  const target = parseIsoDate(isoDate);
  if (!target) {
    return {
      isPast: false,
      isTooSoon: false,
      isClosedDay: false,
      weekdayName: '',
      formattedDate: '',
    };
  }

  const today = getTodayMidnight();
  const diffDays = Math.round(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const weekdayName = ARABIC_WEEKDAYS[target.getDay()];
  const formattedDate = target.toLocaleDateString('ar-JO', {
    day: 'numeric',
    month: 'long',
  });

  return {
    isPast: diffDays < 0,
    isTooSoon: diffDays >= 0 && diffDays < minPrepDays,
    isClosedDay: closedWeekdays.includes(target.getDay()),
    weekdayName,
    formattedDate,
  };
}

function toLatinDigits(raw: string): string {
  return raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export function normalizeWhatsappNumber(raw: string): string {
  const digits = toLatinDigits(raw).replace(/\D/g, '');
  if (digits.startsWith('00962')) return digits.slice(2);
  if (digits.startsWith('962')) return digits;
  if (digits.startsWith('07') && digits.length === 10)
    return `962${digits.slice(1)}`;
  if (digits.startsWith('7') && digits.length === 9) return `962${digits}`;
  return digits || '962790000000';
}

export function buildWhatsappMessage(
  config: StoreConfig,
  items: CartItem[],
  details: OrderDetails,
  subtotal: number
): string {
  const dateInfo = validatePickupDate(
    details.date,
    config.minPrepDays,
    config.closedWeekdays
  );
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const lines: string[] = [];
  lines.push(`مرحباً *${config.name}*، عندي طلب جديد:`);
  lines.push('');
  lines.push('*الأصناف المطلوبة:*');
  lines.push('');

  items.forEach((item, index) => {
    lines.push(`${index + 1}. *${item.name}*`);
    lines.push(`   العدد: ${item.quantity}`);
    lines.push(`   السعر: ${formatJod(item.price * item.quantity)}`);
    lines.push('');
  });

  lines.push('*تفاصيل الطلب:*');
  if (details.customerName.trim()) {
    lines.push(`الاسم: ${details.customerName.trim()}`);
  }
  if (details.date) {
    lines.push(`تاريخ الاستلام: ${dateInfo.weekdayName} ${dateInfo.formattedDate}`);
  }
  lines.push(`إجمالي القطع: ${totalUnits}`);
  lines.push('');
  lines.push(`*المجموع (قبل التوصيل):* ${formatJod(subtotal)}`);
  if (config.deliveryFee > 0) {
    lines.push(`رسوم التوصيل داخل ${config.city}: ${formatJod(config.deliveryFee)}`);
    lines.push(`*الإجمالي مع التوصيل:* ${formatJod(subtotal + config.deliveryFee)}`);
  }
  lines.push('');
  lines.push('بانتظار تأكيدكم وتفاصيل الدفع، يعطيكم العافية.');
  return lines.join('\n');
}

export function buildWhatsappUrl(rawNumber: string, message: string): string {
  const normalized = normalizeWhatsappNumber(rawNumber);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

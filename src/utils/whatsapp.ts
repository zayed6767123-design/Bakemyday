import type { CartItem, OrderDetails, StoreConfig } from '../types/bakery';

export function formatJod(amount: number): string {
  const fixed = Number.isInteger(amount) ? amount.toString() : amount.toFixed(2);
  return `${fixed} د.أ`;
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

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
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
  deliveryCost: number,
  total: number
): string {
  const dateInfo = validatePickupDate(
    details.date,
    config.minPrepDays,
    config.closedWeekdays
  );

  const lines: string[] = [];
  lines.push(`مرحباً ${config.name}، بدي أطلب:`);
  lines.push('');

  items.forEach((item) => {
    const extras: string[] = [item.sizeLabel, item.flavor];
    if (item.inscription) extras.push(`عبارة: "${item.inscription}"`);
    lines.push(
      `• ${item.name} (${item.quantity}) — ${extras.join(' / ')} — ${formatJod(
        item.unitPrice * item.quantity
      )}`
    );
  });

  lines.push('');
  lines.push(
    `الاستلام: ${
      details.fulfillment === 'delivery'
        ? `توصيل (${formatJod(deliveryCost)})`
        : 'استلام من الموقع'
    }`
  );
  if (details.date) {
    lines.push(`الموعد: ${dateInfo.weekdayName} ${dateInfo.formattedDate}`);
  }
  if (details.customerName.trim()) {
    lines.push(`الاسم: ${details.customerName.trim()}`);
  }
  if (details.note.trim()) {
    lines.push(`ملاحظة: ${details.note.trim()}`);
  }

  lines.push('');
  lines.push(`المجموع التقريبي: ${formatJod(total)}`);
  return lines.join('\n');
}

export function buildWhatsappUrl(rawNumber: string, message: string): string {
  const normalized = normalizeWhatsappNumber(rawNumber);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

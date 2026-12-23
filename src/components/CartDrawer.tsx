import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, OrderDetails, StoreConfig } from '../types/bakery';
import {
  buildWhatsappMessage,
  buildWhatsappUrl,
  formatAmount,
  formatJod,
  getTodayMidnight,
  toIsoDate,
  validatePickupDate,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  config: StoreConfig;
  items: CartItem[];
  orderDetails: OrderDetails;
  onClose: () => void;
  onUpdateDetails: (patch: Partial<OrderDetails>) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  config,
  items,
  orderDetails,
  onClose,
  onUpdateDetails,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) {
      setError('');
      setSent(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const dateInfo = useMemo(
    () =>
      validatePickupDate(
        orderDetails.date,
        config.minPrepDays,
        config.closedWeekdays
      ),
    [orderDetails.date, config.minPrepDays, config.closedWeekdays]
  );

  const message = useMemo(
    () => buildWhatsappMessage(config, items, orderDetails, subtotal),
    [config, items, orderDetails, subtotal]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsappUrl(config.whatsappNumber, message),
    [config.whatsappNumber, message]
  );

  const todayIso = useMemo(() => toIsoDate(getTodayMidnight()), []);

  const handleSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!orderDetails.customerName.trim()) {
      e.preventDefault();
      setError('اكتبي اسمك قبل إرسال الطلب.');
      return;
    }
    if (!orderDetails.date) {
      e.preventDefault();
      setError('اختاري تاريخ الاستلام المطلوب.');
      return;
    }
    if (dateInfo.isPast) {
      e.preventDefault();
      setError('اختاري تاريخاً قادماً.');
      return;
    }
    setError('');
    setSent(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1E130D]/60"
      role="dialog"
      aria-modal="true"
      aria-label="سلة الطلبات"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-slide flex h-full w-full max-w-md flex-col bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-6 py-4">
          <div>
            <h2 className="font-display-ar text-2xl font-bold text-ink">
              سلتك
            </h2>
            <p className="text-xs text-muted">
              {items.length > 0 ? (
                <>
                  <span className="font-num font-medium text-caramel">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>{' '}
                  <span>قطع مختارة</span>
                </>
              ) : (
                'لا توجد أصناف بعد'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-sand hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand text-caramel">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-display-ar mt-4 text-2xl font-bold text-ink">
                سلتك فارغة
              </p>
              <p className="mt-1.5 text-sm text-muted">
                اختاري الأصناف من المنيو وأضيفيها بضغطة واحدة.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-espresso px-7 py-2.5 text-sm font-medium text-canvas hover:bg-caramel cursor-pointer"
              >
                رجوع للمنيو
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items & Quantities */}
              <div className="divide-y divide-line">
                {items.map((item) => (
                  <div key={item.itemId} className="flex gap-3.5 py-4 first:pt-0">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.itemId)}
                          aria-label={`حذف ${item.name}`}
                          className="text-muted transition-colors hover:text-[#9A3A3A] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-muted">
                        <span className="font-num">{formatAmount(item.price)}</span>{' '}
                        <span>د.أ للقطعة</span>
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-line bg-canvas px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.itemId, 1)}
                            aria-label={`زيادة كمية ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-sand cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="font-num w-7 text-center text-xs font-semibold text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.itemId, -1)}
                            aria-label={`تقليل كمية ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-sand cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-num text-sm font-semibold text-caramel">
                          {formatJod(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Strictly 2 inputs ONLY: Name & Pickup Date */}
              <div className="space-y-4 border-t border-line pt-5">
                <div>
                  <label
                    htmlFor="simple-name"
                    className="mb-1.5 block text-xs font-semibold text-ink"
                  >
                    الاسم
                  </label>
                  <input
                    id="simple-name"
                    type="text"
                    value={orderDetails.customerName}
                    onChange={(e) => {
                      setError('');
                      onUpdateDetails({ customerName: e.target.value });
                    }}
                    placeholder="اكتبي اسمك"
                    className="w-full rounded-xl border border-line bg-canvas/70 px-4 py-3 text-sm text-ink placeholder:text-muted/65 focus:border-caramel focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="simple-date"
                    className="mb-1.5 block text-xs font-semibold text-ink"
                  >
                    تاريخ الاستلام
                  </label>
                  <input
                    id="simple-date"
                    type="date"
                    min={todayIso}
                    value={orderDetails.date}
                    onChange={(e) => {
                      setError('');
                      onUpdateDetails({ date: e.target.value });
                    }}
                    className="font-num w-full rounded-xl border border-line bg-canvas/70 px-4 py-3 text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
                  />

                  {orderDetails.date &&
                    (dateInfo.isTooSoon || dateInfo.isClosedDay) && (
                      <p className="mt-2.5 flex items-start gap-2 rounded-xl bg-caramel-soft px-3.5 py-2.5 text-xs leading-relaxed text-[#6E411E]">
                        <AlertTriangle
                          className="mt-0.5 h-4 w-4 shrink-0 text-caramel"
                          aria-hidden="true"
                        />
                        <span>
                          {dateInfo.isClosedDay
                            ? `يوم ${dateInfo.weekdayName} عطلة — دوامنا ${config.workingDays}، أو اسألينا عبر واتساب.`
                            : `يفضّل الحجز قبل ${config.minPrepDays} أيام، وسنؤكد التوفر عبر واتساب.`}
                        </span>
                      </p>
                    )}
                </div>
              </div>

              {sent && (
                <div className="rounded-xl border border-caramel/30 bg-caramel-soft p-4 text-xs text-ink">
                  <p className="font-semibold text-espresso">
                    انفتحت محادثة واتساب برسالة الطلب جاهزة.
                  </p>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="mt-1.5 font-medium text-caramel underline underline-offset-4 cursor-pointer"
                  >
                    تفريغ السلة لطلب جديد
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="shrink-0 border-t border-line bg-sand/70 px-6 py-5">
            <div className="mb-3.5 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-ink">
                المجموع (قبل التوصيل)
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-num text-xl font-semibold text-ink">
                  {formatAmount(subtotal)}
                </span>
                <span className="text-xs font-medium text-muted">د.أ</span>
              </div>
            </div>

            {error && (
              <p className="mb-2.5 text-xs font-semibold text-[#9A3A3A]">
                {error}
              </p>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSend}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 text-sm font-medium text-canvas transition-colors hover:bg-caramel"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>إرسال الطلب عبر واتساب</span>
            </a>

            <p className="mt-3 text-center text-[11px] text-muted">
              التأكيد والدفع عبر واتساب: كليك · زين كاش · أورانج موني · كاش
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

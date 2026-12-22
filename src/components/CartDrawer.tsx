import { useEffect, useMemo, useState } from 'react';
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
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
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

  useEffect(() => {
    if (!isOpen) {
      setError('');
      setSent(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );
  const deliveryCost =
    items.length > 0 && orderDetails.fulfillment === 'delivery'
      ? config.deliveryFee
      : 0;
  const total = subtotal + deliveryCost;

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
    () =>
      buildWhatsappMessage(config, items, orderDetails, deliveryCost, total),
    [config, items, orderDetails, deliveryCost, total]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsappUrl(config.whatsappNumber, message),
    [config.whatsappNumber, message]
  );

  const todayIso = useMemo(() => toIsoDate(getTodayMidnight()), []);

  const handleSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!orderDetails.customerName.trim()) {
      e.preventDefault();
      setError('اكتبي اسمك عشان نجهّز الرسالة.');
      return;
    }
    if (dateInfo.isPast) {
      e.preventDefault();
      setError('اختاري تاريخ قادم.');
      return;
    }
    setError('');
    setSent(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#211B18]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="السلة"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold text-ink">سلتك</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-muted/60" aria-hidden="true" />
              <p className="mt-4 text-base font-bold text-ink">سلتك فاضية</p>
              <p className="mt-1 text-sm text-muted">
                أضيفي أي كيكة أو بوكس من المنيو.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-lg bg-sage px-5 py-2.5 text-sm font-medium text-white hover:bg-sage-hover cursor-pointer"
              >
                رجوع للمنيو
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Items */}
              <div className="divide-y divide-line">
                {items.map((item) => (
                  <div key={item.cartId} className="flex gap-3 py-3.5 first:pt-0">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-ink">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartId)}
                          aria-label={`حذف ${item.name}`}
                          className="text-muted hover:text-[#9E3D4B] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-muted">
                        {item.sizeLabel} · {item.flavor}
                      </p>
                      {item.inscription && (
                        <p className="mt-0.5 text-xs text-ink">
                          «{item.inscription}»
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center rounded-md border border-line bg-cream/40">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartId, 1)}
                            aria-label="زيادة"
                            className="flex h-7 w-7 items-center justify-center text-ink hover:bg-surface cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums w-6 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartId, -1)}
                            aria-label="تقليل"
                            className="flex h-7 w-7 items-center justify-center text-ink hover:bg-surface cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-semibold text-ink">
                          {formatJod(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Minimal Order Form */}
              <div className="space-y-3.5 border-t border-line pt-4">
                <div className="grid grid-cols-2 gap-2 rounded-lg bg-surface p-1">
                  <button
                    type="button"
                    onClick={() => onUpdateDetails({ fulfillment: 'delivery' })}
                    className={`min-h-[38px] rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      orderDetails.fulfillment === 'delivery'
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    توصيل ({formatJod(config.deliveryFee)})
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateDetails({ fulfillment: 'pickup' })}
                    className={`min-h-[38px] rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      orderDetails.fulfillment === 'pickup'
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    استلام مباشر
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="cart-name"
                    className="mb-1 block text-xs font-semibold text-ink"
                  >
                    الاسم
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={orderDetails.customerName}
                    onChange={(e) => {
                      setError('');
                      onUpdateDetails({ customerName: e.target.value });
                    }}
                    placeholder="اكتبي اسمك"
                    className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-sage focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-date"
                    className="mb-1 block text-xs font-semibold text-ink"
                  >
                    تاريخ الاستلام
                  </label>
                  <input
                    id="cart-date"
                    type="date"
                    min={todayIso}
                    value={orderDetails.date}
                    onChange={(e) => {
                      setError('');
                      onUpdateDetails({ date: e.target.value });
                    }}
                    className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-sm text-ink focus:border-sage focus:outline-none"
                  />

                  {orderDetails.date &&
                    (dateInfo.isTooSoon || dateInfo.isClosedDay) && (
                      <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-blush/70 px-3 py-2 text-xs leading-relaxed text-[#6E2D35]">
                        <AlertTriangle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {dateInfo.isClosedDay
                            ? `يوم ${dateInfo.weekdayName} عطلة — اختاري بين الأحد والخميس أو اسألينا بواتساب.`
                            : `يفضّل الحجز قبل ${config.minPrepDays} أيام، وسنؤكد التوفر عبر واتساب.`}
                        </span>
                      </p>
                    )}
                </div>

                <div>
                  <label
                    htmlFor="cart-note"
                    className="mb-1 block text-xs font-semibold text-ink"
                  >
                    ملاحظة أو عبارة (اختياري)
                  </label>
                  <input
                    id="cart-note"
                    type="text"
                    value={orderDetails.note}
                    onChange={(e) => onUpdateDetails({ note: e.target.value })}
                    placeholder="منطقة التوصيل أو لون التغليف"
                    className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-sage focus:outline-none"
                  />
                </div>
              </div>

              {sent && (
                <div className="rounded-lg bg-sage-soft p-3 text-xs text-ink">
                  <p className="font-semibold text-sage">
                    انفتحت محادثة واتساب برسالتك جاهزة.
                  </p>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="mt-1.5 font-medium text-sage underline cursor-pointer"
                  >
                    تفريغ السلة لطلب جديد
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="shrink-0 border-t border-line bg-cream/60 px-5 py-4">
            <div className="mb-3 flex items-center justify-between text-base font-bold text-ink">
              <span>المجموع</span>
              <span className="tabular-nums">{formatJod(total)}</span>
            </div>

            {error && (
              <p className="mb-2 text-xs font-medium text-[#9E3D4B]">{error}</p>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSend}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-sage px-4 text-sm font-semibold text-white transition-colors hover:bg-sage-hover"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>إرسال الطلب عبر واتساب</span>
            </a>

            <p className="mt-2.5 text-center text-[11px] text-muted">
              الدفع بعد التأكيد: كليك · زين كاش · أورانج موني · كاش
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

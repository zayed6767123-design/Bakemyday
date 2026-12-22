import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { CartItem, MenuItem } from '../types/bakery';
import { formatJod } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export function ProductModal({
  item,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [sizeId, setSizeId] = useState('');
  const [flavor, setFlavor] = useState('');
  const [inscription, setInscription] = useState('');

  useEffect(() => {
    if (!item) return;
    setSizeId(item.sizes[0]?.id ?? '');
    setFlavor(item.flavors[0] ?? '');
    setInscription('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const selectedSize =
    item.sizes.find((s) => s.id === sizeId) ?? item.sizes[0];
  const unitPrice = item.basePrice + selectedSize.priceDelta;

  const handleSubmit = () => {
    onAddToCart({
      cartId: `${item.id}-${selectedSize.id}-${flavor}-${Date.now()}`,
      itemId: item.id,
      name: item.name,
      image: item.image,
      sizeLabel: selectedSize.label,
      flavor,
      inscription: inscription.trim(),
      quantity: 1,
      unitPrice,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#211B18]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-options-title"
      onClick={onClose}
    >
      <div
        className="animate-soft-fade w-full max-w-md overflow-hidden rounded-t-2xl bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface">
              <SafeImage
                src={item.image}
                alt={item.name}
                fallbackTitle={item.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 id="quick-options-title" className="text-base font-bold text-ink">
                {item.name}
              </h2>
              <p className="tabular-nums text-xs font-medium text-sage">
                {formatJod(unitPrice)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 px-5 py-5">
          <div>
            <p className="mb-2 text-xs font-semibold text-ink">الحجم</p>
            <div className="grid grid-cols-2 gap-2">
              {item.sizes.map((size) => {
                const active = size.id === selectedSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSizeId(size.id)}
                    className={`rounded-lg border px-3 py-2.5 text-center text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-sage bg-sage-soft text-ink'
                        : 'border-line bg-cream/40 text-muted hover:text-ink'
                    }`}
                  >
                    <span className="block">{size.label}</span>
                    <span className="tabular-nums mt-0.5 block text-[11px] text-sage">
                      {formatJod(item.basePrice + size.priceDelta)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-ink">النكهة</p>
            <div className="flex flex-wrap gap-2">
              {item.flavors.map((fl) => {
                const active = fl === flavor;
                return (
                  <button
                    key={fl}
                    type="button"
                    onClick={() => setFlavor(fl)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-sage bg-sage-soft text-ink'
                        : 'border-line bg-cream/40 text-muted hover:text-ink'
                    }`}
                  >
                    {fl}
                  </button>
                );
              })}
            </div>
          </div>

          {item.allowsInscription && (
            <div>
              <label
                htmlFor="quick-inscription"
                className="mb-2 block text-xs font-semibold text-ink"
              >
                عبارة على الكيك (اختياري)
              </label>
              <input
                id="quick-inscription"
                type="text"
                maxLength={30}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder="مثال: كل عام وأنت بخير"
                className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-sage focus:outline-none"
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="flex min-h-[46px] w-full items-center justify-between rounded-lg bg-sage px-5 text-sm font-semibold text-white transition-colors hover:bg-sage-hover cursor-pointer"
          >
            <span>أضف للسلة</span>
            <span className="tabular-nums">{formatJod(unitPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

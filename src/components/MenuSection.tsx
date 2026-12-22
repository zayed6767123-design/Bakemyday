import { Minus, Plus } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menu';
import type { CartItem, MenuCategory, MenuItem } from '../types/bakery';
import { formatJod } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  items: MenuItem[];
  cartItems: CartItem[];
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
  onQuickAdd: (item: MenuItem) => void;
  onAdjustItemQty: (itemId: string, delta: number) => void;
  onOpenOptions: (item: MenuItem) => void;
}

export function MenuSection({
  items,
  cartItems,
  activeCategory,
  onCategoryChange,
  onQuickAdd,
  onAdjustItemQty,
  onOpenOptions,
}: MenuSectionProps) {
  const filteredItems =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const getQtyInCart = (itemId: string) =>
    cartItems
      .filter((ci) => ci.itemId === itemId)
      .reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <section id="menu" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-ink">المنيو</h2>

          <div
            role="tablist"
            aria-label="أقسام المنيو"
            className="flex w-fit items-center gap-1 rounded-lg bg-surface p-1"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category.id)}
                  className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-md px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const qty = getQtyInCart(item.id);
            return (
              <article
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-200 hover:shadow-[0_8px_24px_-14px_rgba(43,37,34,0.18)]"
              >
                <button
                  type="button"
                  onClick={() => onOpenOptions(item)}
                  className="block w-full overflow-hidden bg-surface text-right cursor-pointer"
                  aria-label={`عرض خيارات ${item.name}`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-ink">{item.name}</h3>
                    <span className="tabular-nums shrink-0 text-sm font-semibold text-sage">
                      {formatJod(item.basePrice)}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.shortDesc}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-2">
                      {qty > 0 ? (
                        <div className="flex h-10 flex-1 items-center justify-between rounded-lg bg-sage-soft px-1.5">
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            aria-label={`زيادة كمية ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-md text-sage hover:bg-white cursor-pointer"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums text-sm font-semibold text-ink">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAdjustItemQty(item.id, -1)}
                            aria-label={`تقليل كمية ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-md text-sage hover:bg-white cursor-pointer"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-sage px-3 text-sm font-medium text-white transition-colors hover:bg-sage-hover cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>أضف للسلة</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenOptions(item)}
                        className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-line bg-cream/60 px-3 text-xs font-medium text-ink transition-colors hover:border-blush-strong cursor-pointer"
                      >
                        خيارات
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

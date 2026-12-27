import { ArrowLeft, Minus, Plus } from 'lucide-react';
import type { NichePreset } from '../data/niches';
import type { CartItem, MenuCategory, MenuItem, StoreConfig } from '../types/bakery';
import { formatAmount, formatJod } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  config: StoreConfig;
  preset: NichePreset;
  cartItems: CartItem[];
  activeCategory: MenuCategory;
  onAddItem: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
}

export function MenuSection({
  config,
  preset,
  cartItems,
  activeCategory,
  onAddItem,
  onUpdateQty,
}: MenuSectionProps) {
  const items = preset.items;
  const filteredItems = items.filter((item) => item.category === activeCategory);
  const categoryTitle =
    preset.categories.find((c) => c.id === activeCategory)?.label ??
    preset.categories[0]?.label ??
    'المنيو';

  const getQty = (itemId: string) =>
    cartItems.find((ci) => ci.itemId === itemId)?.quantity ?? 0;

  const highlightItem =
    items.find((i) => i.id === preset.featured.itemId) ?? items[0];

  return (
    <>
      <section id="menu" className="scroll-mt-20 bg-canvas py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
          <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
            <div>
              <p className="text-[11px] font-medium text-caramel sm:text-xs">
                <span>أسعار واضحة</span>
                <span className="mx-1.5 text-line" aria-hidden="true">·</span>
                <span className="font-num">{filteredItems.length}</span>{' '}
                <span>{filteredItems.length === 1 ? 'صنف' : 'أصناف'}</span>
              </p>
              <h2 className="font-display-ar mt-0.5 text-xl font-bold text-ink sm:text-2xl">
                {categoryTitle}
              </h2>
            </div>
          </div>

          {/* Compact 2-column mobile / 3-column desktop photo cards */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const qty = getQty(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-shadow duration-200 hover:shadow-[0_12px_28px_-18px_rgba(42,27,20,0.3)] sm:rounded-2xl"
                >
                  <div
                    className="photo-frame overflow-hidden bg-sand"
                    data-ambient={item.ambientEdgeMatch ? 'true' : undefined}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      loading={idx >= 2 ? 'lazy' : 'eager'}
                      objectPosition={item.imagePosition}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-1 text-[10px] text-muted sm:text-[11px]">
                      <span className="truncate">{item.categoryLabel}</span>
                      <span className="font-num shrink-0 text-caramel">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-1 text-[13px] font-semibold leading-snug text-ink sm:text-[15px]">
                      {item.name}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted sm:text-[12.5px]">
                      {item.shortDesc}
                    </p>

                    <p className="mt-1.5 text-[10px] text-muted sm:text-[11px]">
                      الحجم: <span className="font-medium text-ink">{item.servings}</span>
                    </p>

                    <div className="mt-auto pt-3 sm:pt-4">
                      <div className="flex flex-col gap-2 border-t border-line/80 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pt-3">
                        <div className="flex items-baseline gap-1">
                          <span className="font-num text-base font-semibold text-caramel sm:text-lg">
                            {formatAmount(item.price)}
                          </span>
                          <span className="text-[11px] font-medium text-muted">
                            د.أ
                          </span>
                        </div>

                        {qty > 0 ? (
                          <div className="flex h-8 w-full items-center justify-between rounded-full bg-espresso px-1 text-canvas sm:h-9 sm:w-auto sm:justify-center">
                            <button
                              type="button"
                              onClick={() => onAddItem(item)}
                              aria-label={`زيادة كمية ${item.name}`}
                              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer sm:h-7 sm:w-7"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="font-num w-6 text-center text-xs font-medium sm:w-7">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`تقليل كمية ${item.name}`}
                              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer sm:h-7 sm:w-7"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddItem(item)}
                            className="inline-flex h-8 w-full shrink-0 items-center justify-center gap-1 rounded-full bg-espresso px-3 text-[11px] font-medium text-canvas transition-colors hover:bg-caramel cursor-pointer sm:h-9 sm:w-auto sm:px-4 sm:text-xs"
                          >
                            <Plus className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            <span>أضف للسلة</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cohesive warm-sand featured banner */}
      {highlightItem && (
        <section className="border-y border-line bg-sand text-ink">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch md:grid-cols-12">
            <div className="flex flex-col justify-center px-3.5 py-8 sm:px-6 md:col-span-6 md:py-12">
              <p className="text-[11px] font-medium text-caramel sm:text-xs">
                {preset.featured.kicker} · {config.city}
              </p>
              <h2 className="font-display-ar mt-1.5 text-balance text-2xl font-bold leading-snug text-ink sm:text-3xl">
                {preset.featured.title}
              </h2>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
                {preset.featured.desc}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAddItem(highlightItem)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-espresso px-5 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-caramel cursor-pointer sm:min-h-[42px] sm:px-6 sm:text-sm"
                >
                  <span>{preset.featured.cta}</span>
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
                <span className="font-num text-sm font-semibold text-caramel">
                  {formatJod(highlightItem.price)}
                </span>
              </div>
            </div>

            <div
              className="photo-frame overflow-hidden md:col-span-6"
              data-ambient={highlightItem.ambientEdgeMatch ? 'true' : undefined}
            >
              <SafeImage
                src={highlightItem.image}
                alt={highlightItem.name}
                fallbackTitle={highlightItem.name}
                loading="lazy"
                objectPosition={highlightItem.imagePosition}
                className="aspect-[16/9] h-full w-full object-cover md:aspect-auto md:max-h-[340px]"
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
}

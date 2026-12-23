import { ShoppingBag } from 'lucide-react';
import type { StoreConfig } from '../types/bakery';

interface NavbarProps {
  config: StoreConfig;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ config, cartCount, onOpenCart }: NavbarProps) {
  return (
    <div className="sticky top-0 z-30">
      {/* Calm warm-sand announcement bar */}
      <div className="border-b border-line bg-sand px-3 py-1.5 text-center text-[11px] font-medium text-ink">
        <span>الحجز المسبق</span>{' '}
        <span className="font-num font-semibold text-caramel">{config.minPrepDays}</span>{' '}
        <span>أيام</span>
        <span className="mx-1.5 text-muted/45" aria-hidden="true">·</span>
        <span>توصيل {config.city}</span>{' '}
        <span className="font-num font-semibold text-caramel">{config.deliveryFee}</span>{' '}
        <span>د.أ</span>
        <span className="hidden mx-1.5 text-muted/45 sm:inline" aria-hidden="true">·</span>
        <span className="hidden sm:inline">{config.workingDays}</span>
      </div>

      {/* Seamless warm-canvas header (solid bg avoids mobile GPU blur lag) */}
      <header className="border-b border-line bg-canvas">
        <div className="mx-auto grid max-w-6xl grid-cols-3 items-center gap-3 px-3.5 py-2.5 sm:px-6 sm:py-3">
          <nav
            aria-label="التنقل الرئيسي"
            className="flex items-center gap-4 text-xs font-medium text-muted sm:text-[13px]"
          >
            <a
              href="#categories"
              className="hidden whitespace-nowrap shrink-0 transition-colors hover:text-ink md:inline"
            >
              الأقسام
            </a>
            <a
              href="#menu"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
            >
              المنيو
            </a>
            <a
              href="#faq"
              className="hidden whitespace-nowrap shrink-0 transition-colors hover:text-ink sm:inline"
            >
              الأسئلة
            </a>
          </nav>

          <a
            href="#top"
            dir="auto"
            className="font-display-ar justify-self-center max-w-[175px] truncate whitespace-nowrap text-lg font-bold tracking-tight text-ink sm:max-w-none sm:text-xl"
          >
            {config.name}
          </a>

          <div className="justify-self-end">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="فتح السلة"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-espresso px-3.5 text-xs font-medium text-canvas transition-colors hover:bg-caramel cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>السلة</span>
              {cartCount > 0 && (
                <span className="font-num flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#E4B88E] px-1 text-[10px] font-semibold text-ink">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

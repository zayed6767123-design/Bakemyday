import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  storeName: string;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ storeName, cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-5 py-3.5 sm:px-6">
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 text-lg font-bold text-ink"
        >
          {storeName}
        </a>

        <nav
          aria-label="التنقل"
          className="hidden items-center gap-7 text-sm font-medium text-muted sm:flex"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
          >
            المنيو
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
          >
            الأسئلة الشائعة
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
          >
            التواصل
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-sage px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-hover cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">
            السلة{cartCount > 0 ? ` (${cartCount})` : ''}
          </span>
        </button>
      </div>
    </header>
  );
}

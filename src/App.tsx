import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CustomizeModal } from './components/CustomizeModal';
import { HeroSection } from './components/HeroSection';
import { HowItWorksAndFaq } from './components/HowItWorksAndFaq';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { StoreFooter } from './components/StoreFooter';
import { DEFAULT_STORE_CONFIG, MENU_ITEMS } from './data/menu';
import type {
  CartItem,
  MenuCategory,
  MenuItem,
  OrderDetails,
  StoreConfig,
} from './types/bakery';
import { formatJod, getEarliestValidDate, toIsoDate } from './utils/whatsapp';

const STORAGE_CONFIG_KEY = 'bakery_caramel_config_v6';
const STORAGE_CART_KEY = 'bakery_caramel_cart_v6';

const VALID_PALETTES = new Set(['blush-sage', 'caramel', 'berry']);

function loadConfig(): StoreConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_STORE_CONFIG;
    const merged: StoreConfig = { ...DEFAULT_STORE_CONFIG, ...JSON.parse(raw) };
    if (!VALID_PALETTES.has(merged.palette)) {
      merged.palette = DEFAULT_STORE_CONFIG.palette;
    }
    return merged;
  } catch {
    return DEFAULT_STORE_CONFIG;
  }
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.itemId === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [config, setConfig] = useState<StoreConfig>(loadConfig);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCart);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('cakes');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  const [orderDetails, setOrderDetails] = useState<OrderDetails>(() => ({
    customerName: '',
    date: toIsoDate(
      getEarliestValidDate(
        loadConfig().minPrepDays,
        loadConfig().closedWeekdays
      )
    ),
  }));

  useEffect(() => {
    document.documentElement.dataset.palette = config.palette;
    document.title = `${config.name} — كيك وحلويات منزلية بالطلب`;
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const notify = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToast('');
      toastTimerRef.current = null;
    }, 1800);
  };

  const handleAddItem = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.itemId === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.itemId === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [
        ...prev,
        {
          itemId: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: 1,
        },
      ];
    });
    notify(`أُضيفت «${item.name}» للسلة`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  const handleSaveConfig = (next: StoreConfig) => {
    setConfig(next);
    setOrderDetails((prev) => ({
      ...prev,
      date: toIsoDate(getEarliestValidDate(next.minPrepDays, next.closedWeekdays)),
    }));
    notify('تم تحديث بيانات المحل');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar
        config={config}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection
          config={config}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <MenuSection
          config={config}
          items={MENU_ITEMS}
          cartItems={cartItems}
          activeCategory={activeCategory}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
        />

        <HowItWorksAndFaq config={config} />
      </main>

      <StoreFooter
        config={config}
        onOpenCustomize={() => setIsCustomizeOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        config={config}
        items={cartItems}
        orderDetails={orderDetails}
        onClose={() => setIsCartOpen(false)}
        onUpdateDetails={(patch) =>
          setOrderDetails((prev) => ({ ...prev, ...patch }))
        }
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <CustomizeModal
        isOpen={isCustomizeOpen}
        config={config}
        onClose={() => setIsCustomizeOpen(false)}
        onSave={handleSaveConfig}
      />

      {/* Compact mobile sticky bag bar */}
      {cartCount > 0 && !isCartOpen && !isCustomizeOpen && (
        <div className="fixed inset-x-4 bottom-4 z-20 sm:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex min-h-[50px] w-full items-center justify-between rounded-full bg-espresso px-5 text-sm font-medium text-canvas shadow-xl cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#E4B88E]" aria-hidden="true" />
              <span>
                عرض السلة (<span className="font-num">{cartCount}</span>)
              </span>
            </span>
            <span className="font-num text-[#E4B88E]">
              {formatJod(cartSubtotal)}
            </span>
          </button>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-subtle-rise fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-medium text-canvas shadow-xl sm:bottom-6"
        >
          <Check className="h-3.5 w-3.5 text-[#E4B88E]" aria-hidden="true" />
          <span className="whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CustomizeModal } from './components/CustomizeModal';
import { HeroSection } from './components/HeroSection';
import { HowItWorksAndFaq } from './components/HowItWorksAndFaq';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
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

const STORAGE_CONFIG_KEY = 'bakery_demo_config_v2';
const STORAGE_CART_KEY = 'bakery_demo_cart_v2';

function loadConfig(): StoreConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_STORE_CONFIG;
    return { ...DEFAULT_STORE_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STORE_CONFIG;
  }
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [config, setConfig] = useState<StoreConfig>(loadConfig);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCart);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [orderDetails, setOrderDetails] = useState<OrderDetails>(() => ({
    customerName: '',
    fulfillment: 'delivery',
    date: toIsoDate(
      getEarliestValidDate(
        loadConfig().minPrepDays,
        loadConfig().closedWeekdays
      )
    ),
    note: '',
  }));

  useEffect(() => {
    document.documentElement.dataset.palette = config.palette;
    document.title = `${config.name} — منيو كيك وطلبات واتساب`;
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

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 1900);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultSize = item.sizes[0];
    const defaultFlavor = item.flavors[0];
    setCartItems((prev) => {
      const existing = prev.find(
        (ci) =>
          ci.itemId === item.id &&
          ci.sizeLabel === defaultSize.label &&
          ci.flavor === defaultFlavor &&
          !ci.inscription
      );
      if (existing) {
        return prev.map((ci) =>
          ci.cartId === existing.cartId
            ? { ...ci, quantity: ci.quantity + 1 }
            : ci
        );
      }
      return [
        ...prev,
        {
          cartId: `${item.id}-default-${Date.now()}`,
          itemId: item.id,
          name: item.name,
          image: item.image,
          sizeLabel: defaultSize.label,
          flavor: defaultFlavor,
          inscription: '',
          quantity: 1,
          unitPrice: item.basePrice,
        },
      ];
    });
    notify(`أُضيفت «${item.name}»`);
  };

  const handleAdjustItemQty = (itemId: string, delta: number) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((ci) => ci.itemId === itemId);
      if (idx === -1) return prev;
      const next = [...prev];
      const updatedQty = next[idx].quantity + delta;
      if (updatedQty <= 0) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], quantity: updatedQty };
      }
      return next;
    });
  };

  const handleAddCustomToCart = (newItem: CartItem) => {
    setCartItems((prev) => [...prev, newItem]);
    notify(`أُضيفت «${newItem.name}»`);
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleSaveConfig = (next: StoreConfig) => {
    setConfig(next);
    setOrderDetails((prev) => ({
      ...prev,
      date: toIsoDate(getEarliestValidDate(next.minPrepDays, next.closedWeekdays)),
    }));
    notify('تم التحديث');
  };

  const featuredItem =
    MENU_ITEMS.find((item) => item.id === 'raspberry-rose-cake') ??
    MENU_ITEMS[0];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar
        storeName={config.name}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection config={config} featuredItem={featuredItem} />

        <MenuSection
          items={MENU_ITEMS}
          cartItems={cartItems}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onQuickAdd={handleQuickAdd}
          onAdjustItemQty={handleAdjustItemQty}
          onOpenOptions={setSelectedItem}
        />

        <HowItWorksAndFaq />
      </main>

      <StoreFooter
        config={config}
        onOpenCustomize={() => setIsCustomizeOpen(true)}
      />

      <ProductModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddCustomToCart}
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

      {cartCount > 0 && !isCartOpen && !selectedItem && !isCustomizeOpen && (
        <div className="fixed inset-x-4 bottom-4 z-20 sm:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-sage px-4 text-sm font-semibold text-white shadow-lg cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">عرض السلة ({cartCount})</span>
            </span>
            <span className="tabular-nums">{formatJod(cartTotal)}</span>
          </button>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-soft-fade fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-medium text-white shadow-lg sm:bottom-6"
        >
          <Check className="h-3.5 w-3.5 text-[#A8C6AE]" aria-hidden="true" />
          <span className="whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}

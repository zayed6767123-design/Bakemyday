import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CustomizeModal } from './components/CustomizeModal';
import { HeroSection } from './components/HeroSection';
import { HowItWorksAndFaq } from './components/HowItWorksAndFaq';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { StoreFooter } from './components/StoreFooter';
import { DEFAULT_STORE_CONFIG } from './data/menu';
import { getNichePreset, isValidNiche } from './data/niches';
import type {
  CartItem,
  MenuCategory,
  MenuItem,
  OrderDetails,
  StoreConfig,
} from './types/bakery';
import { getStoreCartKey } from './utils/previews';
import { parseUrlBootState, type UrlBootState } from './utils/shareLink';
import {
  applyThemeToDocument,
  isValidFontKey,
  isValidPaletteKey,
  resolveThemeColors,
} from './utils/theme';
import { formatJod, getEarliestValidDate, toIsoDate } from './utils/whatsapp';

const STORAGE_CONFIG_KEY = 'bakery_caramel_config_v7';

function normalizeLoadedConfig(raw: Partial<StoreConfig>): StoreConfig {
  const merged = { ...DEFAULT_STORE_CONFIG, ...raw };
  const palette = isValidPaletteKey(merged.palette)
    ? merged.palette
    : DEFAULT_STORE_CONFIG.palette;
  const displayFont = isValidFontKey(merged.displayFont)
    ? merged.displayFont
    : DEFAULT_STORE_CONFIG.displayFont;
  const bodyFont = isValidFontKey(merged.bodyFont)
    ? merged.bodyFont
    : DEFAULT_STORE_CONFIG.bodyFont;
  const niche = isValidNiche(merged.niche)
    ? merged.niche
    : DEFAULT_STORE_CONFIG.niche;
  return {
    ...merged,
    instagramHandle: '',
    palette,
    displayFont,
    bodyFont,
    niche,
    photoTone: 'auto',
    customColors: resolveThemeColors(palette, merged.customColors),
  };
}

function loadConfig(boot: UrlBootState): StoreConfig {
  if (boot.hasSharedConfig) {
    return normalizeLoadedConfig(boot.sharedConfig);
  }

  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_STORE_CONFIG;
    return normalizeLoadedConfig(JSON.parse(raw));
  } catch {
    return DEFAULT_STORE_CONFIG;
  }
}

function loadCart(cartKey: string): CartItem[] {
  try {
    const raw = localStorage.getItem(cartKey);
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
  const [urlBoot] = useState<UrlBootState>(parseUrlBootState);
  const [config, setConfig] = useState<StoreConfig>(() => loadConfig(urlBoot));
  const resolvedColors = useMemo(
    () => resolveThemeColors(config.palette, config.customColors),
    [config.palette, config.customColors]
  );
  const activePreset = useMemo(
    () => getNichePreset(config.niche, resolvedColors),
    [config.niche, resolvedColors]
  );
  const storeCartKey = useMemo(
    () => getStoreCartKey(config),
    [config.niche, config.name, config.whatsappNumber]
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadCart(getStoreCartKey(loadConfig(urlBoot)))
  );
  const prevCartKeyRef = useRef(storeCartKey);
  useEffect(() => {
    if (prevCartKeyRef.current === storeCartKey) return;
    prevCartKeyRef.current = storeCartKey;
    setCartItems(loadCart(storeCartKey));
  }, [storeCartKey]);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(
    () => getNichePreset(config.niche, resolvedColors).categories[0]?.id ?? 'cakes'
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [isPreviewingClient, setIsPreviewingClient] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  const [orderDetails, setOrderDetails] = useState<OrderDetails>(() => ({
    customerName: '',
    date: toIsoDate(
      getEarliestValidDate(config.minPrepDays, config.closedWeekdays)
    ),
  }));

  useEffect(() => {
    applyThemeToDocument(resolvedColors, config.displayFont, config.bodyFont);
    document.documentElement.dataset.palette = config.palette;
    document.title = `${config.name} — منيو وطلبات واتساب`;
    // Keep client share links read-only so opening one never wipes studio drafts
    if (!urlBoot.hasSharedConfig || urlBoot.isEditMode) {
      try {
        localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
      } catch {
        // ignore
      }
    }
  }, [config, resolvedColors, urlBoot.hasSharedConfig, urlBoot.isEditMode]);

  useEffect(() => {
    try {
      localStorage.setItem(storeCartKey, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems, storeCartKey]);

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

  const handleSaveConfig = useCallback((next: StoreConfig) => {
    setConfig((prev) => {
      if (prev.niche !== next.niche) {
        const nextPreset = getNichePreset(next.niche);
        setActiveCategory(nextPreset.categories[0]?.id ?? '');
        setCartItems([]);
      }
      return next;
    });
    setOrderDetails((prev) => ({
      ...prev,
      date: toIsoDate(getEarliestValidDate(next.minPrepDays, next.closedWeekdays)),
    }));
    notify('تم تحديث بيانات المحل');
  }, []);

  const handlePreviewAsClient = useCallback((next: StoreConfig) => {
    setConfig((prev) => {
      if (prev.niche !== next.niche) {
        const nextPreset = getNichePreset(next.niche);
        setActiveCategory(nextPreset.categories[0]?.id ?? '');
        setCartItems([]);
      }
      return next;
    });
    setOrderDetails((prev) => ({
      ...prev,
      date: toIsoDate(getEarliestValidDate(next.minPrepDays, next.closedWeekdays)),
    }));
    setIsPreviewingClient(true);
    notify('أنت الآن تشوف المتجر مثل الزبون تماماً');
  }, []);

  const handleOpenCart = useCallback(() => setIsCartOpen(true), []);
  const handleCloseCart = useCallback(() => setIsCartOpen(false), []);
  const handleOpenCustomize = useCallback(() => setIsCustomizeOpen(true), []);
  const handleCloseCustomize = useCallback(() => setIsCustomizeOpen(false), []);
  const handleClearCart = useCallback(() => setCartItems([]), []);
  const handleUpdateDetails = useCallback(
    (patch: Partial<OrderDetails>) =>
      setOrderDetails((prev) => ({ ...prev, ...patch })),
    []
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar
        config={config}
        cartCount={cartCount}
        onOpenCart={handleOpenCart}
      />

      <main>
        <HeroSection
          config={config}
          preset={activePreset}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          isPaused={isCartOpen || isCustomizeOpen}
        />

        <MenuSection
          config={config}
          preset={activePreset}
          cartItems={cartItems}
          activeCategory={activeCategory}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
        />

        <HowItWorksAndFaq config={config} />
      </main>

      <StoreFooter
        config={config}
        showCustomize={urlBoot.isEditMode && !isPreviewingClient}
        onOpenCustomize={handleOpenCustomize}
      />

      <CartDrawer
        isOpen={isCartOpen}
        config={config}
        items={cartItems}
        orderDetails={orderDetails}
        onClose={handleCloseCart}
        onUpdateDetails={handleUpdateDetails}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {urlBoot.isEditMode && (
        <CustomizeModal
          isOpen={isCustomizeOpen}
          config={config}
          onClose={handleCloseCustomize}
          onSave={handleSaveConfig}
          onPreviewAsClient={handlePreviewAsClient}
        />
      )}

      {/* Private studio button (visible ONLY in edit mode, hidden in client view) */}
      {urlBoot.isEditMode && !isPreviewingClient && !isCartOpen && !isCustomizeOpen && (
        <button
          type="button"
          onClick={handleOpenCustomize}
          className={`fixed left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-line bg-espresso px-4 py-2.5 text-xs font-semibold text-canvas shadow-lg transition-colors hover:bg-caramel cursor-pointer sm:bottom-5 ${
            cartCount > 0 ? 'bottom-20' : 'bottom-4'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>تخصيص ونسخ رابط</span>
        </button>
      )}

      {/* Discreet exit pill only when previewing client view from edit mode */}
      {urlBoot.isEditMode && isPreviewingClient && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsPreviewingClient(false)}
          className={`fixed left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-[11px] font-semibold text-ink shadow-md hover:bg-sand cursor-pointer sm:bottom-5 ${
            cartCount > 0 ? 'bottom-20' : 'bottom-4'
          }`}
        >
          <span>إنهاء معاينة الزبون</span>
        </button>
      )}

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

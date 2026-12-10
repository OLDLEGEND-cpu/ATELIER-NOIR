"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, Product } from "@/types";
import { CartDrawer } from "@/components/shopping/CartDrawer";
import { QuickViewModal } from "@/components/products/QuickViewModal";

const CART_STORAGE_KEY = "atelier-noir-cart-v1";
const WISHLIST_STORAGE_KEY = "atelier-noir-wishlist-v1";

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlistIds: string[];
  isHydrated: boolean;
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, finish: string, quantity?: number) => void;
  removeFromCart: (productId: string, finish: string) => void;
  updateQuantity: (productId: string, finish: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toast: ToastMessage | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Hydrate from localStorage on mount to prevent SSR/client mismatch
  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) {
          setWishlistIds(parsed);
        }
      }
    } catch {
      // Ignore malformed storage entries
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds, isHydrated]);

  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);
  const openQuickView = useCallback(
    (product: Product) => setQuickViewProduct(product),
    []
  );
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const addToCart = useCallback(
    (product: Product, finish: string, quantity = 1) => {
      const chosenFinish = finish || product.finishes[0]?.name || "Standard";
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id && item.finish === chosenFinish
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.images[0],
            finish: chosenFinish,
            quantity,
            sku: product.sku,
          },
        ];
      });
      setIsCartDrawerOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((productId: string, finish: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.finish === finish)
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, finish: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, finish);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.finish === finish
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(
            productName
              ? `Removed ${productName} from wishlist`
              : "Removed from wishlist"
          );
          return prev.filter((id) => id !== productId);
        } else {
          showToast(
            productName
              ? `Saved ${productName} to wishlist`
              : "Saved to wishlist"
          );
          return [...prev, productId];
        }
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlistIds.length;

  const dismissToast = useCallback(() => setToast(null), []);

  const value = useMemo(
    () => ({
      cart,
      wishlistIds,
      isHydrated,
      cartCount,
      cartSubtotal,
      wishlistCount,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      quickViewProduct,
      openQuickView,
      closeQuickView,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist,
      toast,
      dismissToast,
    }),
    [
      cart,
      wishlistIds,
      isHydrated,
      cartCount,
      cartSubtotal,
      wishlistCount,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      quickViewProduct,
      openQuickView,
      closeQuickView,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist,
      toast,
      dismissToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <CartDrawer />
      <QuickViewModal />
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-4 border border-stone bg-charcoal px-5 py-3.5 text-sm text-ivory shadow-lg transition-all"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="text-xs uppercase tracking-widest text-stone hover:text-ivory"
            aria-label="Dismiss notification"
          >
            Close
          </button>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}

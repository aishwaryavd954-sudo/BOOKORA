import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Book, CartItem, DemoUser, OrderRecord, ToastMessage } from '../types';
import { BOOKS } from '../data/books';

const STORAGE_KEYS = {
  CART: 'bookora_cart_v1',
  WISHLIST: 'bookora_wishlist_v1',
  ORDERS: 'bookora_orders_v1',
  NEWSLETTER: 'bookora_newsletter_v1',
  BANNER_DISMISSED: 'bookora_banner_dismissed_v1',
  DEMO_USER: 'bookora_demo_profile_v1',
};

interface ShopContextValue {
  books: Book[];
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  cartSavings: number;
  shippingFee: number;
  cartTotal: number;
  freeShippingThreshold: number;
  toasts: ToastMessage[];
  bannerDismissed: boolean;
  newsletterSubscribed: boolean;
  demoUser: DemoUser | null;
  addToCart: (bookId: string, quantity?: number) => void;
  removeFromCart: (bookId: string) => void;
  updateCartQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (bookId: string) => void;
  isInWishlist: (bookId: string) => boolean;
  moveWishlistToCart: (bookId: string) => void;
  placeDemoOrder: (payload: Omit<OrderRecord, 'id' | 'createdAt' | 'items' | 'subtotal' | 'discount' | 'shipping' | 'total'>) => OrderRecord;
  dismissBanner: () => void;
  subscribeNewsletter: (email: string) => void;
  signInDemo: (fullName: string, email: string) => void;
  signOutDemo: () => void;
  pushToast: (message: string, type?: ToastMessage['type'], actionLabel?: string, actionTo?: string) => void;
  dismissToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 79;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(STORAGE_KEYS.WISHLIST, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []));
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.BANNER_DISMISSED, false)
  );
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.NEWSLETTER, false)
  );
  // Demo profile stores ONLY non-sensitive display name and email (never passwords).
  const [demoUser, setDemoUser] = useState<DemoUser | null>(() =>
    readStorage<DemoUser | null>(STORAGE_KEYS.DEMO_USER, null)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.BANNER_DISMISSED, bannerDismissed);
  }, [bannerDismissed]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.NEWSLETTER, newsletterSubscribed);
  }, [newsletterSubscribed]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.DEMO_USER, demoUser);
  }, [demoUser]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success', actionLabel?: string, actionTo?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type, actionLabel, actionTo }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const addToCart = useCallback(
    (bookId: string, quantity = 1) => {
      const book = BOOKS.find((b) => b.id === bookId);
      if (!book) return;
      const safeQty = Math.max(1, Math.min(quantity, book.stock));
      setCart((prev) => {
        const existing = prev.find((item) => item.bookId === bookId);
        if (existing) {
          return prev.map((item) =>
            item.bookId === bookId
              ? { ...item, quantity: Math.min(item.quantity + safeQty, book.stock) }
              : item
          );
        }
        return [...prev, { bookId, quantity: safeQty }];
      });
      pushToast(`Added "${book.title}" to cart`, 'success', 'View Cart', '/cart');
    },
    [pushToast]
  );

  const removeFromCart = useCallback(
    (bookId: string) => {
      const book = BOOKS.find((b) => b.id === bookId);
      setCart((prev) => prev.filter((item) => item.bookId !== bookId));
      if (book) {
        pushToast(`Removed "${book.title}" from cart`, 'info');
      }
    },
    [pushToast]
  );

  const updateCartQuantity = useCallback((bookId: string, quantity: number) => {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.bookId !== bookId));
      return;
    }
    const clamped = Math.min(quantity, book.stock);
    setCart((prev) =>
      prev.map((item) => (item.bookId === bookId ? { ...item, quantity: clamped } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (bookId: string) => {
      const book = BOOKS.find((b) => b.id === bookId);
      if (!book) return;
      setWishlist((prev) => {
        const exists = prev.includes(bookId);
        if (exists) {
          pushToast(`Removed "${book.title}" from wishlist`, 'info');
          return prev.filter((id) => id !== bookId);
        }
        pushToast(`Saved "${book.title}" to wishlist`, 'success', 'Wishlist', '/wishlist');
        return [...prev, bookId];
      });
    },
    [pushToast]
  );

  const isInWishlist = useCallback((bookId: string) => wishlist.includes(bookId), [wishlist]);

  const moveWishlistToCart = useCallback(
    (bookId: string) => {
      const book = BOOKS.find((b) => b.id === bookId);
      if (!book) return;
      setWishlist((prev) => prev.filter((id) => id !== bookId));
      setCart((prev) => {
        const existing = prev.find((item) => item.bookId === bookId);
        if (existing) {
          return prev.map((item) =>
            item.bookId === bookId
              ? { ...item, quantity: Math.min(item.quantity + 1, book.stock) }
              : item
          );
        }
        return [...prev, { bookId, quantity: 1 }];
      });
      pushToast(`Moved "${book.title}" to cart`, 'success', 'View Cart', '/cart');
    },
    [pushToast]
  );

  const cartSummary = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let mrpTotal = 0;

    for (const item of cart) {
      const book = BOOKS.find((b) => b.id === item.bookId);
      if (!book) continue;
      count += item.quantity;
      subtotal += book.price * item.quantity;
      mrpTotal += book.originalPrice * item.quantity;
    }

    const savings = Math.max(0, mrpTotal - subtotal);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shipping;

    return { count, subtotal, mrpTotal, savings, shipping, total };
  }, [cart]);

  const placeDemoOrder = useCallback(
    (
      payload: Omit<
        OrderRecord,
        'id' | 'createdAt' | 'items' | 'subtotal' | 'discount' | 'shipping' | 'total'
      >
    ): OrderRecord => {
      const orderItems = cart
        .map((item) => {
          const book = BOOKS.find((b) => b.id === item.bookId);
          if (!book) return null;
          return {
            bookId: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            quantity: item.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const orderNumber = `BK-${Math.floor(100000 + Math.random() * 900000)}`;
      const record: OrderRecord = {
        id: orderNumber,
        createdAt: new Date().toISOString(),
        ...payload,
        items: orderItems,
        subtotal: cartSummary.subtotal,
        discount: cartSummary.savings,
        shipping: cartSummary.shipping,
        total: cartSummary.total,
      };

      setOrders((prev) => [record, ...prev]);
      setCart([]);
      pushToast(`Demo order ${orderNumber} placed successfully`, 'success');
      return record;
    },
    [cart, cartSummary, pushToast]
  );

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
  }, []);

  const subscribeNewsletter = useCallback(
    (_email: string) => {
      setNewsletterSubscribed(true);
      pushToast('Subscribed to the BOOKORA reading letter', 'success');
    },
    [pushToast]
  );

  const signInDemo = useCallback(
    (fullName: string, email: string) => {
      setDemoUser({
        fullName: fullName.trim() || 'Reader',
        email: email.trim(),
        signedInAt: new Date().toISOString(),
      });
      pushToast(`Signed in to demo profile as ${fullName.trim() || 'Reader'}`, 'success');
    },
    [pushToast]
  );

  const signOutDemo = useCallback(() => {
    setDemoUser(null);
    pushToast('Signed out of demo profile', 'info');
  }, [pushToast]);

  const value: ShopContextValue = useMemo(
    () => ({
      books: BOOKS,
      cart,
      wishlist,
      orders,
      cartCount: cartSummary.count,
      wishlistCount: wishlist.length,
      cartSubtotal: cartSummary.subtotal,
      cartMrpTotal: cartSummary.mrpTotal,
      cartSavings: cartSummary.savings,
      shippingFee: cartSummary.shipping,
      cartTotal: cartSummary.total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      toasts,
      bannerDismissed,
      newsletterSubscribed,
      demoUser,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      moveWishlistToCart,
      placeDemoOrder,
      dismissBanner,
      subscribeNewsletter,
      signInDemo,
      signOutDemo,
      pushToast,
      dismissToast,
    }),
    [
      cart,
      wishlist,
      orders,
      cartSummary,
      toasts,
      bannerDismissed,
      newsletterSubscribed,
      demoUser,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      moveWishlistToCart,
      placeDemoOrder,
      dismissBanner,
      subscribeNewsletter,
      signInDemo,
      signOutDemo,
      pushToast,
      dismissToast,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return ctx;
}

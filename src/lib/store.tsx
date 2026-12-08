import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { productBySlug, priceForSize, type Size } from "@/data/catalog";

export interface CartItem {
  slug: string;
  size: Size;
  qty: number;
}

export interface ToastItem {
  id: number;
  message: string;
}

interface StoreValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (slug: string, size?: Size, qty?: number, openCart?: boolean) => void;
  updateQty: (slug: string, size: Size, qty: number) => void;
  removeItem: (slug: string, size: Size) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toasts: ToastItem[];
  notify: (message: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);
const CART_KEY = "lver-cart-v1";
const WISH_KEY = "lver-wishlist-v1";
const MAX_QTY = 20;
const SIZES: Size[] = ["standard", "deluxe", "premium"];

function load(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persist(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — cart still works for this session */
  }
}

function readCart(): CartItem[] {
  const saved = load(CART_KEY);
  if (!Array.isArray(saved)) return [];
  const items: CartItem[] = [];
  for (const entry of saved) {
    if (!entry || typeof entry !== "object") continue;
    const { slug, size, qty } = entry as Partial<CartItem>;
    if (typeof slug !== "string" || !productBySlug(slug)) continue;
    if (!size || !SIZES.includes(size)) continue;
    const amount = Math.floor(Number(qty));
    if (!Number.isFinite(amount) || amount < 1) continue;
    items.push({ slug, size, qty: Math.min(MAX_QTY, amount) });
  }
  return items;
}

function readWishlist(): string[] {
  const saved = load(WISH_KEY);
  if (!Array.isArray(saved)) return [];
  return saved.filter((slug): slug is string => typeof slug === "string" && !!productBySlug(slug));
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);
  const [wishlist, setWishlist] = useState<string[]>(readWishlist);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastId = useRef(0);

  useEffect(() => persist(CART_KEY, items), [items]);
  useEffect(() => persist(WISH_KEY, wishlist), [wishlist]);

  const notify = useCallback((message: string) => {
    const id = ++toastId.current;
    setToasts((list) => [...list.slice(-2), { id, message }]);
    window.setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3000);
  }, []);

  const addItem = useCallback(
    (slug: string, size: Size = "standard", qty = 1, openCart = false) => {
      const product = productBySlug(slug);
      if (!product) return;
      setItems((prev) => {
        const index = prev.findIndex((item) => item.slug === slug && item.size === size);
        if (index === -1) return [...prev, { slug, size, qty: Math.min(MAX_QTY, qty) }];
        const next = [...prev];
        next[index] = { ...next[index], qty: Math.min(MAX_QTY, next[index].qty + qty) };
        return next;
      });
      notify(`${product.name} added to your cart`);
      if (openCart) setCartOpen(true);
    },
    [notify],
  );

  const updateQty = useCallback((slug: string, size: Size, qty: number) => {
    setItems((prev) =>
      qty < 1
        ? prev.filter((item) => !(item.slug === slug && item.size === size))
        : prev.map((item) =>
            item.slug === slug && item.size === size ? { ...item, qty: Math.min(MAX_QTY, qty) } : item,
          ),
    );
  }, []);

  const removeItem = useCallback((slug: string, size: Size) => {
    setItems((prev) => prev.filter((item) => !(item.slug === slug && item.size === size)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      const product = productBySlug(slug);
      if (!product) return;
      const exists = wishlist.includes(slug);
      setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
      notify(exists ? `${product.name} removed from wishlist` : `${product.name} saved to your wishlist`);
    },
    [wishlist, notify],
  );

  const { count, subtotal } = useMemo(() => {
    let total = 0;
    let units = 0;
    for (const item of items) {
      const product = productBySlug(item.slug);
      if (!product) continue;
      total += priceForSize(product.price, item.size) * item.qty;
      units += item.qty;
    }
    return { count: units, subtotal: total };
  }, [items]);

  const value = useMemo<StoreValue>(
    () => ({
      items,
      count,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      wishlist,
      toggleWishlist,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      toasts,
      notify,
    }),
    [
      items,
      count,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      wishlist,
      toggleWishlist,
      cartOpen,
      searchOpen,
      toasts,
      notify,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

/** Prevents the page behind an overlay from scrolling. */
export function useLockBody(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);
}

/** Calls handler when Escape is pressed while the overlay is open. */
export function useEscape(active: boolean, handler: () => void) {
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handler();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, handler]);
}

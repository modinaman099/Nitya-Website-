"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/products";
import { addLine, itemCount, removeLine, setQty, validLines, type CartLine } from "@/lib/cart";

const CART_KEY = "mh-cart-v1";
const WISH_KEY = "mh-wishlist-v1";

export const priceOf = (slug: string, variantId: string) =>
  getProduct(slug)?.variants.find((v) => v.id === variantId)?.price;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback; // private mode, blocked storage or corrupt JSON
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the session still works, it just won't persist */
  }
}

type Store = {
  ready: boolean; // false until localStorage has been read (avoids hydration mismatch)
  lines: CartLine[];
  count: number;
  add: (slug: string, variantId: string, qty?: number) => void;
  update: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (slug: string) => void;
  isWished: (slug: string) => boolean;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  notice: string; // read out by a polite live region
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const load = () => {
      setLines(validLines(read<CartLine[]>(CART_KEY, []), priceOf));
      setWishlist(read<string[]>(WISH_KEY, []).filter((s) => getProduct(s)));
    };
    load();
    setReady(true);
    // Keep tabs in sync.
    const onStorage = (e: StorageEvent) => (e.key === CART_KEY || e.key === WISH_KEY) && load();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => { if (ready) write(CART_KEY, lines); }, [lines, ready]);
  useEffect(() => { if (ready) write(WISH_KEY, wishlist); }, [wishlist, ready]);

  const add = useCallback((slug: string, variantId: string, qty = 1) => {
    setLines((l) => addLine(l, slug, variantId, qty));
    setNotice(`${getProduct(slug)?.name ?? "Item"} added to your bag.`);
    setCartOpen(true);
  }, []);
  const update = useCallback((slug: string, variantId: string, qty: number) => setLines((l) => setQty(l, slug, variantId, qty)), []);
  const remove = useCallback((slug: string, variantId: string) => {
    setLines((l) => removeLine(l, slug, variantId));
    setNotice(`${getProduct(slug)?.name ?? "Item"} removed from your bag.`);
  }, []);
  const clear = useCallback(() => setLines([]), []);
  const toggleWish = useCallback((slug: string) => {
    setWishlist((w) => {
      const has = w.includes(slug);
      setNotice(`${getProduct(slug)?.name ?? "Item"} ${has ? "removed from" : "saved to"} your wishlist.`);
      return has ? w.filter((s) => s !== slug) : [...w, slug];
    });
  }, []);

  const value = useMemo<Store>(
    () => ({
      ready, lines, count: itemCount(lines), add, update, remove, clear,
      wishlist, toggleWish, isWished: (s) => wishlist.includes(s),
      cartOpen, setCartOpen, notice,
    }),
    [ready, lines, add, update, remove, clear, wishlist, toggleWish, cartOpen, notice],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <p className="visually-hidden" role="status" aria-live="polite">{notice}</p>
    </Ctx.Provider>
  );
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside <StoreProvider>");
  return s;
}

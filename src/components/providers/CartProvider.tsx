"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";

/*
 * Minimal client-side cart: item counts persisted to localStorage so the
 * header badge survives reloads. Checkout (phone number + GCash) comes later.
 */
type CartItems = Record<string, number>;

const STORAGE_KEY = "vb-cart";
const EMPTY: CartItems = {};
const listeners = new Set<() => void>();
let cache: CartItems | null = null;

function read(): CartItems {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
    cache = parsed && typeof parsed === "object" ? (parsed as CartItems) : {};
  } catch {
    cache = {};
  }
  return cache;
}

function write(next: CartItems) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: keep the in-memory cart */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

interface CartContextValue {
  count: number;
  add: (id: string, name: string) => void;
  /** Latest polite announcement for screen readers. */
  announcement: string;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [announcement, setAnnouncement] = useState("");
  const count = Object.values(items).reduce((sum, n) => sum + n, 0);

  const add = useCallback((id: string, name: string) => {
    const current = read();
    const next = { ...current, [id]: (current[id] ?? 0) + 1 };
    write(next);
    const total = Object.values(next).reduce((sum, n) => sum + n, 0);
    setAnnouncement(`${name} added to cart. ${total} ${total === 1 ? "item" : "items"} in cart.`);
  }, []);

  const value = useMemo(() => ({ count, add, announcement }), [count, add, announcement]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

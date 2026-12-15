"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { perfumeBySlug } from "@/lib/catalog";

type Panel = "search" | "favorites" | "cart" | "menu";
type ShopData = { cart: Record<string, number>; favorites: string[] };
const empty: ShopData = { cart: {}, favorites: [] };
const key = "noir-essence-shop";
const emptySnapshot = JSON.stringify(empty);
let memory = emptySnapshot;

function read() {
  try {
    return localStorage.getItem(key) ?? emptySnapshot;
  } catch {
    return memory;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener(key, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(key, listener);
    window.removeEventListener("storage", listener);
  };
}

function parse(snapshot: string): ShopData {
  try {
    const data = JSON.parse(snapshot);
    const cart = Object.fromEntries(Object.entries(data.cart ?? {}).filter(
      ([slug, quantity]) => perfumeBySlug.has(slug) && typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0 && quantity <= 20
    )) as ShopData["cart"];
    const favorites = Array.isArray(data.favorites) ? [...new Set<string>(data.favorites.filter((slug: string) => perfumeBySlug.has(slug)))] : [];
    return { cart, favorites };
  } catch {
    return empty;
  }
}

function update(change: (current: ShopData) => ShopData) {
  memory = JSON.stringify(change(parse(read())));
  try {
    localStorage.setItem(key, memory);
  } catch {
    // The current session still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(key));
}

function useShopState() {
  const snapshot = useSyncExternalStore(subscribe, read, () => emptySnapshot);
  const data = useMemo(() => parse(snapshot), [snapshot]);
  const [panel, setPanel] = useState<Panel | null>(null);
  const lines = Object.entries(data.cart).flatMap(([slug, quantity]) => {
    const perfume = perfumeBySlug.get(slug);
    return perfume ? [{ perfume, quantity }] : [];
  });
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const total = lines.reduce((sum, line) => sum + line.perfume.price * line.quantity, 0);

  return {
    ...data, lines, count, total, panel, setPanel,
    toggleFavorite(slug: string) {
      update((current) => ({
        ...current,
        favorites: current.favorites.includes(slug) ? current.favorites.filter((id) => id !== slug) : [...current.favorites, slug],
      }));
    },
    add(slug: string, quantity = 1) {
      update((current) => ({ ...current, cart: { ...current.cart, [slug]: Math.min((current.cart[slug] ?? 0) + quantity, 20) } }));
      setPanel("cart");
    },
    setQuantity(slug: string, quantity: number) {
      update((current) => {
        const cart = { ...current.cart };
        if (quantity <= 0) delete cart[slug];
        else cart[slug] = Math.min(quantity, 20);
        return { ...current, cart };
      });
    },
    clearCart() {
      update((current) => ({ ...current, cart: {} }));
    },
  };
}

const ShopContext = createContext<ReturnType<typeof useShopState> | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const shop = useShopState();
  return <ShopContext.Provider value={shop}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("ShopProvider is required");
  return shop;
}

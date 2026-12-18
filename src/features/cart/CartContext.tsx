"use client";

import {
  cartItemCount,
  cartLineKey,
  cartSavings,
  cartSchema,
  cartSubtotal,
  emptyCart,
  type Cart,
  type CartLine,
} from "@/features/cart/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "ln1-cart-v1";

export type AddCartItemInput = Omit<CartLine, "quantity"> & {
  quantity?: number;
};

type CartContextValue = {
  cart: Cart;
  ready: boolean;
  itemCount: number;
  subtotal: number;
  savings: number;
  drawerOpen: boolean;
  lastAddedId: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (input: AddCartItemInput) => void;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart(): Cart {
  if (typeof window === "undefined") return emptyCart;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyCart;
    const parsed = cartSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : emptyCart;
  } catch {
    return emptyCart;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(emptyCart);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  useEffect(() => {
    setCart(readStoredCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* ignore quota */
    }
  }, [cart, ready]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addItem = useCallback((input: AddCartItemInput) => {
    const quantity = input.quantity ?? 1;
    const key = cartLineKey(input);
    setCart((prev) => {
      const existing = prev.lines.find((line) => cartLineKey(line) === key);
      if (existing) {
        return {
          ...prev,
          lines: prev.lines.map((line) =>
            cartLineKey(line) === key
              ? { ...line, quantity: line.quantity + quantity }
              : line,
          ),
        };
      }
      const next: CartLine = { ...input, quantity };
      return { ...prev, lines: [...prev.lines, next] };
    });
    setLastAddedId(key);
    setDrawerOpen(true);
  }, []);

  const setQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      const key = `${productId}::${variantId}`;
      setCart((prev) => {
        if (quantity <= 0) {
          return {
            ...prev,
            lines: prev.lines.filter((line) => cartLineKey(line) !== key),
          };
        }
        return {
          ...prev,
          lines: prev.lines.map((line) =>
            cartLineKey(line) === key ? { ...line, quantity } : line,
          ),
        };
      });
    },
    [],
  );

  const removeItem = useCallback((productId: string, variantId: string) => {
    const key = `${productId}::${variantId}`;
    setCart((prev) => ({
      ...prev,
      lines: prev.lines.filter((line) => cartLineKey(line) !== key),
    }));
  }, []);

  const clearCart = useCallback(() => setCart(emptyCart), []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      ready,
      itemCount: cartItemCount(cart),
      subtotal: cartSubtotal(cart),
      savings: cartSavings(cart),
      drawerOpen,
      lastAddedId,
      openDrawer,
      closeDrawer,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [
      cart,
      ready,
      drawerOpen,
      lastAddedId,
      openDrawer,
      closeDrawer,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return ctx;
}

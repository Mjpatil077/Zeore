"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products } from "@/lib/catalog";
import { useAuth } from "@/components/auth-provider";

type CartItem = {
  productId: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (productId: string) => void;
  updateItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    if (loading) {
      return;
    }

    let cancelled = false;

    async function loadCart() {
      if (!user) {
        if (!cancelled) {
          setItems([]);
        }
        return;
      }

      setItems([]);

      const response = await fetch("/api/cart", {
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok || cancelled) {
        if (!cancelled) {
          setItems([]);
        }
        return;
      }

      const data = (await response.json()) as { items: CartItem[] };
      if (!cancelled) {
        setItems(data.items ?? []);
      }
    }

    void loadCart();

    return () => {
      cancelled = true;
    };
  }, [loading, user]);

  async function persistCart(nextItems: CartItem[], previousItems: CartItem[]) {
    if (!user) {
      return;
    }

    setItems(nextItems);

    const response = await fetch("/api/cart", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ items: nextItems }),
    });

    if (!response.ok) {
      setItems(previousItems);
    }
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        addItem(productId: string) {
          if (!user) {
            return;
          }

          const existing = items.find((item) => item.productId === productId);
          const nextItems = existing
            ? items.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              )
            : [...items, { productId, quantity: 1 }];

          void persistCart(nextItems, items);
        },
        updateItem(productId: string, quantity: number) {
          if (!user) {
            return;
          }

          const nextItems = items.flatMap((item) => {
            if (item.productId !== productId) {
              return [item];
            }

            if (quantity <= 0) {
              return [];
            }

            return [{ ...item, quantity }];
          });

          void persistCart(nextItems, items);
        },
        removeItem(productId: string) {
          if (!user) {
            return;
          }

          const nextItems = items.filter((item) => item.productId !== productId);
          void persistCart(nextItems, items);
        },
        clearCart() {
          if (!user) {
            setItems([]);
            return;
          }

          void persistCart([], items);
        },
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}

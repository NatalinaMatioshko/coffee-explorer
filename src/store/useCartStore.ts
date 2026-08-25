import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: number;
  title: string;
  type: "drink" | "bean";
  price: number;
  size: number;
  quantity: number;
  image?: string;
};

type CartItemKey = Pick<CartItem, "id" | "type" | "size">;

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (key: CartItemKey) => void;
  setQuantity: (key: CartItemKey, quantity: number) => void;
  clearCart: () => void;
};

const sameItem = (a: CartItemKey, b: CartItemKey) =>
  a.id === b.id && a.type === b.type && a.size === b.size;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem(item) {
        const quantity = item.quantity ?? 1;
        const { items } = get();
        const existing = items.find((i) => sameItem(i, item));

        if (existing) {
          set({
            items: items.map((i) =>
              sameItem(i, item)
                ? { ...i, quantity: i.quantity + quantity }
                : i,
            ),
          });
          return;
        }

        set({
          items: [...items, { ...item, quantity }],
        });
      },

      removeItem(key) {
        set({
          items: get().items.filter((i) => !sameItem(i, key)),
        });
      },

      setQuantity(key, quantity) {
        if (quantity <= 0) {
          get().removeItem(key);
          return;
        }

        set({
          items: get().items.map((i) =>
            sameItem(i, key) ? { ...i, quantity } : i,
          ),
        });
      },

      clearCart() {
        set({ items: [] });
      },
    }),
    {
      name: "cart-store",
    },
  ),
);

export function selectCartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectCartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

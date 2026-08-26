import { create } from "zustand";
import * as cartApi from "../api/cartApi";
import * as ordersApi from "../api/ordersApi";
import { useAuthStore } from "./useAuthStore";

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
  loading: boolean;
  syncCart: () => Promise<void>;
  addItem: (
    item: Omit<CartItem, "quantity"> & { quantity?: number },
  ) => Promise<void>;
  removeItem: (key: CartItemKey) => Promise<void>;
  setQuantity: (key: CartItemKey, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  placeOrder: () => Promise<void>;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  loading: false,

  async syncCart() {
    if (!useAuthStore.getState().isAuth) {
      set({ items: [] });
      return;
    }
    set({ loading: true });
    try {
      const { items } = await cartApi.getCart();
      set({ items });
    } finally {
      set({ loading: false });
    }
  },

  async addItem(item) {
    const { isAuth, openAuthModal } = useAuthStore.getState();
    if (!isAuth) {
      openAuthModal("login");
      return;
    }
    const { items } = await cartApi.addCartItem(item);
    set({ items });
  },

  async removeItem(key) {
    const { isAuth, openAuthModal } = useAuthStore.getState();
    if (!isAuth) {
      openAuthModal("login");
      return;
    }
    const { items } = await cartApi.removeCartItem(key.type, key.id, key.size);
    set({ items });
  },

  async setQuantity(key, quantity) {
    const { isAuth, openAuthModal } = useAuthStore.getState();
    if (!isAuth) {
      openAuthModal("login");
      return;
    }
    const { items } = await cartApi.patchCartItem({ ...key, quantity });
    set({ items });
  },

  async clearCart() {
    const { isAuth, openAuthModal } = useAuthStore.getState();
    if (!isAuth) {
      openAuthModal("login");
      return;
    }
    const { items } = await cartApi.clearCartApi();
    set({ items });
  },

  async placeOrder() {
    const { isAuth, openAuthModal } = useAuthStore.getState();
    if (!isAuth) {
      openAuthModal("login");
      return;
    }
    await ordersApi.placeOrder();
    set({ items: [] });
  },
}));

export function selectCartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectCartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

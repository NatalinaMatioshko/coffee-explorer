import { create } from "zustand";
import * as favoritesApi from "../api/favoritesApi";
import { useAuthStore } from "./useAuthStore";

export type FavoriteItem = {
  id: number;
  title: string;
  type: "drink" | "bean";
};

type FavoritesState = {
  items: FavoriteItem[];
  loading: boolean;
  syncFavorites: () => Promise<void>;
  toggleFavorite: (item: FavoriteItem) => Promise<void>;
  isFavorite: (id: number, type: FavoriteItem["type"]) => boolean;
  clearFavorites: () => void;
};

const sameFavorite = (
  a: Pick<FavoriteItem, "id" | "type">,
  b: Pick<FavoriteItem, "id" | "type">,
) => a.id === b.id && a.type === b.type;

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  items: [],
  loading: false,

  async syncFavorites() {
    if (!useAuthStore.getState().isAuth) {
      set({ items: [] });
      return;
    }
    set({ loading: true });
    try {
      const items = await favoritesApi.getFavorites();
      set({ items });
    } finally {
      set({ loading: false });
    }
  },

  async toggleFavorite(item) {
    const { isAuth, openAuthModal } = useAuthStore.getState();
    if (!isAuth) {
      openAuthModal("login");
      return;
    }

    const exists = get().items.some((i) => sameFavorite(i, item));
    if (exists) {
      await favoritesApi.removeFavorite(item.type, item.id);
      set({
        items: get().items.filter((i) => !sameFavorite(i, item)),
      });
      return;
    }

    const created = await favoritesApi.addFavorite(item);
    set({ items: [...get().items, created] });
  },

  isFavorite(id, type) {
    return get().items.some((i) => sameFavorite(i, { id, type }));
  },

  clearFavorites() {
    set({ items: [] });
  },
}));

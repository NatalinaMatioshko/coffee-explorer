import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoriteItem = {
  id: number;
  title: string;
  type: "drink" | "bean";
};

type FavoritesState = {
  items: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: number, type: FavoriteItem["type"]) => boolean;
  clearFavorites: () => void;
};

const sameFavorite = (
  a: Pick<FavoriteItem, "id" | "type">,
  b: Pick<FavoriteItem, "id" | "type">,
) => a.id === b.id && a.type === b.type;

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],

      toggleFavorite(item) {
        const { items } = get();
        const exists = items.some((i) => sameFavorite(i, item));
        set({
          items: exists
            ? items.filter((i) => !sameFavorite(i, item))
            : [...items, item],
        });
      },

      isFavorite(id, type) {
        return get().items.some((i) => sameFavorite(i, { id, type }));
      },

      clearFavorites() {
        set({ items: [] });
      },
    }),
    {
      name: "favorites-store",
    },
  ),
);

import React, { useEffect, useState } from "react";
import CoffeeCard from "../components/CoffeeCard";
import { getBeans } from "../api/beansApi";
import { getRecipes } from "../api/recipesApi";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import type { Bean } from "./BeansPage";
import type { Drink } from "./MenuPage";
import { publicUrl } from "../utils/publicUrl";

type FavoriteCard =
  | { type: "drink"; data: Drink }
  | { type: "bean"; data: Bean };

const FavoritesPage: React.FC = () => {
  const isAuth = useAuthStore((s) => s.isAuth);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);
  const { items: favorites, syncFavorites, loading } = useFavoritesStore();
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [beans, setBeans] = useState<Bean[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);

  useEffect(() => {
    if (isAuth) {
      void syncFavorites();
    }
  }, [isAuth, syncFavorites]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setCatalogLoading(true);
        const [recipesData, beansData] = await Promise.all([
          getRecipes(),
          getBeans(),
        ]);
        if (!alive) return;
        setDrinks(
          recipesData.map((r) => ({
            id: r.id,
            title: r.title,
            desc: r.description?.trim() || "No description yet.",
            ingredients: r.ingredients ?? [],
            image: r.image ? publicUrl(r.image) : undefined,
            category:
              `${r.title} ${r.method}`.toLowerCase().includes("iced") ||
              `${r.title} ${r.method}`.toLowerCase().includes("cold")
                ? "iced"
                : "hot",
          })),
        );
        setBeans(
          beansData.map((b) => ({
            ...b,
            image: b.image ? publicUrl(b.image) : undefined,
          })),
        );
      } finally {
        if (alive) setCatalogLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const items: FavoriteCard[] = [
    ...drinks
      .filter((d) => favorites.some((f) => f.id === d.id && f.type === "drink"))
      .map((d) => ({ data: d, type: "drink" as const })),
    ...beans
      .filter((b) => favorites.some((f) => f.id === b.id && f.type === "bean"))
      .map((b) => ({ data: b, type: "bean" as const })),
  ];

  if (!isAuth) {
    return (
      <main className="min-h-screen bg-[#f9f3e9] pt-30 pb-16 px-4">
        <div className="max-w-360 mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4f2d20] mb-2">
            Your favorite coffee
          </h1>
          <p className="text-sm text-neutral-600 mb-6">
            Sign in to view and sync your favorites.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal("login")}
            className="rounded-xl bg-[#4f2d20] px-6 py-3 text-sm text-[#fefbf3]"
          >
            Sign in
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f9f3e9] pt-30 pb-16 px-4">
      <div className="max-w-360 mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4f2d20] mb-2">
          Your favorite coffee
        </h1>
        <p className="text-sm text-neutral-600 mb-8">
          All drinks and beans you have added to favorites.
        </p>

        {loading || catalogLoading ? (
          <p className="text-neutral-600">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-neutral-600">
            You don&apos;t have any favorites yet.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <CoffeeCard
                key={`${item.type}-${item.data.id}`}
                item={item.data}
                type={item.type}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default FavoritesPage;

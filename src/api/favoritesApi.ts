import { apiRequest } from "./client";

export type FavoriteDto = {
  id: number;
  title: string;
  type: "drink" | "bean";
};

export function getFavorites() {
  return apiRequest<FavoriteDto[]>("/api/favorites");
}

export function addFavorite(item: FavoriteDto) {
  return apiRequest<FavoriteDto>("/api/favorites", {
    method: "POST",
    body: item,
  });
}

export function removeFavorite(type: FavoriteDto["type"], id: number) {
  return apiRequest<void>(`/api/favorites/${type}/${id}`, {
    method: "DELETE",
  });
}

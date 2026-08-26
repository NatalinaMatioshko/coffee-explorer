import { apiRequest } from "./client";
import type { CartItem } from "../store/useCartStore";

export function getCart() {
  return apiRequest<{ items: CartItem[] }>("/api/cart");
}

export function addCartItem(item: Omit<CartItem, "quantity"> & { quantity?: number }) {
  return apiRequest<{ items: CartItem[] }>("/api/cart/items", {
    method: "POST",
    body: item,
  });
}

export function patchCartItem(payload: {
  id: number;
  type: CartItem["type"];
  size: number;
  quantity: number;
}) {
  return apiRequest<{ items: CartItem[] }>("/api/cart/items", {
    method: "PATCH",
    body: payload,
  });
}

export function removeCartItem(
  type: CartItem["type"],
  id: number,
  size: number,
) {
  return apiRequest<{ items: CartItem[] }>(
    `/api/cart/items/${type}/${id}/${size}`,
    { method: "DELETE" },
  );
}

export function clearCartApi() {
  return apiRequest<{ items: CartItem[] }>("/api/cart", { method: "DELETE" });
}

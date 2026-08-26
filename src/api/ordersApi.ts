import { apiRequest } from "./client";
import type { CartItem } from "../store/useCartStore";

export type OrderDto = {
  id: string;
  items: CartItem[];
  total: number;
  status: string;
  createdAt: string;
};

export function placeOrder() {
  return apiRequest<OrderDto>("/api/orders", { method: "POST" });
}

export function getOrders() {
  return apiRequest<OrderDto[]>("/api/orders");
}

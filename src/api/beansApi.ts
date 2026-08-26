import { apiRequest } from "./client";

export type BeanDto = {
  id: number;
  name: string;
  country: string;
  roast_level: string;
  process_method: string;
  quantity: number;
  image?: string;
  price: number;
};

export function getBeans() {
  return apiRequest<BeanDto[]>("/api/beans", { auth: false });
}

export function getBean(id: number | string) {
  return apiRequest<BeanDto>(`/api/beans/${id}`, { auth: false });
}

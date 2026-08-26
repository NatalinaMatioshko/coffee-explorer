import { apiRequest } from "./client";

export type RecipeDto = {
  id: number;
  title: string;
  method: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  coffee_id: number;
  image?: string;
  price: number;
};

export function getRecipes() {
  return apiRequest<RecipeDto[]>("/api/recipes", { auth: false });
}

export function getRecipe(id: number | string) {
  return apiRequest<RecipeDto>(`/api/recipes/${id}`, { auth: false });
}

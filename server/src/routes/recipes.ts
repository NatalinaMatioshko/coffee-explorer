import { Router } from "express";
import { Recipe } from "../models/Recipe.js";
import { Bean } from "../models/Bean.js";
import { HttpError } from "../middleware/errorHandler.js";

const router = Router();

function mapRecipe(
  recipe: {
    legacyId: number;
    title: string;
    method: string;
    description?: string | null;
    ingredients: string[];
    instructions: string[];
    coffee_id: number;
    image?: string | null;
    price: number;
  },
  coffee?: {
    legacyId: number;
    name: string;
    country: string;
    roast_level: string;
    process_method: string;
    quantity: number;
    image?: string | null;
  } | null,
) {
  return {
    id: recipe.legacyId,
    title: recipe.title,
    method: recipe.method,
    description: recipe.description ?? "",
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    coffee_id: recipe.coffee_id,
    image: recipe.image || undefined,
    price: recipe.price,
    coffee: coffee
      ? {
          id: coffee.legacyId,
          name: coffee.name,
          country: coffee.country,
          roast_level: coffee.roast_level,
          process_method: coffee.process_method,
          quantity: coffee.quantity,
          image: coffee.image || undefined,
        }
      : undefined,
  };
}

router.get("/", async (_req, res, next) => {
  try {
    const recipes = await Recipe.find().sort({ legacyId: 1 });
    res.json(recipes.map((r) => mapRecipe(r)));
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      throw new HttpError(400, "Invalid recipe id");
    }
    const recipe = await Recipe.findOne({ legacyId: id });
    if (!recipe) {
      throw new HttpError(404, "Recipe not found");
    }
    const coffee = await Bean.findOne({ legacyId: recipe.coffee_id });
    res.json(mapRecipe(recipe, coffee));
  } catch (err) {
    next(err);
  }
});

export default router;

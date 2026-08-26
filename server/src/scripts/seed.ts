import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDb } from "../db/connect.js";
import { Bean } from "../models/Bean.js";
import { Recipe } from "../models/Recipe.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "../../../public");

type BeanJson = {
  id: number;
  name: string;
  country: string;
  roast_level: string;
  process_method: string;
  quantity: number;
  image?: string;
};

type RecipeJson = {
  id: number;
  title: string;
  method: string;
  description?: string;
  ingredients?: string[];
  instructions?: string[];
  coffee_id: number;
  image?: string;
};

async function seed() {
  await connectDb();

  const beansRaw = await readFile(path.join(publicDir, "beans.json"), "utf8");
  const recipesRaw = await readFile(
    path.join(publicDir, "recipes.json"),
    "utf8",
  );
  const beans = JSON.parse(beansRaw) as BeanJson[];
  const recipes = JSON.parse(recipesRaw) as RecipeJson[];

  for (const b of beans) {
    await Bean.findOneAndUpdate(
      { legacyId: b.id },
      {
        legacyId: b.id,
        name: b.name,
        country: b.country,
        roast_level: b.roast_level,
        process_method: b.process_method,
        quantity: b.quantity,
        image: b.image ?? "",
        price: 12,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }

  for (const r of recipes) {
    await Recipe.findOneAndUpdate(
      { legacyId: r.id },
      {
        legacyId: r.id,
        title: r.title,
        method: r.method,
        description: r.description ?? "",
        ingredients: Array.isArray(r.ingredients) ? r.ingredients : [],
        instructions: Array.isArray(r.instructions) ? r.instructions : [],
        coffee_id: r.coffee_id,
        image: r.image ?? "",
        price: 9,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }

  console.log(`Seeded ${beans.length} beans and ${recipes.length} recipes`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

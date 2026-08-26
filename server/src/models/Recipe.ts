import mongoose, { Schema, type InferSchemaType } from "mongoose";

const recipeSchema = new Schema(
  {
    legacyId: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    method: { type: String, required: true },
    description: { type: String, default: "" },
    ingredients: { type: [String], default: [] },
    instructions: { type: [String], default: [] },
    coffee_id: { type: Number, required: true },
    image: { type: String, default: "" },
    price: { type: Number, required: true, default: 9 },
  },
  { timestamps: true },
);

export type RecipeDoc = InferSchemaType<typeof recipeSchema>;

export const Recipe = mongoose.model("Recipe", recipeSchema);

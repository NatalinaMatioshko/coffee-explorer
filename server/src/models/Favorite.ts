import mongoose, { Schema, type InferSchemaType, type Types } from "mongoose";

const favoriteSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    itemId: { type: Number, required: true },
    itemType: { type: String, enum: ["drink", "bean"], required: true },
    title: { type: String, required: true },
  },
  { timestamps: true },
);

favoriteSchema.index(
  { userId: 1, itemId: 1, itemType: 1 },
  { unique: true },
);

export type FavoriteDoc = InferSchemaType<typeof favoriteSchema> & {
  _id: Types.ObjectId;
};

export const Favorite = mongoose.model("Favorite", favoriteSchema);

import mongoose, { Schema, type InferSchemaType, type Types } from "mongoose";

const cartItemSchema = new Schema(
  {
    itemId: { type: Number, required: true },
    itemType: { type: String, enum: ["drink", "bean"], required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    size: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    image: { type: String, default: "" },
  },
  { _id: false },
);

const cartSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    items: { type: [cartItemSchema], default: [] },
  },
  { timestamps: true },
);

export type CartDoc = InferSchemaType<typeof cartSchema> & {
  _id: Types.ObjectId;
};

export const Cart = mongoose.model("Cart", cartSchema);

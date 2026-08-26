import mongoose, { Schema, type InferSchemaType, type Types } from "mongoose";

const orderItemSchema = new Schema(
  {
    itemId: { type: Number, required: true },
    itemType: { type: String, enum: ["drink", "bean"], required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    size: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, default: "" },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["placed"],
      default: "placed",
    },
  },
  { timestamps: true },
);

export type OrderDoc = InferSchemaType<typeof orderSchema> & {
  _id: Types.ObjectId;
};

export const Order = mongoose.model("Order", orderSchema);
